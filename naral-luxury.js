/* Handcrafted Modern Indian luxury buildings for Naral Isle.
 * All five buildings feature hollow ground-floor walls with open 5m+ doorways,
 * furnished marble interiors, auto-hiding upper shells when explored on foot,
 * and a working Sky Lounge elevator inside the flagship Naral Grand Spire tower.
 */
(() => {
  "use strict";

  const PLOTS = [
    { id: "grand-spire", name: "Naral Grand Spire", x: 1855, z: -22, w: 36, d: 32, face: 1, height: 52 },
    { id: "surya-residences", name: "Surya Courtyard Residences", x: 1758, z: -18, w: 30, d: 26, face: 1, height: 26 },
    { id: "malabar-gallery", name: "Malabar Waterfront Gallery", x: 1965, z: -16, w: 32, d: 22, face: 1, height: 12 },
    { id: "konkan-villa", name: "Konkan Palms Heritage Villa", x: 1790, z: 175, w: 28, d: 24, face: -1, height: 11 },
    { id: "lotus-club", name: "Lotus Spa & Sky Club", x: 1955, z: 172, w: 30, d: 24, face: -1, height: 10 }
  ];

  function build(T, scene) {
    const group = new T.Group();
    group.name = "Naral Luxury District";
    scene.add(group);

    const barriers = [];
    const buildings = [];
    const cube = new T.BoxGeometry(1, 1, 1);
    const cyl = new T.CylinderGeometry(1, 1, 1, 14);
    const matCache = new Map();

    function mat(key, color, roughness = 0.55, metalness = 0.08, extra = {}) {
      if (!matCache.has(key)) {
        matCache.set(key, new T.MeshStandardMaterial({ color, roughness, metalness, ...extra }));
      }
      return matCache.get(key);
    }

    const sandstone = mat("sandstone", 0xeadbc4, 0.72, 0.04);
    const ivory = mat("ivory", 0xf5efe6, 0.58, 0.05);
    const warmStone = mat("warmStone", 0xd8c3a5, 0.78, 0.03);
    const terracotta = mat("terracotta", 0xc06f4e, 0.7, 0.05);
    const bronze = mat("bronze", 0xb88b4a, 0.32, 0.72);
    const darkBronze = mat("darkBronze", 0x4b3b28, 0.44, 0.58);
    const gold = mat("gold", 0xe5be69, 0.28, 0.82, { emissive: 0x3b2a0c, emissiveIntensity: 0.16 });
    const teak = mat("teak", 0x8f6239, 0.76, 0.04);
    const marble = mat("marble", 0xf2ede4, 0.22, 0.12);
    const darkMarble = mat("darkMarble", 0x383e42, 0.24, 0.18);
    const emerald = mat("emerald", 0x1e5c4c, 0.78, 0.04);
    const sapphire = mat("sapphire", 0x224c68, 0.72, 0.06);
    const creamFabric = mat("creamFabric", 0xf0e8d8, 0.86, 0.02);
    const glass = mat("glass", 0x2a566e, 0.12, 0.65, { transparent: true, opacity: 0.56 });
    const tintedGlass = mat("tintedGlass", 0x1b3c4f, 0.14, 0.62);
    const pool = mat("pool", 0x2ec0d1, 0.14, 0.12, { emissive: 0x106875, emissiveIntensity: 0.32 });
    const glow = mat("glow", 0xffe4aa, 0.2, 0.1, { emissive: 0xffd27a, emissiveIntensity: 0.85 });
    const liftGlow = mat("liftGlow", 0x7be3ce, 0.25, 0.2, { emissive: 0x2da892, emissiveIntensity: 0.75 });
    const plazaMat = mat("plaza", 0xcfc4b0, 0.84, 0.02);
    const foliage = mat("foliage", 0x2f6d44, 0.82, 0.02);
    const carpet = mat("carpet", 0x8d3b32, 0.92, 0.0);

    function box(parent, w, h, d, material, x, y, z) {
      const m = new T.Mesh(cube, material);
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    }

    function cylinder(parent, r, h, material, x, y, z) {
      const m = new T.Mesh(cyl, material);
      m.scale.set(r, h, r);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    }

    function addWall(parent, bx, bz, lx, lz, w, h, d, material, solid = true) {
      box(parent, w, h, d, material, lx, h * 0.5, lz);
      if (solid) {
        barriers.push({ x: bx + lx, z: bz + lz, w, d });
      }
    }

    function addSofa(parent, x, z, rotY, fabricMat) {
      const s = new T.Group();
      s.position.set(x, 0, z);
      s.rotation.y = rotY;
      box(s, 3.6, 0.48, 1.15, fabricMat, 0, 0.36, 0);
      box(s, 3.6, 0.78, 0.28, fabricMat, 0, 0.72, -0.44);
      box(s, 0.28, 0.62, 1.15, fabricMat, -1.66, 0.52, 0);
      box(s, 0.28, 0.62, 1.15, fabricMat, 1.66, 0.52, 0);
      parent.add(s);
    }

    function addTable(parent, x, z, w = 2.1, d = 1.2) {
      box(parent, w, 0.14, d, bronze, x, 0.52, z);
      box(parent, w - 0.16, 0.08, d - 0.16, darkMarble, x, 0.58, z);
      box(parent, 0.16, 0.5, 0.16, darkBronze, x - w * 0.36, 0.25, z - d * 0.32);
      box(parent, 0.16, 0.5, 0.16, darkBronze, x + w * 0.36, 0.25, z + d * 0.32);
    }

    function addJaaliScreen(parent, x, y, z, w, h, axis = "z") {
      const frame = new T.Group();
      frame.position.set(x, y, z);
      if (axis === "x") frame.rotation.y = Math.PI / 2;
      const bars = Math.max(3, Math.floor(w / 0.9));
      for (let i = 0; i <= bars; i++) {
        const bx = -w * 0.5 + (w * i) / bars;
        box(frame, 0.11, h, 0.16, bronze, bx, 0, 0);
      }
      for (let r = -1; r <= 1; r++) {
        box(frame, w, 0.11, 0.16, bronze, 0, r * h * 0.36, 0);
      }
      parent.add(frame);
    }

    function addPlanter(parent, x, z, r = 1.1) {
      cylinder(parent, r, 0.55, warmStone, x, 0.28, z);
      cylinder(parent, r * 0.72, 1.35, foliage, x, 1.15, z);
    }

    function addPlazaConnector(plot) {
      // Paved sandstone apron around building + walkway connecting straight to z=80 main road
      box(group, plot.w + 10, 0.12, plot.d + 10, plazaMat, plot.x, 0.02, plot.z);
      const roadZ = 80;
      const edgeZ = plot.z + plot.face * (plot.d * 0.5 + 5);
      const len = Math.abs(roadZ - edgeZ);
      box(group, 10, 0.11, len, plazaMat, plot.x, 0.015, (edgeZ + roadZ) * 0.5);
    }

    let elevatorPad = null;
    let skyLoungePad = null;
    let skyDeckY = 38.6;

    function createShellBuilding(plot, floorH, doorW, opts) {
      addPlazaConnector(plot);
      const root = new T.Group();
      root.position.set(plot.x, 0, plot.z);
      group.add(root);

      const upper = new T.Group();
      root.add(upper);

      const w = plot.w, d = plot.d, wallT = 0.75;
      const frontZ = plot.face * (d * 0.5 - wallT * 0.5);
      const backZ = -plot.face * (d * 0.5 - wallT * 0.5);
      const sideHalfW = (w - doorW) * 0.5;

      // Ground floor marble platform
      box(root, w - 0.3, 0.18, d - 0.3, opts.floorMat || marble, 0, 0.09, 0);

      // Back wall (solid)
      addWall(root, plot.x, plot.z, 0, backZ, w, floorH, wallT, sandstone);
      // Left & right walls (solid with decorative glass bands above waist height)
      for (const side of [-1, 1]) {
        const lx = side * (w * 0.5 - wallT * 0.5);
        addWall(root, plot.x, plot.z, lx, 0, wallT, floorH * 0.34, d - wallT * 2, sandstone, true);
        box(root, 0.16, floorH * 0.5, d * 0.72, glass, lx, floorH * 0.62, 0);
        box(root, wallT, floorH * 0.18, d - wallT * 2, ivory, lx, floorH * 0.91, 0);
        // Pillar trim corners
        box(root, 1.3, floorH, 1.3, bronze, side * (w * 0.5 - 0.2), floorH * 0.5, frontZ);
        box(root, 1.3, floorH, 1.3, bronze, side * (w * 0.5 - 0.2), floorH * 0.5, backZ);
      }

      // Front wall split around a wide open doorway!
      for (const side of [-1, 1]) {
        const lx = side * (doorW * 0.5 + sideHalfW * 0.5);
        addWall(root, plot.x, plot.z, lx, frontZ, sideHalfW, floorH, wallT, sandstone, true);
        box(root, sideHalfW * 0.66, floorH * 0.52, 0.18, glass, lx, floorH * 0.56, frontZ + plot.face * 0.2);
      }
      // Doorway header beam + cantilevered porte-cochère canopy
      box(root, doorW + 1.8, 1.0, wallT + 0.5, bronze, 0, floorH - 0.45, frontZ);
      box(root, doorW + 6.5, 0.42, 4.4, teak, 0, floorH - 0.35, frontZ + plot.face * 2.4);
      box(root, doorW + 6.7, 0.18, 4.6, gold, 0, floorH - 0.12, frontZ + plot.face * 2.4);
      for (const side of [-1, 1]) {
        cylinder(root, 0.28, floorH - 0.35, bronze, side * (doorW * 0.5 + 1.6), (floorH - 0.35) * 0.5, frontZ + plot.face * 3.8);
      }

      // Ground-floor cornice slab (part of upper group so it hides cleanly when player walks inside)
      box(upper, w + 1.2, 0.55, d + 1.2, ivory, 0, floorH + 0.25, 0);

      // Warm ceiling light strip visible from outside
      box(root, w * 0.42, 0.16, d * 0.28, glow, 0, floorH - 0.14, 0);

      // Entry planter pair flanking the grand entrance
      addPlanter(root, -doorW * 0.5 - 2.6, frontZ + plot.face * 2.8, 0.95);
      addPlanter(root, doorW * 0.5 + 2.6, frontZ + plot.face * 2.8, 0.95);

      buildings.push({ plot, root, upper, isSpire: !!opts.isSpire });
      return { root, upper };
    }

    // 1. NARAL GRAND SPIRE — Flagship 52m Modern Indian Luxury Tower with working Elevator & Sky Lounge
    {
      const p = PLOTS[0];
      const { root, upper } = createShellBuilding(p, 7.2, 6.2, { floorMat: marble, isSpire: true });

      // Interior Grand Lobby furnishings
      cylinder(root, 5.2, 0.06, gold, 0, 0.21, 1.5);
      cylinder(root, 4.5, 0.08, darkMarble, 0, 0.22, 1.5);
      // Curved-feel luxury concierge reception desk
      box(root, 6.8, 1.18, 1.8, darkMarble, 0, 0.72, -5.5);
      box(root, 7.0, 0.14, 2.0, gold, 0, 1.35, -5.5);
      addJaaliScreen(root, 0, 3.6, -14.2, 14, 6.2, "z");

      // Plush Emerald velvet lounge groupings on left and right sides of lobby
      addSofa(root, -10.5, 4.0, Math.PI / 2, emerald);
      addSofa(root, -6.2, 4.0, -Math.PI / 2, emerald);
      addTable(root, -8.35, 4.0, 1.4, 2.8);
      addSofa(root, 10.5, 4.0, -Math.PI / 2, emerald);
      addSofa(root, 6.2, 4.0, Math.PI / 2, emerald);
      addTable(root, 8.35, 4.0, 1.4, 2.8);
      addPlanter(root, -13.5, -9.5, 1.2);
      addPlanter(root, 13.5, -9.5, 1.2);

      // Glowing Glass Elevator shaft in the back-right corner
      box(root, 4.4, 6.8, 3.8, darkBronze, 10.5, 3.4, -10.2);
      box(root, 2.8, 5.2, 0.24, liftGlow, 10.5, 2.6, -8.25);
      box(root, 3.8, 0.08, 3.2, liftGlow, 10.5, 0.21, -5.8);
      elevatorPad = { x: p.x + 10.5, z: p.z - 5.8, y: 0, label: "Ride Elevator to Sky Lounge" };

      // Dramatic stacked luxury skyscraper tower (11 stories, tapered crown & bronze jaali fins)
      const tiers = [
        { w: 30, d: 26, h: 12, y: 7.5 },
        { w: 25, d: 21, h: 11, y: 19.5 },
        { w: 20, d: 17, h: 8, y: 30.5 }
      ];
      for (let t = 0; t < tiers.length; t++) {
        const tier = tiers[t];
        box(upper, tier.w, tier.h, tier.d, sandstone, 0, tier.y + tier.h * 0.5, 0);
        // Panoramic tinted glass bands & cantilevered balcony slabs
        const bands = Math.max(2, Math.floor(tier.h / 3.2));
        for (let b = 0; b < bands; b++) {
          const by = tier.y + 1.6 + b * (tier.h / bands);
          box(upper, tier.w + 0.35, 1.65, tier.d + 0.35, tintedGlass, 0, by, 0);
          box(upper, tier.w + 1.6, 0.28, tier.d + 1.6, ivory, 0, by - 0.95, 0);
          box(upper, tier.w + 1.65, 0.09, tier.d + 1.65, gold, 0, by - 0.78, 0);
        }
        // Vertical champagne-gold fins on all four sides (modern Indian architectural signature)
        for (let f = -3; f <= 3; f++) {
          const fx = f * (tier.w * 0.13);
          box(upper, 0.32, tier.h, 0.65, bronze, fx, tier.y + tier.h * 0.5, tier.d * 0.5 + 0.35);
          box(upper, 0.32, tier.h, 0.65, bronze, fx, tier.y + tier.h * 0.5, -tier.d * 0.5 - 0.35);
        }
        // Sky-garden terrace planters on stepbacks
        for (const sx of [-1, 1]) {
          for (const sz of [-1, 1]) {
            cylinder(upper, 1.15, 0.85, foliage, sx * (tier.w * 0.44), tier.y + tier.h + 0.55, sz * (tier.d * 0.44));
          }
        }
      }

      // Open-Air Observation Sky Lounge Deck (accessible via Elevator!)
      box(upper, 24, 0.55, 21, teak, 0, skyDeckY - 0.28, 0);
      // 360-degree glass parapet railings
      for (const side of [-1, 1]) {
        box(upper, 0.16, 1.25, 20.6, glass, side * 11.8, skyDeckY + 0.62, 0);
        box(upper, 23.6, 1.25, 0.16, glass, 0, skyDeckY + 0.62, side * 10.2);
      }
      // Lounge seating, sky bar & return elevator pad
      addSofa(upper, -6.5, 4.5, Math.PI / 2, creamFabric);
      addTable(upper, -4.5, 4.5, 1.4, 2.2);
      box(upper, 6.2, 1.15, 1.5, darkMarble, 0, skyDeckY + 0.58, -5.8);
      box(upper, 6.4, 0.14, 1.7, gold, 0, skyDeckY + 1.2, -5.8);
      box(upper, 3.6, 0.08, 3.2, liftGlow, 8.2, skyDeckY + 0.06, -5.8);
      skyLoungePad = { x: p.x + 8.2, z: p.z - 5.8, y: skyDeckY, label: "Ride Elevator to Lobby" };

      // Stepped modern shikhara-inspired bronze & illuminated crown spire
      box(upper, 11.5, 3.6, 10.5, bronze, 0, skyDeckY + 5.6, -2.5);
      box(upper, 7.6, 3.4, 7.2, sandstone, 0, skyDeckY + 9.0, -2.5);
      box(upper, 4.2, 2.8, 4.2, gold, 0, skyDeckY + 12.1, -2.5);
      cylinder(upper, 0.45, 7.2, gold, 0, skyDeckY + 16.6, -2.5);
      cylinder(upper, 0.72, 0.72, glow, 0, skyDeckY + 20.4, -2.5);
      // Four pergola pillars supporting the crown canopy over the Sky Lounge
      for (const sx of [-5.2, 5.2]) {
        for (const sz of [-7.0, 2.0]) {
          cylinder(upper, 0.34, 4.6, darkBronze, sx, skyDeckY + 2.3, sz);
        }
      }
      // Adjust upper-deck sofa & bar heights to sit cleanly on skyDeckY
      upper.children.forEach(ch => {
        if (ch.position.y === 0) {
          if (Math.abs(ch.position.x + 6.5) < 0.1 || Math.abs(ch.position.x + 4.5) < 0.1) ch.position.y = skyDeckY;
        }
      });
    }

    // 2. SURYA COURTYARD RESIDENCES — 26m Modern Indian Luxury Apartment Tower
    {
      const p = PLOTS[1];
      const { root, upper } = createShellBuilding(p, 5.8, 5.2, { floorMat: marble });

      // Interior Atrium & Lounge
      box(root, 12, 0.08, 8, carpet, 0, 0.21, 0.5);
      addSofa(root, 0, -4.8, 0, sapphire);
      addSofa(root, -4.5, 0.5, Math.PI / 2, creamFabric);
      addSofa(root, 4.5, 0.5, -Math.PI / 2, creamFabric);
      addTable(root, 0, 0.5, 3.2, 1.8);
      addJaaliScreen(root, -8.5, 2.9, -6.5, 6.2, 5.0, "x");
      addPlanter(root, 10.2, -8.2, 1.15);
      box(root, 4.6, 1.1, 1.4, teak, 8.2, 0.65, -4.2);

      // Stacked residential floors with terracotta fins & infinity pool roof
      for (let f = 0; f < 4; f++) {
        const y = 6.2 + f * 4.5;
        box(upper, 26 - f * 0.6, 4.2, 22 - f * 0.6, ivory, 0, y + 2.1, 0);
        box(upper, 26.8 - f * 0.6, 0.26, 22.8 - f * 0.6, terracotta, 0, y + 0.1, 0);
        box(upper, 26.2 - f * 0.6, 1.8, 22.2 - f * 0.6, tintedGlass, 0, y + 2.2, 0);
        for (let k = -2; k <= 2; k++) {
          box(upper, 0.3, 4.2, 0.9, bronze, k * 4.6, y + 2.1, (22 - f * 0.6) * 0.5 + 0.4);
        }
      }
      box(upper, 10, 0.45, 5.8, pool, 0, 24.45, 4.2);
      box(upper, 11.2, 0.36, 6.8, teak, 0, 24.3, 4.2);
    }

    // 3. MALABAR WATERFRONT GALLERY — 12m Luxury Boutique Arcade & Art Gallery
    {
      const p = PLOTS[2];
      const { root, upper } = createShellBuilding(p, 5.6, 6.0, { floorMat: marble });

      // Interior Art Gallery displays & boutique counters
      for (const sx of [-9.5, -3.5, 3.5, 9.5]) {
        box(root, 1.5, 1.15, 1.5, ivory, sx, 0.68, -2.5);
        cylinder(root, 0.42, 0.95, gold, sx, 1.72, -2.5);
      }
      box(root, 8.2, 1.05, 1.6, darkMarble, 0, 0.62, -7.2);
      box(root, 4.8, 0.52, 1.2, emerald, 0, 0.4, 2.2);
      addPlanter(root, -12.5, 5.8, 0.95);
      addPlanter(root, 12.5, 5.8, 0.95);
      // Warm backlit art panels along the back wall
      for (const sx of [-8.5, 0, 8.5]) {
        box(root, 4.6, 2.6, 0.16, darkBronze, sx, 3.1, -9.9);
        box(root, 4.1, 2.15, 0.18, sx === 0 ? terracotta : sapphire, sx, 3.1, -9.85);
      }

      // Upper gallery clerestory & dramatic teak roof overhang
      box(upper, 30, 4.8, 20, sandstone, 0, 8.4, 0);
      box(upper, 30.3, 1.8, 20.3, tintedGlass, 0, 8.6, 0);
      box(upper, 34.5, 0.65, 25, teak, 0, 11.1, 0);
      box(upper, 34.8, 0.2, 25.3, gold, 0, 11.5, 0);
    }

    // 4. KONKAN PALMS HERITAGE VILLA — 11m Contemporary Goan-Indian Courtyard Villa
    {
      const p = PLOTS[3];
      const { root, upper } = createShellBuilding(p, 5.2, 5.4, { floorMat: teak });

      // Interior Living & Dining Hall
      box(root, 9.5, 0.06, 7.2, carpet, -4.8, 0.21, 0.8);
      addSofa(root, -5.0, 4.2, 0, creamFabric);
      addSofa(root, -8.8, 0.5, Math.PI / 2, creamFabric);
      addTable(root, -4.8, 0.8, 2.8, 1.6);
      // Formal Dining Table
      box(root, 5.2, 0.16, 2.4, darkMarble, 6.2, 0.92, -2.5);
      for (const dx of [-1.8, 0, 1.8]) {
        box(root, 0.68, 0.52, 0.68, teak, 6.2 + dx, 0.42, -4.2);
        box(root, 0.68, 0.52, 0.68, teak, 6.2 + dx, 0.42, -0.8);
      }
      addJaaliScreen(root, 0.5, 2.6, -2.5, 0.2, 4.6, "x");
      addPlanter(root, -10.5, -7.8, 1.0);

      // Sloped terracotta-accented luxury villa second story
      box(upper, 24, 4.4, 18, ivory, 0, 7.8, 0);
      box(upper, 24.4, 1.7, 18.4, tintedGlass, 0, 8.0, 0);
      box(upper, 30, 0.65, 25, terracotta, 0, 10.35, 0);
      box(upper, 22, 0.9, 16, warmStone, 0, 11.0, 0);
    }

    // 5. LOTUS SPA & SKY CLUB — 10m Modern Wellness & Club Pavilion
    {
      const p = PLOTS[4];
      const { root, upper } = createShellBuilding(p, 5.0, 5.8, { floorMat: marble });

      // Interior Heated Plunge Pool & Daybeds
      box(root, 10.5, 0.18, 7.5, warmStone, 0, 0.2, -1.5);
      box(root, 9.2, 0.22, 6.2, pool, 0, 0.24, -1.5);
      for (const sx of [-9.2, 9.2]) {
        for (const sz of [-4.2, 2.2]) {
          box(root, 2.8, 0.42, 1.3, creamFabric, sx, 0.36, sz);
          box(root, 0.9, 0.68, 1.3, gold, sx + (sx < 0 ? -1.0 : 1.0), 0.58, sz);
        }
      }
      box(root, 5.8, 1.05, 1.4, teak, 0, 0.64, 6.8);
      addPlanter(root, -11.8, -7.5, 1.1);
      addPlanter(root, 11.8, -7.5, 1.1);

      // Sculpted lotus-inspired pavilion roof canopy
      box(upper, 32, 0.55, 26, ivory, 0, 5.65, 0);
      cylinder(upper, 11.2, 1.5, sandstone, 0, 6.6, 0);
      cylinder(upper, 8.2, 1.8, gold, 0, 7.8, 0);
      cylinder(upper, 4.4, 2.2, glow, 0, 9.1, 0);
      // Decorative front reflecting pool beside the entrance plaza
      box(group, 14, 0.16, 4.2, pool, p.x, 0.08, p.z - p.d * 0.5 - 3.6);
    }

    function insideAny(x, z) {
      return buildings.find(b => Math.abs(x - b.plot.x) < b.plot.w * 0.5 - 0.3 && Math.abs(z - b.plot.z) < b.plot.d * 0.5 - 0.3) || null;
    }

    function updateVisibility(px, pz, py = 0) {
      const near = Math.hypot(px - 1875, pz - 80) < 920;
      group.visible = near;
      if (!near) return null;
      const current = insideAny(px, pz);
      for (const b of buildings) {
        // Keep the Grand Spire upper tower visible when standing on its Sky Lounge deck!
        const onSkyDeck = b.isSpire && py > 20;
        b.upper.visible = onSkyDeck || b !== current;
      }
      return current ? current.plot : null;
    }

    function elevatorNear(x, z, y = 0) {
      if (y > 20 && skyLoungePad && Math.hypot(x - skyLoungePad.x, z - skyLoungePad.z) < 4.5) {
        return { targetY: 0, targetX: elevatorPad.x, targetZ: elevatorPad.z, label: "LOBBY (E)", hint: "Press E to ride the elevator back down to the Grand Lobby." };
      }
      if (y < 5 && elevatorPad && Math.hypot(x - elevatorPad.x, z - elevatorPad.z) < 4.5) {
        return { targetY: skyDeckY, targetX: skyLoungePad.x, targetZ: skyLoungePad.z, label: "SKY LOUNGE (E)", hint: "Press E to ride the elevator up to the Naral Grand Spire Sky Lounge." };
      }
      return null;
    }

    return {
      group,
      buildings,
      barriers,
      PLOTS,
      inside: insideAny,
      updateVisibility,
      elevatorNear,
      skyDeckY
    };
  }

  window.C13NaralLuxury = { build, PLOTS };
})();
