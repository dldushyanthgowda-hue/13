/*
 * C13 vehicle visuals.  The gameplay car remains a THREE.Group with the
 * userData.wheels contract; this layer can supply a cached glTF visual while
 * leaving the procedural model as an immediate, reliable fallback.
 */
window.C13VehicleSystem = (() => {
  const rimGeometries = new Map();
  const tireGeometries = new Map();
  const materialCache = new Map();
  let treadTexture = null;

  // Vehicle footprints use the same local forward axis as the car meshes: -Z.
  // A short swept test keeps fast cars from skipping through a shape between frames.
  function collisionAxes(angle) {
    return { forward: [Math.sin(angle), -Math.cos(angle)], side: [Math.cos(angle), Math.sin(angle)] };
  }
  function boxIntersects(a, b, tolerance = .008) {
    const dx = b.x - a.x, dz = b.z - a.z, aa = collisionAxes(a.angle), ba = collisionAxes(b.angle);
    for (const axis of [aa.forward, aa.side, ba.forward, ba.side]) {
      const separation = Math.abs(dx * axis[0] + dz * axis[1]);
      const ra = a.halfLength * Math.abs(aa.forward[0] * axis[0] + aa.forward[1] * axis[1]) + a.halfWidth * Math.abs(aa.side[0] * axis[0] + aa.side[1] * axis[1]);
      const rb = b.halfLength * Math.abs(ba.forward[0] * axis[0] + ba.forward[1] * axis[1]) + b.halfWidth * Math.abs(ba.side[0] * axis[0] + ba.side[1] * axis[1]);
      if (separation > ra + rb + tolerance) return false;
    }
    return true;
  }
  function circleIntersectsBox(box, circle, tolerance = .008) {
    const axes = collisionAxes(box.angle), dx = circle.x - box.x, dz = circle.z - box.z;
    const side = dx * axes.side[0] + dz * axes.side[1], forward = dx * axes.forward[0] + dz * axes.forward[1];
    const nearestSide = Math.max(-box.halfWidth, Math.min(box.halfWidth, side));
    const nearestForward = Math.max(-box.halfLength, Math.min(box.halfLength, forward));
    const ds = side - nearestSide, df = forward - nearestForward, radius = circle.radius + tolerance;
    return ds * ds + df * df <= radius * radius;
  }
  function poseAt(a, b, t) {
    const turn = Math.atan2(Math.sin(b.angle - a.angle), Math.cos(b.angle - a.angle));
    return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, angle: a.angle + turn * t, halfLength: a.halfLength, halfWidth: a.halfWidth };
  }
  function firstSweptHit(test, travel) {
    const steps = Math.max(1, Math.ceil(travel / .18));
    let previous = 0;
    if (test(0)) return 0;
    for (let i = 1; i <= steps; i++) {
      const current = i / steps;
      if (!test(current)) { previous = current; continue; }
      let low = previous, high = current;
      for (let n = 0; n < 14; n++) { const mid = (low + high) * .5; if (test(mid)) high = mid; else low = mid; }
      return high;
    }
    return null;
  }
  function sweptBoxes(a0, a1, b0, b1) {
    const radiusA = Math.hypot(a0.halfLength, a0.halfWidth), radiusB = Math.hypot(b0.halfLength, b0.halfWidth);
    const travel = Math.hypot(a1.x - a0.x, a1.z - a0.z) + Math.hypot(b1.x - b0.x, b1.z - b0.z)
      + radiusA * Math.abs(Math.atan2(Math.sin(a1.angle - a0.angle), Math.cos(a1.angle - a0.angle)))
      + radiusB * Math.abs(Math.atan2(Math.sin(b1.angle - b0.angle), Math.cos(b1.angle - b0.angle)));
    return firstSweptHit(t => boxIntersects(poseAt(a0, a1, t), poseAt(b0, b1, t)), travel);
  }
  function sweptCircle(box0, box1, circle) {
    const radius = Math.hypot(box0.halfLength, box0.halfWidth);
    const travel = Math.hypot(box1.x - box0.x, box1.z - box0.z)
      + radius * Math.abs(Math.atan2(Math.sin(box1.angle - box0.angle), Math.cos(box1.angle - box0.angle)));
    return firstSweptHit(t => circleIntersectsBox(poseAt(box0, box1, t), circle), travel);
  }
  function contactApproach(a0, a1, b0, b1, t) {
    const a = poseAt(a0, a1, t), b = poseAt(b0, b1, t);
    let dx = b.x - a.x, dz = b.z - a.z, length = Math.hypot(dx, dz);
    if (length < 1e-5) {
      dx = (b1.x - b0.x) - (a1.x - a0.x);
      dz = (b1.z - b0.z) - (a1.z - a0.z);
      length = Math.hypot(dx, dz);
    }
    if (length < 1e-5) return { approachA: 0, approachB: 0, closing: 0 };
    const nx = dx / length, nz = dz / length;
    const ax = a1.x - a0.x, az = a1.z - a0.z, bx = b1.x - b0.x, bz = b1.z - b0.z;
    return {
      approachA: Math.max(0, ax * nx + az * nz),
      approachB: Math.max(0, -(bx * nx + bz * nz)),
      closing: (ax - bx) * nx + (az - bz) * nz
    };
  }
  function resolvePairAtFirstContact(a0, a1, b0, b1) {
    const t = sweptBoxes(a0, a1, b0, b1);
    if (t === null) return null;
    const approach = contactApproach(a0, a1, b0, b1, t);
    if (t === 0 && approach.closing <= .01) return null;
    const turnA = Math.abs(Math.atan2(Math.sin(a1.angle - a0.angle), Math.cos(a1.angle - a0.angle)));
    const turnB = Math.abs(Math.atan2(Math.sin(b1.angle - b0.angle), Math.cos(b1.angle - b0.angle)));
    const travel = Math.hypot((b1.x - b0.x) - (a1.x - a0.x), (b1.z - b0.z) - (a1.z - a0.z))
      + Math.hypot(a0.halfLength, a0.halfWidth) * turnA
      + Math.hypot(b0.halfLength, b0.halfWidth) * turnB;
    const safeT = Math.max(0, t - Math.min(t, .018 / Math.max(travel, .018)));
    return { t, safeT, a: poseAt(a0, a1, safeT), b: poseAt(b0, b1, safeT), approach };
  }

  const WHEEL_DESIGNS = {
    five: { label: "5 spoke", count: 5, width: .105, mode: "single" },
    split5: { label: "Split 5", count: 5, width: .055, mode: "split" },
    y: { label: "Y spoke", count: 5, width: .072, mode: "y" },
    ten: { label: "10 spoke", count: 10, width: .052, mode: "single" },
    multi: { label: "Multi spoke", count: 20, width: .034, mode: "single" },
    turbine: { label: "Turbine", count: 10, width: .082, mode: "turbine" },
    forgedY: { label: "Forged Y", count: 7, width: .09, mode: "y" },
    offroad: { label: "Trail 8", count: 8, width: .108, mode: "offroad" }
  };

  function getTreadTexture(THREE, renderer) {
    if (treadTexture) return treadTexture;
    const canvas = document.createElement("canvas");
    canvas.width = 512; canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#111416"; ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = "#282d30"; ctx.lineWidth = 7;
    for (let x = -32; x < 544; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 52); ctx.lineTo(x + 22, 102); ctx.lineTo(x, 152);
      ctx.moveTo(x + 20, 52); ctx.lineTo(x - 2, 102); ctx.lineTo(x + 20, 152); ctx.stroke();
    }
    ctx.strokeStyle = "#080a0b"; ctx.lineWidth = 3;
    for (let y = 58; y <= 146; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
    treadTexture = new THREE.CanvasTexture(canvas);
    treadTexture.wrapS = THREE.RepeatWrapping; treadTexture.wrapT = THREE.ClampToEdgeWrapping;
    treadTexture.encoding = THREE.sRGBEncoding; treadTexture.anisotropy = renderer?.capabilities?.getMaxAnisotropy?.() || 1;
    return treadTexture;
  }

  function cachedMaterial(key, factory) {
    if (!materialCache.has(key)) materialCache.set(key, factory());
    return materialCache.get(key);
  }

  function disposeVehicleResources(root, sharedGeometries, disposeGeometries = true) {
    const sharedMaterials = new Set(materialCache.values()), geometries = new Set(), materials = new Set();
    root.traverse(node => {
      if (!node.isMesh) return;
      if (disposeGeometries && node.geometry && !sharedGeometries.has(node.geometry) && !node.userData.sharedVehicleGeometry) geometries.add(node.geometry);
      for (const material of (Array.isArray(node.material) ? node.material : [node.material])) {
        if (material && !sharedMaterials.has(material)) materials.add(material);
      }
    });
    geometries.forEach(geometry => geometry.dispose());
    materials.forEach(material => material.dispose());
  }

  function sharedWheelGeometries() {
    const shared = new Set(tireGeometries.values());
    for (const rim of rimGeometries.values()) for (const spoke of rim.spokes) shared.add(spoke.geometry);
    return shared;
  }

  function wheelGeometry(THREE, designId, radius, rimRadius, width) {
    const cacheKey = [designId, radius.toFixed(3), rimRadius.toFixed(3), width.toFixed(3)].join(":");
    if (rimGeometries.has(cacheKey)) return rimGeometries.get(cacheKey);
    const design = WHEEL_DESIGNS[designId] || WHEEL_DESIGNS.five;
    const geometries = [];
    const radialPoint = (r, a, sideOffset = 0) => [Math.cos(a) * r - Math.sin(a) * sideOffset, Math.sin(a) * r + Math.cos(a) * sideOffset];
    const barShape = (a0, a1, r0, r1, w0, w1) => {
      const p0 = radialPoint(r0, a0), p1 = radialPoint(r1, a1);
      const n0 = [-Math.sin(a0), Math.cos(a0)], n1 = [-Math.sin(a1), Math.cos(a1)];
      const s = new THREE.Shape();
      s.moveTo(p0[0] + n0[0] * w0 / 2, p0[1] + n0[1] * w0 / 2);
      s.lineTo(p1[0] + n1[0] * w1 / 2, p1[1] + n1[1] * w1 / 2);
      s.lineTo(p1[0] - n1[0] * w1 / 2, p1[1] - n1[1] * w1 / 2);
      s.lineTo(p0[0] - n0[0] * w0 / 2, p0[1] - n0[1] * w0 / 2);
      s.closePath(); return s;
    };
    const addSpoke = (a0, a1, r0, r1, w0, w1) => {
      const shape = barShape(a0, a1, r0, r1, w0, w1);
      const geo = new THREE.ExtrudeGeometry(shape, { depth: .038, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .006, bevelThickness: .006 });
      geometries.push(geo);
    };
    for (let i = 0; i < design.count; i++) {
      const angle = i * Math.PI * 2 / design.count + Math.PI / 2;
      const lean = design.mode === "turbine" ? .22 : design.mode === "offroad" ? -.025 : .045;
      if (design.mode === "split") {
        for (const split of [-1, 1]) addSpoke(angle + split * .055, angle + lean + split * .115, rimRadius * .24, rimRadius * .92, radius * design.width * .54, radius * design.width * .32);
      } else if (design.mode === "y") {
        addSpoke(angle, angle + lean, rimRadius * .20, rimRadius * .52, radius * design.width * .92, radius * design.width * .70);
        for (const branch of [-1, 1]) addSpoke(angle + lean, angle + lean + branch * .14, rimRadius * .47, rimRadius * .92, radius * design.width * .52, radius * design.width * .40);
      } else if (design.mode === "turbine") {
        addSpoke(angle, angle + lean, rimRadius * .26, rimRadius * .91, radius * design.width * .7, radius * design.width);
      } else {
        const factor = design.mode === "offroad" ? 1.18 : 1;
        addSpoke(angle, angle + lean, rimRadius * .20, rimRadius * .92, radius * design.width * factor, radius * design.width * factor * .78);
      }
    }
    const built = geometries.map((geo, index) => {
      for (const side of [-1, 1]) {
        const oriented = geo.clone(); oriented.rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2);
        const wrapper = { geometry: oriented, side, index };
        if (!wheelGeometryCacheParts.has(cacheKey)) wheelGeometryCacheParts.set(cacheKey, []);
        wheelGeometryCacheParts.get(cacheKey).push(wrapper);
      }
      return geo;
    });
    rimGeometries.set(cacheKey, { cacheKey, spokes: wheelGeometryCacheParts.get(cacheKey), radius, rimRadius, width, designId });
    return rimGeometries.get(cacheKey);
  }
  const wheelGeometryCacheParts = new Map();

  function tireGeometry(THREE, radius, width, rimRadius) {
    const key = [radius.toFixed(3), width.toFixed(3), rimRadius.toFixed(3)].join(":");
    if (tireGeometries.has(key)) return tireGeometries.get(key);
    const points = [
      new THREE.Vector2(rimRadius * .92, -width * .48), new THREE.Vector2(radius * .80, -width * .50),
      new THREE.Vector2(radius * .93, -width * .43), new THREE.Vector2(radius * .985, -width * .31),
      new THREE.Vector2(radius, -width * .13), new THREE.Vector2(radius, width * .13),
      new THREE.Vector2(radius * .985, width * .31), new THREE.Vector2(radius * .93, width * .43),
      new THREE.Vector2(radius * .80, width * .50), new THREE.Vector2(rimRadius * .92, width * .48)
    ];
    const geo = new THREE.LatheGeometry(points, 64); geo.rotateZ(Math.PI / 2);
    tireGeometries.set(key, geo); return geo;
  }

  function buildWheels(THREE, parent, options) {
    const radius = options.radius, width = options.width, style = options.style || "five";
    const sidewall = Math.max(.105, Math.min(.34, options.profile || .26));
    const rimRadius = Math.max(radius * .56, radius - sidewall);
    const faceX = width * .415;
    const metalness = style === "offroad" ? .58 : .68;
    const rimMat = cachedMaterial("rim:" + options.rimColor + ":" + style, () => new THREE.MeshStandardMaterial({ color: options.rimColor ?? 0xb8c3ce, metalness, roughness: style === "offroad" ? .34 : .25, envMap: options.envMap || null, envMapIntensity: .34 }));
    const darkMat = cachedMaterial("wheel-dark", () => new THREE.MeshStandardMaterial({ color: 0x12161a, metalness: .38, roughness: .38 }));
    const tireMat = cachedMaterial("tire:" + options.tire + ":" + radius.toFixed(3) + ":" + width.toFixed(3), () => new THREE.MeshStandardMaterial({ color: 0x17191b, map: options.tire === "slick" ? null : getTreadTexture(THREE, options.renderer), roughness: .91, metalness: .01 }));
    const discMat = cachedMaterial("disc:" + (options.brakeColor || 0x777f86), () => new THREE.MeshStandardMaterial({ color: 0x666d72, metalness: .82, roughness: .30 }));
    const caliperMat = cachedMaterial("caliper:" + (options.brakeColor || 0xd23b39), () => new THREE.MeshStandardMaterial({ color: options.brakeColor || 0xd23b39, metalness: .30, roughness: .38 }));
    const tireGeo = tireGeometry(THREE, radius, width, rimRadius), rimParts = wheelGeometry(THREE, style, radius, rimRadius, width);
    parent.userData.wheels = [];
    for (const z of options.positionsZ) for (const side of [-1, 1]) {
      const steering = new THREE.Group(); steering.position.set(side * options.track, radius, z); parent.add(steering);
      const spin = new THREE.Group(); steering.add(spin);
      parent.userData.wheels.push({ steering, spin, front: z < 0, radius });
      spin.add(new THREE.Mesh(tireGeo, tireMat));
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(rimRadius * .91, rimRadius * .91, width * .54, 48), darkMat);
      barrel.rotation.z = Math.PI / 2; spin.add(barrel);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(rimRadius * .84, rimRadius * .84, .026, 48), discMat);
      disc.rotation.z = Math.PI / 2; spin.add(disc);
      for (const part of rimParts.spokes) {
        const spoke = new THREE.Mesh(part.geometry, rimMat);
        spoke.position.x = part.side * (faceX - .019); spin.add(spoke);
      }
      for (const rimSide of [-1, 1]) {
        const lip = new THREE.Mesh(new THREE.TorusGeometry(rimRadius * .93, radius * .022, 8, 48), rimMat);
        lip.rotation.y = Math.PI / 2; lip.position.x = rimSide * faceX; spin.add(lip);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(radius * .13, radius * .13, .048, 24), rimMat);
        cap.rotation.z = Math.PI / 2; cap.position.x = rimSide * (faceX + .018); spin.add(cap);
        if (style === "offroad") {
          for (let i = 0; i < 16; i++) {
            const a = i * Math.PI * 2 / 16, bolt = new THREE.Mesh(new THREE.SphereGeometry(radius * .022, 8, 6), rimMat);
            bolt.position.set(rimSide * (faceX + .006), Math.sin(a) * rimRadius * .84, Math.cos(a) * rimRadius * .84); spin.add(bolt);
          }
        } else {
          for (let i = 0; i < 5; i++) {
            const a = i * Math.PI * 2 / 5, nut = new THREE.Mesh(new THREE.CylinderGeometry(radius * .022, radius * .022, .014, 8), darkMat);
            nut.rotation.z = Math.PI / 2; nut.position.set(rimSide * (faceX + .023), Math.sin(a) * radius * .18, Math.cos(a) * radius * .18); spin.add(nut);
          }
        }
        const caliper = new THREE.Mesh(new THREE.BoxGeometry(.075, radius * .25, radius * .16), caliperMat);
        caliper.position.set(rimSide * (faceX * .70), -radius * .13, rimRadius * .58); spin.add(caliper);
      }
      if (options.tire === "whitewall") {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * .82, .018, 6, 40), cachedMaterial("whitewall", () => new THREE.MeshStandardMaterial({ color: 0xe2e1d9, roughness: .72 })));
        ring.rotation.y = Math.PI / 2; ring.position.x = width * .475; spin.add(ring);
      }
    }
    return parent.userData.wheels;
  }

  class VehicleModelLoader {
    constructor(THREE) { this.THREE = THREE; this.cache = new Map(); this.loader = THREE.GLTFLoader ? new THREE.GLTFLoader() : null; }
    load(url) {
      if (!this.loader) return Promise.reject(new Error("GLTFLoader is unavailable"));
      if (!this.cache.has(url)) this.cache.set(url, new Promise((resolve, reject) => this.loader.load(url, resolve, undefined, reject)).catch(error => { this.cache.delete(url); throw error; }));
      return this.cache.get(url);
    }
    cloneForVehicle(descriptor, config, appearance) {
      return this.load(descriptor.url).then(gltf => {
        const root = gltf.scene.clone(true), THREE = this.THREE;
        if (descriptor.rotationY) root.rotation.y = descriptor.rotationY;
        root.updateMatrixWorld(true);
        const bounds = new THREE.Box3().setFromObject(root), size = bounds.getSize(new THREE.Vector3());
        const target = descriptor.targetSize || [2.0, 1.55, 4.5];
        const scale = Math.min(target[0] / Math.max(size.x, .001), target[1] / Math.max(size.y, .001), target[2] / Math.max(size.z, .001));
        root.scale.multiplyScalar(scale); root.updateMatrixWorld(true);
        const normalizedBounds = new THREE.Box3().setFromObject(root), center = normalizedBounds.getCenter(new THREE.Vector3());
        root.position.x -= center.x; root.position.z -= center.z; root.position.y -= normalizedBounds.min.y;
        const finish = appearance.paintFinish || config.paintFinish || "metallic";
        root.traverse(node => {
          if (!node.isMesh || !node.material) return;
          // glTF clones share immutable geometry with the cached source scene.
          node.userData.sharedVehicleGeometry = true;
          const apply = source => {
            const material = source.clone(), name = (source.name || node.name || "").toLowerCase();
            if (/paint|body|panel|shell|exterior/.test(name) && material.color) {
              material.color.set(appearance.color ?? config.c); material.metalness = finish === "matte" ? .08 : finish === "gloss" ? .28 : .62;
              material.roughness = finish === "matte" ? .5 : finish === "gloss" ? .16 : finish === "pearl" ? .2 : .25;
              if ("clearcoat" in material) material.clearcoat = finish === "matte" ? .08 : 1;
            }
            if (/glass|window|windshield/.test(name)) { material.transparent = true; material.opacity = appearance.glassTint ?? .82; material.depthWrite = false; }
            return material;
          };
          node.material = Array.isArray(node.material) ? node.material.map(apply) : apply(node.material);
        });
        const wheels = [];
        (descriptor.wheels || []).forEach(def => {
          const node = root.getObjectByName(def.node); if (!node || !node.parent) return;
          const parent = node.parent, steering = new THREE.Group();
          steering.position.copy(node.position); steering.quaternion.copy(node.quaternion); steering.scale.copy(node.scale); parent.add(steering);
          const spin = new THREE.Group(); steering.add(spin); spin.add(node);
          node.position.set(0, 0, 0); node.quaternion.identity(); node.scale.set(1, 1, 1);
          wheels.push({ steering, spin, front: !!def.front, radius: def.radius || config.wheelRadius || .38 });
        });
        return { root, wheels };
      });
    }
  }

  function createVehicleAdapter(THREE, loader, config, appearance, fallbackFactory) {
    const adapter = new THREE.Group(), fallback = fallbackFactory();
    adapter.add(fallback); adapter.userData.wheels = fallback.userData.wheels || [];
    adapter.userData.visual = fallback; adapter.userData.assetState = config.asset ? "loading" : "fallback";
    if (config.asset) loader.cloneForVehicle(config.asset, config, appearance).then(({ root, wheels }) => {
      if (adapter.userData.disposed) { disposeVehicleResources(root, sharedWheelGeometries(), false); return; }
      fallback.visible = false; adapter.add(root); adapter.userData.visual = root;
      if (wheels.length) adapter.userData.wheels = wheels;
      adapter.userData.assetState = "loaded";
    }).catch(error => {
      adapter.userData.assetState = "fallback-error";
      console.warn("Vehicle model unavailable; using the procedural vehicle:", error);
    });
    return adapter;
  }

  function disposeVehicle(adapter, sharedGeometryList = []) {
    if (!adapter?.userData || adapter.userData.disposed) return;
    adapter.userData.disposed = true;
    const sharedGeometries = new Set(sharedGeometryList);
    for (const geometry of sharedWheelGeometries()) sharedGeometries.add(geometry);
    disposeVehicleResources(adapter, sharedGeometries);
  }
  return { WHEEL_DESIGNS, Collision: { axes: collisionAxes, boxIntersects, circleIntersectsBox, poseAt, sweptBoxes, sweptCircle, contactApproach, resolvePairAtFirstContact }, WheelSystem: { build: buildWheels }, VehicleModelLoader, createVehicleAdapter, disposeVehicle };
})();
