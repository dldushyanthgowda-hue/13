/* Build the satnav from the same street curves and highway endpoints as the world. */
(() => {
  "use strict";
  const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const formatDistance = metres => metres < 1000 ? Math.round(metres) + " m" : (metres / 1000).toFixed(1) + " km";

  function straight(a, b) {
    const count = Math.max(1, Math.ceil(distance(a, b) / 11));
    return Array.from({length: count + 1}, (_, i) => ({
      x: a.x + (b.x - a.x) * i / count, z: a.z + (b.z - a.z) * i / count
    }));
  }

  function create(world, sites, blocked, saved, origin=world.cities[0]) {
    const nodes = [], bins = new Map(), streets = new Map();
    const binSize = 12;
    function link(a, b) {
      const length = distance(a, b);
      a.edges.push({node: b, length});
      b.edges.push({node: a, length});
    }
    function addStreet(key, name, samples) {
      const street = [];
      let previous = null;
      for (const point of samples) {
        if (blocked(point.x, point.z)) { previous = null; continue; }
        const node = {x: point.x, z: point.z, id: nodes.length, key, name, edges: []};
        const bx = Math.floor(point.x / binSize), bz = Math.floor(point.z / binSize);
        for (let x = bx - 1; x <= bx + 1; x++) for (let z = bz - 1; z <= bz + 1; z++) {
          for (const other of bins.get(x + "," + z) || []) {
            if (other.key !== key && distance(node, other) <= 9) link(node, other);
          }
        }
        const bin = bx + "," + bz;
        if (!bins.has(bin)) bins.set(bin, []);
        bins.get(bin).push(node);
        if (previous) link(previous, node);
        previous = node;
        nodes.push(node);
        street.push(node);
      }
      if (street.length > 2 && distance(street[0], street[street.length - 1]) < 2) link(street[0], street[street.length - 1]);
      streets.set(key, street);
    }

    for (const city of world.cities.filter(c=>c.layout)) {
      for (const road of city.layout.runtimeRoads) addStreet(road.id, road.name, road.samples);
    }
    world.highways.forEach((road, i) => addStreet("highway-" + i, road.a.name + " – " + road.b.name, straight(road.a, road.b)));
    for(const road of world.portRoads) addStreet(road.id,road.name,straight(road.a,road.b));
    for (const city of world.cities.filter(c=>!c.layout)) {
      // The two main axes and the cross streets nearest each landmark join the national highway.
      const blocks = Math.floor((city.size / 2 - 15) / city.blockSize);
      const offsets = new Set([0]);
      for (const place of city.landmarks) {
        for (const coord of [place.x, place.z]) {
          offsets.add(Math.floor(coord / city.blockSize)); offsets.add(Math.ceil(coord / city.blockSize));
        }
      }
      const end = blocks * city.blockSize;
      for (const offset of offsets) {
        const x = city.x + offset * city.blockSize, z = city.z + offset * city.blockSize;
        addStreet(city.id + "-x" + offset, city.name, straight({x, z: city.z - end}, {x, z: city.z + end}));
        addStreet(city.id + "-z" + offset, city.name, straight({x: city.x - end, z}, {x: city.x + end, z}));
      }
    }

    function closest(point, choices) {
      let best = null, squared = Infinity;
      for (const node of choices) {
        const d = (node.x - point.x) ** 2 + (node.z - point.z) ** 2;
        if (d < squared) { best = node; squared = d; }
      }
      return best;
    }
    const spawn = closest(origin, nodes), connected = new Set([spawn]);
    const queue = [spawn];
    for (let i = 0; i < queue.length; i++) for (const edge of queue[i].edges) {
      if (!connected.has(edge.node)) { connected.add(edge.node); queue.push(edge.node); }
    }
    const destinations = [], tours = [];
    for (const city of world.cities) {
      const node = closest(city, queue);
      if (distance(city, node) < 40) destinations.push({id: city.id, name: city.name, group: "Regional centres", stops: [node]});
    }
    for (const place of sites) {
      const node = closest(place, queue);
      if (distance(place, node) < 120) destinations.push({id: place.id, name: place.name, group: place.city || "Suryanagar places", stops: [node]});
    }
    function tour(id, name, street, fractions, reward) {
      const points = (streets.get(street)||[]).filter(p => connected.has(p));
      if (!points.length) return;
      const stops = fractions.map(f => points[Math.round(f * (points.length - 1))]);
      if (stops.some((p, i) => i && distance(p, stops[i - 1]) < 40)) return;
      tours.push({id, name, stops, reward, road: points[0].name});
    }
    tour("market-mile", "Market Mile", "arterial-northwest-southeast", [.50, .62, .78, .94], 550);
    tour("garden-loop", "South Garden Loop", "apartment-loop", [0, .23, .5, .75, 1], 850);
    tour("island-bridge", "Naral Bridge Run", "highway-0", [.05, .29, .55, .80, .98], 1250);

    const entries = [...tours, ...destinations], byId = new Map(entries.map(e => [e.id, e]));
    const completed = new Set((Array.isArray(saved?.completed) ? saved.completed : []).filter(id => byId.get(id)?.reward));
    let active = null, index = 0, guidance = null, timer = 0;
    const previous = saved?.active, prior = byId.get(previous?.id);
    if (prior && Number.isInteger(previous.index) && previous.index >= 0 && previous.index < prior.stops.length) {
      active = prior; index = previous.index;
    }

    // Search only when a target changes. The next-hop table also gives a new route after a missed turn.
    let target = null, next = [], costs = [];
    function prepare(goal) {
      target = goal; next = []; costs = new Float64Array(nodes.length).fill(Infinity);
      const open = new Set([goal]); costs[goal.id] = 0;
      while (open.size) {
        let current = null;
        for (const node of open) if (!current || costs[node.id] < costs[current.id]) current = node;
        open.delete(current);
        for (const edge of current.edges) {
          const score = costs[current.id] + edge.length;
          if (score + 1e-7 >= costs[edge.node.id]) continue;
          costs[edge.node.id] = score;
          next[edge.node.id] = current; open.add(edge.node);
        }
      }
    }
    function guide(player) {
      if (!active) return null;
      const goal = active.stops[index];
      if (target !== goal) prepare(goal);
      const near = closest(player, queue), approach = distance(player, near);
      const path = [near];
      for (let n = near; next[n.id]; n = next[n.id]) path.push(next[n.id]);
      const lookAhead = approach > 24 ? near : path.find(p => distance(p, player) > 30) || goal;
      return {path, goal, lookAhead, approach, metres: approach + costs[near.id], road: lookAhead.name};
    }
    function select(id) {
      const entry = byId.get(id);
      if (!entry) return false;
      if (entry !== active) { active = entry; index = 0; guidance = null; timer = 0; }
      return true;
    }
    function clear() { active = null; index = 0; guidance = null; target = null; }
    function reward(entry) { return completed.has(entry.id) ? Math.floor(entry.reward / 2) : entry.reward; }
    function update(player, dt) {
      if (!active) return null;
      const goal = active.stops[index];
      let result = null;
      if ((!active.reward || !player.onFoot) && !player.ramp && !player.garageFloor && distance(player, goal) < 13) {
        index++;
        if (index === active.stops.length) {
          const payout = active.reward ? reward(active) : 0;
          if (active.reward) completed.add(active.id);
          result = {message: active.name + (payout ? " complete  +₹" + payout : " · Arrived"), payout};
          clear(); return result;
        }
        result = {message: "Checkpoint " + index + " / " + active.stops.length, payout: 0};
        guidance = null;
      }
      timer -= dt;
      if (!guidance || timer <= 0) { guidance = guide(player); timer = .35; }
      return result;
    }
    return {destinations, tours, completed, reward, select, clear, update, guide,
      get active() { return active; }, get index() { return index; }, get guidance() { return guidance; },
      snapshot: () => ({active: active ? {id: active.id, index} : null, completed: [...completed]})};
  }
  globalThis.C13Roadbook = {create, formatDistance};
})();
