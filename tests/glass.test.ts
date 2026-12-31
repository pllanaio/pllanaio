import assert from "node:assert/strict";
import test from "node:test";
import { geometry } from "../components/glass/geometry";

const shapes = ["loop", "orb", "arch", "cube", "stack", "rings", "helix", "knot"] as const;

for (const shape of shapes) {
  test(`${shape} produces a deterministic, consistently wound glass mesh`, () => {
    const mesh = geometry(shape);
    assert.deepEqual(geometry(shape), mesh);

    const { vertices: v, indices } = mesh;
    assert.ok(v instanceof Float32Array && indices instanceof Uint16Array);
    assert.ok(v.length > 0 && v.length % 6 === 0 && v.length / 6 <= 65536);
    assert.ok(indices.length > 0 && indices.length % 3 === 0);
    assert.ok(v.every(Number.isFinite));
    assert.ok(indices.every((index) => index < v.length / 6));

    for (let i = 0; i < v.length; i += 6) {
      assert.ok(Math.hypot(v[i], v[i + 1], v[i + 2]) < 1, `rotation radius at vertex ${i / 6}`);
      const length = Math.hypot(v[i + 3], v[i + 4], v[i + 5]);
      assert.ok(Math.abs(length - 1) < 1e-5, `unit normal at vertex ${i / 6}`);
    }

    // The face cross product must agree with all three outward normals.
    // A strict positive dot product also rejects zero-area triangles.
    for (let i = 0; i < indices.length; i += 3) {
      const a = 6 * indices[i], b = 6 * indices[i + 1], c = 6 * indices[i + 2];
      const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2];
      const vx = v[c] - v[a], vy = v[c + 1] - v[a + 1], vz = v[c + 2] - v[a + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      for (const j of [a, b, c]) {
        assert.ok(x * v[j + 3] + y * v[j + 4] + z * v[j + 5] > 0, `winding at triangle ${i / 3}`);
      }
    }
  });
}
