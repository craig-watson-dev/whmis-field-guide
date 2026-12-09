// Makes one PDF of screenshots of the site, as a visitor sees it on a desktop screen.
//
//   npm run build
//   npm run screens
//
// It writes submission/WHMIS-Field-Guide-screenshots.pdf, and the same pictures as a
// Word file, WHMIS-Field-Guide-screenshots.docx, to paste into another document.
//
// The team gives this file to each AI persona, so every persona reviews the same draft.
// Each site page is captured whole, then cut into screen-sized pieces so the text stays
// large enough to read. A line at the top of every PDF page says which site page it is.
//
// No server is needed. The script serves the "build" folder itself while it works.
// It drives a browser that is already on your computer (Chrome or Edge). To use a
// different one, set PDF_BROWSER to the full path of its program file.
//
// To change which pages are captured, edit the PAGES list below.

import {createServer} from 'node:http';
import {readFile, writeFile, mkdir, stat} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join, extname, resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
import {PDFDocument, StandardFonts, rgb} from 'pdf-lib';

// ---------- what is captured, in this order ----------

// Web addresses on the site. English only.
// Left out on purpose: the AI review and AI use pages, which describe the review itself.
const PAGES = [
  '/',
  '/docs/guide/know-your-learners',
  '/docs/guide/check-the-learning',
  '/docs/guide/plan-the-learning',
  '/docs/guide/teach-and-practise',
  '/docs/references',
  '/docs/resources/pictograms',
  '/docs/resources/labels',
  '/docs/resources/safety-data-sheets',
  '/docs/resources/observation-checklist',
  '/docs/resources/pick-your-proof',
  '/docs/resources/scenario-deck',
  '/docs/resources/what-changed',
  '/docs/resources/sea-can',
  '/docs/about',
];

const OUT = join('submission', 'WHMIS-Field-Guide-screenshots.pdf');
const OUT_WORD = join('submission', 'WHMIS-Field-Guide-screenshots.docx');

// ---------- settings ----------

const WIDTH = 1280; // the screen width captured, in CSS pixels
const PIECE = 1560; // the usual height of one piece, in CSS pixels
const OVERLAP = 60; // each piece repeats the last few lines of the one before
const SHORT = 500; // a last piece shorter than this is shared out among the others
const SHARPNESS = 1.5; // 1 is normal. Higher is sharper and makes a bigger file.
const QUALITY = 72; // JPEG quality, 1 to 100

const PAGE_W = 612; // US Letter width in points
const HEADER = 22; // room for the line of text at the top of each PDF page

const ROOT = resolve('.');
const BUILD = join(ROOT, 'build');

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

// A small web server for the "build" folder.
async function serveBuild() {
  if (!existsSync(join(BUILD, 'index.html'))) {
    throw new Error('There is no "build" folder yet. Run "npm run build" first.');
  }
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    for (const t of [path, `${path}.html`, join(path, 'index.html')]) {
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

// The standard PDF font has no accents or curly quotes. Swap the few that turn up in titles.
const plain = (s) =>
  s
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[^\x20-\x7E]/g, '');

// One site page: its title, and a picture of each piece from top to bottom.
async function capture(browser, origin, path) {
  const page = await browser.newPage();
  await page.setViewport({width: WIDTH, height: 900, deviceScaleFactor: SHARPNESS});
  const response = await page.goto(origin + path, {waitUntil: 'networkidle0'});
  if (!response || !response.ok()) throw new Error(`Could not open ${path}`);

  // The round "back to top" button would sit over the content. A visitor only sees it after scrolling.
  await page.addStyleTag({content: '.theme-back-to-top-button { display: none !important; }'});

  const title = await page.$eval('h1', (h) => h.textContent.trim()).catch(() => path);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);

  // Make the window as tall as the page. The menu bar then appears once, at the top,
  // and not again in the middle of every piece.
  await page.setViewport({width: WIDTH, height: total, deviceScaleFactor: SHARPNESS});
  await new Promise((r) => setTimeout(r, 300));

  // Cut the page into equal pieces. A fixed cut left a thin last piece on some pages,
  // with the footer split in two. If the last piece would be short, use one piece fewer
  // and make each a little taller.
  let count = Math.max(1, Math.ceil(total / PIECE));
  if (count > 1 && total - (count - 1) * PIECE < SHORT) count -= 1;
  const step = Math.ceil(total / count);

  const pieces = [];
  for (let i = 0; i < count; i += 1) {
    // Every piece after the first starts a little early, so a line cut at the join shows whole.
    const y = i === 0 ? 0 : i * step - OVERLAP;
    const height = Math.min(total, (i + 1) * step) - y;
    pieces.push({
      height,
      bytes: await page.screenshot({type: 'jpeg', quality: QUALITY, clip: {x: 0, y, width: WIDTH, height}}),
    });
  }
  await page.close();
  return {title, path, pieces};
}

