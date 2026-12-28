// Films the images and the videos of the changelog (shots.js), in the versions
// of the time (versions.js), next to their .md file:
//
//   node changelog/tools/record.js [--draft|--encode] [name...]
//
// "name": a part of the path of the .md file (ex. 2013/10-08 or grass). --draft: a
// contact sheet per shot in /tmp instead (6 images per side), to prepare it.
// --encode: only compresses the images and videos again, from the images of the last filming
// (kept in /tmp, 5 GB for everything).
//
// This repository has to be the folder changelog/ of the game
// (github.com/MichaelHoste/xmoto.io), with its full git history and its
// node_modules. Requires ffmpeg, cwebp and, for the world records, records/.
const { chromium } = require('playwright');
const { execFileSync, execFile } = require('child_process');
const fs   = require('fs');
const os   = require('os');
const path = require('path');
const { serve, git } = require('./versions');
const { install_clock, set_view, bike, drive, play_run } = require('./page');

const OUTPUT  = path.join(__dirname, '..');
const TEMP    = path.join(os.tmpdir(), 'xmoto-changelog');
const DRAFT   = process.argv.includes('--draft');
const ENCODE  = process.argv.includes('--encode');
const wanted  = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const SHOTS   = require(process.env.SHOTS || './shots');
const { start_run } = require('../../test/demo_video/page');
const RUN     = require('../../test/demo_video/run.json'); // (level 943)
const KEYS    = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space', enter: 'Enter', u: 'u', f: 'f', e: 'e' };
const JOBS    = +(process.env.JOBS || 8);

const run = (command, args) => new Promise((resolve, reject) => execFile(command, args, (error, out, err) => error ? reject(new Error(err || error.message)) : resolve(out)));

// The .md file of a shot and its versions: { before:, after: }
const change = (shot) => {
  const dir  = path.join(OUTPUT, path.dirname(shot.name));
  const file = fs.readdirSync(dir).find((name) => name.endsWith('.md') && name.startsWith(path.basename(shot.name) + '.'));
  if (!file) throw new Error(`${shot.name}: no .md file`);
  const text    = fs.readFileSync(path.join(dir, file), 'utf8');
  const version = (label) => (text.match(new RegExp(`\\*\\*${label}:\\*\\* \`(\\w+)\``)) || [])[1];
  // (the pixels it takes on the page, on a Retina screen: no file is wider)
  const fit = shot.fit || (/\*\*Shown as:\*\* 2 videos side by side/.test(text) ? 750 : 1524);
  return { base: path.join(OUTPUT, shot.name), fit, before: version('Before'), after: version('After') || version('Version') };
};

// The mouse of a shot: [second, a selector or [x, y], what it does there, how
// long it takes to go there], drawn
// in the page (a screenshot has none). 'click', 'load' (a click that opens a
// level: the clock waits for its files), 'down' and 'up' (a drag)
const mouse_of = async (page, moves) => {
  await page.evaluate(() => {
    const pointer = document.createElement('div');
    pointer.id = 'changelog-mouse';
    pointer.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;pointer-events:none;';
    pointer.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" style="display:block;transform-origin:4px 2px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))"><path d="M4 2l15 11.2-6.6 1L9 20.5z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    document.body.appendChild(pointer);
  });
  const place = async (target) => {
    if (typeof target != 'string') return target;
    const [selector, along = 0.5] = target.split('@'); // ('.timeline@0.8': at 80% of its width)
    return page.evaluate(([selector, along]) => { const { left, top, width, height } = document.querySelector(selector).getBoundingClientRect(); return [left + width * along, top + height / 2]; }, [selector, +along]);
  };
  const ease = (t) => t * t * (3 - 2 * t);
  let at = await place(moves[0][1]), from = null, to = null, next = 0;
  return async (time) => {
    const [when, target, action, lead = 0.6] = moves[next] || [Infinity];
    if (time >= when - lead && !to) { from = at; to = await place(target); }
    if (to) { const part = ease(Math.max(0, Math.min(1, (time - when + lead) / lead))); at = [from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part]; }
    await page.mouse.move(at[0], at[1]);
    if (time >= when) {
      if (action == 'click' || action == 'load' || action == 'down') await page.mouse.down();
      if (action == 'click' || action == 'load' || action == 'up') await page.mouse.up();
      if (action == 'load') { await page.waitForTimeout(400); await page.waitForLoadState('networkidle'); await page.waitForTimeout(1200); }
      next++; to = null;
    }
    const pressed = moves.some(([second, , action]) => action && action != 'up' && time >= second && time < second + 0.15);
    await page.evaluate(([x, y, pressed]) => { const pointer = document.getElementById('changelog-mouse'); pointer.style.transform = `translate(${x - 4}px, ${y - 2}px)`; pointer.firstChild.style.transform = pressed ? 'scale(.8)' : ''; }, [at[0], at[1], pressed]);
  };
};

