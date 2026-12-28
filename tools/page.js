// Functions run in the page of the game (Playwright), for every version since 2013

// The clock of the page: the real one until __freeze(), then __tick(ms) moves
// it and draws an image (Date, performance.now, the timers, the CSS animations)
const install_clock = () => {
  const RealDate = Date, real_now = performance.now.bind(performance);
  const { setTimeout: set_timeout, clearTimeout: clear_timeout, requestAnimationFrame: request_frame, cancelAnimationFrame: cancel_frame } = window;
  const origin = RealDate.now() - real_now();
  let frozen = false, time = 0, last_id = 1e6;
  const now    = () => frozen ? time : real_now();
  const timers = new Map(), frames = new Map();

  performance.now = now;
  window.Date = class extends RealDate {
    constructor(...args) { if (args.length) super(...args); else super(Math.floor(origin + now())); }
    static now() { return Math.floor(origin + now()); }
  };

  const plan = (id) => {
    const timer = timers.get(id);
    timer.real = set_timeout(() => { if (!frozen) fire(id); }, Math.max(0, timer.due - now()));
  };
  const fire = (id) => {
    const timer = timers.get(id);
    if (!timer) return;
    if (timer.every === undefined) timers.delete(id);
    else { timer.due += Math.max(timer.every, 1); if (!frozen) plan(id); }
    timer.callback(...timer.args);
  };
  const add = (callback, ms = 0, args, every) => {
    if (typeof callback != 'function') return 0;
    const id = ++last_id;
    timers.set(id, { callback, args, every, due: now() + (+ms || 0) });
    if (!frozen) plan(id);
    return id;
  };
  window.setTimeout    = (callback, ms, ...args) => add(callback, ms, args);
  window.setInterval   = (callback, ms, ...args) => add(callback, ms, args, +ms || 0);
  window.clearTimeout  = window.clearInterval = (id) => { const timer = timers.get(id); if (timer) { clear_timeout(timer.real); timers.delete(id); } };
  window.requestAnimationFrame = (callback) => {
    const id = ++last_id;
    frames.set(id, { callback, real: frozen ? 0 : request_frame(() => { if (!frozen && frames.delete(id)) callback(now()); }) });
    return id;
  };
  window.cancelAnimationFrame = (id) => { const frame = frames.get(id); if (frame) { cancel_frame(frame.real); frames.delete(id); } };

  window.__freeze = () => { if (!frozen) { time = real_now(); frozen = true; } };
  window.__tick = (ms) => {
    const end = time + ms;
    for (;;) {
      let next = null;
      timers.forEach((timer, id) => { if (timer.due <= end + 1e-6 && (!next || timer.due < next.due)) next = { id, due: timer.due }; });
      if (!next) break;
      time = Math.max(time, next.due);
      fire(next.id);
    }
    time = end;
    if (window.__driver) window.__driver(ms);
    const waiting = [...frames.values()];
    frames.clear();
    waiting.forEach(({ callback }) => callback(time));
    document.getAnimations().forEach((animation) => {
      if (animation.__time === undefined) { animation.pause(); animation.__time = +animation.currentTime || 0; }
      else animation.__time += ms;
      if (animation.__time >= animation.effect.getComputedTiming().endTime) animation.finish();
      else animation.currentTime = animation.__time;
    });
  };

  // (the same random numbers each time)
  let seed = 1;
  Math.random = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
};

