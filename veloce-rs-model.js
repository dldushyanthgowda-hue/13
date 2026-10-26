/* Dedicated exterior-only procedural coupe for C13 Veloce RS. */
window.C13VeloceRSModel = (() => {
  function build(THREE, baseColor, options, config, environment) {
    const g = new THREE.Group();
    g.name = "C13 Veloce RS GT4 exterior";
    if (config.scale) g.scale.set(...config.scale);

    const finish = options.paintFinish || config.paintFinish || "metallic";
    const finishSettings = { gloss: [.24, .28, .44], metallic: [.52, .35, .38], pearl: [.42, .34, .42], matte: [.08, .5, .14] }[finish] || [.48, .35, .4];
    const paint = new THREE.MeshPhysicalMaterial({ color: options.color ?? baseColor, envMap: environment.envMap || null, envMapIntensity: .13, metalness: finishSettings[0], roughness: finishSettings[1], clearcoat: finishSettings[2], clearcoatRoughness: finish === "matte" ? .38 : .28 });
    const carbon = new THREE.MeshStandardMaterial({ color: 0x111519, metalness: .55, roughness: .34, envMap: environment.envMap || null, envMapIntensity: .34 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x080d12, metalness: .32, roughness: .38 });
    const rubberTrim = new THREE.MeshStandardMaterial({ color: 0x111519, metalness: .12, roughness: .5 });
    const brightMetal = new THREE.MeshStandardMaterial({ color: 0xaeb8bf, metalness: .88, roughness: .2 });
    const headlightOn = options.headlight !== "off", iceLights = options.headlight === "ice";
    const lamp = new THREE.MeshStandardMaterial({ color: !headlightOn ? 0x263139 : iceLights ? 0xd8f2ff : 0xf5f3e9, emissive: iceLights ? 0x3a9fe1 : 0xb5c7d1, emissiveIntensity: headlightOn ? .46 : 0, metalness: .08, roughness: .23 });
    const headlightLens = new THREE.MeshPhysicalMaterial({ color: !headlightOn ? 0x172027 : iceLights ? 0x9bbfce : 0xc9d1cf, envMap: environment.envMap || null, envMapIntensity: .22, metalness: .04, roughness: .18, clearcoat: .82, clearcoatRoughness: .12, side: THREE.DoubleSide });
    const tailLamp = new THREE.MeshPhysicalMaterial({ color: 0xc7192e, emissive: 0x650915, emissiveIntensity: .34, metalness: .06, roughness: .24, clearcoat: .75, clearcoatRoughness: .14, side: THREE.DoubleSide });
    const tailStrip = new THREE.MeshStandardMaterial({ color: 0xff5962, emissive: 0x8e0717, emissiveIntensity: .52, roughness: .28 });
    const glassTint = Math.max(0, Math.min(1, options.glassTint ?? .52));
    const glassColor = new THREE.Color(0x10191e).lerp(new THREE.Color(0x829aa5), glassTint);
    const glass = new THREE.MeshPhysicalMaterial({ color: glassColor, envMap: environment.envMap || null, envMapIntensity: .22, metalness: .025, roughness: .22, clearcoat: .68, clearcoatRoughness: .16, transparent: true, opacity: .67 + (.76 - glassTint) * .34, depthWrite: false, side: THREE.DoubleSide });
    const mirrorGlass = new THREE.MeshPhysicalMaterial({ color: 0x8799a0, envMap: environment.envMap || null, envMapIntensity: .5, metalness: .38, roughness: .17, clearcoat: .62, clearcoatRoughness: .13, side: THREE.DoubleSide });
    const grilleMetal = new THREE.MeshStandardMaterial({ color: 0x78858b, metalness: .56, roughness: .38 });
    const wheelBase = config.wheelBase || 1.46;
    const wheelPositions = [-wheelBase, wheelBase];
    const wheelRadius = config.wheelRadius || .405;
    const wheelTrack = config.wheelTrack || 1;
    const wheels = [];
    let tireWidth = config.tireWidth || .35, tireProfile = (config.tireProfile || .21) * .62, tread = options.tire || "performance";
    if (tread === "street") { tireWidth *= .94; tireProfile *= 1.12; }
    else if (tread === "performance") { tireWidth *= 1.03; tireProfile *= .96; }
    else if (tread === "slick") { tireWidth *= 1.12; tireProfile *= .82; }

    // Shared station coordinates keep the 4.52 m shell centered on the existing
    // 2.92 m wheelbase. Width and wheel attachment dimensions remain catalog-owned.
    const bodyProfile = [
      [-2.28, .50, .64], [-2.23, .57, .685], [-2.14, .69, .75], [-2.04, .83, .81], [-1.90, .97, .875],
      [-1.68, 1.10, .93], [-1.48, 1.19, .975], [-1.28, 1.205, .985], [-1.08, 1.17, .972],
      [-.84, 1.13, .95], [-.35, 1.075, .94], [.18, 1.08, .95], [.56, 1.14, .975],
      [.90, 1.18, .97], [1.18, 1.22, .955], [1.38, 1.23, .925], [1.58, 1.20, .89],
      [1.82, 1.12, .82], [2.08, .92, .73], [2.24, .58, .62]
    ];
    // Roof stations fade into the hood and hatch instead of ending as a separate
    // canopy shell. Each row is z, half roof width, roof height.
    const cabinProfile = [
      [-1.32, 0, .98], [-1.14, .58, 1.07], [-.78, .76, 1.31],
      [-.49, .69, 1.49], [.18, .67, 1.51], [.53, .65, 1.43],
      [.81, .60, 1.30], [1.10, .48, 1.105], [1.25, .28, .97], [1.34, 0, .93]
    ];
    const smoothSample = (stops, z) => {
      let i = 0;
      while (i < stops.length - 2 && z > stops[i + 1][0]) i++;
      const a = stops[i], b = stops[i + 1], dx = b[0] - a[0], t = Math.max(0, Math.min(1, (z - a[0]) / dx)), t2 = t * t, t3 = t2 * t;
      return a.map((value, k) => {
        if (k === 0) return z;
        const prev = stops[Math.max(0, i - 1)], next = stops[Math.min(stops.length - 1, i + 2)];
        const m0 = i === 0 ? (b[k] - a[k]) / dx : (b[k] - prev[k]) / (b[0] - prev[0]);
        const m1 = i >= stops.length - 2 ? (b[k] - a[k]) / dx : (next[k] - a[k]) / (next[0] - a[0]);
        return (2 * t3 - 3 * t2 + 1) * value + (t3 - 2 * t2 + t) * dx * m0 + (-2 * t3 + 3 * t2) * b[k] + (t3 - t2) * dx * m1;
      });
    };
    const bodyAt = z => smoothSample(bodyProfile, Math.max(bodyProfile[0][0], Math.min(bodyProfile[bodyProfile.length - 1][0], z)));
    const smooth01 = value => { const t = Math.max(0, Math.min(1, value)); return t * t * (3 - 2 * t); };
    const smoothSection = (points, closed = false, divisions = 4) => {
      const result = [], count = points.length, segments = closed ? count : count - 1;
      for (let i = 0; i < segments; i++) {
        const p0 = points[(i - 1 + count) % count], p1 = points[i], p2 = points[(i + 1) % count], p3 = points[(i + 2) % count];
        for (let step = 0; step < divisions; step++) {
          const t = step / divisions, t2 = t * t, t3 = t2 * t;
          result.push([0, 1].map(axis => .5 * ((2 * p1[axis]) + (-p0[axis] + p2[axis]) * t + (2 * p0[axis] - 5 * p1[axis] + 4 * p2[axis] - p3[axis]) * t2 + (-p0[axis] + 3 * p1[axis] - 3 * p2[axis] + p3[axis]) * t3)));
        }
      }
      if (!closed) result.push(points[count - 1].slice());
      return result;
    };
    const cabinAt = z => {
      const sampleZ = Math.max(cabinProfile[0][0], Math.min(cabinProfile[cabinProfile.length - 1][0], z));
      const [, rawWidth, rawHeight] = smoothSample(cabinProfile, sampleZ), [, width, top] = bodyAt(z);
      const fade = smooth01((z - cabinProfile[0][0]) / .30) * smooth01((cabinProfile[cabinProfile.length - 1][0] - z) / .28);
      return [z, width * .86, top - .055, Math.max(0, rawWidth) * fade, top + Math.max(0, rawHeight - top) * fade, fade];
    };
    const archRadius = wheelRadius + .055;
    const archY = z => {
      let y = 0;
      for (const wz of wheelPositions) {
        const dz = Math.abs(z - wz);
        if (dz <= archRadius) y = Math.max(y, wheelRadius + .014 + Math.sqrt(Math.max(0, archRadius * archRadius - dz * dz)));
        else if (dz < archRadius + .045) y = Math.max(y, .325 + (wheelRadius + .014 - .325) * (1 - smooth01((dz - archRadius) / .045)));
      }
      return y;
    };
    const sectionControlsAt = z => {
      const [, width, top] = bodyAt(z), arch = archY(z), flare = arch ? arch + .018 : 0;
      const [, baseWidth, baseY, roofWidth, roofY, roofBlend] = cabinAt(z);
      const shoulder = Math.max(top - .055, flare + .055), side = Math.max(top - .18, flare + .022, .47), low = Math.max(.325, arch);
      const bodyTop = [[0, top], [.18 * width, top - .004], [.36 * width, top - .014], [.54 * width, top - .032], [.70 * width, top - .052], [.84 * width, top - .07]];
      const blend = baseY + (roofY - baseY) * .48;
      const canopy = [[0, roofY + .035], [.64 * roofWidth, roofY + .014], [.88 * roofWidth, roofY - .035], [baseWidth * .78, blend], [baseWidth * .94, baseY + .12], [baseWidth, baseY]];
      const upper = bodyTop.map((point, i) => [point[0] + (canopy[i][0] - point[0]) * roofBlend, point[1] + (canopy[i][1] - point[1]) * roofBlend]);
      const innerWidth = arch ? Math.min(width * .72, Math.max(.28, wheelTrack - tireWidth * .5 - .04)) : width * .72;
      const right = [...upper, [.90 * width, shoulder], [width, side], [.985 * width, low], [innerWidth, .345]];
      return [...right, [0, .305], ...right.slice(1).reverse().map(([x, y]) => [-x, y])];
    };
    const sectionAt = z => smoothSection(sectionControlsAt(z), true, 4);
    const sideX = (z, y, offset = 0) => {
      const section = sectionAt(z); let widest = 0, nearestY = Infinity, nearestX = 0;
      for (let i = 0; i < section.length; i++) {
        const a = section[i], b = section[(i + 1) % section.length], dy = b[1] - a[1];
        if (Math.abs(dy) < 1e-7) {
          if (Math.abs(y - a[1]) < nearestY) { nearestY = Math.abs(y - a[1]); nearestX = Math.max(Math.abs(a[0]), Math.abs(b[0])); }
          continue;
        }
        const lo = Math.min(a[1], b[1]), hi = Math.max(a[1], b[1]);
        if (y < lo - .001 || y > hi + .001) continue;
        const t = Math.max(0, Math.min(1, (y - a[1]) / dy)), foundY = a[1] + dy * t, x = Math.abs(a[0] + (b[0] - a[0]) * t);
        if (Math.abs(foundY - y) < nearestY) { nearestY = Math.abs(foundY - y); nearestX = x; }
        widest = Math.max(widest, x);
      }
      return (widest || nearestX) + offset;
    };
    const cabinSideX = (z, y, offset = 0) => sideX(z, y, offset);
    const surfaceTopY = (z, x) => {
      const section = sectionAt(z), ax = Math.abs(x); let highest = -Infinity;
      for (let i = 0; i < section.length; i++) {
        const a = section[i], b = section[(i + 1) % section.length], dx = Math.abs(b[0]) - Math.abs(a[0]);
        if (Math.abs(dx) < 1e-7) { if (Math.abs(ax - Math.abs(a[0])) < .001) highest = Math.max(highest, a[1], b[1]); continue; }
        const lo = Math.min(Math.abs(a[0]), Math.abs(b[0])), hi = Math.max(Math.abs(a[0]), Math.abs(b[0]));
        if (ax < lo - .001 || ax > hi + .001) continue;
        const t = Math.max(0, Math.min(1, (ax - Math.abs(a[0])) / dx));
        highest = Math.max(highest, a[1] + (b[1] - a[1]) * t);
      }
      return Number.isFinite(highest) ? highest : bodyAt(z)[2];
    };
    const cabinTopY = (z, x) => surfaceTopY(z, x);
    const bodyTopY = (z, x) => surfaceTopY(z, x);
    const frontSurfaceCache = new Map(), rearSurfaceCache = new Map();
    const frontZAt = (x, y) => {
      const target = Math.abs(x), key = Math.round(target * 500) + ":" + Math.round(y * 500);
      if (frontSurfaceCache.has(key)) return frontSurfaceCache.get(key);
      const fits = z => bodyAt(z)[2] + .002 >= y && sideX(z, y) + .002 >= target;
      let lo = bodyProfile[0][0], hi = -1.05;
      if (fits(lo)) { frontSurfaceCache.set(key, lo); return lo; }
      for (let i = 0; i < 28; i++) { const mid = (lo + hi) * .5; if (fits(mid)) hi = mid; else lo = mid; }
      frontSurfaceCache.set(key, hi); return hi;
    };
    const rearZAt = (x, y) => {
      const target = Math.abs(x), key = Math.round(target * 500) + ":" + Math.round(y * 500);
      if (rearSurfaceCache.has(key)) return rearSurfaceCache.get(key);
      const fits = z => bodyAt(z)[2] + .002 >= y && sideX(z, y) + .002 >= target;
      let lo = 1.18, hi = bodyProfile[bodyProfile.length - 1][0];
      if (fits(hi)) { rearSurfaceCache.set(key, hi); return hi; }
      for (let i = 0; i < 28; i++) { const mid = (lo + hi) * .5; if (fits(mid)) lo = mid; else hi = mid; }
      rearSurfaceCache.set(key, lo); return lo;
    };

    const tube = (points, radius, material, closed = false, divisions) => {
      const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p[0], p[1], p[2])), closed, "catmullrom", .22);
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, divisions || Math.max(12, points.length * 6), radius, 8, closed), material);
      g.add(mesh); return mesh;
    };
    const ellipsoid = (w, h, d, material, x, y, z) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), material);
      mesh.scale.set(w, h, d); mesh.position.set(x, y, z); g.add(mesh); return mesh;
    };
    const addShape = points => {
      const shape = new THREE.Shape(); shape.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
      shape.closePath(); return shape;
    };
    const mappedPoly = (points, map, material, subdivisions = 5) => {
      const shape = addShape(points), flat = new THREE.ShapeGeometry(shape, 8), source = flat.getIndex(), pos = flat.attributes.position;
      const verts = [], indices = [], at = i => [pos.getX(i), pos.getY(i)];
      const add = (p, q, r) => {
        const rows = [];
        for (let i = 0; i <= subdivisions; i++) {
          rows[i] = [];
          for (let j = 0; j <= subdivisions - i; j++) {
            const u = i / subdivisions, v = j / subdivisions, a = p[0] * (1 - u - v) + q[0] * u + r[0] * v, b = p[1] * (1 - u - v) + q[1] * u + r[1] * v;
            const xyz = map(a, b); rows[i][j] = verts.length / 3; verts.push(xyz[0], xyz[1], xyz[2]);
          }
        }
        for (let i = 0; i < subdivisions; i++) for (let j = 0; j < subdivisions - i; j++) {
          const a = rows[i][j], b = rows[i + 1][j], c = rows[i][j + 1]; indices.push(a, b, c);
          if (j < subdivisions - i - 1) { const d = rows[i + 1][j + 1]; indices.push(b, d, c); }
        }
      };
      const count = source ? source.count : pos.count;
      for (let k = 0; k < count; k += 3) add(at(source ? source.getX(k) : k), at(source ? source.getX(k + 1) : k + 1), at(source ? source.getX(k + 2) : k + 2));
      flat.dispose();
      // Subdivision triangles are emitted independently. Weld coincident points
      // inside this one patch so their curved-surface normals average together;
      // separate meshes still keep their intentional material and opening edges.
      const smoothVerts = [], smoothPointIndex = new Map(), weldedIndex = new Array(verts.length / 3);
      for (let i = 0; i < verts.length; i += 3) {
        const x = verts[i], y = verts[i + 1], z = verts[i + 2], key = [x, y, z].map(value => Math.round(value * 1e5)).join(":");
        let index = smoothPointIndex.get(key);
        if (index === undefined) {
          index = smoothVerts.length / 3; smoothPointIndex.set(key, index); smoothVerts.push(x, y, z);
        }
        weldedIndex[i / 3] = index;
      }
      const smoothIndices = indices.map(index => weldedIndex[index]);
      const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(smoothVerts, 3)); geo.setIndex(smoothIndices); geo.computeVertexNormals();
      material.side = THREE.DoubleSide;
      const mesh = new THREE.Mesh(geo, material); g.add(mesh); return mesh;
    };
    const gridSurface = (point, rows, cols, material) => {
      const verts = [], indices = [];
      for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) verts.push(...point(i / rows, j / cols));
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        const a = i * (cols + 1) + j, b = a + 1, d = (i + 1) * (cols + 1) + j, c = d + 1;
        indices.push(a, b, d, b, c, d);
      }
      const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3)); geo.setIndex(indices); geo.computeVertexNormals();
      material.side = THREE.DoubleSide; const mesh = new THREE.Mesh(geo, material); g.add(mesh); return mesh;
    };

    const windBottom = { z: -.99, w: .80 }, windTop = { z: -.49, w: .68 };
    const rearGlassBottom = { z: 1.105, w: .75 }, rearGlassTop = { z: .56, w: .65 };
    const sideWindows = [
      [[-.88, 1.105], [-.48, 1.425], [.14, 1.435], [.15, 1.095]],
      [[.22, 1.425], [.45, 1.405], [.67, 1.29], [.80, 1.095], [.22, 1.095]]
    ];
    const roofWindowZones = [
      [[-windBottom.w, windBottom.z], [windBottom.w, windBottom.z], [windTop.w, windTop.z], [-windTop.w, windTop.z]],
      [[-rearGlassBottom.w, rearGlassBottom.z], [rearGlassBottom.w, rearGlassBottom.z], [rearGlassTop.w, rearGlassTop.z], [-rearGlassTop.w, rearGlassTop.z]]
    ];
    const pointInPolygon = (x, y, points) => {
      let inside = false;
      for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const [xi, yi] = points[i], [xj, yj] = points[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    };
    const windowCutCell = (a, b, c, d, aroundControl) => {
      const x = (a.x + b.x + c.x + d.x) * .25, y = (a.y + b.y + c.y + d.y) * .25, z = (a.z + b.z + c.z + d.z) * .25;
      if (Math.abs(x) > .60 && sideWindows.some(poly => pointInPolygon(z, y, poly))) return true;
      const topSurface = aroundControl <= 5 || aroundControl >= 15;
      return topSurface && roofWindowZones.some(poly => pointInPolygon(x, z, poly));
    };

    // One loft carries the hood, fenders, rocker, quarters, and canopy through the
    // same station set. Only the lower sidewall strip is omitted at each wheel arch.
    const bodyStart = bodyProfile[0][0], bodyEnd = bodyProfile[bodyProfile.length - 1][0], bodyZSet = new Set();
    for (let z = bodyStart; z < bodyEnd;) {
      const nearGlazing = z >= -1.02 && z <= 1.12, step = nearGlazing ? .0125 : .025;
      bodyZSet.add(Number(z.toFixed(5))); z += step;
    }
    bodyZSet.add(bodyEnd);
    for (const z of [windBottom.z, windTop.z, rearGlassBottom.z, rearGlassTop.z, ...sideWindows.flatMap(points => points.map(([windowZ]) => windowZ))]) bodyZSet.add(Number(z.toFixed(5)));
    for (const wz of wheelPositions) for (let i = 0; i <= 48; i++) {
      const a = -Math.PI / 2 + Math.PI * i / 48;
      bodyZSet.add(Number((wz + Math.sin(a) * archRadius).toFixed(5)));
    }
    const bodyStations = [...bodyZSet].filter(z => z >= bodyStart && z <= bodyEnd).sort((a, b) => a - b);
    const bodyRings = bodyStations.map(z => sectionAt(z).map(([x, y]) => new THREE.Vector3(x, y, z)));
    const bodyVertices = [], bodyIndices = [], ringSize = bodyRings[0].length;
    for (const ring of bodyRings) for (const p of ring) bodyVertices.push(p.x, p.y, p.z);
    for (let r = 0; r < bodyRings.length - 1; r++) {
      const zMid = (bodyStations[r] + bodyStations[r + 1]) * .5;
      for (let j = 0; j < ringSize; j++) {
        const aroundControl = Math.floor(j / 4), inWheelOpening = wheelPositions.some(wz => Math.abs(zMid - wz) < archRadius);
        if (inWheelOpening && (aroundControl === 8 || aroundControl === 11)) continue;
        const a = r * ringSize + j, b = r * ringSize + (j + 1) % ringSize, c = (r + 1) * ringSize + (j + 1) % ringSize, d = (r + 1) * ringSize + j;
        const ringA = bodyRings[r], ringB = bodyRings[r + 1];
        if (windowCutCell(ringA[j], ringB[j], ringB[(j + 1) % ringSize], ringA[(j + 1) % ringSize], aroundControl)) continue;
        bodyIndices.push(a, d, b, b, d, c);
      }
    }
    for (let end = 0; end < 2; end++) {
      const ri = end ? bodyRings.length - 1 : 0, z = end ? bodyEnd : bodyStart, center = bodyVertices.length / 3;
      bodyVertices.push(0, (bodyRings[ri][0].y + bodyRings[ri][ringSize / 2].y) * .5, z);
      for (let j = 0; j < ringSize; j++) bodyIndices.push(center, ri * ringSize + (end ? (j + 1) % ringSize : j), ri * ringSize + (end ? j : (j + 1) % ringSize));
    }
    // Remove vertices belonging only to cut window and wheel-well cells before
    // computing normals; unreferenced points otherwise retain zero-length normals.
    const compactBodyVertices = [], compactBodyIndices = [], bodyIndexMap = new Map();
    for (const oldIndex of bodyIndices) {
      let newIndex = bodyIndexMap.get(oldIndex);
      if (newIndex === undefined) {
        newIndex = compactBodyVertices.length / 3; bodyIndexMap.set(oldIndex, newIndex);
        compactBodyVertices.push(bodyVertices[oldIndex * 3], bodyVertices[oldIndex * 3 + 1], bodyVertices[oldIndex * 3 + 2]);
      }
      compactBodyIndices.push(newIndex);
    }
    const bodyGeo = new THREE.BufferGeometry(); bodyGeo.setAttribute("position", new THREE.Float32BufferAttribute(compactBodyVertices, 3)); bodyGeo.setIndex(compactBodyIndices); bodyGeo.computeVertexNormals();
    // Average mirrored vertices so cut-cell triangulation cannot leave different
    // lighting normals on the left and right wheel arches or window openings.
    const shellPositions = bodyGeo.attributes.position, shellNormals = bodyGeo.attributes.normal, shellPointIndex = new Map();
    const shellPointKey = (x, y, z) => [x, y, z].map(value => Math.round(value * 1e5)).join(":");
    for (let i = 0; i < shellPositions.count; i++) shellPointIndex.set(shellPointKey(shellPositions.getX(i), shellPositions.getY(i), shellPositions.getZ(i)), i);
    for (let i = 0; i < shellPositions.count; i++) {
      const x = shellPositions.getX(i);
      if (x < -1e-6) continue;
      const y = shellPositions.getY(i), z = shellPositions.getZ(i), mirror = shellPointIndex.get(shellPointKey(-x, y, z));
      if (mirror === undefined || mirror < i) continue;
      const nx = (shellNormals.getX(i) - shellNormals.getX(mirror)) * .5;
      const ny = (shellNormals.getY(i) + shellNormals.getY(mirror)) * .5;
      const nz = (shellNormals.getZ(i) + shellNormals.getZ(mirror)) * .5, length = Math.hypot(nx, ny, nz) || 1;
      shellNormals.setXYZ(i, nx / length, ny / length, nz / length);
      shellNormals.setXYZ(mirror, -nx / length, ny / length, nz / length);
    }
    shellNormals.needsUpdate = true;
    paint.side = THREE.DoubleSide; const bodyMesh = new THREE.Mesh(bodyGeo, paint); bodyMesh.name = "C13 Veloce RS unified body and roof shell"; g.add(bodyMesh);

    // The shell is cut under each pane; tinted glazing then follows its exact loft surface.
    const glassPatch = (bottom, top) => {
      const point = (t, u) => {
        const z = bottom.z + (top.z - bottom.z) * t, w = bottom.w + (top.w - bottom.w) * t, x = (u * 2 - 1) * w;
        return [x, surfaceTopY(z, x) + .003, z];
      };
      gridSurface(point, 20, 24, glass);
      const edge = [];
      for (let j = 0; j <= 24; j++) edge.push(point(0, j / 24));
      for (let i = 1; i <= 20; i++) edge.push(point(i / 20, 1));
      for (let j = 23; j >= 0; j--) edge.push(point(1, j / 24));
      for (let i = 19; i > 0; i--) edge.push(point(i / 20, 0));
      tube(edge, .012, rubberTrim, true);
    };
    glassPatch(windBottom, windTop);
    glassPatch(rearGlassBottom, rearGlassTop);
    for (const side of [-1, 1]) for (const points of sideWindows) {
      mappedPoly(points, (z, y) => [side * cabinSideX(z, y, .003), y, z], rubberTrim, 6);
      const centerZ = points.reduce((sum, [z]) => sum + z, 0) / points.length, centerY = points.reduce((sum, [, y]) => sum + y, 0) / points.length;
      const inset = .03, inner = points.map(([z, y]) => [z + (centerZ - z) * inset, y + (centerY - y) * inset]);
      mappedPoly(inner, (z, y) => [side * cabinSideX(z, y, .007), y, z], glass, 6);
      tube(points.map(([z, y]) => [side * cabinSideX(z, y, .012), y, z]), .010, rubberTrim, true);
    }
    // A slim glazed rear-quarter panel and one neat divider complete the coupe window frame.
    for (const side of [-1, 1]) {
      tube([[side * cabinSideX(.185, 1.10, .012), 1.10, .185], [side * cabinSideX(.19, 1.27, .012), 1.27, .19], [side * cabinSideX(.18, 1.43, .012), 1.43, .18]], .009, rubberTrim);
    }

    // Restrained GT4 door seams, mounted clear of the shell to avoid coplanar flicker.
    const panelDark = new THREE.MeshStandardMaterial({ color: 0x25202c, metalness: .22, roughness: .43 });
    for (const side of [-1, 1]) {
      const door = [[-.69, .91], [-.55, .925], [.47, .91], [.77, .82], [.76, .50], [.55, .425], [-.47, .425], [-.65, .51]];
      tube(door.map(([z, y]) => [side * sideX(z, y, .006), y, z]), .0055, panelDark, true);
      const handleZ = .28, handleY = .86, handleX = sideX(handleZ, handleY, 0);
      // Thin, longitudinal handles sit on the door skin instead of floating off it.
      ellipsoid(.008, .012, .058, dark, side * (handleX + .004), handleY, handleZ);
      ellipsoid(.0025, .002, .036, brightMetal, side * (handleX + .010), handleY + .004, handleZ - .002);
      // Deep side extractor, mounted behind the front wheel, with three narrow internal ribs.
      const vent = [[-.91, .72], [-.82, .79], [-.51, .78], [-.54, .69], [-.85, .68]];
      mappedPoly(vent, (z, y) => [side * sideX(z, y, .006), y, z], dark, 5);
      for (let i = 0; i < 3; i++) {
        const z = -.80 + i * .075;
        tube([[side * sideX(z, .695, .012), .695, z], [side * sideX(z + .035, .752, .012), .752, z + .035]], .006, brightMetal);
      }
    }

    // The arch band closes the thin body-to-wheel cavity along the stamped opening.
    // Its radial path stays outside the tire radius and its inner edge stays behind
    // the tire's inner sidewall, leaving the opening itself clear.
    const archInside = new THREE.MeshStandardMaterial({ color: 0x20242a, metalness: .24, roughness: .46 });
    for (const side of [-1, 1]) for (const wz of wheelPositions) {
      const archLip = [];
      const innerX = wheelTrack - tireWidth * .5 - .04;
      gridSurface((t, u) => {
        const a = -Math.PI / 2 + Math.PI * t, z = wz + Math.sin(a) * archRadius, y = wheelRadius + .014 + Math.cos(a) * archRadius;
        const outerX = sideX(z, y), x = outerX * (1 - u) + innerX * u;
        if (u === 0) archLip.push([side * (outerX + .004), y, z]);
        return [side * x, y, z];
      }, 48, 4, archInside);
      tube(archLip, .004, paint, false, 96);
    }

    // Contoured carbon side skirts taper upward into the rear wheel spat.
    for (const side of [-1, 1]) {
      gridSurface((t, u) => {
        const z = -.99 + 1.98 * t, y = .35 + .09 * u + .012 * Math.sin(t * Math.PI), x = side * sideX(z, y, .005 + .004 * u);
        return [x, y, z];
      }, 30, 4, carbon);
      tube([[-.97, .39, -.97], [-.49, .37, -.49], [0, .37, 0], [.49, .38, .49], [.97, .39, .97]].map(([, y, z]) => [side * sideX(z, y, .008), y, z]), .012, rubberTrim);
    }

    // Front fascia: layered mesh grille, separated brake ducts, LED blades, and deep splitter.
    const noseZ = (x, y) => frontZAt(x, y);
    const frontPoly = (points, material, offset = -.008, cornerDivisions = 0) => mappedPoly(cornerDivisions ? smoothSection(points, true, cornerDivisions) : points, (x, y) => [x, y, noseZ(x, y) + offset], material, 5);
    const grilleOuter = [[-.385, .39], [-.35, .615], [-.29, .64], [.29, .64], [.35, .615], [.385, .39], [.30, .365], [-.30, .365]];
    const grilleCavity = [[-.337, .405], [-.308, .594], [-.265, .612], [.265, .612], [.308, .594], [.337, .405], [.28, .386], [-.28, .386]];
    frontPoly(grilleOuter, carbon, -.011, 3);
    frontPoly(grilleCavity, dark, -.003, 3);
    // A shallow inset with curved rails gives the central intake visible depth.
    const grilleBorder = smoothSection(grilleOuter, true, 3).map(([x, y]) => [x, y, noseZ(x, y) - .014]);
    tube(grilleBorder, .008, rubberTrim, true);
    for (let i = 0; i < 5; i++) {
      const y = .435 + i * .037, half = .285 + Math.max(0, y - .52) * .42;
      tube([[-half, y, noseZ(-half, y) - .006], [0, y - .004, noseZ(0, y - .004) - .006], [half, y, noseZ(half, y) - .006]], .004, grilleMetal);
    }
    for (let i = -3; i <= 3; i++) {
      const x = i * .065, abs = Math.abs(x), y0 = .405 + Math.max(0, abs - .28) * 2.6;
      tube([[x, y0, noseZ(x, y0) - .006], [x * .99, .59, noseZ(x * .99, .59) - .006]], .003, carbon);
    }
    for (const side of [-1, 1]) {
      const duct = [[.43, .425], [.76, .455], [.73, .655], [.50, .625]].map(([x, y]) => [side * x, y]);
      frontPoly([[.405, .405], [.795, .43], [.775, .685], [.475, .655]].map(([x, y]) => [side * x, y]), carbon, -.009, 3);
      frontPoly(duct, dark, -.003, 3);
      for (let i = 0; i < 2; i++) {
        const x = side * (.53 + i * .09), y = .48 + i * .055;
        tube([[x, y, noseZ(x, y) - .006], [x + side * .09, y - .012, noseZ(x + side * .09, y - .012) - .006]], .005, grilleMetal);
      }
      const headHousing = [[.47, .744], [.51, .804], [.63, .842], [.77, .827], [.855, .785], [.82, .735], [.62, .716]].map(([x, y]) => [side * x, y]);
      frontPoly(headHousing, rubberTrim, -.008, 3);
      const lensShape = [[.51, .757], [.55, .797], [.65, .825], [.765, .812], [.82, .782], [.785, .752], [.63, .738]].map(([x, y]) => [side * x, y]);
      frontPoly(lensShape, headlightLens, -.014, 3);
      const ledPath = [[.535, .77], [.62, .793], [.73, .795], [.787, .78]].map(([x, y]) => [side * x, y, noseZ(x, y) - .021]);
      tube(ledPath, .009, lamp);
      tube([[side * .42, .39, noseZ(.42, .39) - .012], [side * .54, .375, noseZ(.54, .375) - .012], [side * .64, .40, noseZ(.64, .40) - .012]], .014, carbon);
      // A small curved canard joins the splitter to each bumper corner.
      tube([[-1.94, .39], [-1.86, .39], [-1.78, .40]].map(([z, y]) => [side * sideX(z, y, .012), y, z]), .014, carbon);
    }
    const splitterShape = [[-1.12, -1.80], [-.97, -2.02], [-.63, -2.275], [.63, -2.275], [.97, -2.02], [1.12, -1.80], [.91, -1.765], [.61, -1.91], [-.61, -1.91], [-.91, -1.765]];
    const splitterGeo = new THREE.ExtrudeGeometry(addShape(smoothSection(splitterShape, true, 3)), { depth: .052, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .012, bevelThickness: .012 });
    splitterGeo.rotateX(Math.PI / 2);
    const splitter = new THREE.Mesh(splitterGeo, carbon); splitter.position.y = .365 + .052; g.add(splitter);
    for (const x of [-.86, -.58, -.29, 0, .29, .58, .86]) ellipsoid(.018, .007, .014, brightMetal, x, .407, x === 0 ? -2.235 : -2.03 + Math.abs(x) * .16);

    // Rear haunch graphics, swept LED housings, exhausts, and a finned diffuser.
    const rearZ = (x, y) => rearZAt(x, y);
    const rearPoly = (points, material, offset = .004, cornerDivisions = 0) => mappedPoly(cornerDivisions ? smoothSection(points, true, cornerDivisions) : points, (x, y) => [x, y, rearZ(x, y) + offset], material, 5);
    const rearValance = [[-.60, .455], [-.55, .55], [-.44, .58], [.44, .58], [.55, .55], [.60, .455], [.43, .445], [-.43, .445]];
    rearPoly(rearValance, carbon, .009, 3);
    for (const side of [-1, 1]) {
      const housing = [[.36, .64], [.47, .735], [.78, .755], [.91, .72], [.82, .665], [.53, .625]].map(([x, y]) => [side * x, y]);
      rearPoly(housing, rubberTrim, .003, 3);
      const lensShape = [[.40, .665], [.52, .715], [.77, .73], [.86, .715], [.76, .685], [.52, .65]].map(([x, y]) => [side * x, y]);
      rearPoly(lensShape, tailLamp, .010, 3);
      tube([[side * .47, .681, rearZ(.47, .681) + .016], [side * .64, .708, rearZ(.64, .708) + .016], [side * .81, .704, rearZ(.81, .704) + .016]], .007, tailStrip);
      const exhaustZ = rearZ(.71, .43) + .004;
      const exhaustOuter = new THREE.Mesh(new THREE.CylinderGeometry(.075, .081, .10, 28), brightMetal); exhaustOuter.rotation.x = Math.PI / 2; exhaustOuter.position.set(side * .71, .43, exhaustZ); g.add(exhaustOuter);
      const exhaustInner = new THREE.Mesh(new THREE.CylinderGeometry(.052, .058, .08, 24), dark); exhaustInner.rotation.x = Math.PI / 2; exhaustInner.position.set(side * .71, .43, exhaustZ + .002); g.add(exhaustInner);
      const reflector = new THREE.MeshStandardMaterial({ color: 0xff4939, emissive: 0x71130b, emissiveIntensity: .35 });
      ellipsoid(.075, .014, .008, reflector, side * .90, .58, rearZ(.9, .58) + .008);
    }
    const diffuser = new THREE.ExtrudeGeometry(addShape([[-.91, 1.89], [-.82, 2.24], [.82, 2.24], [.91, 1.89], [.70, 1.88], [.47, 2.14], [-.47, 2.14], [-.70, 1.88]]), { depth: .06, bevelEnabled: true, bevelSegments: 2, bevelSize: .018, bevelThickness: .012 });
    diffuser.rotateX(Math.PI / 2); const diffuserMesh = new THREE.Mesh(diffuser, carbon); diffuserMesh.position.y = .435; g.add(diffuserMesh);
    for (const x of [-.64, -.40, -.16, .16, .40, .64]) tube([[x, .335, 2.10], [x * .92, .305, 2.30]], .018, carbon);

    // Twin pedestal supports, a cambered foil, and deep end plates form the GT rear wing.
    const wingWidth = config.wingWidth || 1.82, wingHalfWidth = wingWidth * .5;
    for (const side of [-1, 1]) {
      const wingBaseZ = 1.66, wingBaseY = surfaceTopY(wingBaseZ, .56) + .024;
      tube([[side * .56, wingBaseY, wingBaseZ], [side * .67, 1.155, 1.87]], .026, carbon);
      const endPlate = [[1.60, 1.095], [1.66, 1.29], [2.10, 1.31], [2.13, 1.12], [1.92, 1.055]].map(([z, y]) => [z, y]);
      mappedPoly(endPlate, (z, y) => [side * wingHalfWidth, y, z], carbon, 6);
      tube(endPlate.map(([z, y]) => [side * (wingHalfWidth + .004), y, z]), .009, brightMetal, true);
    }
    const foilShape = addShape([[-.235, 0], [-.16, .055], [.11, .064], [.255, .018], [.19, -.033], [-.19, -.038]]);
    const foilGeo = new THREE.ExtrudeGeometry(foilShape, { depth: wingWidth, bevelEnabled: true, bevelSegments: 3, bevelSize: .012, bevelThickness: .012 });
    foilGeo.rotateY(Math.PI / 2); const foil = new THREE.Mesh(foilGeo, paint); foil.position.set(-wingHalfWidth, 1.19, 1.88); g.add(foil);
    tube([[-wingHalfWidth + .01, 1.205, 1.63], [wingHalfWidth - .01, 1.205, 1.63]], .014, carbon);

    // Active C13-only exterior liveries; each ribbon sits just above its own curved panel.
    const liveryWhite = new THREE.MeshStandardMaterial({ color: 0xf2f0ed, metalness: .20, roughness: .27 });
    const liveryRed = new THREE.MeshStandardMaterial({ color: 0xe43238, metalness: .24, roughness: .27 });
    const liveryBlue = new THREE.MeshStandardMaterial({ color: 0x34b7d2, metalness: .3, roughness: .24 });
    const longitudinalStripe = (x, width, z0, z1, topAt, material) => gridSurface((t, edge) => {
      const z = z0 + (z1 - z0) * t, xx = x + (edge - .5) * width;
      return [xx, topAt(z, xx) + .004, z];
    }, Math.max(8, Math.ceil(Math.abs(z1 - z0) * 24)), 2, material);
    const sideStripe = (side, z0, z1, y, width, material) => gridSurface((t, edge) => {
      const z = z0 + (z1 - z0) * t, yy = y + (edge - .5) * width;
      return [side * sideX(z, yy, .005), yy, z];
    }, 32, 2, material);
    if (options.decal === "racing") {
      for (const x of [-.15, .15]) {
        longitudinalStripe(x, .064, -2.10, -.99, bodyTopY, liveryWhite);
        longitudinalStripe(x, .064, -.45, .27, cabinTopY, liveryWhite);
        longitudinalStripe(x, .064, 1.32, 2.02, bodyTopY, liveryWhite);
      }
      for (const side of [-1, 1]) sideStripe(side, -.98, 1.67, .75, .034, liveryWhite);
    } else if (options.decal === "gt4") {
      for (const side of [-1, 1]) {
        sideStripe(side, -.96, 1.72, .57, .085, liveryRed);
        sideStripe(side, -.88, 1.68, .635, .025, liveryWhite);
      }
      for (const x of [-.17, .17]) longitudinalStripe(x, .045, -2.08, -.99, bodyTopY, liveryRed);
    } else if (options.decal === "tricolour") {
      for (const side of [-1, 1]) {
        sideStripe(side, -1.03, 1.75, .67, .04, liveryBlue);
        sideStripe(side, -1.00, 1.73, .715, .04, liveryWhite);
        sideStripe(side, -.97, 1.70, .76, .04, liveryRed);
      }
      for (const x of [-.23, 0, .23]) longitudinalStripe(x, .036, -2.10, -.99, bodyTopY, x < 0 ? liveryBlue : x > 0 ? liveryRed : liveryWhite);
    }

    // Mirrors are complete mirrored 3D parts with style-specific shells and visible glass faces.
    const mirrorStyle = options.mirror || "sport";
    const mirrorShape = mirrorStyle === "aero" ? [.045, .039, .105] : mirrorStyle === "gt" ? [.064, .053, .135] : [.055, .046, .12];
    for (const side of [-1, 1]) {
      const z = -.54, y = 1.205, mountX = cabinSideX(z, y, .004), reach = mirrorStyle === "gt" ? .19 : mirrorStyle === "aero" ? .15 : .17;
      tube([[side * mountX, y - .055, z + .105], [side * (mountX + reach * .64), y + .005, z + .045], [side * (mountX + reach), y + .035, z - .035]], mirrorStyle === "gt" ? .017 : .014, mirrorStyle === "aero" ? carbon : rubberTrim);
      const housing = ellipsoid(mirrorShape[0], mirrorShape[1], mirrorShape[2], mirrorStyle === "aero" ? carbon : paint, side * (mountX + reach), y + .055, z - .04);
      housing.rotation.y = side * (mirrorStyle === "aero" ? -.16 : mirrorStyle === "gt" ? .10 : .035);
      const glassFace = [[z - .10, y + .045], [z - .065, y + .095], [z + .035, y + .09], [z + .07, y + .04], [z - .025, y + .018]];
      mappedPoly(glassFace, (zz, yy) => [side * (mountX + reach + mirrorShape[0] * .99), yy, zz], mirrorGlass, 4);
    }

    // Real cylindrical tires and multi-spoke rims retain the game's steering/spin contract.
    window.C13VehicleSystem.WheelSystem.build(THREE, g, {
      positionsZ: wheelPositions, radius: wheelRadius, width: tireWidth, profile: tireProfile,
      style: options.wheelStyle || config.wheelStyle || "split5",
      rimColor: options.wheelColor === "body" ? (options.color ?? baseColor) : (options.wheelColor ?? config.wheelColor ?? 0x343a40),
      brakeColor: options.brakeColor ?? config.brakeColor ?? 0xd52e3b, tire: tread,
      track: wheelTrack, envMap: environment.envMap || null, renderer: environment.renderer
    });
    // The detailed body is static while the wheel groups animate. Merge the static
    // shell, glazing, lamps and aero by material so the extra detail stays inexpensive.
    const batchStaticMeshes = () => {
      const buckets = new Map(), sourceMeshes = g.children.filter(child => child.isMesh && child.geometry && child.material && !Array.isArray(child.material));
      for (const mesh of sourceMeshes) {
        if (!buckets.has(mesh.material)) buckets.set(mesh.material, []);
        buckets.get(mesh.material).push(mesh);
      }
      let mergedCount = 0;
      for (const [material, meshes] of buckets) {
        if (meshes.length < 2) continue;
        const chunks = [], attributes = new Set(["position", "normal", "uv"]);
        for (const mesh of meshes) {
          mesh.updateMatrix();
          let geo = mesh.geometry.clone();
          if (!geo.attributes.normal) geo.computeVertexNormals();
          geo.applyMatrix4(mesh.matrix);
          const flat = geo.index ? geo.toNonIndexed() : geo;
          if (flat !== geo) geo.dispose();
          chunks.push(flat);
          Object.keys(flat.attributes).forEach(name => attributes.add(name));
        }
        const merged = new THREE.BufferGeometry();
        for (const name of attributes) {
          const itemSize = chunks.find(geo => geo.attributes[name])?.attributes[name].itemSize;
          if (!itemSize) continue;
          const count = chunks.reduce((total, geo) => total + geo.attributes.position.count, 0), values = new Float32Array(count * itemSize);
          let offset = 0;
          for (const geo of chunks) {
            const attr = geo.attributes[name];
            const length = geo.attributes.position.count * itemSize;
            if (attr) values.set(attr.array, offset);
            offset += length;
          }
          merged.setAttribute(name, new THREE.BufferAttribute(values, itemSize));
        }
        merged.computeBoundingSphere();
        const combined = new THREE.Mesh(merged, material);
        combined.name = "C13 Veloce RS static " + (material.name || material.type || "surface");
        combined.castShadow = meshes.some(mesh => mesh.castShadow);
        combined.receiveShadow = meshes.some(mesh => mesh.receiveShadow);
        g.add(combined); mergedCount += meshes.length - 1;
        for (const mesh of meshes) { g.remove(mesh); mesh.geometry.dispose(); }
        chunks.forEach(geo => geo.dispose());
      }
      g.userData.staticMeshesMerged = mergedCount;
    };
    batchStaticMeshes();
    g.userData.wheels = (g.userData.wheels || []).map(wheel => { wheels.push(wheel); return wheel; });
    window.__reviewCar = g;
    return g;
  }
  return { build };
})();
