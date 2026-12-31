export type Shape = "loop" | "orb" | "arch" | "cube" | "stack" | "rings" | "helix" | "knot";

type Vec = [number, number, number];
type Path = (t: number) => Vec;
const { sin, cos, PI, min, max, sqrt } = Math;
const tau = 2 * PI;

function cross([x,y,z]: Vec, [a,b,c]: Vec): Vec {
  return [y*c-z*b, z*a-x*c, x*b-y*a];
}

function unit([x,y,z]: Vec): Vec {
  const scale = 1 / sqrt(x*x+y*y+z*z);
  return [x*scale, y*scale, z*scale];
}

function move([x,y,z]: Vec, [a,b,c]: Vec, s: number): Vec {
  return [x+a*s, y+b*s, z+c*s];
}

// Bake the resting view into the mesh so rotation in the renderer starts at identity.
function rotation(pitch = 0, yaw = 0, roll = 0) {
  const cx = cos(pitch), sx = sin(pitch), cy = cos(yaw), sy = sin(yaw), cz = cos(roll), sz = sin(roll);
  return ([x,y,z]: Vec): Vec => {
    const a = x*cy+z*sy, b = z*cy-x*sy, c = y*cx-b*sx;
    return [a*cz-c*sz, a*sz+c*cz, y*sx+b*cx];
  };
}

