// Serves any version of the game, its files read from git: the changelog is
// filmed in the versions of the time (record.js).
//
// - The case of the names doesn't matter (the game was made on a Mac).
// - Some commits of 2026 changed src/ without bin/xmoto.js: compiled here.
// - A level that wasn't there yet is the one of today.
// - bin/xmoto.js gives its level to the page (window.__level), and opens the
//   one asked (window.__want.level) at the size asked, whatever the version.
const http = require('http');
const fs   = require('fs');
const os   = require('os');
const path = require('path');
const { execFileSync, execFile } = require('child_process');

const ROOT  = path.join(__dirname, '..', '..'); // (the game)
const CACHE = path.join(os.tmpdir(), 'xmoto-changelog', 'versions');
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', json: 'application/json', ogg: 'audio/ogg', mp4: 'video/mp4' };

const git = (...args) => execFileSync('git', ['-C', ROOT, ...args], { maxBuffer: 1e9 }).toString();

const names = {};
const real_name = (commit, file) => {
  if (!names[commit]) {
    names[commit] = new Map();
    for (const name of git('ls-tree', '-rz', '--name-only', commit).split('\0')) {
      names[commit].set(name, name);
      if (!names[commit].has(name.toLowerCase())) names[commit].set(name.toLowerCase(), name);
    }
  }
  return names[commit].get(file) || names[commit].get(file.toLowerCase());
};

const read = (commit, file) => new Promise((resolve) => {
  const name = real_name(commit, file);
  if (!name) return resolve(null);
  execFile('git', ['-C', ROOT, 'cat-file', 'blob', `${commit}:${name}`], { encoding: 'buffer', maxBuffer: 1e9 }, (error, data) => resolve(error ? null : data));
});

// src/ changed after the last bin/xmoto.js
const outdated = (commit) => {
  if (+git('log', '-1', '--format=%ad', '--date=format:%Y', commit) < 2026) return false;
  const last = (file) => git('log', '-1', '--format=%H', commit, '--', file).trim();
  try { git('merge-base', '--is-ancestor', last('src'), last('bin/xmoto.js')); return false; } catch { return true; }
};

const compile = (commit) => {
  const dir = path.join(CACHE, commit), file = path.join(dir, 'xmoto.js');
  if (!fs.existsSync(file)) {
    fs.mkdirSync(dir, { recursive: true });
    execFileSync('sh', ['-c', `git -C "${ROOT}" archive ${commit} src | tar -x && "${ROOT}/node_modules/.bin/coffee" -j xmoto.js -c src/*.coffee src/*/*.coffee`], { cwd: dir, stdio: 'pipe' });
  }
  return fs.readFileSync(file, 'utf8');
};

const patch_game = (code) => code
  .replace(/function (?:Xmoto)?Level\([^)]*\) \{|class Level \{\s*constructor\([^)]*\) \{/, (start) => `${start} window.__level = this;`)
  .replace(/load_from_file(?: = function)?\((\w+)[^)]*\) \{/, (start, name) => `${start} if (window.__want.level) ${name} = window.__want.level;`)
  .replace(/translate\(400(?:\.0)?, 300(?:\.0)?\)/g, 'translate(window.__want.width / 2, window.__want.height / 2)');

// (the size: the canvas of index.html until 2016, then the options of $.xmoto)
const patch_page = (html, { width, height }) => html
  .replace(/(<canvas id="(?:game|xmoto)"\s+width=")\d+("\s+height=")\d+/, `$1${width}$2${height}`)
  .replace(/<body>/, `<body>`)
  .replace(/(<script src="bin\/xmoto\.js[^>]*><\/script>)/, `$1<script>
    if ($.xmoto) { var xmoto = $.xmoto; $.xmoto = function(level, options) { return xmoto.call(this, level, $.extend({}, options, window.__want.options)) }; $.extend($.xmoto, xmoto) }
  </script>`);

// { url, close }: the version, at the root of its own address
const serve = async (commit, want) => {
  commit = git('rev-parse', commit).trim();
  const server = http.createServer(async (request, response) => {
    const file = decodeURIComponent(request.url.split('?')[0]).slice(1) || 'index.html';
    let data = null;
    if (file.startsWith('records/')) {
      const local = path.join(ROOT, path.normalize(file));
      if (local.startsWith(ROOT) && fs.existsSync(local)) data = fs.readFileSync(local);
    } else if (file == 'bin/xmoto.js') {
      data = patch_game(outdated(commit) ? compile(commit) : (await read(commit, file)).toString());
    } else {
      data = await read(commit, file);
      if (!data && file.startsWith('data/Levels/')) data = await read('HEAD', file); // (a level added later)
      if (data && file == 'index.html' && want.width && !want.page) data = patch_page(data.toString(), want);
    }
    if (!data) { response.writeHead(404); return response.end(); }
    response.writeHead(200, { 'Content-Type': TYPES[file.split('.').pop().toLowerCase()] || 'text/plain' });
    response.end(data);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() };
};

module.exports = { serve, git, ROOT };
