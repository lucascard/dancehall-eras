#!/usr/bin/env node
// Confere se cada vídeo toca de verdade no player incorporado do YouTube (IFrame API),
// num Chromium headless, sem baixar nem extrair nada: só observa os eventos do player oficial.
// Uso: node scripts/conferir-player.mjs            (todos os ids do banco)
//      node scripts/conferir-player.mjs ID1 ID2    (ids avulsos)
// O oEmbed diz se a incorporação está ligada; este teste pega também bloqueio por
// país ou por dono (erros 101/150) na rede em que for executado.
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let ids = process.argv.slice(2).filter(a => !a.startsWith('--'));
let rotulo = {};
let fimDoTrecho = {};
if (!ids.length) {
  const { SONGS } = await import(path.join(raiz, 'songs.js'));
  ids = SONGS.map(s => s.videoId);
  rotulo = Object.fromEntries(SONGS.map(s => [s.videoId, `${s.artist} - ${s.title}`]));
  fimDoTrecho = Object.fromEntries(SONGS.map(s => [s.videoId, s.inicio + s.trecho + 10]));
}

const HTML = `<!doctype html><meta charset="utf-8"><div id="p"></div>
<script src="https://www.youtube.com/iframe_api"></script>
<script>
window.testar = (id) => new Promise((ok) => {
  const eventos = []; let fim = false;
  const acabar = (r) => { if (fim) return; fim = true; try { pl.destroy(); } catch (e) {} const d = document.createElement('div'); d.id = 'p'; document.body.prepend(d); ok({ ...r, eventos }); };
  const pl = new YT.Player('p', { width: 320, height: 240, videoId: id,
    playerVars: { playsinline: 1, controls: 1, mute: 1, origin: location.origin },
    events: {
      onReady: (e) => { e.target.mute(); e.target.playVideo(); },
      onStateChange: (e) => { eventos.push(e.data); if (e.data === 1) setTimeout(() => acabar({ ok: true, dur: pl.getDuration ? pl.getDuration() : null, titulo: pl.getVideoData ? pl.getVideoData().title : '' }), 600); },
      onError: (e) => acabar({ ok: false, erro: e.data }),
    } });
  setTimeout(() => acabar({ ok: false, erro: 'timeout' }), 20000);
});
window.onYouTubeIframeAPIReady = () => { window.pronto = true; };
</script>`;

const nav = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const pag = await nav.newPage();
await pag.route('http://localhost:4173/__player.html', r => r.fulfill({ contentType: 'text/html', body: HTML }));
await pag.goto('http://localhost:4173/__player.html');
await pag.waitForFunction('window.pronto === true', null, { timeout: 30000 });
const linhas = []; let falhas = 0;
for (const id of ids) {
  const r = await pag.evaluate((i) => window.testar(i), id);
  if (r.ok && fimDoTrecho[id] && r.dur && r.dur < fimDoTrecho[id]) { r.ok = false; r.erro = `vídeo curto demais para o trecho (${Math.round(r.dur)}s)`; }
  if (!r.ok) falhas++;
  const l = `${r.ok ? 'OK  ' : 'ERRO'} ${id} ${r.ok ? `dur=${Math.round(r.dur)}s "${r.titulo}"` : `erro=${r.erro}`} ${rotulo[id] ? '| ' + rotulo[id] : ''}`;
  console.log(l); linhas.push(l);
}
await nav.close();
if (!process.argv.includes('--sem-relatorio') && Object.keys(rotulo).length) {
  writeFileSync(path.join(raiz, 'docs', 'relatorio-player.txt'), `Teste de reprodução no player incorporado (Chromium headless)\nData: ${new Date().toISOString()}\n\n${linhas.join('\n')}\n\nTotal: ${ids.length}, falhas: ${falhas}\n`);
}
console.log(`\nTotal: ${ids.length}, falhas: ${falhas}`);
process.exit(falhas ? 1 : 0);