const film = async (browser, shot, side, version, log) => {
  if (shot.drawn && !ENCODE) { // (a page of its own, not the game)
    const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height }, deviceScaleFactor: 2 });
    const dir  = path.join(TEMP, 'frames', `${shot.name.replace(/\//g, '-')}.drawn`);
    fs.mkdirSync(dir, { recursive: true });
    await page.setContent(shot.drawn());
    await page.screenshot({ path: path.join(dir, '0000.png'), omitBackground: true });
    await page.close();
    return { dir, still: true, shot };
  }
  if (shot.phone) shot = { page: true, width: 844, height: 390, context: { isMobile: true, hasTouch: true, deviceScaleFactor: 2, viewport: { width: 844, height: 390 } }, hide: [], ...shot };
  if (shot.hd) { // (an image with more pixels: the same view, bigger)
    const { width = 960, height = 600, view } = shot, hd = 1.6;
    shot = { ...shot, width: width * hd, height: height * hd, view: { ...view, scale: view.scale * hd } };
  }
  if (ENCODE) return { dir: path.join(TEMP, 'frames', `${shot.name.replace(/\//g, '-')}${shot.clip_name ? `.${shot.clip_name}` : ''}.${shot.mosaic ? 'mosaic' : shot.drawn ? 'drawn' : side}`), still: !shot.length, fps: shot.fps || 60, shot };
  const s      = { fps: 60, length: 0, from: 0, width: 960, height: 600, ...shot, ...(shot[side] || {}) };
  const still  = !s.length;
  const page_shot = !!s.page; // (else the game alone, in a window high enough: the pages center it)
  const want   = { level: s.level && `l${s.level}.lvl`, width: s.width, height: s.height, page: page_shot, options: { width: s.width, height: s.height, ...(s.options || {}) } };
  if (typeof s.level == 'string') want.level = s.level;
  const server = await serve(version, want);
  const context = await browser.newContext({ viewport: page_shot ? { width: s.width, height: s.height } : { width: s.width + 300, height: s.hd ? s.height * 2 + 200 : s.height + 300 }, deviceScaleFactor: s.density || (page_shot ? 2 : 1), ...(s.context || {}) });
  const page   = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message.slice(0, 120)));
  try {
    await context.route((url) => url.hostname != '127.0.0.1', (route) => {
      // (the ribbon of GitHub, on another site until 2026)
      if (route.request().url().includes('forkme_right')) return route.fulfill({ contentType: 'image/svg+xml', body: git('show', 'f6e7999:forkme_right_red.svg') });
      return route.abort();
    });
    await page.addInitScript((want) => { window.__want = want; }, page_shot ? { ...want, options: s.options || {} } : want);
    if (s.storage) await page.addInitScript((storage) => { for (const key in storage) if (localStorage.getItem(key) === null) localStorage.setItem(key, storage[key]); }, s.storage);
    await page.addInitScript(install_clock);
    if (s.no_ghost) await context.route('**/records/**', (route) => route.abort());
    if (s.no_fullscreen) await page.addInitScript(() => { delete Element.prototype.requestFullscreen; delete Element.prototype.webkitRequestFullscreen; Object.defineProperty(document, 'fullscreenEnabled', { value: false }); });
    const url = server.url + (s.query ? `?${s.query}` : typeof s.level == 'number' && !s.no_query ? `?level=${s.level}` : '');
    if (s.bests) { // (the best times of the player: { file: hundredths }, kept by the browser)
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(async (bests) => {
        const [{ name }] = await indexedDB.databases(); // ("xmoto", another name before)
        const db = await new Promise((resolve) => { const request = indexedDB.open(name); request.onsuccess = () => resolve(request.result); });
        await new Promise((resolve) => {
          const transaction = db.transaction(['times'], 'readwrite');
          for (const file in bests) transaction.objectStore('times').put({ file, time: bests[file], date: new Date().toISOString(), player: 'You' });
          transaction.oncomplete = resolve;
        });
      }, s.bests);
    }
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction((bike) => { const level = window.__level; return level && (!bike || (level.moto && (level.moto.body || level.moto.left_wheel || level.moto.physics))); }, !s.no_bike, { timeout: 12000, polling: 50 });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(s.wait || 700);
    if (s.hide !== false) await page.addStyleTag({ content: `${['#level-name', ...(s.show_chrono || page_shot ? [] : ['#chrono']), ...(s.hide || [])].join(',')} { display: none !important }` });
    if (s.css) await page.addStyleTag({ content: s.css });

    if ((s.phone || s.no_fullscreen) && !s.start_screen) { // ("Tap to play", if there is one)
      await page.evaluate(() => { const start = document.querySelector('.start-play, .ms-play, .xm-start-play'); if (start) start.click(); });
      await page.waitForTimeout(500);
    }

    const tools = { page, side, shot: s, version, tick: (ms) => page.evaluate((ms) => window.__tick(ms), ms), bike: () => page.evaluate(bike), view: (view) => page.evaluate(set_view, view) };
    await page.evaluate(() => window.__freeze());
    if (s.restart !== false) await page.evaluate(() => { const level = window.__level; if (level.options && 'need_to_restart' in level) level.need_to_restart = true; else if (level.restart) level.restart(); });
    await tools.tick(1); await tools.tick(1);
    if (s.view) await tools.view(s.view);
    if (s.clean) { // (without the interface nor the time)
      await page.addStyleTag({ content: '.rp-player, #levels-block { display: none !important }' });
      await page.evaluate(() => { for (const item of Object.values(window.__level.time_panel || {})) if (item && item.renderable !== undefined) item.renderable = false; });
    }
    if (s.setup) await s.setup(tools);
    if (s.run) await page.evaluate(play_run, RUN);
    if (s.touch_run) await page.evaluate(() => { window.__frame = window.__tick; });
    if (s.touch_run) await page.evaluate(start_run, { run: RUN, zoom: 1 }); // (the same run, with the touch controls)
    if (s.drive) await page.evaluate(drive, s.drive);

    const box = page_shot ? null : await page.evaluate(() => {
      const canvas = [...document.querySelectorAll('canvas')].filter((canvas) => canvas.offsetWidth > 0 && getComputedStyle(canvas).display != 'none')[0];
      const { left, top, width, height } = canvas.getBoundingClientRect();
      return { x: left + scrollX, y: top + scrollY, width, height };
    });
    const clip = s.clip ? { x: (box ? box.x : 0) + s.clip[0], y: (box ? box.y : 0) + s.clip[1], width: s.clip[2], height: s.clip[3] } : box;
    const dir  = path.join(TEMP, 'frames', `${shot.name.replace(/\//g, '-')}${shot.clip_name ? `.${shot.clip_name}` : ''}.${side}`);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const save = (file, type) => page.screenshot({ path: path.join(dir, file), type, ...(type == 'jpeg' ? { quality: 96 } : {}), ...(clip ? { clip } : {}) });

    const move = s.mouse && await mouse_of(page, s.mouse);

    // The keys: [second, key, how long], pressed at each image (the repetition
    // of the keyboard: the versions of 2013 need it)
    const slow   = s.slow || 1, ms = 1000 / s.fps / slow;
    const total  = Math.max(1, Math.round((s.from + s.length / slow) * 1000 / ms));
    const first  = Math.round(s.from * 1000 / ms);
    const count  = still ? 1 : total - first;
    const sheet  = new Set([0, 1, 2, 3, 4, 5].map((i) => Math.round(first + i * (count - 1) / 5)));
    const held   = new Set();
    let   saved  = 0, waiting = 0;
    for (let i = 0; i < first + count; i++) {
      const time = i * ms / 1000;
      const down = new Set((s.keys || []).filter(([at, , length = 0.1]) => at <= time + 1e-6 && time < at + length - 1e-6).map(([, key]) => key));
      for (const key of held) if (!down.has(key)) { await page.keyboard.up(KEYS[key]); held.delete(key); }
      // (like a keyboard: again after 0.4s, then 30 times per second)
      const again = (key) => { const since = Math.round((time - s.keys.filter(([at, name]) => name == key && at <= time + 1e-6).pop()[0]) * 60); return s.repeat && since >= 24 && since % 2 == 0; };
      for (const key of down) if (!held.has(key) || again(key)) { await page.keyboard.down(KEYS[key]); held.add(key); }
      if (move) await move(time);
      for (const [at, text] of s.type || []) { // (0.12s per letter)
        const letter = Math.round((time - at) / 0.12);
        if (letter >= 0 && letter < text.length && Math.abs(time - at - letter * 0.12) < ms / 2000) { await page.keyboard.type(text[letter]); await page.waitForTimeout(20); }
      }
      if (s.each) await s.each(time, tools);
      // (the images that aren't saved, together: faster)
      waiting++;
      const shown = i >= first && (still || !DRAFT || sheet.has(i));
      const next  = (s.keys || []).some(([at, , length = 0.1]) => [at, at + length].some((change) => change > time + 1e-6 && change <= time + ms / 1000 + 1e-6));
      if (!shown && !next && !s.each && !move && !s.type && !(s.repeat && held.size) && i < first + count - 1) continue;
      await page.evaluate(([ms, count]) => { for (let i = 0; i < count; i++) window.__tick(ms); }, [ms, waiting]);
      waiting = 0;
      if (!shown) continue;
      if (still) await save('0000.png', 'png');
      else await save(`${String(saved++).padStart(4, '0')}.jpg`, 'jpeg');
    }
    log.push(`${side} ${version}${errors.length ? ` errors: ${[...new Set(errors)].slice(0, 2).join(' | ')}` : ''} bike ${JSON.stringify(await tools.bike().catch(() => null))}`);
    return { dir, still, fps: s.fps, shot: s };
  } catch (error) {
    error.page = [...new Set(errors)].slice(0, 3).join(' | ');
    throw error;
  } finally {
    await context.close();
    server.close();
  }
};