// The camera: { scale: pixels per meter, at: [x, y] (else it follows the bike), keep: its own moves stay }
const set_view = ({ scale, at, keep }) => {
  const level = window.__level, camera = level.camera;
  if (!camera) { // (2013: the scale is in the level, centered on the bike)
    if (scale) level.scale = { x: scale, y: -scale };
    if (at) { // (the camera asks the position of the bike first, twice: x and y)
      const place = { x: at[0], y: at[1] - 0.25 }, display = level.display.bind(level);
      level.display = (...args) => {
        const { moto } = level, position = Object.getPrototypeOf(moto).position.bind(moto);
        let asked = 0;
        moto.position = () => asked++ < 2 ? place : position();
        display(...args);
        delete moto.position;
      };
    }
  } else if (camera.offset && camera.death_offset !== undefined || 'manual_factor' in camera) { // (X-Moto's camera)
    if (scale) { const factor = scale / (level.options.zoom || 85); camera.manual_factor = factor; }
    if (at) camera.target = () => ({ x: at[0], y: at[1] });
    if (at || !keep) camera.use_zoom = false, camera.zoom = 0.24;
    camera.snap = true; camera.move(); camera.compute_aabb();
  } else {
    if (scale) camera.scale = Object.assign(camera.scale, { x: scale, y: -scale });
    if (at) camera.target = () => ({ x: at[0], y: at[1] });
    if (!keep) camera.move = () => { if (camera.compute_aabb) camera.compute_aabb(); };
    if (camera.compute_aabb) camera.compute_aabb(); // (what isn't in its box is hidden)
    if (level.buffer && level.buffer.redraw) level.buffer.redraw();
  }
};

const bike = () => {
  const { moto } = window.__level;
  const state = moto.physics && moto.physics.state;
  if (state && state.center) return { x: state.center.x, y: state.center.y, angle: 0, dead: !!moto.dead };
  const body = moto.body || moto.left_wheel;
  const at   = body.GetPosition ? body.GetPosition() : body.getPosition();
  return { x: at.x, y: at.y, angle: body.GetAngle ? body.GetAngle() : body.getAngle(), dead: !!moto.dead };
};

// A careful driver: it keeps the bike
// level and its speed (meters per second) with the keys of the game
const drive = ({ speed, until = 1e9, lean = 0 }) => {
  const level = window.__level;
  let last = null, elapsed = 0;
  window.__driver = (ms) => {
    const { moto, input } = level, body = moto.body;
    elapsed += ms / 1000;
    const bike  = moto.physics && moto.physics.state && moto.physics; // (X-Moto's physics)
    if (!(bike || body) || !input) return;
    const at    = bike ? bike.state.center : body.GetPosition ? body.GetPosition() : body.getPosition();
    let   angle = bike ? Math.atan2(bike.state.frame_rot[2], bike.state.frame_rot[0]) : body.GetAngle ? body.GetAngle() : body.getAngle();
    angle = Math.atan2(Math.sin(angle - lean), Math.cos(angle - lean));
    const now   = { x: at.x, y: at.y, angle };
    const turn  = last ? (now.angle - last.angle) / ms * 1000 : 0;
    const pace  = last ? Math.hypot(now.x - last.x, now.y - last.y) / ms * 1000 : 0;
    const tilt  = angle + turn * 0.25;
    last = now;
    const riding = elapsed < until;
    input.up    = riding && pace < speed;
    input.down  = !riding || pace > speed * 1.6;
    input.left  = tilt < -0.35;
    input.right = tilt > 0.35;
  };
};

// A run of ../../test/demo_video/run.json with the keys of the game. since: the second
// of the run where the clip starts
const play_run = (run) => {
  const level = window.__level, { input } = level;
  const press = (step) => {
    const [throttle, lean] = run.keys[Math.floor(step / run.steps_per_key)] || [0, 0];
    Object.assign(input, { up: throttle > 0, down: throttle < 0, left: lean > 0, right: lean < 0 });
    if (run.turns.includes(step)) input.space = true; // (one step)
  };
  if (window.xmoto_level) { // (X-Moto's physics: at each step, the run is exact)
    let steps = 0, started = false, space = false;
    level.need_to_restart = true;
    // (every version ends its step with input.space = false, then restarts)
    Object.defineProperty(input, 'space', { configurable: true, get: () => space, set: (value) => {
      space = value;
      if (value || (!started && !level.need_to_restart)) return;
      started = true;
      press(steps++);
    } });
    while (!started) window.__tick(10);
  } else {
    let elapsed = 0;
    window.__driver = (ms) => { elapsed += ms; press(Math.floor(elapsed / 10)); };
  }
};

module.exports = { play_run, drive, install_clock, set_view, bike };
