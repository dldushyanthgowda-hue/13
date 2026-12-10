const assert = require("node:assert/strict");
const test = require("node:test");
const timing = require("../race-timing.js");

test("reversing over the start line cannot earn laps", () => {
  const session = timing.newSession(2, -Math.PI / 2);
  for (let i = 0; i < 200; i++) {
    timing.advance(session, -Math.PI / 2 - .2, .1);
    timing.advance(session, -Math.PI / 2, .1);
  }
  assert.ok(Math.abs(session.progress) < 1e-8);
  assert.equal(session.lapTimes.length, 0);
});

test("timing survives the angular seam and interpolates finish-line crossings", () => {
  const session = timing.newSession(2, -Math.PI / 2);
  const angularSpeed = .93, dt = .09;
  for (let i = 1; i < 180; i++) {
    const angle = -Math.PI / 2 + angularSpeed * dt * i;
    timing.advance(session, Math.atan2(Math.sin(angle), Math.cos(angle)), dt);
  }
  assert.equal(session.lapTimes.length, 2);
  for (const time of session.lapTimes) assert.ok(Math.abs(time - timing.turn / angularSpeed) < 1e-8);
  assert.equal(timing.clock(69.99), "1:09.9");
});

test("replays are bounded, preserve the final sample, and interpolate across a heading wrap", () => {
  const ghost = timing.newRecording();
  for (let i = 0; i <= 80000; i++) {
    timing.record(ghost, i / 50, { x: Math.cos(i / 180) * 95, z: Math.sin(i / 180) * 65, ang: i / 180 });
  }
  timing.record(ghost, 1600.001, { x: 0, z: -65, ang: Math.PI / 2 }, true);
  assert.ok(timing.validGhost(ghost.samples));
  assert.ok(ghost.samples.length <= 500);
  assert.equal(ghost.samples.at(-1)[0], 1600001);
  assert.equal(timing.ghostPose(ghost.samples, 1601), null);
  const middle = timing.ghostPose([[0, 0, 0, 3100], [1000, 300, -200, -3100]], .5);
  assert.equal(middle.x, 1.5);
  assert.equal(middle.z, -1);
  assert.ok(Math.abs(middle.ang - Math.PI) < .001);
  assert.equal(timing.validGhost([[0,0,0,0],[0,0,0,0]]), false);
  assert.equal(timing.validGhost([[0,0,0,0],[1000,null,0,0]]), false);
});
