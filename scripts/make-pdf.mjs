// Makes the site's PDFs from the built site.
//
//   npm run build
//   npm run pdf            all three files
//   npm run pdf:en         the English resource and the submission
//   npm run pdf:fr         the French resource
//
// What it makes:
//   static/guide-en.pdf, static/guide-fr.pdf
//       The resource on its own, as a safety officer would get it: a cover, the four
//       training pages, then the Toolkit handouts. The PDF button on the home page
//       downloads this file.
//   submission/LRNT524-Assignment-2.pdf
//       The assignment package: a cover, the design process pages, the resource, then
//       any PDF you put in submission/attachments (for example the Team Agreement).
//
// No server is needed. The script serves the "build" folder itself while it works.
// It drives a browser that is already on your computer (Chrome or Edge). To use a
// different one, set PDF_BROWSER to the full path of its program file.
//
// To change what goes into a PDF, edit the lists below. Paths are the web addresses
// after /docs/.

import {createServer} from 'node:http';
import {readFile, writeFile, mkdir, readdir, copyFile, stat} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join, extname, resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
import {PDFDocument, StandardFonts, rgb} from 'pdf-lib';

// ---------- what goes in each PDF ----------

const TRAINING = [
  'guide/know-your-learners',
  'guide/check-the-learning',
  'guide/plan-the-learning',
  'guide/teach-and-practise',
];

const TOOLKIT = [
  'resources/pictograms',
  'resources/labels',
  'resources/safety-data-sheets',
  'resources/observation-checklist',
  'resources/pick-your-proof',
  'resources/scenario-deck',
  'resources/what-changed',
  'resources/sea-can',
];

const DESIGN_PROCESS = ['ai-review', 'ai-use', 'references', 'about'];

const SUBMISSION = {
  course: 'LRNT524: Innovation, Design and Learning Environments',
  assignment: 'Assignment 2: Instructional Design Field Guide',
  school: 'Royal Roads University',
  instructor: 'Lisa Gedak',
  team: ['Ariel Castromayor', 'Ron Goerzen', 'Kelly Haylock', 'Craig Watson'],
  site: 'https://whmis--lrnt524-field-guide.netlify.app',
  file: 'LRNT524-Assignment-2.pdf',
};

const WORDS = {
  en: {
    training: 'Training',
    toolkit: 'Toolkit handouts',
    contents: 'In this PDF',
    page: 'Page',
    process: 'Design process',
    resource: 'The resource',
    attachments: 'Attachments',
    submittedTo: 'Submitted to',
    team: 'Team',
    site: 'Live site',
  },
  fr: {
    training: 'Formation',
    toolkit: "Fiches de la trousse d'outils",
    contents: 'Dans ce PDF',
    page: 'Page',
  },
};

// ---------- settings ----------

const ROOT = resolve('.');
const BUILD = join(ROOT, 'build');
const MARGIN = {top: '10mm', bottom: '15mm', left: '10mm', right: '10mm'};
// Left out of every PDF page: things that only make sense on a screen.
const HIDE = '.theme-doc-breadcrumbs, .pagination-nav, .theme-doc-footer, button:not(.pdf-keep) { display: none !important; }';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
};

