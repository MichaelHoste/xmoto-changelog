// The images and videos of the changelog, one or more per .md file (which gives
// the versions and tells the scenario). record.js films them.
//
//   name       the .md file, without .image.md or .video.md
//   clip_name  another clip of the same file ('2', '3')
//   sides      ['before', 'after'] if the file compares 2 versions, else ['after']
//   before, after  what differs on a side ({ version: another commit })
//   level, query   the level, or the address (?level=943&record=watch)
//   from, length   in seconds (no length: an image); slow: 2 = twice slower
//   width, height  of the game, or of the window (page: true); clip: [x, y, width, height]
//   view       { scale: pixels per meter, at: [x, y] (else it follows the bike) }
//   fit        its width on the page in pixels, if it isn't alone nor side by side
//   keys       [[second, key, how long]]; repeat: the repetition of the keyboard (early 2013)
//   drive      { speed } a careful driver; run: the run of ../../test/demo_video/run.json (level 943)
//   mouse, type    what the mouse does and what is typed (record.js)
const fs   = require('fs');
const path = require('path');

const SIDE = { width: 800, height: 600 }; // of a side by side
const PAGE = { page: true, width: 1280, height: 860 };
const GAME = [130, 60, 1020, 690];        // the game in this page, in December 2026

// A first run, then the level again with its ghost (2013)
const with_ghost = (seconds) => async ({ page, tick }) => {
  await page.evaluate(require('./page').drive, { speed: 5 });
  await page.evaluate((count) => { for (let i = 0; i < count; i++) window.__tick(1000 / 60); }, seconds * 60);
  await page.evaluate(() => {
    const { input } = window.__level;
    window.__driver = null;
    input.up = input.down = input.left = input.right = false;
    window.__level.restart(true);
  });
  await tick(1);
};

// A watched replay, from this second
const seek = (seconds) => async ({ page, tick }) => {
  await page.evaluate((time) => window.__level.replay_player.seek(time), Math.round(seconds * 100));
  await tick(16);
};

// The bike dropped from above (2013)
const drop = async ({ page }) => page.evaluate(() => {
  const { moto } = window.__level;
  const bodies = [moto.bike_body || moto.body, moto.left_wheel, moto.right_wheel].map((part) => part.GetBody ? part.GetBody() : part);
  const height = 1.1 * Math.abs(bodies[2].GetPosition().x - bodies[1].GetPosition().x);
  bodies.forEach((body) => { const place = body.GetPosition().Copy(); place.y += height; body.SetPosition(place); });
});

// Before the axles, the scale of the level couldn't change: the canvas is enlarged
// (and after them, else the texture of the ground isn't at the same scale)
const enlarge = (factor) => ({ page }) => page.evaluate((factor) => {
  const level = window.__level, { ctx } = level, translate = ctx.translate.bind(ctx), display = level.display.bind(level);
  level.display = () => {
    let calls = 0;
    ctx.translate = (x, y) => { translate(x, y); if (!calls++) ctx.scale(factor, factor); };
    display();
  };
}, factor);

const home_screen = () => {
  const icon   = fs.readFileSync(path.join(__dirname, '..', '..', 'web', 'icons', 'icon-512.png')).toString('base64');
  const colors = ['#5fb7d4', '#e8a85c', '#8bc48a', '#c98bb9', '#7f93d9', '#d97f7f', '#6fc2b0', '#b6a6e0', '#e0c86f', '#8fa3b8'];
  const app    = (color) => `<i style="background:${color}"></i>`;
  return `<style>
    body { margin: 0; width: 900px; height: 620px; background: linear-gradient(160deg, #35507f, #6d4f86 60%, #b0675f); font: 600 15px -apple-system, sans-serif; color: #fff; overflow: hidden }
    .phone { position: absolute; left: 270px; top: 50px; width: 360px; height: 720px; border-radius: 58px; background: #0c0d11; box-shadow: 0 40px 90px rgba(0,0,0,.55), inset 0 0 0 3px rgba(255,255,255,.16) }
    .screen { position: absolute; inset: 13px; border-radius: 46px; background: linear-gradient(170deg, #26406e, #56407a 60%, #a3625e); display: grid; grid-template-columns: repeat(4, 60px); gap: 34px 20px; justify-content: center; align-content: start; padding-top: 74px }
    i, img { display: block; width: 60px; height: 60px; border-radius: 15px; opacity: .55 }
    b { position: relative; display: block; width: 60px } b img { opacity: 1; box-shadow: 0 8px 22px rgba(0,0,0,.45) }
    b span { position: absolute; left: -20px; width: 100px; top: 65px; text-align: center; font-size: 13px; text-shadow: 0 1px 4px rgba(0,0,0,.6) }
  </style><div class="phone"><div class="screen">${colors.slice(0, 9).map(app).join('')}<b><img src="data:image/png;base64,${icon}"><span>XMoto</span></b>${colors.slice(8).map(app).join('')}</div></div>`;
};