// The same view of several levels, in rows of 4 (shot.mosaic: their numbers)
const film_mosaic = async (browser, shot, side, version, log) => {
  // (the first 12 that this version opens)
  const results = await Promise.allSettled(shot.mosaic.map((level, i) => film(browser, { ...shot, mosaic: null, level, clip_name: `tile${i}` }, side, version, [])));
  const tiles   = results.filter((result) => result.status == 'fulfilled').map((result) => result.value).slice(0, 12);
  const dir     = path.join(TEMP, 'frames', `${shot.name.replace(/\//g, '-')}.mosaic`);
  fs.mkdirSync(dir, { recursive: true });
  const width = 480, height = Math.round(width * (shot.height || 600) / (shot.width || 960) / 2) * 2, gap = 8;
  const place = tiles.map((tile, i) => `${(i % 4) * (width + gap)}_${Math.floor(i / 4) * (height + gap)}`).join('|');
  await run('ffmpeg', ['-v', 'error', '-y', ...tiles.flatMap((tile) => ['-i', path.join(tile.dir, '0000.png')]),
    '-filter_complex', tiles.map((tile, i) => `[${i}:v]scale=${width}:${height}:flags=lanczos[t${i}];`).join('') + tiles.map((tile, i) => `[t${i}]`).join('') + `xstack=inputs=${tiles.length}:layout=${place}:fill=0xffffff`,
    '-frames:v', '1', path.join(dir, '0000.png')]);
  log.push(`${side} ${version} ${tiles.length} levels`);
  return { ...tiles[0], dir };
};

