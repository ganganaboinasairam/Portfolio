import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const root = process.cwd();
const html = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#10110f"><meta name="description" content="Sairam Ganganaboina — full stack developer building enterprise banking applications with Java, Spring Boot, and React."><title>Sairam Ganganaboina — Full Stack Developer</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/src/styles.css"><script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.development.js"></script><script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js"></script><script src="https://unpkg.com/@babel/standalone@7.26.10/babel.min.js"></script></head><body><div id="root"></div><script type="text/babel" data-presets="react" src="/src/main.jsx"></script></body></html>`;
const server = createServer(async (req, res) => {
  try {
    if (req.url === '/' || req.url === '/index.html') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html); return; }
    if (req.url === '/src/styles.css') { const body = await readFile(resolve(root, 'src/styles.css')); res.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' }); res.end(body); return; }
    if (req.url === '/src/main.jsx') { let body = await readFile(resolve(root, 'src/main.jsx'), 'utf8'); body = body.replace(/^\uFEFF/, '').replace(/^import React from 'react';\s*/m, '').replace(/^import \{ createRoot \} from 'react-dom\/client';\s*/m, '').replace(/^import '\.\/styles\.css';\s*/m, '').replace('createRoot(document.getElementById(\'root\'))', 'ReactDOM.createRoot(document.getElementById(\'root\'))'); res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(body); return; }
    res.writeHead(404); res.end('Not found');
  } catch { res.writeHead(500); res.end('Preview error'); }
});
server.listen(4173, '127.0.0.1', () => console.log('Portfolio preview ready at http://127.0.0.1:4173'));
