import { geometry, type Shape } from "./geometry";
import { vertex, fragment } from "./material";

// Axial stretch, twist per unit height and radial displacement.
const profiles: Record<Shape, [number, number, number]> = {
  loop: [.19, .88, .10],
  knot: [-.2, -.84, .1],
  arch: [-.18, .38, -.12],
  orb: [.24, .96, -.11],
  helix: [-.29, 1.36, .14],
  rings: [.18, -.7, -.08],
  stack: [-.21, .32, .035],
  cube: [.15, -.27, .035],
};

// Column-major Y then X rotation. Normals and positions use the same
// orthonormal matrix, with no nonuniform scaling.
function turnMatrix(yaw: number, pitch: number) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const a = Math.cos(pitch), b = Math.sin(pitch);
  return [c, b*s, -a*s, 0, a, b, s, -b*c, a*c];
}

export function createRenderer(canvas: HTMLCanvasElement, shape: Shape) {
  const gl = canvas.getContext("webgl2", { antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const { vertices, indices } = geometry(shape);
  const positions = gl.createBuffer();
  const triangles = gl.createBuffer();
  if (!positions || !triangles) {
    gl.deleteBuffer(positions);
    gl.deleteBuffer(triangles);
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, positions);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  for (const index of [0, 1]) {
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, 3, gl.FLOAT, false, 24, index * 12);
  }
  const deformation = gl.getUniformLocation(program, "deformation");
  const model = gl.getUniformLocation(program, "model");
  const lights = gl.getUniformLocation(program, "lights");
  const interior = gl.getUniformLocation(program, "interior");
  const count = indices.length;
  gl.enable(gl.CULL_FACE);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
  const draw = () => {
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
  };

  // Keep at most two frames in flight, even on software renderers. Never
  // block the main thread waiting for a previous frame to finish.
  const pending: WebGLSync[] = [];
  return {
    ready() {
      if (pending.length < 2) return true;
      if (gl.clientWaitSync(pending[0], 0, 0) === gl.TIMEOUT_EXPIRED) return false;
      gl.deleteSync(pending.shift()!);
      return true;
    },
    render(size: number, yaw: number, pitch: number, lightX: number, lightY: number, morph = 0, sizeFactor = 1) {
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = canvas.height = size;
        gl.viewport(0, 0, size, size);
      }
      const [height,twist,waist] = profiles[shape];
      const scale = sizeFactor / (1 + Math.max(0, height * morph, Math.abs(waist * morph)));
      gl.uniform4f(deformation, scale, 1+height*morph, twist*morph, waist*morph);
      gl.uniformMatrix3fv(model, false, turnMatrix(yaw, pitch));
      gl.uniformMatrix3fv(lights, false, turnMatrix(lightX, lightY));
      // Write the nearest front face and its depth in the same pass. A
      // separate depth-only draw followed by EQUAL can lose individual
      // samples when a mobile GPU rounds the two draws differently.
      gl.cullFace(gl.BACK);
      gl.enable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1i(interior, 0);
      draw();

      // Each closed, counterclockwise mesh has a back surface behind its
      // visible front. Screen these highlights together in any order.
      gl.cullFace(gl.FRONT);
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.uniform1i(interior, 1);
      draw();
      const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (fence) pending.push(fence);
    },
    dispose() {
      for (const fence of pending) gl.deleteSync(fence);
      gl.deleteBuffer(positions);
      gl.deleteBuffer(triangles);
      gl.deleteProgram(program);
    },
  };
}
