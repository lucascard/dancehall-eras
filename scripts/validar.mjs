#!/usr/bin/env node
// Valida o banco de músicas e o banco de passos.
//   node scripts/validar.mjs            confere campos, eras, ids e contagens
//   node scripts/validar.mjs --online   refaz também o oEmbed de todos os vídeos
//                                       e grava docs/relatorio-oembed.txt
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { SONGS } = await import(path.join(raiz, 'songs.js'));
const { STEPS, buscaNoYouTube } = await import(path.join(raiz, 'steps.js'));
const { ERAS, ESTUDO, eraDoAno, naFronteira, FONTES_CONVENCAO } = await import(path.join(raiz, 'eras.js'));

const online = process.argv.includes('--online');
const erros = [];
const avisos = [];
const erro = (m) => erros.push(m);
const idsEra = ERAS.map((e) => e.id);
const texto = (v) => typeof v === 'string' && v.trim().length > 0;
const url = (v) => texto(v) && /^https?:\/\/\S+$/.test(v);
const TRAVESSAO = /—/;
const MIN_POR_ERA = 12;
const PASSOS_MIN = 6;
const PASSOS_MAX = 10;

// ───────────── músicas ─────────────
const vistos = new Set();
const videos = new Set();
for (const s of SONGS) {
  const r = `música ${s.id || '(sem id)'}`;
  for (const campo of ['id', 'artist', 'title', 'era', 'videoId', 'dica']) {
    if (!texto(s[campo])) erro(`${r}: campo obrigatório vazio: ${campo}`);
  }
  if (!/^[a-z0-9-]+$/.test(s.id || '')) erro(`${r}: id fora do padrão`);
  if (vistos.has(s.id)) erro(`${r}: id repetido`);
  vistos.add(s.id);
  if (videos.has(s.videoId)) erro(`${r}: videoId repetido (${s.videoId})`);
  videos.add(s.videoId);
  if (!/^[\w-]{11}$/.test(s.videoId || '')) erro(`${r}: videoId inválido`);
  if (!Number.isInteger(s.year) || s.year < 1975 || s.year > new Date().getFullYear()) erro(`${r}: ano inválido (${s.year})`);
  if (!idsEra.includes(s.era)) erro(`${r}: era desconhecida (${s.era})`);
  else if (eraDoAno(s.year) !== s.era) erro(`${r}: era ${s.era} não bate com o ano ${s.year} (pela convenção seria ${eraDoAno(s.year)})`);
  if (naFronteira(s.year)) erro(`${r}: ano ${s.year} cai em zona de fronteira entre eras`);
  if (!(s.riddim === null || texto(s.riddim))) erro(`${r}: riddim deve ser texto ou null`);
  if (!Number.isFinite(s.inicio) || s.inicio < 0) erro(`${r}: inicio inválido`);
  if (!Number.isFinite(s.trecho) || s.trecho < 20 || s.trecho > 30) erro(`${r}: trecho deve ter de 20 a 30 s`);
  if (!s.fonte || !texto(s.fonte.nome) || !url(s.fonte.url)) erro(`${r}: fonte do ano ausente ou sem url`);
  if (texto(s.dica) && (s.dica.length < 30 || s.dica.length > 240)) erro(`${r}: dica com tamanho fora do esperado (${s.dica.length})`);
  if (TRAVESSAO.test(JSON.stringify(s))) erro(`${r}: travessão no texto`);
  if (s.passo !== undefined) {
    const p = STEPS.find((x) => x.id === s.passo);
    if (!p) erro(`${r}: passo ligado não existe (${s.passo})`);
    else if (p.era !== s.era) erro(`${r}: passo ligado (${s.passo}) é de outra era`);
  }
}
const porEra = Object.fromEntries(idsEra.map((e) => [e, SONGS.filter((s) => s.era === e).length]));
for (const e of idsEra) if (porEra[e] < MIN_POR_ERA) erro(`era ${e}: só ${porEra[e]} músicas (mínimo ${MIN_POR_ERA})`);
if (SONGS.length < 36) erro(`banco com ${SONGS.length} músicas (mínimo 36)`);