export function geometry(shape: Shape): {vertices: Float32Array; indices: Uint16Array} {
  const data: number[] = [];
  const faces: number[] = [];
  const vertex = (p: Vec, n: Vec) => data.push(...p, ...n);
  const quad = (a: number, b: number, c: number, d: number) => faces.push(a,b,c, a,c,d);
  const delta = (i: number, j: number): Vec => [
    data[i*6]-data[j*6], data[i*6+1]-data[j*6+1], data[i*6+2]-data[j*6+2],
  ];

  // Join successive circular sections. Shared vertices at both seams keep
  // specular highlights continuous. Open surfaces terminate in flat caps.
  function join(start: number, rows: number, cols: number, closed: boolean) {
    for (let i = 0; i < rows; i++) {
      const row = start+i*cols;
      const next = i+1 === rows ? start : row+cols;
      const prev = i ? row-cols : start+(rows-1)*cols;
      for (let j = 0; j < cols; j++) {
        const k = (j+1)%cols;
        if (closed || i+1 < rows) quad(row+j, next+j, next+k, row+k);
        if (closed || (i > 0 && i+1 < rows)) {
          const n = unit(cross(delta(next+j, prev+j), delta(row+k, row+(j+cols-1)%cols)));
          const offset = (row+j)*6+3;
          data[offset] = n[0]; data[offset+1] = n[1]; data[offset+2] = n[2];
        }
      }
    }
    if (!closed) {
      const last = start+(rows-1)*cols;
      for (let j = 1; j < cols-1; j++) {
        faces.push(start,start+j,start+j+1, last,last+j+1,last+j);
      }
    }
  }

  function tube(path: Path, radius: number, steps: number, sides: number, closed: boolean, ribs = 0) {
    const start = data.length/6;
    const bevel = closed ? 0 : 6;
    const rows = steps + (closed ? 0 : 1+bevel*2);
    for (let i = 0; i < rows; i++) {
      const t = min(1,max(0,(i-bevel)/steps));
      const center = path(t);
      const tangent = unit(move(path(t+.0001), path(t-.0001), -1));
      // Project a radial vector into the normal plane for a periodic frame.
      const reference: Vec = closed || shape === "orb" ? center : shape === "arch" ? [0,0,1] : [center[0],0,center[2]];
      const b = unit(cross(reference,tangent));
      const a = cross(tangent,b);
      const angle = closed ? 0 : (i-bevel-steps*t)*PI/(2*bevel);
      const fillet = radius*.21;
      const origin = move(center,tangent,fillet*sin(angle));
      const edge = radius-fillet*(1-cos(angle));
      for (let j = 0; j < sides; j++) {
        const theta = j*tau/sides;
        const r = ribs ? edge*(1-.115*max(0,cos(theta*ribs))**2) : edge;
        const p = move(move(origin,a,r*cos(theta)),b,r*sin(theta));
        vertex(p, i === 0 ? [-tangent[0],-tangent[1],-tangent[2]] : tangent);
      }
    }
    join(start,rows,sides,closed);
  }

  // Each face maps onto the rounded boundary of an inner rectangular core.
  // Matching edge positions and analytical normals avoid visible seams.
  function box(width: number, height: number, rim: number, bevel: number, lift: number, yaw: number) {
    const rotate = rotation(.44, yaw);
    const core = [width-rim,height-bevel,width-rim];
    const round = [rim,bevel,rim];
    // Subdivide the planar sections, too. A twisted face is no longer flat.
    const steps = 26;
    const coreCoordinate = (i: number) => min(1, max(-1, (i - 13) / 5));
    const bevelCoordinate = (i: number) => (i - 13 - 5*coreCoordinate(i)) / 8;
    for (let axis = 0; axis < 3; axis++) {
      const u = (axis+1)%3, v = (axis+2)%3;
      for (const sign of [-1,1]) {
        const start = data.length/6;
        for (let i = 0; i <= steps; i++) {
          for (let j = 0; j <= steps; j++) {
            const q: Vec = [0,0,0];
            q[axis] = sign;
            q[u] = bevelCoordinate(i);
            q[v] = bevelCoordinate(j);
            const d = unit(q);
            const p: Vec = [0,0,0], n: Vec = [0,0,0];
            for (let k = 0; k < 3; k++) {
              const s = k === axis ? sign : coreCoordinate(k === u ? i : j);
              p[k] = s*core[k]+d[k]*round[k];
              n[k] = d[k]/round[k];
            }
            p[1] += lift;
            vertex(rotate(p),rotate(unit(n)));
            if (i && j) {
              const a = start+(i-1)*(steps+1)+j-1, b = a+steps+1;
              if (sign > 0) quad(a,b,b+1,a+1);
              else quad(a,a+1,b+1,b);
            }
          }
        }
      }
    }
  }

  switch (shape) {
    case "cube":
      box(1,1,.28,.28,0,-.74);
      box(.53,.53,.115,.115,0,-.74);
      break;
    case "stack":
      for (let i = -1; i <= 1; i++) {
        box(1-i*.045,.137,.23,.075,i*.64,-.74-i*.035);
      }
      break;
    case "orb": {
      const rotate = rotation(-.16,0,.28);
      const rows = 73, cols = 104;
      for (let i = 0; i < rows; i++) {
        const latitude = (i/(rows-1)-.5)*(PI-.002);
        const c = cos(latitude), s = sin(latitude);
        for (let j = 0; j < cols; j++) {
          const longitude = j*tau/cols;
          const normal = rotate([c*cos(longitude),s,c*sin(longitude)]);
          vertex(move([0,0,0],normal,.957),normal);
        }
      }
      join(0,rows,cols,false);
      // Embed the ends of the winding under the glass at the poles.
      tube(t => {
        const latitude = (t-.5)*PI;
        const longitude = 11.06*latitude+.3;
        const r = .962-.14*max(0,1-14*min(t,1-t))**2;
        const ring = r*cos(latitude);
        return rotate([ring*cos(longitude),r*sin(latitude),ring*sin(longitude)]);
      },.068,420,32,false);
      break;
    }
    case "loop":
    case "knot": {
      const ribbed = shape === "loop";
      const rotate = ribbed ? rotation(-.46,-.14,.39) : rotation(.06,0,0);
      tube(t => {
        const a = t*tau;
        const f = ribbed ? .84 : 1;
        return rotate([f*sin(a)+2*sin(2*a),-f*cos(a)+2*cos(2*a)-.46,(ribbed ? 1.46 : -1.05)*sin(3*a)]);
      }, ribbed ? .88 : .58, ribbed ? 156 : 192, ribbed ? 90 : 44, true, ribbed ? 10 : 0);
      break;
    }
    case "rings": {
      for (const sign of [-1,1]) {
        const rotate = rotation(sign*.49,0,.53);
        tube(t => rotate([cos(t*tau)+sign*.59,sin(t*tau),0]),.245,112,44,true);
      }
      break;
    }
    case "arch": {
      const rotate = rotation(-.13);
      const leg = 1.43;
      tube(t => {
        const a = t*(2*leg+PI)-leg;
        if (a < 0) return rotate([-1,a+.2,0]);
        if (a > PI) return rotate([1,PI-a+.2,0]);
        return rotate([-cos(a),sin(a)+.2,0]);
      },.35,128,52,false);
      break;
    }
    case "helix":
      tube(t => {
        const a = .42+t*(5*PI-.84);
        return [-cos(a),2.7*(t-.5),-sin(a)];
      },.2,184,40,false);
      break;
  }

  // Center the visible silhouette and leave enough room for a full turn.
  let left = Infinity, bottom = Infinity, right = -Infinity, top = -Infinity;
  for (let i = 0; i < data.length; i += 6) {
    left = min(left,data[i]); right = max(right,data[i]);
    bottom = min(bottom,data[i+1]); top = max(top,data[i+1]);
  }
  let radiusSquared = 0;
  for (let i = 0; i < data.length; i += 6) {
    data[i] -= (left+right)*.5;
    data[i+1] -= (bottom+top)*.5;
    radiusSquared = max(radiusSquared,data[i]**2+data[i+1]**2+data[i+2]**2);
  }
  const scale = min(1.8/max(right-left,top-bottom),.989/sqrt(radiusSquared));
  for (let i = 0; i < data.length; i += 6) {
    data[i] *= scale; data[i+1] *= scale; data[i+2] *= scale;
  }
  return {vertices: new Float32Array(data), indices: new Uint16Array(faces)};
}
