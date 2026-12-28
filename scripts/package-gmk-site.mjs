import {cp, mkdir, readFile, readdir, stat, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';

if (process.argv.length !== 4) throw Error('Usage: node scripts/package-gmk-site.mjs <empty-output-folder> <game-checkout>');
const output = resolve(process.argv[2]);
const game = resolve(process.argv[3]);
const canonical = 'https://gmk.optimumtech.fr/';
const oldLanding = 'https://optimumtech.fr/monaco-rush/';
await mkdir(output, {recursive:true});
if ((await readdir(output)).length > 0) throw Error('Choose an empty output folder.');

for (const name of ['app-icon.png','downloads.css','downloads.js','game-preview.jpg','native-downloads.json']) {
 await cp(join('public/monaco-rush',name),join(output,name));
}
await cp(join(game,'dist'),join(output,'play'),{recursive:true,filter:file=>!file.endsWith('/_headers')});
await cp(join(game,'src/rush/web-analytics.js'),join(output,'web-analytics.js'));

const landing = (await readFile('public/monaco-rush/index.html','utf8'))
 .replaceAll(oldLanding,canonical)
 .replaceAll('href="/jeux/"','href="https://optimumtech.fr/jeux/"')
 .replaceAll('href="/cookie-policy/"','href="https://optimumtech.fr/cookie-policy/"')
 .replaceAll('href="/privacy-policy/"','href="https://optimumtech.fr/privacy-policy/"');
const playFile = join(output,'play/index.html');
const play = (await readFile(playFile,'utf8'))
 .replace(`rel="canonical" href="${oldLanding}"`,`rel="canonical" href="${canonical}"`);
await writeFile(playFile,play);
await writeFile(join(output,'index.html'),landing);
await writeFile(join(output,'404.html'),'<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page introuvable</title><h1>Page introuvable</h1><a href="/">Jouer à GMK Monaco Rush</a></html>');

await writeFile(join(output,'robots.txt'),`User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: ${canonical}sitemap.xml\n`);
await writeFile(join(output,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
 <url><loc>${canonical}</loc><image:image><image:loc>${canonical}game-preview.jpg</image:loc></image:image></url>
</urlset>\n`);
await writeFile(join(output,'_headers'),`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN

/play/*
  Cache-Control: no-cache

/play/install*
  X-Robots-Tag: noindex, follow

/play/404.html
  X-Robots-Tag: noindex, follow
`);

// Public IndexNow ownership key for the dedicated host.
const key = 'ddf89098320d7b6575a859d29235720b';
await writeFile(join(output,key + '.txt'),key);
async function inspect(dir) {
 for (const entry of await readdir(dir,{withFileTypes:true})) {
  const name=join(dir,entry.name);
  if(entry.isDirectory())await inspect(name);
  else if((await stat(name)).size>25*1024*1024)throw Error('Cloudflare per-file limit exceeded: '+name);
 }
}
await inspect(output);
console.log('Packaged '+canonical);