// ───────────── passos ─────────────
const vistosP = new Set();
for (const p of STEPS) {
  const r = `passo ${p.id || '(sem id)'}`;
  for (const campo of ['id', 'nome', 'era', 'periodo']) if (!texto(p[campo])) erro(`${r}: campo obrigatório vazio: ${campo}`);
  if (vistosP.has(p.id)) erro(`${r}: id repetido`);
  vistosP.add(p.id);
  if (!Number.isInteger(p.ano)) erro(`${r}: ano de referência inválido`);
  if (!idsEra.includes(p.era)) erro(`${r}: era desconhecida (${p.era})`);
  else if (eraDoAno(p.ano) !== p.era) erro(`${r}: era ${p.era} não bate com o ano ${p.ano}`);
  if (naFronteira(p.ano)) erro(`${r}: ano ${p.ano} cai em zona de fronteira entre eras`);
  if (p.criador === null) {
    if (!texto(p.criadorNota)) erro(`${r}: sem criador e sem nota explicando`);
  } else if (!texto(p.criador)) erro(`${r}: criador deve ser texto ou null`);
  if (!(p.musica === null || texto(p.musica))) erro(`${r}: musica deve ser texto ou null`);
  if (!(p.comoE === null || texto(p.comoE))) erro(`${r}: comoE deve ser texto ou null`);
  if (!Array.isArray(p.fontes) || p.fontes.length < 1) erro(`${r}: precisa de pelo menos uma fonte`);
  else for (const f of p.fontes) if (!f || !texto(f.nome) || !url(f.url)) erro(`${r}: fonte sem nome ou sem url`);
  if (TRAVESSAO.test(JSON.stringify(p))) erro(`${r}: travessão no texto`);
  if (!buscaNoYouTube(p).startsWith('https://www.youtube.com/results?search_query=')) erro(`${r}: link de busca inválido`);
}
const passosPorEra = Object.fromEntries(idsEra.map((e) => [e, STEPS.filter((p) => p.era === e).length]));
for (const e of idsEra) {
  if (passosPorEra[e] < PASSOS_MIN || passosPorEra[e] > PASSOS_MAX) erro(`era ${e}: ${passosPorEra[e]} passos (esperado de ${PASSOS_MIN} a ${PASSOS_MAX})`);
}

// ───────────── eras e estudo ─────────────
for (const e of ERAS) {
  const est = ESTUDO[e.id];
  if (!est) { erro(`estudo: falta a era ${e.id}`); continue; }
  if (!Array.isArray(est.soa) || est.soa.length < 3) erro(`estudo ${e.id}: "como soa" com menos de 3 itens`);
  if (!Array.isArray(est.danca) || est.danca.length < 3) erro(`estudo ${e.id}: "o que se dança" com menos de 3 itens`);
  if (!Array.isArray(est.exemplos) || est.exemplos.length < 2 || est.exemplos.length > 3) erro(`estudo ${e.id}: precisa de 2 ou 3 exemplos`);
  for (const id of est.exemplos || []) {
    const s = SONGS.find((x) => x.id === id);
    if (!s) erro(`estudo ${e.id}: exemplo inexistente (${id})`);
    else if (s.era !== e.id) erro(`estudo ${e.id}: exemplo ${id} é de outra era`);
  }
  if (TRAVESSAO.test(JSON.stringify(est)) || TRAVESSAO.test(JSON.stringify(e))) erro(`estudo ${e.id}: travessão no texto`);
}
if (!Array.isArray(FONTES_CONVENCAO) || FONTES_CONVENCAO.length < 2) erro('convenção das eras sem fontes');
for (const f of FONTES_CONVENCAO) if (!texto(f.nome) || !url(f.url)) erro('fonte da convenção sem nome ou url');

// ───────────── oEmbed ─────────────
const normal = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const palavras = (t) => normal(t).split(' ').filter((w) => w.length >= 3 && !['the', 'and', 'you', 'feat'].includes(w));