const image_width = (data) => {
  if (data[0] == 0x89) return data.readUInt32BE(16); // (PNG)
  for (let i = 2; ; i += 2 + data.readUInt16BE(i + 2)) if (data[i + 1] >= 0xc0 && data[i + 1] <= 0xc2) return data.readUInt16BE(i + 7); // (JPEG)
};

// A video, twice: in AV1 (a third to a half of the size for a better quality, not
// read by every browser) and in H.264 (read by all of them)
const encode = async (base, fit, { dir, still, fps, shot }) => {
  const webp = (options, image, file) => {
    const width = image_width(fs.readFileSync(path.join(dir, image)));
    return run('cwebp', ['-quiet', ...options, ...(width > fit ? ['-resize', String(fit), '0'] : []), path.join(dir, image), '-o', file]);
  };
  if (still) return webp(shot.lossless ? ['-lossless'] : ['-q', '90', '-sharp_yuv'], '0000.png', `${base}.webp`);
  const video = (codec, file) => run('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(dir, '%04d.jpg'), '-vf', `scale='trunc(min(iw,${fit})/2)*2':-2:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p`,
    ...codec, '-g', '300', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', file]);
  await video(['-c:v', 'libsvtav1', '-preset', '4', '-crf', '38'], `${base}.av1.mp4`);
  await video(['-c:v', 'libx264', '-preset', 'veryslow', '-tune', 'animation', '-crf', '23'], `${base}.mp4`);
  await webp(['-q', '82'], `${String(Math.round((shot.poster || 0) * fps)).padStart(4, '0')}.jpg`, `${base}.poster.webp`);
};

(async () => {
  const shots   = SHOTS.filter((shot) => !wanted.length || wanted.some((name) => shot.name.includes(name)));
  const browser = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  const tasks   = shots.flatMap((shot) => {
    const { base, fit, before, after } = change(shot);
    const versions = { before: (shot.before || {}).version || before, after: (shot.after || {}).version || after };
    const sides    = shot.sides || (before ? ['before', 'after'] : ['after']);
    return [{ shot, base, fit, sides, versions }];
  });
  const queue = tasks.flatMap((task) => { task.done = {}; task.log = []; return task.sides.map((side) => ({ task, side })); });
  let failed = 0;
  const work = async () => {
    for (let job; job = queue.shift();) {
      const { task, side } = job, { shot, base, sides, versions } = task;
      const label = shot.name + (shot.clip_name ? `.${shot.clip_name}` : '');
      try {
        const result = await (shot.mosaic && !ENCODE ? film_mosaic : film)(browser, shot, side, versions[side], task.log);
        const name = `${base}${shot.clip_name ? `.${shot.clip_name}` : ''}${sides.length > 1 ? `.${side}` : ''}`;
        if (!DRAFT) await encode(name, task.fit, result);
        task.done[side] = result;
        if (sides.every((side) => task.done[side])) {
          if (DRAFT) {
            const rows = sides.map((side) => path.join(task.done[side].dir, 'row.png'));
            for (const side of sides) {
              const { dir, still } = task.done[side];
              await run('ffmpeg', ['-v', 'error', '-y', ...(still ? ['-i', path.join(dir, '0000.png'), '-vf', 'scale=700:-2'] : ['-i', path.join(dir, '%04d.jpg'), '-vf', 'scale=300:-2,tile=6x1:padding=3']), '-frames:v', '1', path.join(dir, 'row.png')]);
            }
            const drafts = process.env.DRAFTS || path.join(TEMP, 'drafts');
            fs.mkdirSync(drafts, { recursive: true });
            const sheet = path.join(drafts, `${label.replace(/\//g, '-')}.png`);
            const still = task.done[sides[0]].still;
            if (rows.length > 1) await run('ffmpeg', ['-v', 'error', '-y', '-i', rows[0], '-i', rows[1], '-filter_complex', still ? 'hstack' : 'vstack', '-frames:v', '1', sheet]);
            else fs.copyFileSync(rows[0], sheet);
          }
          console.log(`${label}: ${task.log.sort().reverse().join(' || ')}`);
        }
      } catch (error) {
        failed++;
        console.log(`${label} ${side} ${versions[side]} FAILED: ${error.message.split('\n')[0]}${error.page ? ` (${error.page})` : ''}`);
      }
    }
  };
  await Promise.all(Array.from({ length: JOBS }, work));
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
