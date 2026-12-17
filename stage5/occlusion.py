"""Limited-distance ambient occlusion for all five faces. Run with Blender -b -t 2 -P stage5/occlusion.py."""
from pathlib import Path
import json, base64, math
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

base = Path(__file__).resolve().parent
data = json.loads((base / 'profiles.json').read_text())
def bake(role):
    points = np.frombuffer(base64.b64decode(data[role]['points']), '<i2').reshape(-1,3) / 100.
    indices = np.frombuffer(base64.b64decode(data['faces']), '<u2').reshape(-1,3)
    tree = BVHTree.FromPolygons(points.tolist(), indices.tolist(), all_triangles=True)
    a, b, c = points[indices].transpose(1,0,2)
    normals = np.zeros_like(points)
    for i in indices.T:
        np.add.at(normals, i, np.cross(b-a,c-a))
    samples = 80
    rays = []
    for j in range(samples):
        az = j*2.3999632297
        r = math.sqrt((j+.5)/samples)
        rays.append(Vector((r*math.cos(az), r*math.sin(az), math.sqrt(1-r*r))))
    values = []
    for p, n in zip(points,normals):
        normal = Vector(n).normalized()
        frame = normal.to_track_quat('Z','Y')
        origin = Vector(p)+.08*normal
        total = 0
        for ray in rays:
            distance = tree.ray_cast(origin, frame @ ray, 22)[3]
            if distance is not None:
                total += 1 - distance/22
        values.append(round(255*total/samples))
    return base64.b64encode(bytes(values)).decode()

for role in ['father','mother','girl','rider','pusher']:
    output = 'occlusion.json' if role == 'father' else 'occlusion-' + role + '.json'
    (base / output).write_text(json.dumps(bake(role))+'\n')
    print(role, flush=True)