async function oembed(id) {
  const alvo = `https://www.youtube.com/oembed?url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}&format=json`;
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    try {
      const resp = await fetch(alvo, { headers: { 'user-agent': 'dancehall-eras-validador/1.0' } });
      if (resp.status === 200) return { status: 200, ...(await resp.json()) };
      if ([401, 403, 404].includes(resp.status)) return { status: resp.status };
      await new Promise((r) => setTimeout(r, 1500 * tentativa));
      if (tentativa === 3) return { status: resp.status };
    } catch (e) {
      if (tentativa === 3) return { status: 0, falha: String(e.message || e) };
      await new Promise((r) => setTimeout(r, 1500 * tentativa));
    }
  }
}

const linhasRel = [];
if (online) {
  for (const s of SONGS) {
    const r = await oembed(s.videoId);
    let situacao = 'OK';
    if (r.status === 200) {
      const alvo = normal(`${r.title} ${r.author_name}`).replace(/ /g, '');
      const pa = palavras(s.artist);
      const pt = palavras(s.title);
      const achouArtista = pa.some((w) => alvo.includes(w));
      const achados = pt.filter((w) => alvo.includes(w)).length;
      if (!achouArtista || achados / Math.max(1, pt.length) < 0.5) {
        situacao = 'NÃO BATE';
        erro(`música ${s.id}: o vídeo ${s.videoId} é "${r.title}" de "${r.author_name}", que não bate com ${s.artist} - ${s.title}`);
      }
    } else if (r.status === 401 || r.status === 403) {
      situacao = 'INCORPORAÇÃO DESLIGADA';
      erro(`música ${s.id}: oEmbed ${r.status} (incorporação desligada) no vídeo ${s.videoId}`);
    } else if (r.status === 404) {
      situacao = 'VÍDEO NÃO EXISTE';
      erro(`música ${s.id}: oEmbed 404 (vídeo não existe) no vídeo ${s.videoId}`);
    } else {
      situacao = 'FALHA DE REDE';
      erro(`música ${s.id}: oEmbed sem resposta válida (${r.status}${r.falha ? ', ' + r.falha : ''})`);
    }
    linhasRel.push(`${situacao.padEnd(22)} ${String(r.status).padEnd(4)} ${s.videoId}  ${s.era.padEnd(3)} ${s.year}  ${s.artist} - ${s.title}\n${' '.repeat(40)}título: ${r.title || '-'} | canal: ${r.author_name || '-'}`);
    await new Promise((res) => setTimeout(res, 120));
  }
  const cab = [
    'Relatório do oEmbed do YouTube',
    `Data: ${new Date().toISOString()}`,
    'Consulta: https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json',
    '200 = vídeo no ar e incorporável; 401 ou 403 = incorporação desligada; 404 = vídeo não existe.',
    '',
  ];
  const falhas = linhasRel.filter((l) => !l.startsWith('OK')).length;
  writeFileSync(path.join(raiz, 'docs', 'relatorio-oembed.txt'), [...cab, ...linhasRel, '', `Total: ${SONGS.length}, com problema: ${falhas}`, ''].join('\n'));
}

// ───────────── saída ─────────────
console.log('Músicas por era: ' + ERAS.map((e) => `${e.nome} ${porEra[e.id]}`).join(', ') + ` (total ${SONGS.length})`);
console.log('Passos por era:  ' + ERAS.map((e) => `${e.nome} ${passosPorEra[e.id]}`).join(', ') + ` (total ${STEPS.length})`);
console.log('Anos das músicas: ' + ERAS.map((e) => { const a = SONGS.filter((s) => s.era === e.id).map((s) => s.year); return `${e.curto} ${Math.min(...a)} a ${Math.max(...a)}`; }).join(', '));
if (online) console.log(`oEmbed: ${SONGS.length} vídeos consultados, relatório em docs/relatorio-oembed.txt`);
for (const a of avisos) console.log('AVISO: ' + a);
if (erros.length) {
  console.log(`\nFALHOU: ${erros.length} problema(s)`);
  for (const e of erros) console.log(' - ' + e);
  process.exit(1);
}
console.log(`\nOK: banco válido${online ? ', com oEmbed conferido' : ' (sem oEmbed; use --online para conferir os vídeos)'}`);
