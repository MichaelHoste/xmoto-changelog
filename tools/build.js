// Builds the page of the changelog (changelog/index.html) from its .md files
// (../README.md) and the images and videos next to them (record.js).
//
//   node changelog/tools/build.js
//
// The title, the summary and the commits come from the .md file; "Shown as"
// gives the layout of its media, "Labels" the names of its 2 sides.
const fs     = require('fs');
const crypto = require('crypto');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT   = path.join(__dirname, '..');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const list    = (dir) => fs.readdirSync(dir).filter((name) => !name.startsWith('.')).sort();
const escape  = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// (a link to a level opens the game this page belongs to, wherever it is; one to
// another site, a new tab; "#2014-03-23-debug-mode": another change)
const link    = (url) => url.startsWith('https://xmoto.io/?') ? url.replace('https://xmoto.io/', '../') : url;
const inline  = (text) => escape(text).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, (all, label, url) => `<a href="${link(url)}"${/^https?:/.test(link(url)) ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`);
const section = (text, name) => (text.match(new RegExp(`\\n## ${name}\\n\\n([\\s\\S]*?)(?=\\n## |$)`)) || [])[1];

// The size of a WebP image (its header: lossy, lossless or extended)
const webp_size = (file) => {
  const data = Buffer.alloc(30), handle = fs.openSync(file);
  fs.readSync(handle, data, 0, 30, 0);
  fs.closeSync(handle);
  switch (data.toString('latin1', 12, 16)) {
    case 'VP8 ': return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
    case 'VP8L': { const bits = data.readUInt32LE(21); return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]; }
    default:     return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
  }
};

// The address of a file, with its version (from its content): the browser can keep
// it, and never shows an old one
const address = (file) => `${file}?v=${crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT, file))).digest('hex').slice(0, 8)}`;

// (an image without an address has the icon of a broken one)
const EMPTY = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E";

// What's seen while a file loads: the same image, 20 pixels wide, in the page
// itself (the browser blurs it when it enlarges it)
const blur = (file) => {
  const data = execFileSync('cwebp', ['-quiet', '-resize', '20', '0', '-q', '80', '-sharp_yuv', '-m', '6', path.join(ROOT, file), '-o', '-'], { maxBuffer: 1e6 });
  return `style="background-image: url(data:image/webp;base64,${data.toString('base64')})"`;
};

// An image or a video ({ file: without its extension, video:, size: }), loaded by
// page.html when it's looked at
const element = ({ file, video, size: [width, height] }, alt) => video
  ? `<video data-src="${address(`${file}.mp4`)}" data-av1="${address(`${file}.av1.mp4`)}" data-poster="${address(`${file}.poster.webp`)}" width="${width}" height="${height}" ${blur(`${file}.poster.webp`)} aria-label="${alt}" muted playsinline preload="none"></video>`
  : `<img src="${EMPTY}" data-src="${address(`${file}.webp`)}" width="${width}" height="${height}" ${blur(`${file}.webp`)} alt="${alt}" decoding="async">`;

const figure = (clip, title, shown, labels) => {
  const [width, height] = (clip.after || clip.only).size;
  const style = `style="--ratio: ${(width / height).toFixed(4)}"`;
  if (clip.only) {
    const phone = clip.only.phone ? ' phone' : '';
    return `<figure class="shot${phone}" ${style}>${element(clip.only, title)}</figure>`;
  }
  const [before, after] = labels;
  const sides = [element(clip.before, `${title}: ${before}`), element(clip.after, `${title}: ${after}`)];
  const phone = clip.after.phone ? ' phone' : '';
  if (shown.startsWith('slider')) return `<figure class="slider${phone}" ${style}>` +
    `<div class="side">${sides[0]}</div><div class="side after">${sides[1]}</div>` +
    `<span class="label">${before}</span><span class="label after">${after}</span><span class="handle" aria-hidden="true"></span>` +
    `<input type="range" min="0" max="100" step="0.1" value="50" aria-label="${before} or ${after}"></figure>`;
  return `<figure class="pair" ${style}>${sides.map((side, i) => `<div class="side">${side}<span class="label${i ? ' after' : ''}">${labels[i]}</span></div>`).join('')}</figure>`;
};