// The video of a dialog (web/install_help.js), at each image: the clock of the page
// (page.js) doesn't move it. The mouse over the dialog: both in the top layer
const play_dialog_video = async (speed) => {
  const video = document.querySelector('dialog video'), mouse = document.getElementById('changelog-mouse');
  if (!video) return;
  if (!video.opened) {
    video.autoplay = false;
    video.src = URL.createObjectURL(await (await fetch(video.src)).blob()); // (the server of the versions can't send a part of a file)
    await new Promise((resolve) => video.addEventListener('loadeddata', resolve, { once: true }));
    video.pause();
    video.opened = performance.now();
    mouse.popover = 'manual';
    mouse.showPopover();
  }
  const image = Math.floor(Math.min((performance.now() - video.opened) / 1000 * speed, video.duration - 0.1) * 30);
  if (image == video.image) return;
  video.image = image;
  const shown = new Promise((resolve) => video.requestVideoFrameCallback(resolve));
  video.currentTime = (image + 0.5) / 30;
  await shown;
};

module.exports = [
  // 2013
  { name: '2013/08-26/01-first-level-in-a-browser', no_bike: true, restart: false, clip: [0, 228, 960, 220], density: 2 },
  { name: '2013/08-30/01-something-to-roll', no_bike: true, level: 'l1038.lvl', width: 2000, clip: [100, 560, 1100, 370], length: 8,
    keys: [[0.5, 'right', 0.02], [1, 'right', 0.02], [1.5, 'right', 0.02], [4, 'left', 0.02], [4.4, 'left', 0.02], [4.8, 'left', 0.02], [5.2, 'left', 0.02]] },
  { name: '2013/09-01/01-the-bike-moves', length: 8, width: 2000, clip: [100, 560, 1100, 370], keys: [[0.4, 'up', 0.9], [2.4, 'down', 1], [4.6, 'up', 1.1]], repeat: true },
  { name: '2013/09-13/01-axles', setup: enlarge(4.6) },
  { name: '2013/09-20/01-suspensions', ...SIDE, from: 0.02, length: 4, slow: 4, after: { version: 'c6a75e8' }, view: { scale: 200 }, setup: drop },
  { name: '2013/09-22/01-the-rider', ...SIDE, length: 6, sides: ['before', 'after'], before: { version: '1f2c73b' }, after: { version: '4aa3237' }, keys: [[0.8, 'up', 2], [3.5, 'left', 0.6]], repeat: true, view: { scale: 130 } },
  { name: '2013/09-24/01-first-ghost', level: 'l3.lvl', length: 5, setup: with_ghost(8), drive: { speed: 6.5 } },
  { name: '2013/09-26/01-order-of-blocks', level: 'l1287.lvl', hd: true, view: { scale: 30, at: [0, 14] } },
  { name: '2013/09-27/01-proud-of-the-rider', ...SIDE, length: 5, keys: [[0, 'up', 1.2], [2, 'left', 0.5], [3, 'up', 1], [4.4, 'right', 0.5]], repeat: true, view: { scale: 130 } },
  { name: '2013/10-06/01-flip', level: 'l1038.lvl', length: 7, view: { scale: 110 }, keys: [[0.3, 'up', 0.8], [1.6, 'space', 0.1], [2, 'up', 0.9], [3.6, 'space', 0.1], [4, 'up', 0.9], [5.6, 'space', 0.1], [6, 'up', 0.7]] },
  { name: '2013/10-07/01-thrown-off', level: 'l3.lvl', length: 5, keys: [[0, 'up', 2.5], [0.8, 'left', 1.7]], view: { scale: 100 } },
  { name: '2013/10-07/02-sprites-real-size', level: 'l1.lvl', hd: true, view: { scale: 80, at: [-4.2, 1.5] } },
  { name: '2013/10-08/01-grass', level: 'l1.lvl', hd: true, view: { scale: 85, at: [-5, 1.4] } },
  { name: '2013/10-11/01-strawberries', level: 'l8.lvl', from: 1.5, length: 7, drive: { speed: 5 } },
  { name: '2013/10-13/01-2847-levels', mosaic: ['l1010.lvl', 'l1042.lvl', 'l1287.lvl', 'l943.lvl', 'l74.lvl', 'l1007.lvl', 'l285.lvl', 'l769.lvl', 'l8.lvl', 'l1240.lvl', 'l1052.lvl', 'l607.lvl', 'l1.lvl', 'l254.lvl', 'l817.lvl', 'l1204.lvl', 'l2207.lvl', 'l1990.lvl'] },
  { name: '2013/10-13/02-animated-sprites', ...SIDE, level: 'l8.lvl', length: 3, view: { scale: 170, at: [21, -4] } },
  { name: '2013/11-16/01-zoom-and-brakes', level: 'l1010.lvl', width: 1000, length: 6, setup: ({ page }) => page.mouse.move(500, 300),
    each: async (time, { page }) => { if (time > 0.6 && time < 2.2) await page.mouse.wheel(0, 14); if (time > 3.4 && time < 5) await page.mouse.wheel(0, -14); } },
  { name: '2013/11-22/01-chrono', level: 'l1.lvl', width: 1000, from: 2.5, drive: { speed: 5 }, show_chrono: true },
  { name: '2013/11-24/01-moving-sky', ...SIDE, level: 'l1.lvl', length: 6, drive: { speed: 6 } },
  { name: '2013/11-25/01-ugly-mode', level: 'l1.lvl', width: 1000, sides: ['before', 'after'], from: 0.6, before: { version: '0f22253' }, after: { version: '0f22253', keys: [[0, 'u', 0.1]] } },
  { name: '2013/11-29/01-deadly-wreckers', level: 'l8.lvl', width: 1000, from: 5, length: 6, drive: { speed: 2.6 } },

  // 2014-2016
  { name: '2014/03-12/01-automatic-zoom', ...SIDE, level: 1010, length: 8, drive: { speed: 14 } },
  { name: '2014/03-23/01-new-design', page: true, width: 1280, height: 780, hide: false, level: 'l1.lvl' },
  { name: '2014/03-23/02-play-with-the-physics', ...SIDE, sides: ['before', 'after'], length: 8, drive: { speed: 9 },
    before: { version: '9778f20', query: 'level=1010&debug=false&left_wheel.radius=0.55' }, after: { version: '9778f20', query: 'level=1010&debug=false&gravity=2.5' } },
  { name: '2014/03-23/03-debug-mode', length: 7, drive: { speed: 9 }, before: { query: 'level=1010&debug=false' }, after: { query: 'level=1010&debug=true' } },
  { name: '2014/03-24/01-previous-next', page: true, width: 1280, height: 760, density: 1, length: 6, query: 'level=2',
    mouse: [[0, [640, 600]], [1.2, '#next-level', 'load'], [2.8, '#next-level', 'load'], [4.4, '#next-level', 'load'], [6, [1100, 640]]] },
  { name: '2014/04-05/01-livelier-camera', ...SIDE, level: 1010, length: 8, drive: { speed: 14 } },
  { name: '2016/10-16/01-front-and-back', level: 5759, hd: true, view: { scale: 45, at: [-22.5, 7.5] } },

  // May - September 2026
  { name: '2026/06-01/01-golden-rings', level: 943, hd: true, from: 0.35, view: { scale: 75, at: [12, -6] } },
  { name: '2026/06-02/01-grass-like-xmoto', level: 1010, hd: true, view: { scale: 110 } },
  { name: '2026/06-08/01-fullscreen', page: true, width: 1280, height: 800, density: 1, query: 'level=1', length: 6, keys: [[1.5, 'f', 0.1]], drive: { speed: 5 } },
  { name: '2026/06-08/02-custom-borders', level: 3266, hd: true, view: { scale: 32, at: [16, 8] } },
  { name: '2026/06-09/01-continuous-ground', level: 1136, hd: true, view: { scale: 60, at: [2, 27] } },
  { name: '2026/06-11/01-parallax', ...SIDE, level: 943, length: 5.5, keys: [[0, 'up', 6]] },
  { name: '2026/06-12/01-sprites-in-place', level: 8160, hd: true, view: { scale: 48, at: [18.3, 0.8] } },
  { name: '2026/06-12/02-animation-speed', width: 640, height: 480, level: 943, length: 4, view: { scale: 170, at: [11.4, -6.4] } },
  { name: '2026/06-13/01-clouds-upside-down', level: 943, hd: true, view: { scale: 85, at: [-20, -4] } },
  { name: '2026/06-13/02-too-much-grass', level: 943, hd: true, view: { scale: 48, at: [71, -2.8] } },
  { name: '2026/06-29/01-animated-textures', ...SIDE, level: 7388, length: 6, view: { scale: 110, at: [26.2, -1] } },
  { name: '2026/07-01/01-borders-and-blocks', level: 1136, hd: true, view: { scale: 60 } },
  { name: '2026/07-22/01-colors', level: 10525, hd: true, view: { scale: 48 } },
  { name: '2026/07-22/01-colors', clip_name: '2', level: 4475, hd: true, view: { scale: 48 } },
  { name: '2026/07-25/01-living-sky', ...SIDE, level: 1637, length: 8, view: { scale: 60 } },
  { name: '2026/07-25/01-living-sky', clip_name: '2', ...SIDE, level: 8538, length: 8, view: { scale: 60 } },
  { name: '2026/07-27/01-level-name', level: 943, length: 4, css: '#level-name { display: block !important }', setup: ({ page }) => page.evaluate(() => window.__level.show_level_name()) },
  { name: '2026/07-28/01-217-new-levels', mosaic: [13265, 13305, 13325, 13377, 13419, 13781, 13794, 13965, 14012, 14108, 14175, 14024], view: { scale: 50 } },
  { name: '2026/07-30/01-animated-borders', level: 1641, length: 6, view: { scale: 55 } },
  { name: '2026/08-03/01-new-physics-engine', ...SIDE, level: 1010, length: 9, drive: { speed: 12 } },
  { name: '2026/08-03/02-missing-edge', level: 10731, hd: true, view: { scale: 60 } },
  { name: '2026/08-13/01-fullscreen-button', page: true, width: 1280, height: 780, level: 1, hide: [], from: 0.8, mouse: [[0, [640, 420]], [0.6, [660, 430]]] },
  { name: '2026/08-13/03-turn-around-in-place', ...SIDE, level: 1, length: 5, slow: 2, view: { scale: 170 }, keys: [[0.8, 'space', 0.05], [1.3, 'space', 0.05], [1.8, 'space', 0.05], [2.3, 'space', 0.05]] },

  // December 2026
  { name: '2026/12-12/01-rider-proportions', level: 1, hd: true, view: { scale: 210 } },
  { name: '2026/12-12/02-bouncier-crashes', ...SIDE, level: 1, length: 5, slow: 1.5, view: { scale: 110 }, keys: [[0, 'up', 4], [0.4, 'left', 3]] },
  { name: '2026/12-13/01-edge-colors', level: 8619, hd: true, view: { scale: 50 } },
  { name: '2026/12-16/01-original-physics', ...SIDE, level: 943, length: 10, run: true },
  { name: '2026/12-16/02-living-levels', sides: ['after'], after: { version: '0893e1d' }, level: 11600, query: 'level=11600&record=watch', length: 9, setup: seek(31), css: '.rp-player, #levels-block { display: none !important }' },
  { name: '2026/12-16/02-living-levels', clip_name: '2', sides: ['after'], after: { version: '0893e1d' }, level: 3110, query: 'level=3110&record=watch', length: 9, setup: seek(37.6), css: '.rp-player, #levels-block { display: none !important }' },
  { name: '2026/12-16/03-moving-blocks', sides: ['after'], after: { version: '0893e1d' }, level: 4304, query: 'level=4304&record=watch', length: 8, setup: seek(18), clean: true },
  { name: '2026/12-16/03-moving-blocks', clip_name: '2', fit: 750, sides: ['after'], after: { version: '0893e1d' }, level: 4129, query: 'level=4129&record=watch', length: 7, setup: seek(14), clean: true },
  { name: '2026/12-16/03-moving-blocks', clip_name: '3', fit: 750, sides: ['after'], after: { version: '0893e1d' }, level: 4154, query: 'level=4154&record=watch', length: 6, setup: seek(4), clean: true },
  { name: '2026/12-16/04-smoke-and-fire', ...SIDE, level: 11601, length: 5, clean: true, view: { scale: 75, at: [-8, -6] } },
  { name: '2026/12-16/05-world-records', ...PAGE, density: 1.5, clip: [130, 20, 1020, 690], hide: [], query: 'level=943&record=race', from: 5, length: 9, run: true },
  { name: '2026/12-16/07-time-in-the-game', level: 943, width: 640, height: 400, density: 2, from: 12, run: true, css: '.rp-player, #levels-block { display: none !important }' },
  { name: '2026/12-17/01-list-of-levels', ...PAGE, density: 1.5, query: 'level=943', length: 10, type: [[2.4, 'snake']],
    mouse: [[0, [640, 700]], [1.2, '.level-picker-button', 'click'], [2.2, [700, 420]], [5, [600, 143], 'click'], [6.3, '.lp-open-button', 'load'], [7.4, [700, 760]]] },
  { name: '2026/12-17/03-replay-player', ...PAGE, density: 1.5, clip: GAME, query: 'level=943&record=watch', setup: seek(20), length: 11,
    mouse: [[0, [640, 420]], [1.4, '.rp-play', 'click'], [2.4, '.rp-play', 'click'], [3.8, '.rp-timeline@0.32', 'down'], [6.2, '.rp-timeline@0.12', 'up', 2.2], [7.6, '.rp-speed-button', 'click'], [8.8, '.rp-speed-option[data-speed="0.5"]', 'click'], [11, [700, 500], null, 1.5]] },
  { name: '2026/12-17/04-favorites', ...PAGE, density: 3, clip: [160, 668, 440, 76], query: 'level=943', length: 5, mouse: [[0, [560, 735]], [1.2, '#level-favorite', 'click'], [1.9, [520, 735]], [3.2, '#level-favorite', 'click'], [4, [560, 735]]] },
  { name: '2026/12-17/05-messages', level: 943, width: 1000, from: 3.4, keys: [[0, 'up', 6], [1, 'left', 4]], css: '.rp-player, #levels-block { display: none !important }' },
  { name: '2026/12-18/01-on-your-phone', phone: true, query: 'level=943&mobile=true', from: 18.9, length: 11, touch_run: true },
  { name: '2026/12-18/02-install-it', drawn: home_screen, width: 900, height: 620 },
  { name: '2026/12-18/03-finish-panel', ...PAGE, density: 1.5, clip: GAME, query: 'level=1', from: 4.5, length: 7, drive: { speed: 7 } },
  { name: '2026/12-18/04-ahead-or-behind', ...PAGE, density: 1.5, clip: GAME, query: 'level=943', from: 5.5, length: 7, run: true },
  { name: '2026/12-18/05-bar-under-the-game', ...PAGE, clip: [130, 380, 1020, 330], query: 'level=943', from: 0.5, mouse: [[0, [700, 560]], [0.4, [690, 600]]] },
  { name: '2026/12-18/06-checkpoints', ...SIDE, level: 12273, length: 4, clean: true, keys: [[0, 'up', 1.6]] },
  { name: '2026/12-18/07-logo-and-arrows', ...PAGE, query: 'level=943', hide: [], from: 0.2 },
  { name: '2026/12-18/08-fullscreen-sky', page: true, width: 1600, height: 900, density: 1, query: 'level=1', from: 0.5, setup: async ({ page }) => { await page.keyboard.press('f'); await page.waitForTimeout(500); } },
  { name: '2026/12-19/02-phone-settings', phone: true, query: 'level=943&mobile=true', from: 0.8, setup: ({ page }) => page.evaluate(() => { const gear = document.querySelector('.tc-settings, .tc-gear, [title*="ettings"]'); gear.click(); }) },
  { name: '2026/12-19/05-calmer-screen', phone: true, query: 'level=943&mobile=true', from: 6, touch_run: true },
  { name: '2026/12-19/06-sharper', level: 943, width: 480, height: 300, density: 2, lossless: true, clean: true, view: { scale: 95, at: [-24.4, -7] } },
  { name: '2026/12-19/08-debug-view', level: 943, from: 10.5, run: true, clean: true, no_ghost: true, before: { query: 'level=943' }, after: { query: 'level=943&debug=true&debug_physics=true' } },
  { name: '2026/12-20/01-the-right-sky', level: 6313, hd: true, clean: true, view: { scale: 50 } },
  { name: '2026/12-20/01-the-right-sky', clip_name: '2', level: 13193, hd: true, clean: true, view: { scale: 50 } },
  { name: '2026/12-20/02-behind-the-blocks', level: 1686, hd: true, clean: true, view: { scale: 60, at: [-37, 21.5] } },
  { name: '2026/12-20/03-far-textures', level: 5096, hd: true, clean: true, view: { scale: 105, at: [19.5, 5] } },
  { name: '2026/12-20/04-layers-in-place', level: 943, hd: true, clean: true, view: { scale: 70 } },
  { name: '2026/12-20/05-clean-sprites', level: 4206, hd: true, clean: true, view: { scale: 75, at: [0.5, -3.5] } },
  { name: '2026/12-20/06-instant-list', ...PAGE, query: 'level=943', from: 1.2, mouse: [[0, [640, 500]], [0.6, '.level-picker-button', 'click'], [1.2, [640, 420]]] },
  { name: '2026/12-20/07-medals', ...PAGE, clip: GAME, query: 'level=1', bests: { 'l1.lvl': 812 }, from: 9.5, drive: { speed: 7 } },
  { name: '2026/12-22/01-start-screen', phone: true, start_screen: true, query: 'level=943&mobile=true', from: 0.5 },
  { name: '2026/12-22/01-start-screen', clip_name: '2', phone: true, start_screen: true, width: 390, height: 844, context: { isMobile: true, hasTouch: true, deviceScaleFactor: 2, viewport: { width: 390, height: 844 } }, query: 'level=943&mobile=true', from: 0.5 },
  { name: '2026/12-23/02-smoother-everything', ...SIDE, level: 943, from: 9, length: 7, slow: 5, clean: true, no_fullscreen: true, view: { scale: 130 }, run: true },
  { name: '2026/12-23/03-replay-controls', ...PAGE, clip: GAME, no_fullscreen: true, query: 'level=943&record=watch', setup: seek(20), from: 0.5, mouse: [[0, [640, 420]], [0.4, [660, 430]]] },
  { name: '2026/12-26/01-fills-the-window', page: true, width: 1440, height: 860, query: 'level=943', hide: [], from: 0.5 },
  { name: '2026/12-26/02-controls-fade', phone: true, query: 'level=943&mobile=true', length: 6, touch_run: true },
  { name: '2026/12-26/06-replay-blocks', page: true, width: 1280, height: 800, density: 1.5, query: 'level=4304&record=watch', setup: seek(24), length: 6,
    mouse: [[0, [640, 420]], [1.3, '.rp-timeline@0.5', 'down'], [4.6, '.rp-timeline@0.36', 'up', 2.8], [6, [700, 480]]] },
  { name: '2026/12-28/01-level-packs', page: true, width: 920, height: 500, query: 'level=943', clean: true, length: 10.3, poster: 4.2,
    setup: async ({ page }) => { await page.evaluate(() => { window.__level.paused = true; document.querySelector('#level-picker-button').click(); }); await page.waitForTimeout(500); },
    mouse: [[0, [480, 62]], [1.3, '.lp-pack-button@0.9', 'click', 0.8], [3.1, '.lp-crappy@0.87', 'click', 0.9], [5.2, '.lp-pack-option[data-index="7"]', null, 0.9], [6, '.lp-pack-option[data-index="7"]', 'click'], [7.9, '#lp-row-7@0.36', null, 0.8]] },
  { name: '2026/12-29/01-how-to-install-it', page: true, width: 920, height: 510, query: 'level=943&width=820&height=440', fps: 30, length: 13, poster: 7,
    css: '#changelog-mouse { margin: 0; padding: 0; border: 0; overflow: visible; background: none } .ih-content video { border-radius: 30px }',
    setup: async ({ page, tick }) => { for (let i = 0; i < 90; i++) await tick(1000 / 60); await page.evaluate(() => { window.__level.paused = true; scrollTo(0, document.body.scrollHeight); }); },
    mouse: [[0, [650, 455]], [0.9, '.app-links [data-system=android]', null, 0.5], [1.7, '.app-links [data-system=android]', 'click'], [2.8, [860, 440], null, 0.7]],
    each: (time, { page }) => page.evaluate(play_dialog_video, 1.35) },
];