async function main() {
  const {server, origin} = await serveBuild();
  const browser = await puppeteer.launch({
    executablePath: findBrowser(),
    headless: true,
    args: (process.env.PDF_BROWSER_ARGS || '').split(' ').filter(Boolean),
  });

  const shots = [];
  try {
    process.stdout.write('Capturing ');
    for (const path of PAGES) {
      shots.push(await capture(browser, origin, path));
      process.stdout.write('.');
    }
  } finally {
    await browser.close();
    server.close();
  }

  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const dark = rgb(0.14, 0.15, 0.15);
  const grey = rgb(0.35, 0.35, 0.35);
  const scale = PAGE_W / WIDTH;
  const pieceCount = shots.reduce((n, s) => n + s.pieces.length, 0);

  // A first page that says what the file is. It helps a person and an AI alike.
  const cover = pdf.addPage([PAGE_W, 792]);
  const today = new Date().toLocaleDateString('en-CA', {year: 'numeric', month: 'long', day: 'numeric'});
  let y = 720;
  const line = (text, size, f = font, colour = dark, gap = 8) => {
    cover.drawText(plain(text), {x: 54, y, size, font: f, color: colour});
    y -= size + gap;
  };
  line('WHMIS Field Guide', 26, bold, dark, 6);
  line('Screenshots of the website', 15, font, dark, 22);
  line(`Taken on ${today}. English pages, on a desktop screen ${WIDTH} pixels wide.`, 10.5);
  line(`${shots.length} site pages, shown on the next ${pieceCount} pages of this file.`, 10.5);
  line('Long site pages are cut into pieces, in order from top to bottom.', 10.5);
  line('The line at the top of each page names the site page and the piece.', 10.5);
  line('Each piece repeats the last few lines of the piece before it.', 10.5, font, dark, 22);
  line('Site pages in this file', 12, bold, dark, 10);
  let at = 2;
  for (const s of shots) {
    const last = at + s.pieces.length - 1;
    line(`${s.title}   (${at === last ? `page ${at}` : `pages ${at} to ${last}`})`, 10.5, font, dark, 6);
    at = last + 1;
  }
  y -= 12;
  line('The interactive tools are shown as they first appear, before anything is clicked.', 10, font, grey);
  line('On the four training pages, "The research" button at the end is closed.', 10, font, grey);

  for (const s of shots) {
    for (let i = 0; i < s.pieces.length; i += 1) {
      const piece = s.pieces[i];
      const image = await pdf.embedJpg(piece.bytes);
      const h = piece.height * scale;
      const p = pdf.addPage([PAGE_W, h + HEADER]);
      p.drawImage(image, {x: 0, y: 0, width: PAGE_W, height: h});
      const label = plain(`${s.title}  |  part ${i + 1} of ${s.pieces.length}  |  ${s.path}`);
      p.drawText(label, {x: 10, y: h + 7, size: 9, font, color: grey});
    }
  }

  pdf.setTitle('WHMIS Field Guide: screenshots of the website');
  const bytes = await pdf.save();
  await mkdir(join(ROOT, 'submission'), {recursive: true});
  await writeFile(join(ROOT, OUT), bytes);
  const mb = (bytes.length / 1024 / 1024).toFixed(1);
  console.log(`\n  ${OUT}  (${pdf.getPageCount()} pages, ${mb} MB)`);
  await writeWord(shots, today);
}

// The same pictures as a Word file: one piece to a page, under a line that names it.
// Each picture is made as large as fits a US Letter page with narrow margins.
async function writeWord(shots, today) {
  let docx;
  try {
    docx = await import('docx');
  } catch {
    console.log('  No Word file: run "npm install" first, then try again.');
    return;
  }
  const {Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel} = docx;
  const MAX_W = 720; // 7.5 inches, at 96 to the inch
  const MAX_H = 880; // leaves room for the line above the picture
  const text = (t, o = {}) => new TextRun({text: t, font: 'Arial', size: 20, ...o});

  const children = [
    new Paragraph({heading: HeadingLevel.HEADING_1, children: [text('WHMIS Field Guide: screenshots of the website', {size: 32, bold: true})]}),
    new Paragraph({
      spacing: {after: 120},
      children: [text(`Taken on ${today}. English pages, on a desktop screen ${WIDTH} pixels wide. Long pages are cut into pieces, in order from top to bottom.`)],
    }),
  ];
  for (const s of shots) {
    for (let i = 0; i < s.pieces.length; i += 1) {
      const piece = s.pieces[i];
      const fit = Math.min(MAX_W / WIDTH, MAX_H / piece.height);
      const label = s.pieces.length > 1 ? `${s.title} (part ${i + 1} of ${s.pieces.length})` : s.title;
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          pageBreakBefore: true,
          spacing: {after: 80},
          children: [text(label, {size: 22, bold: true})],
        }),
        new Paragraph({
          children: [
            new ImageRun({
              type: 'jpg',
              data: piece.bytes,
              transformation: {width: Math.round(WIDTH * fit), height: Math.round(piece.height * fit)},
              altText: {title: label, description: `Screenshot of the site page "${s.title}"`, name: label},
            }),
          ],
        }),
      );
    }
  }
  const doc = new Document({
    sections: [
      {
        properties: {page: {size: {width: 12240, height: 15840}, margin: {top: 720, bottom: 720, left: 720, right: 720}}},
        children,
      },
    ],
  });
  const bytes = await Packer.toBuffer(doc);
  await writeFile(join(ROOT, OUT_WORD), bytes);
  console.log(`  ${OUT_WORD}  (${(bytes.length / 1024 / 1024).toFixed(1)} MB)`);
}

main().catch((e) => {
  console.error(`\n${e.message}`);
  process.exit(1);
});