const change = (dir, name) => {
  const text    = fs.readFileSync(path.join(ROOT, dir, name), 'utf8');
  const title   = escape(text.match(/^# (.*)/)[1]);
  const summary = section(text, 'Summary').trim().split(/\n\n+/).map((paragraph) => `<p>${inline(paragraph)}</p>`).join('');
  const commits = [...section(text, 'Commits').matchAll(/^### \[(\w+)\]\(([^)]+)\) (.*)/gm)]
    .map(([, sha, url, subject]) => `<a href="${url}" title="${escape(subject)}" target="_blank" rel="noopener">${sha}</a>`).join(' ');
  const media   = section(text, 'Image') || section(text, 'Video');
  let figures = '';
  if (media) {
    const shown  = media.match(/\*\*Shown as:\*\* (.*)/)[1];
    const labels = (media.match(/\*\*Labels:\*\* (.*)/) || [, 'Before / After'])[1].split(' / ').map(escape);
    const base   = name.replace(/\.(image|video)\.md$/, '');
    const clips  = {};
    for (const file of list(path.join(ROOT, dir))) {
      const parts = file.startsWith(`${base}.`) && file.match(/^(.*?)(?:\.(\d+))?(?:\.(before|after))?(?:\.(webp|mp4))$/);
      if (!parts || /\.(poster\.webp|av1\.mp4)$/.test(file)) continue;
      const video = parts[4] == 'mp4', stem = file.replace(/\.(webp|mp4)$/, '');
      if (video && !['poster.webp', 'av1.mp4'].every((end) => fs.existsSync(path.join(ROOT, dir, `${stem}.${end}`)))) continue; // (being filmed)
      const size  = webp_size(path.join(ROOT, dir, `${stem}${video ? '.poster' : ''}.webp`));
      const ratio = size[0] / size[1];
      const phone = Math.abs(ratio - 844 / 390) < 0.02 || Math.abs(ratio - 390 / 844) < 0.02; // (record.js: a screen of 844x390)
      (clips[parts[2] || '1'] = clips[parts[2] || '1'] || {})[parts[3] || 'only'] = { file: `${dir}/${stem}`, video, size, phone };
    }
    const keys = Object.keys(clips).filter((key) => clips[key].only || (clips[key].before && clips[key].after)).sort();
    if (!keys.length) console.log(`${dir}/${name}: no image nor video yet (record.js)`);
    figures = keys.map((key) => figure(clips[key], title, shown, labels)).join('\n');
    if (keys.length > 1) figures = `<div class="figures">${figures}</div>`;
  }
  const id = `${dir}/${name}`.replace(/(\.image|\.video)?\.md$/, '').replace(/\/\d+-([^/]*)$/, '/$1').replace(/\//g, '-');
  return `<article id="${id}"${media ? '' : ' class="plain"'}>
<h3><a href="#${id}">${title}</a></h3>
${summary}
${figures}
<p class="commits" aria-label="Commits">${commits}</p>
</article>`;
};

const years = list(ROOT).filter((name) => /^\d{4}$/.test(name)).reverse().map((year) => {
  const days = list(path.join(ROOT, year)).reverse().map((day) => {
    const [month, number] = day.split('-').map(Number);
    const changes = list(path.join(ROOT, year, day)).filter((name) => name.endsWith('.md')).map((name) => change(`${year}/${day}`, name));
    return `<section class="day">
<h2><time datetime="${year}-${day}">${number} ${MONTHS[month - 1]}<span class="hidden"> ${year}</span></time></h2>
<div class="changes">
${changes.join('\n')}
</div>
</section>`;
  });
  return { year, html: `<section class="year" id="${year}">
<div class="year-name" aria-hidden="true">${year}</div>
<div class="days">
${days.join('\n')}
</div>
</section>` };
});

const page = fs.readFileSync(path.join(__dirname, 'page.html'), 'utf8')
  .replace('{{years}}', () => years.map(({ html }) => html).join('\n'))
  .replace('{{links}}', () => years.map(({ year }) => `<a href="#${year}">${year}</a>`).join('\n      '));
fs.writeFileSync(path.join(ROOT, 'index.html'), page);
console.log(`changelog/index.html: ${(page.match(/<article/g) || []).length} changes, ${(page.match(/<figure/g) || []).length} figures`);
