/* Detailed cruise liner and passenger launch builder for live sea voyages and island terminals.
 * Local axes: bow faces -Z, stern faces +Z, port is -X, starboard is +X, waterline is y = 0.
 */
(() => {
  "use strict";

  function buildLoftedHull(T, length, beam, draft, freeboard, color, stations, yProfile) {
    const vertices = [], indices = [];
    const ringCount = yProfile.length;
    for (const [f, widthScale, bowLift] of stations) {
      for (const [xScale, yBase] of yProfile) {
        const y = yBase < 0 ? yBase * draft : yBase * freeboard + (bowLift || 0);
        vertices.push(xScale * beam * 0.5 * widthScale, y, f * length);
      }
    }
    for (let r = 0; r < stations.length - 1; r++) {
      for (let j = 0; j < ringCount; j++) {
        const next = (j + 1) % ringCount;
        const a = r * ringCount + j;
        const b = r * ringCount + next;
        indices.push(a, b, a + ringCount, b, b + ringCount, a + ringCount);
      }
    }
    // Cap stern and bow ends
    const last = (stations.length - 1) * ringCount;
    for (let i = 1; i < ringCount - 1; i++) {
      indices.push(0, i + 1, i);
      indices.push(last, last + i, last + i + 1);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new T.Mesh(geo, new T.MeshStandardMaterial({
      color, roughness: 0.52, metalness: 0.14, side: T.DoubleSide
    }));
  }

  function createCruiseShip(T, options = {}) {
    const isLaunch = options.kind === "launch";
    const scale = options.scale ?? 1;
    const accentColor = options.accent ?? 0xdf782f;
    const hullColor = options.hullColor ?? 0x16344a;
    const shipName = options.name || (isLaunch ? "Naral Express" : "Konkan Star");

    const root = new T.Group();
    root.name = shipName;
    root.scale.setScalar(scale);

    const motion = new T.Group();
    root.add(motion);

    const geometries = [];
    const materials = [];
    const trackGeo = g => { geometries.push(g); return g; };
    const trackMat = m => { materials.push(m); return m; };

    const std = (color, roughness = 0.6, metalness = 0.08, extra = {}) =>
      trackMat(new T.MeshStandardMaterial({ color, roughness, metalness, ...extra }));

    const ivory = std(0xf2efe6, 0.55, 0.05);
    const warmWhite = std(0xe5dfd1, 0.62, 0.04);
    const navy = std(hullColor, 0.45, 0.18);
    const antiFoul = std(0x9b2c2c, 0.68, 0.08);
    const accent = std(accentColor, 0.46, 0.14);
    const gold = std(0xe2b755, 0.35, 0.58);
    const teak = std(0xa87c52, 0.82, 0.02);
    const glass = std(0x1f455c, 0.14, 0.62, { emissive: 0x0c2233, emissiveIntensity: 0.28 });
    const bridgeGlass = std(0x132b3a, 0.12, 0.72, { emissive: 0x16415c, emissiveIntensity: 0.35 });
    const poolWater = std(0x28b8c9, 0.16, 0.12, { emissive: 0x0e6e7d, emissiveIntensity: 0.32 });
    const lifeboatMat = std(0xf06d24, 0.44, 0.06);
    const metalMat = std(0xc8cfd4, 0.36, 0.68);
    const darkMetal = std(0x262e35, 0.52, 0.48);
    const foamMat = trackMat(new T.MeshBasicMaterial({
      color: 0xf4fbff, transparent: true, opacity: 0.58, depthWrite: false, side: T.DoubleSide
    }));
    const softFoamMat = trackMat(new T.MeshBasicMaterial({
      color: 0xd9f3fc, transparent: true, opacity: 0.34, depthWrite: false, side: T.DoubleSide
    }));
    const glowWhite = trackMat(new T.MeshBasicMaterial({ color: 0xfff5d4 }));
    const glowRed = trackMat(new T.MeshBasicMaterial({ color: 0xff3b30 }));
    const glowGreen = trackMat(new T.MeshBasicMaterial({ color: 0x34c759 }));
    const windowGlow = trackMat(new T.MeshBasicMaterial({ color: 0xffe4a8, transparent: true, opacity: 0.0 }));

    const cube = trackGeo(new T.BoxGeometry(1, 1, 1));
    const cyl = trackGeo(new T.CylinderGeometry(1, 1, 1, 14));
    const sphere = trackGeo(new T.SphereGeometry(1, 14, 10));

    function box(w, h, d, mat, x, y, z, parent = motion) {
      const m = new T.Mesh(cube, mat);
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    }

    let length, beam, freeboard, draft, radar, smokePuffs = [], wakeRibbons = [], bowSprays = [];
    let cameraViews;

    if (isLaunch) {
      length = 24;
      beam = 5.6;
      draft = 1.1;
      freeboard = 1.9;

      // Sleek fast passenger launch hull
      const stations = [
        [-0.50, 0.06, 0.45], [-0.38, 0.62, 0.25], [-0.20, 0.96, 0.08],
        [0.18, 1.0, 0.0], [0.40, 0.88, 0.0], [0.50, 0.72, 0.0]
      ];
      const profile = [[-0.65, -1], [-0.95, 0.05], [-1.0, 0.45], [-0.92, 1], [0.92, 1], [1.0, 0.45], [0.95, 0.05], [0.65, -1]];
      const hull = buildLoftedHull(T, length, beam, draft, freeboard, hullColor, stations, profile);
      trackGeo(hull.geometry); trackMat(hull.material);
      motion.add(hull);

      // Teak deck & accent stripe
      box(beam * 0.9, 0.16, length * 0.82, teak, 0, freeboard + 0.06, 0.8);
      box(beam * 0.99, 0.2, length * 0.78, accent, 0, freeboard * 0.72, 0.6);

      // Passenger cabin
      box(beam * 0.74, 2.0, length * 0.56, ivory, 0, freeboard + 1.05, 1.0);
      box(beam * 0.76, 0.75, length * 0.52, bridgeGlass, 0, freeboard + 1.35, 0.8);
      box(beam * 0.78, 0.22, length * 0.60, accent, 0, freeboard + 2.1, 1.1);
      // Small bridge brow
      box(beam * 0.66, 0.95, 2.8, ivory, 0, freeboard + 2.55, -2.1);
      box(beam * 0.69, 0.5, 2.1, bridgeGlass, 0, freeboard + 2.6, -2.5);

      radar = new T.Group();
      radar.position.set(0, freeboard + 3.45, -1.9);
      box(0.14, 0.7, 0.14, metalMat, 0, -0.25, 0, radar);
      box(1.5, 0.08, 0.12, ivory, 0, 0.12, 0, radar);
      motion.add(radar);

      cameraViews = [
        { id: "exterior", label: "Exterior", offset: [18, 9, 20], look: [0, 2.2, 0] },
        { id: "bridge", label: "Helm", offset: [0, freeboard + 3.2, -3.5], look: [0, freeboard + 1.8, -32] },
        { id: "deck", label: "Aft deck", offset: [0, freeboard + 3.2, 9.2], look: [0, freeboard + 1.8, 34] },
        { id: "bow", label: "Bow", offset: [0, freeboard + 1.8, -11.5], look: [0, 0.5, -36] }
      ];
    } else {
      length = 104;
      beam = 18.4;
      draft = 3.2;
      freeboard = 5.4;

      // Sculpted lower anti-fouling red hull (below & at waterline)
      const stations = [
        [-0.50, 0.04, 1.15],
        [-0.46, 0.34, 0.85],
        [-0.38, 0.72, 0.45],
        [-0.26, 0.96, 0.16],
        [-0.10, 1.00, 0.0],
        [0.18, 1.00, 0.0],
        [0.34, 0.95, 0.0],
        [0.44, 0.80, 0.05],
        [0.50, 0.54, 0.12]
      ];
      const upperProfile = [
        [-0.86, 0.0], [-0.99, 0.25], [-1.02, 0.65], [-0.95, 1.0],
        [0.95, 1.0], [1.02, 0.65], [0.99, 0.25], [0.86, 0.0]
      ];
      const lowerProfile = [
        [-0.56, -1.0], [-0.88, -0.32], [-0.87, 0.06],
        [0.87, 0.06], [0.88, -0.32], [0.56, -1.0]
      ];

      const lowerHull = buildLoftedHull(T, length, beam, draft, 1.0, 0x9b2c2c, stations, lowerProfile);
      trackGeo(lowerHull.geometry); trackMat(lowerHull.material);
      motion.add(lowerHull);

      const upperHull = buildLoftedHull(T, length, beam, draft, freeboard, hullColor, stations, upperProfile);
      trackGeo(upperHull.geometry); trackMat(upperHull.material);
      motion.add(upperHull);

      // Gold sheer trim band & bulbous bow nose
      const bulb = new T.Mesh(sphere, antiFoul);
      bulb.scale.set(1.45, 1.35, 3.8);
      bulb.position.set(0, -1.05, -length * 0.475);
      motion.add(bulb);

      box(beam * 0.99, 0.26, length * 0.58, gold, 0, freeboard - 0.18, 2);
      box(beam * 0.97, 0.28, length * 0.68, ivory, 0, freeboard + 0.08, 3);

      // Foredeck teak walkway & anchor windlass capstans
      box(beam * 0.56, 0.14, 14, teak, 0, freeboard + 0.22, -length * 0.34);
      for (const side of [-1, 1]) {
        const anchor = box(0.32, 0.95, 0.55, darkMetal, side * (beam * 0.33), freeboard * 0.58, -length * 0.39);
        anchor.rotation.z = side * 0.25;
        const bollard = new T.Mesh(cyl, darkMetal);
        bollard.scale.set(0.28, 0.55, 0.28);
        bollard.position.set(side * 2.4, freeboard + 0.5, -length * 0.37);
        motion.add(bollard);
      }

      // Hull porthole glow dots on both sides
      for (const side of [-1, 1]) {
        for (let i = -8; i <= 8; i++) {
          box(0.08, 0.38, 0.72, glass, side * (beam * 0.506), freeboard * 0.55, i * 3.8 + 4);
        }
      }

      // Stepped multi-deck passenger superstructure
      const deckSpecs = [
        { w: 0.88, l: 0.72, h: 2.35, z: 3.5, balcony: true },
        { w: 0.84, l: 0.66, h: 2.3, z: 4.5, balcony: true },
        { w: 0.79, l: 0.60, h: 2.25, z: 5.2, balcony: true },
        { w: 0.74, l: 0.54, h: 2.2, z: 5.8, balcony: true },
        { w: 0.66, l: 0.44, h: 2.1, z: 3.2, balcony: false }
      ];
      let deckY = freeboard + 0.16;
      const deckLevels = [];
      for (let i = 0; i < deckSpecs.length; i++) {
        const s = deckSpecs[i];
        const w = beam * s.w;
        const d = length * s.l;
        box(w, s.h, d, ivory, 0, deckY + s.h * 0.5, s.z);
        // Panoramic cabin window strips along both sides + forward face
        for (const side of [-1, 1]) {
          box(0.14, s.h * 0.48, d * 0.92, glass, side * (w * 0.5 + 0.04), deckY + s.h * 0.56, s.z);
          box(0.16, s.h * 0.24, d * 0.84, windowGlow, side * (w * 0.5 + 0.06), deckY + s.h * 0.54, s.z);
          if (s.balcony) {
            // Balcony dividers & glass railings
            box(0.55, 0.12, d * 0.94, warmWhite, side * (w * 0.5 + 0.34), deckY + 0.12, s.z);
            box(0.08, 0.62, d * 0.94, glass, side * (w * 0.5 + 0.58), deckY + 0.46, s.z);
          }
        }
        // Aft terrace & teak deck plate on top of each level
        box(w + (s.balcony ? 1.25 : 0.45), 0.18, d + 1.0, teak, 0, deckY + s.h + 0.04, s.z);
        // Curved-feeling stepped white bow face
        box(w * 0.88, s.h * 0.52, 0.2, glass, 0, deckY + s.h * 0.58, s.z - d * 0.5 - 0.06);
        deckLevels.push(deckY);
        deckY += s.h + 0.12;
      }

      // Lifeboats hung in davits along Deck 1 sides (realistic bright orange)
      const boatDeckY = deckLevels[0] + 0.95;
      for (const side of [-1, 1]) {
        for (let i = -2; i <= 2; i++) {
          const z = i * 9.8 + 4;
          const boat = new T.Mesh(sphere, lifeboatMat);
          boat.scale.set(0.92, 0.72, 3.25);
          boat.position.set(side * (beam * 0.468), boatDeckY, z);
          motion.add(boat);
          // White top canopy & davit arms
          const top = new T.Mesh(sphere, ivory);
          top.scale.set(0.84, 0.4, 2.9);
          top.position.set(side * (beam * 0.468), boatDeckY + 0.34, z);
          motion.add(top);
          for (const dz of [-2.4, 2.4]) {
            box(1.15, 0.22, 0.22, metalMat, side * (beam * 0.44), boatDeckY + 0.88, z + dz);
          }
        }
      }

      // Forward panoramic navigation bridge with projecting wing cabs
      const bridgeY = deckY + 1.0;
      const bridgeZ = -length * 0.145;
      box(beam * 0.58, 2.1, 7.6, ivory, 0, bridgeY, bridgeZ);
      box(beam * 0.94, 1.35, 3.1, ivory, 0, bridgeY + 0.15, bridgeZ - 1.1);
      // Forward & side bridge windows
      box(beam * 0.96, 0.86, 0.18, bridgeGlass, 0, bridgeY + 0.22, bridgeZ - 2.66);
      for (const side of [-1, 1]) {
        box(0.18, 0.86, 3.15, bridgeGlass, side * (beam * 0.478), bridgeY + 0.22, bridgeZ - 1.1);
        // Port (red) and Starboard (green) navigation lights on wing tips
        const nav = new T.Mesh(sphere, side < 0 ? glowRed : glowGreen);
        nav.scale.setScalar(0.32);
        nav.position.set(side * (beam * 0.485), bridgeY + 0.85, bridgeZ - 2.45);
        motion.add(nav);
      }
      // Bridge roof deck & satcom radomes
      box(beam * 0.62, 0.2, 8.1, warmWhite, 0, bridgeY + 1.12, bridgeZ);
      for (const side of [-1, 1]) {
        const dome = new T.Mesh(sphere, ivory);
        dome.scale.setScalar(0.95);
        dome.position.set(side * 2.8, bridgeY + 2.0, bridgeZ + 1.8);
        motion.add(dome);
        box(0.6, 0.5, 0.6, metalMat, side * 2.8, bridgeY + 1.4, bridgeZ + 1.8);
      }

      // Radar mast & spinning scanner bar
      const mastBase = new T.Group();
      mastBase.position.set(0, bridgeY + 1.2, bridgeZ - 0.5);
      box(0.55, 5.4, 0.65, ivory, 0, 2.7, 0, mastBase);
      box(3.8, 0.22, 0.28, metalMat, 0, 4.1, 0, mastBase);
      const mastLight = new T.Mesh(sphere, glowWhite);
      mastLight.scale.setScalar(0.3);
      mastLight.position.set(0, 5.55, 0);
      mastBase.add(mastLight);
      motion.add(mastBase);

      radar = new T.Group();
      radar.position.set(0, 4.45, 0);
      box(3.2, 0.16, 0.26, accent, 0, 0, 0, radar);
      box(0.45, 0.35, 0.45, darkMetal, 0, -0.18, 0, radar);
      mastBase.add(radar);

      // Lido / Sun deck swimming pool, loungers, umbrellas & windbreaks
      const sunY = deckY + 0.1;
      box(beam * 0.54, 0.12, 18, teak, 0, sunY, 8.5);
      // Swimming pool basin with glowing turquoise water
      box(5.4, 0.26, 9.8, warmWhite, 0, sunY + 0.08, 7.6);
      box(4.6, 0.28, 8.9, poolWater, 0, sunY + 0.14, 7.6);
      // Sun loungers and parasols along both sides of pool
      for (const side of [-1, 1]) {
        for (let z = 3.6; z <= 11.6; z += 2.6) {
          box(1.3, 0.28, 0.72, warmWhite, side * 4.0, sunY + 0.24, z);
          if (Math.abs(z - 7.6) > 2.2) {
            box(0.08, 1.5, 0.08, metalMat, side * 4.4, sunY + 0.85, z);
            const umbrella = new T.Mesh(trackGeo(new T.ConeGeometry(1.15, 0.42, 8)), accent);
            umbrella.position.set(side * 4.4, sunY + 1.65, z);
            motion.add(umbrella);
          }
        }
        // Glass windbreak screen
        box(0.1, 1.15, 16, glass, side * (beam * 0.27), sunY + 0.65, 8.5);
      }

      // Signature funnel with navy collar, gold trim, and gentle smoke puffs
      const funnelZ = 18.8;
      const funnel = box(5.4, 6.2, 8.6, accent, 0, deckY + 3.0, funnelZ);
      funnel.rotation.x = 0.16;
      const collar = box(5.55, 1.4, 8.8, navy, 0, deckY + 5.7, funnelZ + 0.42);
      collar.rotation.x = 0.16;
      const band = box(5.5, 0.45, 8.72, gold, 0, deckY + 4.4, funnelZ + 0.22);
      band.rotation.x = 0.16;

      const smokeMat = trackMat(new T.MeshBasicMaterial({
        color: 0xeef3f6, transparent: true, opacity: 0.22, depthWrite: false
      }));
      for (let i = 0; i < 6; i++) {
        const puff = new T.Mesh(sphere, smokeMat);
        puff.position.set(0, deckY + 6.9 + i * 0.9, funnelZ + 1.8 + i * 2.6);
        puff.scale.setScalar(0.9 + i * 0.42);
        motion.add(puff);
        smokePuffs.push({ mesh: puff, phase: i / 6, baseY: deckY + 6.8, baseZ: funnelZ + 1.5 });
      }

      // Aft observation lounge & glowing deck string lights
      box(beam * 0.48, 2.0, 7.2, ivory, 0, deckY + 1.0, 25.5);
      box(beam * 0.50, 0.9, 7.0, glass, 0, deckY + 1.1, 25.6);
      box(beam * 0.51, 0.2, 7.6, teak, 0, deckY + 2.08, 25.5);

      cameraViews = [
        { id: "exterior", label: "Exterior", offset: [48, 20, 44], look: [0, 7.5, 0] },
        { id: "bridge", label: "Bridge", offset: [0, bridgeY + 1.9, bridgeZ - 2.9], look: [0, bridgeY - 2.2, -95] },
        { id: "sundeck", label: "Sun deck", offset: [0, sunY + 4.8, 17.5], look: [0, sunY + 1.2, -16] },
        { id: "bow", label: "Bow", offset: [0, freeboard + 2.6, -length * 0.46], look: [0, -1.5, -length * 1.1] }
      ];
    }

    // Trailing V-wake & bow spray group (attached to root so it stays flat on the water surface)
    const wake = new T.Group();
    root.add(wake);
    const wakePlaneGeo = trackGeo(new T.PlaneGeometry(1, 1));
    const wakeLen = isLaunch ? 34 : 96;
    const wakeSpread = isLaunch ? 6.5 : 18.5;

    for (const side of [-1, 1]) {
      const ribbon = new T.Mesh(wakePlaneGeo, foamMat);
      ribbon.rotation.x = -Math.PI / 2;
      ribbon.rotation.z = side * 0.22;
      ribbon.position.set(side * (beam * 0.36 + wakeSpread * 0.32), 0.14, length * 0.46 + wakeLen * 0.45);
      ribbon.scale.set(isLaunch ? 1.1 : 3.2, wakeLen, 1);
      wake.add(ribbon);
      wakeRibbons.push({ mesh: ribbon, side, baseX: side * (beam * 0.36 + wakeSpread * 0.32), baseZ: length * 0.46 + wakeLen * 0.45 });

      const spray = new T.Mesh(wakePlaneGeo, softFoamMat);
      spray.rotation.x = -Math.PI / 2;
      spray.rotation.z = side * 0.38;
      spray.position.set(side * (beam * 0.32), 0.16, -length * 0.28);
      spray.scale.set(isLaunch ? 1.2 : 3.4, isLaunch ? 9 : 26, 1);
      wake.add(spray);
      bowSprays.push({ mesh: spray, side });
    }

    // Stern prop wash foam sheet
    const propWash = new T.Mesh(wakePlaneGeo, softFoamMat);
    propWash.rotation.x = -Math.PI / 2;
    propWash.position.set(0, 0.11, length * 0.48 + wakeLen * 0.36);
    propWash.scale.set(beam * 0.85, wakeLen * 0.72, 1);
    wake.add(propWash);

    function update(dt, time, speedFactor = 0, nightFactor = 0) {
      if (radar) radar.rotation.y += dt * (speedFactor > 0.05 ? 2.4 : 0.7);
      // Gentle realistic ocean heave, pitch, and roll
      const swell = 0.28 + speedFactor * 0.72;
      motion.position.y = Math.sin(time * 0.72) * (isLaunch ? 0.16 : 0.28) * swell;
      motion.rotation.z = Math.sin(time * 0.48 + 0.4) * (isLaunch ? 0.028 : 0.014) * swell;
      motion.rotation.x = Math.cos(time * 0.61) * (isLaunch ? 0.018 : 0.008) * swell;

      // Wake visibility and gentle pulsing scaled by vessel speed
      const wAlpha = Math.max(0, Math.min(1, speedFactor));
      wake.visible = wAlpha > 0.03;
      if (wake.visible) {
        foamMat.opacity = (0.28 + 0.32 * wAlpha) * (0.9 + 0.1 * Math.sin(time * 5.2));
        softFoamMat.opacity = (0.14 + 0.22 * wAlpha) * (0.88 + 0.12 * Math.sin(time * 3.8 + 1.1));
        propWash.scale.y = wakeLen * (0.35 + 0.42 * wAlpha);
        propWash.position.z = length * 0.48 + propWash.scale.y * 0.48;
        for (const r of wakeRibbons) {
          r.mesh.scale.y = wakeLen * (0.3 + 0.75 * wAlpha);
          r.mesh.position.z = length * 0.46 + r.mesh.scale.y * 0.45;
        }
        for (const s of bowSprays) {
          s.mesh.scale.x = (isLaunch ? 0.7 : 1.8) + (isLaunch ? 0.7 : 2.1) * wAlpha;
        }
      }

      // Soft drifting funnel smoke puffs
      for (const p of smokePuffs) {
        const cycle = (p.phase + time * (0.14 + speedFactor * 0.18)) % 1;
        p.mesh.position.set(
          Math.sin(time * 0.9 + p.phase * 6) * (cycle * 1.4),
          p.baseY + cycle * 6.5,
          p.baseZ + cycle * (10 + speedFactor * 18)
        );
        p.mesh.scale.setScalar(0.8 + cycle * 2.4);
      }

      // Warm cabin window glow rises smoothly at dusk/night
      windowGlow.opacity = Math.max(0.08, Math.min(0.75, nightFactor * 0.75 + 0.08));
    }

    function dispose() {
      geometries.forEach(g => g.dispose());
      materials.forEach(m => m.dispose());
    }

    return {
      ship: root,
      motion,
      wake,
      radar,
      length,
      beam,
      name: shipName,
      cameraViews,
      update,
      dispose
    };
  }

  window.createCruiseShip = createCruiseShip;
})();
