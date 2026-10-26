const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const context = { window: {}, document: {}, console };
vm.runInNewContext(fs.readFileSync("vehicle-system.js", "utf8"), context, { filename: "vehicle-system.js" });
const collision = context.window.C13VehicleSystem.Collision;
const car = (x, z, angle = 0) => ({ x, z, angle, halfLength: 2.2, halfWidth: 1.2 });

const gameSource = fs.readFileSync("game.js", "utf8");
assert.equal((gameSource.match(/VehicleCollision\.resolvePairAtFirstContact\(/g) || []).length, 3, "free-drive player, traffic pairs, and race rivals must use the shared first-contact response");
const playerImpactStart = gameSource.indexOf("const impact=VehicleCollision.resolvePairAtFirstContact(playerStart,playerEnd");
const playerTrafficResponse = playerImpactStart < 0 ? "" : gameSource.slice(playerImpactStart, gameSource.indexOf('if(contact.created&&cd<=0){cd=.8;toast("Crash!")}', playerImpactStart));
assert.ok(playerTrafficResponse, "player-to-traffic response should clamp both vehicles to first contact");
assert.match(playerTrafficResponse, /mover\.to=impact\.b/);
assert.match(playerTrafficResponse, /P\.x=impact\.a\.x;P\.z=impact\.a\.z/);
assert.doesNotMatch(playerTrafficResponse, /approachA|approachB/, "player response must not let either vehicle continue based on attacker classification");
const roadFunction = gameSource.match(/function trafficRoadAt\(x,z\)\{[\s\S]*?\n\}/)?.[0];
assert.ok(roadFunction, "game traffic road-boundary check should exist");
const trafficRoadAt = new Function("PLACES", "AIRPORT_W", "AIRPORT_D", "onRoad", `${roadFunction}; return trafficRoadAt;`)(
  [{ kind: "airport", x: 0, z: -728 }], 560, 420, () => true,
);
const poseFunction = gameSource.match(/function trafficPoseOnRoad\(body\)\{[\s\S]*?\n\}/)?.[0];
assert.ok(poseFunction, "game traffic footprint check should exist");
const trafficPoseOnRoad = new Function("trafficRoadAt", "trafficInParking", "VehicleCollision", `${poseFunction}; return trafficPoseOnRoad;`)(
  trafficRoadAt, () => false, collision,
);
assert.equal(trafficRoadAt(0, -856), false, "AI traffic must not treat the airport runway as a city road");
assert.equal(trafficRoadAt(0, -728), false, "AI traffic must not cross the airport apron");
assert.equal(trafficRoadAt(0, -615), true, "AI traffic may use the designated airport access road");
assert.equal(trafficRoadAt(130, -615), false, "AI traffic must stay within the airport access road's painted width");
assert.equal(trafficRoadAt(-28, -548), true, "AI traffic may use the connected airport gate road");
assert.equal(trafficRoadAt(0, -693), false, "AI traffic must not cut across airport grounds between lanes");
assert.equal(trafficRoadAt(800, 0), true, "ordinary connected city roads remain available to AI traffic");
assert.equal(trafficPoseOnRoad({ x: 0, z: -615, angle: Math.PI / 2, halfLength: 2.2, halfWidth: 1.2 }), true, "full vehicle footprint should fit on the airport access road");
assert.equal(trafficPoseOnRoad({ x: 130, z: -615, angle: Math.PI / 2, halfLength: 2.2, halfWidth: 1.2 }), false, "vehicle corners outside the airport road must be rejected");

assert.equal(collision.boxIntersects(car(0, 0), car(0, -4.39)), true, "touching car footprints should collide");
assert.equal(collision.boxIntersects(car(0, 0), car(0, -4.43)), false, "a visible gap between cars should remain clear");
assert.equal(collision.boxIntersects(car(0, 0, Math.PI / 2), car(4.43, 0, Math.PI / 2)), false, "rotated cars should use their transformed footprint");

const fastFrom = car(-6, 0, Math.PI / 2), fastTo = car(6, 0, Math.PI / 2), stationary = car(0, 0, Math.PI / 2);
assert.equal(collision.boxIntersects(fastFrom, stationary), false, "fast car begins clear");
assert.equal(collision.boxIntersects(fastTo, stationary), false, "fast car ends clear");
assert.notEqual(collision.sweptBoxes(fastFrom, fastTo, stationary, stationary), null, "swept car collision must catch a pass-through between frames");
const opposingPlayerFrom = car(-8, 0, Math.PI / 2), opposingPlayerTo = car(8, 0, Math.PI / 2);
const fasterAiFrom = car(8, 0, Math.PI / 2), fasterAiTo = car(-18, 0, Math.PI / 2);
const opposingImpact = collision.resolvePairAtFirstContact(opposingPlayerFrom, opposingPlayerTo, fasterAiFrom, fasterAiTo);
assert.ok(opposingImpact, "a high-speed player and faster AI must produce a contact response");
assert.ok(opposingImpact.approach.approachB > opposingImpact.approach.approachA * 1.2 + .04, "the AI-dominant case should be covered");
assert.equal(collision.boxIntersects(opposingPlayerTo, opposingImpact.b), false, "the old endpoint-only check could miss a player that had already crossed the AI");
assert.notEqual(collision.sweptBoxes(opposingPlayerFrom, opposingPlayerTo, opposingImpact.b, opposingImpact.b), null, "the player's uncorrected path still crosses the stopped AI");
assert.equal(collision.boxIntersects(opposingImpact.a, opposingImpact.b), false, "both cars must stop before their first contact even when the AI is approaching faster");
assert.ok(opposingImpact.safeT < opposingImpact.t, "the response should leave a small contact clearance");
const reversingImpact = collision.resolvePairAtFirstContact(car(0, -7), car(0, 7), car(0, 0), car(0, 0));
assert.ok(reversingImpact, "a reversing car must collide using its swept world-space motion");
assert.equal(collision.boxIntersects(reversingImpact.a, reversingImpact.b), false, "reverse impact must stop before overlap");
assert.equal(collision.resolvePairAtFirstContact(car(0, 0), car(0, -.2), car(0, 4.5), car(0, 4.7)), null, "separating contact must not pin cars together");
const playerFront = car(0, 0), rivalRear = car(0, 4.5);
const rearImpact = collision.contactApproach(playerFront, car(0, -0.1), rivalRear, car(0, 3.1), .5);
assert.ok(rearImpact.approachB > rearImpact.approachA, "a rear-ending rival should be identified as the vehicle driving into contact");
assert.ok(rearImpact.closing > 0, "closing contact should be distinguished from separating contact");
const separating = collision.contactApproach(playerFront, car(0, -0.2), rivalRear, car(0, 4.7), 0);
assert.ok(separating.closing < 0, "vehicles moving apart after contact should not be pinned together");

const cone = { x: 0, z: -2.85, radius: .7 };
assert.equal(collision.circleIntersectsBox(car(0, 0), cone), true, "car should touch a cone at its front bumper");
assert.equal(collision.circleIntersectsBox(car(0, 0), { x: 0, z: -3.05, radius: .7 }), false, "a gap ahead of the bumper should not count as contact");
assert.equal(collision.circleIntersectsBox(car(0, 0), { x: 1.95, z: 0, radius: .7 }), false, "a gap beside the car should not count as contact");
assert.notEqual(collision.sweptCircle(car(0, 4), car(0, -4), cone), null, "swept car collision must catch a cone between frames");

const wall = { x: 1.6, z: 0, angle: 0, halfLength: 3, halfWidth: .4 };
assert.equal(collision.boxIntersects(car(0, 0), wall), true, "a wall at the body edge should collide");
assert.equal(collision.boxIntersects(car(0, 0), { ...wall, x: 2.02 }), false, "a gap beside a wall should not count as contact");
assert.notEqual(collision.sweptBoxes(car(5, 0), car(-5, 0), wall, wall), null, "swept car collision must catch a wall between frames");
const angledWall = { x: 1.6, z: 0, angle: Math.PI / 2, halfLength: .4, halfWidth: 3 };
assert.equal(collision.boxIntersects(car(0, 0), angledWall), true, "rotated wall colliders should use the wall's transformed axes");
assert.equal(collision.boxIntersects(car(0, 0), car(4.5, 0)), false, "a nearby car with a visible side gap should not be an impact");
const barrier = { x: 0, z: 0, angle: 0, halfLength: .4, halfWidth: 6.5 };
assert.equal(collision.boxIntersects(car(0, 3), barrier), false, "a car near a barrier should not hit its distant center radius");
assert.equal(collision.boxIntersects(car(0, 2.6), barrier), true, "a car touching the barrier footprint should collide");

const raceHeading = theta => Math.atan2(-100 * Math.sin(theta), -70 * Math.cos(theta));
const startTheta = -Math.PI / 2 - .12, grid = [{ ...car(95 * Math.cos(startTheta), 65 * Math.sin(startTheta), raceHeading(startTheta)), halfLength: 2.4, halfWidth: 1.45 }];
const lanes = [-6, 5, -2, 7, -5, 2];
for (let i = 0; i < 6; i++) {
  const theta = -Math.PI / 2 - (.20 + i * .12), lane = lanes[i];
  grid.push({ ...car((100 + lane) * Math.cos(theta), (70 + lane) * Math.sin(theta), raceHeading(theta)), halfLength: 2.4, halfWidth: 1.45 });
}
for (let i = 0; i < grid.length; i++) for (let j = i + 1; j < grid.length; j++) {
  assert.equal(collision.boxIntersects(grid[i], grid[j]), false, `race grid vehicles ${i} and ${j} should start clear`);
}

console.log("Vehicle collision regression checks passed.");