function findBrowser() {
  const env = process.env.PDF_BROWSER;
  if (env && existsSync(env)) return env;
  const pf = process.env['PROGRAMFILES'] || 'C:\\Program Files';
  const pf86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)';
  const local = process.env.LOCALAPPDATA || '';
  const places = [
    join(pf, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    join(pf86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    join(local, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    join(pf86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    join(pf, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  const found = places.find((p) => p && existsSync(p));
  if (!found) {
    throw new Error('No Chrome or Edge found. Set PDF_BROWSER to the full path of the browser program.');
  }
  return found;
}

// A small web server for the "build" folder, so no second terminal is needed.
async function serveBuild() {
  if (!existsSync(join(BUILD, 'index.html'))) {
    throw new Error('There is no "build" folder yet. Run "npm run build" first.');
  }
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const tries = [path, `${path}.html`, join(path, 'index.html')];
    for (const t of tries) {
      const file = join(BUILD, t);
      if (!file.startsWith(BUILD)) break;
      try {
        if ((await stat(file)).isFile()) {
          res.writeHead(200, {'content-type': TYPES[extname(file)] || 'application/octet-stream'});
          res.end(await readFile(file));
          return;
        }
      } catch {
        // try the next one
      }
    }
    res.writeHead(404);
    res.end('Not found');
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  return {server, origin: `http://127.0.0.1:${server.address().port}`};
}

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function open(browser, url) {
  const page = await browser.newPage();
  await page.setViewport({width: 1100, height: 1400});
  const response = await page.goto(url, {waitUntil: 'networkidle0'});
  if (!response || !response.ok()) throw new Error(`Could not open ${url}`);
  return page;
}

// One site page, printed the way the browser's own Print would print it.
async function printPage(browser, url) {
  const page = await open(browser, url);
  await page.addStyleTag({content: `@media print { ${HIDE} }`});
  const title = await page.$eval('h1', (h) => h.textContent.trim()).catch(() => url);
  const bytes = await page.pdf({format: 'Letter', margin: MARGIN, printBackground: true, preferCSSPageSize: true});
  await page.close();
  return {title, bytes};
}

// The site's name, tagline and opening words come from the home page, so a new
// name on the site is a new name on the cover.
async function readHome(browser, origin, locale) {
  const page = await open(browser, `${origin}${locale === 'en' ? '' : `/${locale}`}/`);
  const home = await page.evaluate(() => {
    const text = (el) => (el ? el.textContent.trim() : '');
    const h1 = document.querySelector('main h1');
    const intro = h1?.closest('header')?.parentElement?.querySelector('.canada-line')?.parentElement;
    return {
      title: text(h1),
      tagline: text(h1?.parentElement?.querySelector('p')),
      intro: intro ? [...intro.querySelectorAll(':scope > p:not(.canada-line)')].map(text) : [],
    };
  });
  await page.close();
  return home;
}

function coverHtml({title, tagline, lines = [], intro = [], contentsTitle, contents, pageWord}) {
  const name = esc(title).replace(/(WHMIS|SIMDUT)/, '<span class="a">$1</span>');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: Letter; margin: 0; }
    body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #1b1b1d; }
    .banner { background: linear-gradient(135deg, #1b1b1d 0%, #3a3c40 100%); color: #fff; padding: 20mm 18mm 11mm; }
    h1 { margin: 0; font-size: 36pt; line-height: 1.1; }
    .a { color: #f2a900; }
    .tag { margin: 5mm 0 0; font-size: 15pt; }
    .stripe { height: 5mm; background: repeating-linear-gradient(-45deg, #f2a900 0 16px, #242526 16px 32px); }
    .body { padding: 8mm 18mm 0; font-size: 10pt; line-height: 1.45; }
    .lines p { margin: 0 0 1.5mm; }
    .lines { margin-bottom: 7mm; }
    .intro p { margin: 0 0 3mm; }
    .intro p:first-child { font-weight: 700; }
    h2 { margin: 6mm 0 2mm; padding-bottom: 1.5mm; border-bottom: 2pt solid #f2a900; font-size: 13pt; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 0.7mm 0; vertical-align: top; }
    td.n { width: 22mm; text-align: right; color: #444; white-space: nowrap; }
    tr.part td { padding-top: 2.5mm; font-weight: 700; }
    tr.item td:first-child { padding-left: 5mm; }
  </style></head><body>
    <div class="banner"><h1>${name}</h1><p class="tag">${esc(tagline)}</p></div><div class="stripe"></div>
    <div class="body">
      ${lines.length ? `<div class="lines">${lines.map((l) => `<p>${l}</p>`).join('')}</div>` : ''}
      ${intro.length ? `<div class="intro">${intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
      <h2>${esc(contentsTitle)}</h2>
      <table>${contents
        .map((c) =>
          c.part
            ? `<tr class="part"><td>${esc(c.title)}</td><td class="n">${c.page ? `${esc(pageWord)} ${c.page}` : ''}</td></tr>`
            : `<tr class="item"><td>${esc(c.title)}</td><td class="n">${c.page}</td></tr>`,
        )
        .join('')}</table>
    </div></body></html>`;
}

async function htmlToPdf(browser, html) {
  const page = await browser.newPage();
  await page.setContent(html, {waitUntil: 'networkidle0'});
  const bytes = await page.pdf({printBackground: true, preferCSSPageSize: true});
  await page.close();
  // The page numbers in the contents list assume the cover is one page.
  if ((await count(bytes)) !== 1) throw new Error('The cover no longer fits on one page. Shorten the home page intro or the lists in scripts/make-pdf.mjs.');
  return bytes;
}

// Joins the parts, then writes the name and a page number at the foot of each page.
// "parts" is a list of {bytes, numbered}. Covers are not numbered but they are counted.
async function join_(parts, footer) {
  const out = await PDFDocument.create();
  const font = await out.embedFont(StandardFonts.Helvetica);
  const grey = rgb(0.33, 0.33, 0.33);
  for (const part of parts) {
    const src = await PDFDocument.load(part.bytes);
    const pages = await out.copyPages(src, src.getPageIndices());
    for (const p of pages) {
      out.addPage(p);
      if (!part.numbered) continue;
      const n = String(out.getPageCount());
      const {width} = p.getSize();
      p.drawText(footer, {x: 42, y: 24, size: 8, font, color: grey});
      p.drawText(n, {x: width - 42 - font.widthOfTextAtSize(n, 8), y: 24, size: 8, font, color: grey});
    }
  }
  out.setTitle(footer);
  return out.save();
}

const count = async (bytes) => (await PDFDocument.load(bytes)).getPageCount();

// Prints a list of site pages. Returns each one with the page it starts on.
async function printAll(browser, origin, locale, paths, firstPage) {
  const prefix = `${origin}${locale === 'en' ? '' : `/${locale}`}/docs/`;
  const done = [];
  let at = firstPage;
  for (const path of paths) {
    const {title, bytes} = await printPage(browser, prefix + path);
    done.push({title, bytes, page: at});
    at += await count(bytes);
    process.stdout.write('.');
  }
  return {pages: done, next: at};
}

// The resource: cover (page 1), training pages, Toolkit handouts.
async function makeResource(browser, origin, locale) {
  const w = WORDS[locale];
  const home = await readHome(browser, origin, locale);
  const training = await printAll(browser, origin, locale, TRAINING, 2);
  const toolkit = await printAll(browser, origin, locale, TOOLKIT, training.next);
  const contents = [
    {part: true, title: w.training},
    ...training.pages,
    {part: true, title: w.toolkit},
    ...toolkit.pages,
  ];
  const cover = await htmlToPdf(
    browser,
    coverHtml({...home, contentsTitle: w.contents, contents, pageWord: w.page}),
  );
  const bytes = await join_(
    [{bytes: cover}, ...[...training.pages, ...toolkit.pages].map((p) => ({bytes: p.bytes, numbered: true}))],
    home.title,
  );
  return {bytes, home};
}

// The assignment package: cover, design process, the resource, attachments.
async function makeSubmission(browser, origin, resource) {
  const w = WORDS.en;
  const s = SUBMISSION;
  const process_ = await printAll(browser, origin, 'en', DESIGN_PROCESS, 2);
  const resourceStart = process_.next;
  const resourcePages = await count(resource.bytes);

  const dir = join(ROOT, 'submission', 'attachments');
  const attachments = [];
  let at = resourceStart + resourcePages;
  if (existsSync(dir)) {
    for (const name of (await readdir(dir)).filter((f) => f.toLowerCase().endsWith('.pdf')).sort()) {
      const bytes = await readFile(join(dir, name));
      attachments.push({title: name.replace(/\.pdf$/i, '').replace(/[-_]+/g, ' '), bytes, page: at});
      at += await count(bytes);
    }
  }

  const contents = [
    {part: true, title: w.process},
    ...process_.pages,
    {part: true, title: `${w.resource}: ${resource.home.title}`, page: resourceStart},
    ...(attachments.length ? [{part: true, title: w.attachments}, ...attachments] : []),
  ];
  const date = new Date().toLocaleDateString('en-CA', {year: 'numeric', month: 'long', day: 'numeric'});
  const cover = await htmlToPdf(
    browser,
    coverHtml({
      title: resource.home.title,
      tagline: resource.home.tagline,
      lines: [
        `<strong>${esc(s.assignment)}</strong>`,
        esc(s.course),
        esc(s.school),
        `${esc(w.team)}: ${esc(s.team.join(', '))}`,
        `${esc(w.submittedTo)}: ${esc(s.instructor)}`,
        esc(date),
        `${esc(w.site)}: ${esc(s.site)}`,
      ],
      contentsTitle: w.contents,
      contents,
      pageWord: w.page,
    }),
  );
  return join_(
    [
      {bytes: cover},
      ...process_.pages.map((p) => ({bytes: p.bytes, numbered: true})),
      {bytes: resource.bytes},
      ...attachments.map((a) => ({bytes: a.bytes})),
    ],
    `${s.assignment} - ${resource.home.title}`,
  );
}

async function save(file, bytes) {
  await mkdir(join(file, '..'), {recursive: true});
  await writeFile(file, bytes);
  console.log(`\n  ${file.replace(ROOT, '').replace(/^[\\/]/, '')}  (${await count(bytes)} pages)`);
}

async function main() {
  const want = process.argv[2] || 'all';
  if (!['all', 'en', 'fr'].includes(want)) throw new Error('Use: npm run pdf, npm run pdf:en or npm run pdf:fr');
  const {server, origin} = await serveBuild();
  const browser = await puppeteer.launch({
    executablePath: findBrowser(),
    headless: true,
    args: (process.env.PDF_BROWSER_ARGS || '').split(' ').filter(Boolean),
  });
  try {
    for (const locale of ['en', 'fr'].filter((l) => want === 'all' || want === l)) {
      process.stdout.write(`Resource (${locale}) `);
      const resource = await makeResource(browser, origin, locale);
      const name = `guide-${locale}.pdf`;
      await save(join(ROOT, 'static', name), resource.bytes);
      // Also into "build", so "npm run serve" shows the new file without a rebuild.
      await copyFile(join(ROOT, 'static', name), join(BUILD, name));
      if (locale === 'en') {
        process.stdout.write('Submission ');
        await save(join(ROOT, 'submission', SUBMISSION.file), await makeSubmission(browser, origin, resource));
      }
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((e) => {
  console.error(`\n${e.message}`);
  process.exit(1);
});
