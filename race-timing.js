(function (root) {
  "use strict";

  const turn = Math.PI * 2;
  const wrap = angle => Math.atan2(Math.sin(angle), Math.cos(angle));

  function clock(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "—";
    const tenths = Math.floor(seconds * 10 + 1e-8);
    return Math.floor(tenths / 600) + ":" + String(Math.floor(tenths / 10) % 60).padStart(2, "0") + "." + tenths % 10;
  }

  function newSession(laps, theta) {
    return { laps, theta, progress: 0, elapsed: 0, lapStart: 0, lapTimes: [], wrongWay: 0 };
  }

  function advance(session, theta, dt) {
    const delta = wrap(theta - session.theta);
    session.theta = theta;
    session.progress += delta;
    session.elapsed += dt;
    if (delta < -0.0001) session.wrongWay = Math.min(1, session.wrongWay + dt);
    else session.wrongWay = Math.max(0, session.wrongWay - dt);

    const nextLine = (session.lapTimes.length + 1) * turn;
    if (session.lapTimes.length >= session.laps || session.progress + 1e-9 < nextLine || delta <= 0) return false;
    const overshoot = Math.max(0, Math.min(1, (session.progress - nextLine) / delta));
    const crossingTime = session.elapsed - dt * overshoot;
    session.lapTimes.push(crossingTime - session.lapStart);
    session.lapStart = crossingTime;
    return true;
  }

  // A long run gradually drops alternate samples to keep its replay small enough for local storage.
  function newRecording() {
    return { samples: [], interval: 120 };
  }

  function record(recording, time, pose, final = false) {
    const samples = recording.samples, t = Math.round(time * 1000);
    const previous = samples[samples.length - 1];
    if (previous && !final && t - previous[0] < recording.interval) return;
    if (previous && t <= previous[0]) {
      if (!final) return;
      samples.pop();
    }
    samples.push([t, Math.round(pose.x * 100), Math.round(pose.z * 100), Math.round(wrap(pose.ang) * 1000)]);
    if (samples.length > 500) {
      recording.samples = samples.filter((_, i) => i % 2 === 0);
      recording.interval *= 2;
    }
  }

  function validGhost(samples) {
    return Array.isArray(samples) && samples.length >= 2 && samples.length <= 500 &&
      samples[0]?.[0] === 0 && samples.every((sample, i) => Array.isArray(sample) &&
        sample.length === 4 && sample.every(Number.isSafeInteger) && Math.abs(sample[1]) <= 16000 &&
        Math.abs(sample[2]) <= 16000 && Math.abs(sample[3]) <= 3142 && (!i || sample[0] > samples[i-1][0]));
  }

  function ghostPose(samples, time) {
    const t = time * 1000;
    if (t < 0 || t > samples[samples.length - 1][0]) return null;
    let lo = 0, hi = samples.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid][0] > t) hi = mid;
      else lo = mid;
    }
    const a = samples[lo], b = samples[hi], f = (t - a[0]) / (b[0] - a[0]);
    return {
      x: (a[1] + (b[1] - a[1]) * f) / 100,
      z: (a[2] + (b[2] - a[2]) * f) / 100,
      ang: a[3] / 1000 + wrap((b[3] - a[3]) / 1000) * f
    };
  }

  const api = { turn, clock, newSession, advance, newRecording, record, validGhost, ghostPose };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.C13RaceTiming = api;
})(globalThis);
