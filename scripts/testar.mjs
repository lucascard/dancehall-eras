#!/usr/bin/env node
// Teste de ponta a ponta no navegador headless (Playwright).
//   node scripts/testar.mjs            Chromium em iPhone (390x844) e desktop (1280x800)
//   node scripts/testar.mjs --webkit   roda também o iPhone no WebKit (motor do Safari)
// Sobe um servidor local (python3 -m http.server), joga rodadas completas nos dois modos,
// confere localStorage, vazamento de layout e o player, e grava screenshots em docs/.
import { chromium, webkit, devices } from 'playwright';
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docs = path.join(raiz, 'docs');
mkdirSync(docs, { recursive: true });
const PORTA = 4173 + Math.floor(Math.random() * 400);
const BASE = `http://localhost:${PORTA}/`;

const servidor = spawn('python3', ['-m', 'http.server', String(PORTA), '--bind', '127.0.0.1'], { cwd: raiz, stdio: 'ignore' });
const encerrarServidor = () => { try { servidor.kill(); } catch { /* já caiu */ } };
process.on('exit', encerrarServidor);
for (let i = 0; i < 50; i++) {
  try { const r = await fetch(BASE); if (r.ok) break; } catch { /* ainda subindo */ }
  await new Promise((r) => setTimeout(r, 150));
}

const relatorio = [];
let falhas = 0;
function conferir(ok, nome, detalhe = '') {
  if (!ok) falhas++;
  const linha = `${ok ? 'PASSOU' : 'FALHOU'}  ${nome}${detalhe ? '  (' + detalhe + ')' : ''}`;
  relatorio.push(linha);
  console.log(linha);
}
const nota = (t) => { relatorio.push('        ' + t); console.log('        ' + t); };

const DE_TERCEIROS = /youtube|ytimg|googlevideo|doubleclick|google\.com|gstatic|ggpht|googleads|googlesyndication/i;

async function vazamento(pagina) {
  return pagina.evaluate(() => {
    const largura = document.documentElement.clientWidth;
    const fora = [];
    for (const no of document.querySelectorAll('body *')) {
      if (no.closest('[hidden]') || no.tagName === 'IFRAME' && false) continue;
      const r = no.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const estilo = getComputedStyle(no);
      if (estilo.visibility === 'hidden' || estilo.position === 'absolute' && no.classList.contains('sr-only')) continue;
      if (no.closest('.carta')) continue; // a carta gira em 3D; conferida à parte pelo contêiner
      if (r.right > largura + 0.5 || r.left < -0.5) fora.push(`${no.tagName.toLowerCase()}.${no.className || no.id} ${Math.round(r.left)}..${Math.round(r.right)}`);
    }
    return { largura, rolagem: document.documentElement.scrollWidth, fora: fora.slice(0, 8) };
  });
}

async function semVazar(pagina, onde) {
  const v = await vazamento(pagina);
  conferir(v.rolagem <= v.largura && v.fora.length === 0, `${onde}: nada vaza da tela`, `largura ${v.largura}, rolagem ${v.rolagem}${v.fora.length ? ', fora: ' + v.fora.join('; ') : ''}`);
}

async function esperarSom(pagina, alvo, ms = 20000) {
  try {
    await pagina.waitForFunction((a) => a.includes(window.__dhe.som.estado), [].concat(alvo), { timeout: ms });
    return true;
  } catch { return false; }
}

async function rodar({ nome, motor, contexto, somObrigatorio }) {
  relatorio.push('', `═══ ${nome} ═══`);
  console.log(`\n═══ ${nome} ═══`);
  const nav = await motor.launch(motor === chromium ? { args: ['--autoplay-policy=no-user-gesture-required'] } : {});
  const ctx = await nav.newContext(contexto);
  const pagina = await ctx.newPage();
  const errosNossos = [];
  const errosTerceiros = [];
  pagina.on('console', (m) => {
    if (m.type() !== 'error') return;
    const origem = m.location().url || '';
    (DE_TERCEIROS.test(origem) || DE_TERCEIROS.test(m.text()) ? errosTerceiros : errosNossos).push(`${m.text()} [${origem}]`);
  });
  pagina.on('pageerror', (e) => (DE_TERCEIROS.test(e.message) || DE_TERCEIROS.test(e.stack || '') ? errosTerceiros : errosNossos).push('pageerror: ' + e.message));
  const foto = (arquivo, opcoes = {}) => pagina.screenshot({ path: path.join(docs, `${nome}-${arquivo}.png`), ...opcoes });

  // 1. início
  await pagina.goto(BASE, { waitUntil: 'load' });
  await pagina.waitForFunction(() => window.__dhe && document.body.dataset.view === 'home');
  await pagina.evaluate(() => document.fonts.ready);
  conferir(await pagina.locator('#home-titulo').isVisible(), 'a página carrega e mostra o início');
  conferir((await pagina.locator('#regua li').count()) === 3, 'a régua mostra as 3 eras com o aviso de convenção', (await pagina.locator('#aviso-convencao').innerText()).slice(0, 60) + '…');
  await semVazar(pagina, 'início');
  await pagina.waitForTimeout(700);
  await foto('1-inicio', { fullPage: true });

  const playerPronto = await pagina.waitForFunction(() => window.__dhe.som.pronto, null, { timeout: 25000 }).then(() => true).catch(() => false);
  conferir(playerPronto, 'o player do YouTube fica pronto');

  // 2. modo ouvido: primeira carta
  await pagina.click('#btn-jogar-ouvido');
  await pagina.waitForFunction(() => document.body.dataset.view === 'jogo');
  conferir((await pagina.locator('#respostas .resposta').count()) === 3, 'os 3 botões de era aparecem');
  const tocou = await esperarSom(pagina, ['tocando'], 25000);
  if (somObrigatorio) conferir(tocou, 'o trecho toca no player incorporado depois do clique em Jogar');
  else nota(`som no ${nome}: ${tocou ? 'tocou' : 'não tocou neste motor headless (estado ' + (await pagina.evaluate(() => window.__dhe.som.estado)) + ')'}`);
  if (tocou) {
    const t0 = await pagina.evaluate(() => window.__dhe.som.player.getCurrentTime());
    const ini = await pagina.evaluate(() => window.__dhe.som.clip.inicio);
    conferir(t0 >= ini - 1 && t0 < ini + 26, 'o trecho começa no segundo marcado', `inicio ${ini}s, agora ${t0.toFixed(1)}s`);
    await pagina.click('#btn-tocar');
    conferir(await esperarSom(pagina, ['pausado'], 6000), 'o botão do disco pausa');
    await pagina.click('#btn-de-novo');
    conferir(await esperarSom(pagina, ['tocando'], 10000), 'o botão Pull up toca de novo do início');
    const fimAntes = await pagina.evaluate(() => window.__dhe.som.fim);
    await pagina.click('#btn-mais');
    const fimDepois = await pagina.evaluate(() => window.__dhe.som.fim);
    conferir(fimDepois >= fimAntes + 10, 'o botão de mais 10 s estende o trecho', `${fimAntes}s → ${fimDepois.toFixed(1)}s`);
  }
  await semVazar(pagina, 'jogo, frente da carta');
  await pagina.waitForTimeout(500);
  await foto('2-carta-frente');

  // player: tamanho mínimo e nada por cima
  await pagina.locator('#cabine').scrollIntoViewIfNeeded();
  await pagina.waitForTimeout(300);
  const player = await pagina.evaluate(() => {
    const quadro = document.querySelector('.cabine-player iframe');
    if (!quadro) return null;
    const r = quadro.getBoundingClientRect();
    let cobertos = 0; let pontos = 0;
    for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) {
      const x = r.left + (r.width * i) / 6; const y = r.top + (r.height * j) / 6;
      if (y < 0 || y > innerHeight) continue;
      pontos++;
      if (document.elementFromPoint(x, y) !== quadro) cobertos++;
    }
    return { w: Math.round(r.width), h: Math.round(r.height), pontos, cobertos, src: quadro.src };
  });
  conferir(player && player.w >= 200 && player.h >= 200, 'o player tem pelo menos 200x200', player ? `${player.w}x${player.h}` : 'sem iframe');
  conferir(player && player.pontos > 0 && player.cobertos === 0, 'nada cobre o player', player ? `${player.pontos} pontos conferidos, ${player.cobertos} cobertos` : '');
  await foto('3-cabine-player');
  await pagina.evaluate(() => window.scrollTo(0, 0));

  // 3. rodada completa do modo ouvido
  const total = await pagina.evaluate(() => window.__dhe.rodada().cartas.length);
  conferir(total === 10, 'a rodada tem 10 cartas', String(total));
  const erasNaRodada = await pagina.evaluate(() => { const c = {}; for (const x of window.__dhe.rodada().cartas) c[x.era] = (c[x.era] || 0) + 1; return c; });
  conferir(['old', 'mid', 'new'].every((e) => erasNaRodada[e] >= 3), 'a rodada é equilibrada entre as eras', JSON.stringify(erasNaRodada));
  const usados = new Set();
  let acertosEsperados = 0;
  const erradas = [];
  for (let i = 0; i < 10; i++) {
    if (i === 4) {
      // erro do player no meio da rodada: a carta deve ser trocada com um aviso
      const antes = await pagina.evaluate(() => window.__dhe.rodada().cartas[window.__dhe.rodada().i].chave);
      await pagina.evaluate(() => window.__dhe.simularErro(150));
      await pagina.waitForTimeout(400);
      const depois = await pagina.evaluate(() => window.__dhe.rodada().cartas[window.__dhe.rodada().i].chave);
      const aviso = await pagina.locator('#toast').innerText();
      conferir(antes !== depois && /pulou/.test(aviso) && (await pagina.evaluate(() => window.__dhe.rodada().cartas.length)) === 10, 'erro 150 do player troca a carta e avisa', aviso);
      await foto('4-erro-do-player');
    }
    const certa = await pagina.evaluate(() => window.__dhe.rodada().cartas[window.__dhe.rodada().i]);
    // cartas 1, 2 e 3 exercitam cada um dos três botões; a carta 7 erra de propósito; o resto acerta
    const ordem = ['old', 'mid', 'new'];
    let escolha = i < 3 ? ordem[i] : i === 6 ? ordem[(ordem.indexOf(certa.era) + 1) % 3] : certa.era;
    usados.add(escolha);
    if (escolha === certa.era) acertosEsperados++; else erradas.push(certa.chave);
    if (!contexto.isMobile && i % 2 === 1) await pagina.keyboard.press(String(ordem.indexOf(escolha) + 1));
    else await pagina.click(`#respostas .resposta[data-era="${escolha}"]`);
    await pagina.waitForSelector('#revelacao:not([hidden])');
    const gravado = await pagina.evaluate((k) => { const m = JSON.parse(localStorage.getItem(window.__dhe.chave)); return m.cartas[k] || null; }, certa.chave);
    if (i === 0) {
      conferir(!!gravado && gravado.vistas >= 1, 'o localStorage grava a carta respondida', JSON.stringify(gravado));
      conferir(await pagina.locator('#carta.virada').count() === 1, 'a carta vira e revela a resposta');
      const verso = await pagina.locator('#face-verso').innerText();
      conferir(verso.includes(certa.dado.artist) && verso.includes(String(certa.dado.year)), 'a revelação mostra artista, música e ano', verso.replace(/\s+/g, ' ').slice(0, 90));
      conferir((await pagina.locator('#rev-passos li').count()) >= 2 && (await pagina.locator('#rev-dica').innerText()).length > 20, 'a revelação traz a dica e os passos que cabem na música');
      const href = await pagina.locator('#rev-passos a').first().getAttribute('href');
      conferir(/^https:\/\/www\.youtube\.com\/results\?search_query=/.test(href), 'os passos apontam para uma busca no YouTube', href);
      await semVazar(pagina, 'jogo, carta revelada');
      await pagina.waitForTimeout(1100);
      await foto('5-carta-revelada', { fullPage: true });
    }
    if (i === 6) { await pagina.waitForTimeout(1100); await foto('6-carta-errada', { fullPage: true }); }
    if (!contexto.isMobile && i % 2 === 1) await pagina.keyboard.press('Enter'); else await pagina.click('#btn-proxima');
    await pagina.waitForTimeout(120);
  }
  conferir(usados.size === 3, 'os 3 botões de resposta funcionam', [...usados].join(', '));
  await pagina.waitForFunction(() => document.body.dataset.view === 'resumo');
  const notaFinal = Number(await pagina.locator('#resumo-acertos').innerText());
  conferir(notaFinal === acertosEsperados, 'a rodada de 10 cartas fecha com o resumo e a nota certa', `${notaFinal} de 10`);
  conferir((await pagina.locator('#resumo-lista li').count()) === 10 && (await pagina.locator('#resumo-eras .resumo-era').count()) === 3, 'o resumo lista as 10 cartas e o acerto por era');
  const mem = await pagina.evaluate(() => JSON.parse(localStorage.getItem(window.__dhe.chave)));
  conferir(mem.stats.m.rodadas === 1 && Object.keys(mem.cartas).length >= 10, 'o localStorage guarda placar, sequência e caixas de Leitner', `rodadas ${mem.stats.m.rodadas}, cartas ${Object.keys(mem.cartas).length}, melhor sequência ${mem.stats.m.melhorSeq}`);
  await semVazar(pagina, 'resumo');
  await pagina.waitForTimeout(700);
  await foto('7-resumo', { fullPage: true });

  // compartilhar: sem Web Share, cai na cópia do texto
  await pagina.evaluate(() => { try { Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); } catch { /* segue */ } });
  await pagina.click('#btn-compartilhar');
  await pagina.waitForTimeout(400);
  // Onde o navegador não deixa ler a área de transferência (WebKit), confere o texto que o jogo monta.
  const copiado = await pagina.evaluate(async () => {
    let lido = '';
    try { lido = await navigator.clipboard.readText(); } catch { lido = document.querySelector('#resumo-texto').value; }
    return lido || '';
  });
  const avisoCopia = await pagina.locator('#toast').innerText().catch(() => '');
  if (!copiado) nota(`área de transferência não legível neste motor; aviso do jogo: "${avisoCopia}"`);
  conferir(copiado ? true : /copiado|Copie/.test(avisoCopia), 'o botão de compartilhar responde (Web Share ou cópia)', avisoCopia);
  if (copiado) conferir(/Dancehall Eras/.test(copiado) && copiado.includes(`${notaFinal} de 10`) && !/—/.test(copiado), 'o resumo pode ser compartilhado (cópia do texto)', copiado.split('\n').slice(0, 2).join(' | '));

  // 4. repetição espaçada: as erradas voltam já na rodada seguinte
  await pagina.click('#btn-de-novo-rodada');
  await pagina.waitForFunction(() => document.body.dataset.view === 'jogo' && window.__dhe.rodada().n === 2);
  const voltou = await pagina.evaluate((chaves) => { const r = window.__dhe.rodada().cartas.map((c) => c.chave); return chaves.every((k) => r.includes(k)); }, erradas);
  conferir(erradas.length > 0 && voltou, 'as cartas erradas voltam na rodada seguinte (Leitner)', `${erradas.length} errada(s)`);

  // 5. modo passo
  await pagina.click('#btn-inicio');
  await pagina.click('#btn-jogar-passo');
  await pagina.waitForFunction(() => document.body.dataset.view === 'jogo' && window.__dhe.rodada().modo === 'p');
  conferir(await pagina.locator('#cabine').isHidden() && await pagina.locator('#passo-nome').isVisible(), 'modo Passo mostra o nome do passo e esconde o criador', await pagina.locator('#passo-nome').innerText());
  await semVazar(pagina, 'modo Passo, frente');
  await pagina.waitForTimeout(500);
  await foto('8-passo-frente');
  for (let i = 0; i < 10; i++) {
    const certa = await pagina.evaluate(() => window.__dhe.rodada().cartas[window.__dhe.rodada().i]);
    await pagina.click(`#respostas .resposta[data-era="${certa.era}"]`);
    await pagina.waitForSelector('#revelacao:not([hidden])');
    if (i === 0) {
      const verso = await pagina.locator('#face-verso').innerText();
      conferir(verso.includes(certa.dado.nome.toUpperCase()) || verso.includes(certa.dado.nome), 'modo Passo revela criador, período e música', verso.replace(/\s+/g, ' ').slice(0, 110));
      await semVazar(pagina, 'modo Passo, carta revelada');
      await pagina.waitForTimeout(1100);
      await foto('9-passo-revelado', { fullPage: true });
    }
    await pagina.click('#btn-proxima');
  }
  await pagina.waitForFunction(() => document.body.dataset.view === 'resumo');
  const mem2 = await pagina.evaluate(() => JSON.parse(localStorage.getItem(window.__dhe.chave)));
  conferir(Number(await pagina.locator('#resumo-acertos').innerText()) === 10 && mem2.stats.p.rodadas === 1 && Object.keys(mem2.cartas).some((k) => k.startsWith('p:')), 'rodada do modo Passo fecha com baralho separado no localStorage');

  // 6. estudo
  await pagina.click('#btn-estudo');
  await pagina.waitForFunction(() => document.body.dataset.view === 'estudo');
  conferir((await pagina.locator('.estudo-era').count()) === 3 && (await pagina.locator('.estudo-col').count()) === 6, 'modo estudo mostra como soa e o que se dança nas 3 eras');
  const nEx = await pagina.locator('.exemplo').count();
  conferir(nEx >= 6 && nEx <= 9, 'cada era tem 2 ou 3 exemplos ouvíveis', String(nEx));
  if (tocou) {
    await pagina.locator('.exemplo').first().click();
    conferir(await esperarSom(pagina, ['tocando'], 20000), 'um exemplo do modo estudo toca na cabine', await pagina.locator('#cabine-texto').innerText());
    await pagina.evaluate(() => window.__dhe.som.pausar());
  }
  await semVazar(pagina, 'estudo');
  await pagina.waitForTimeout(600);
  await pagina.evaluate(() => window.scrollTo(0, 0));
  await foto('10-estudo', { fullPage: true });

  // 7. movimento reduzido: a carta troca de face sem giro
  await pagina.emulateMedia({ reducedMotion: 'reduce' });
  await pagina.click('#btn-inicio');
  await pagina.click('#btn-jogar-passo');
  await pagina.click('#respostas .resposta[data-era="old"]');
  await pagina.waitForTimeout(150);
  const reduzido = await pagina.evaluate(() => ({
    verso: getComputedStyle(document.querySelector('#face-verso')).visibility,
    frente: getComputedStyle(document.querySelector('#face-frente')).visibility,
    giro: getComputedStyle(document.querySelector('#carta')).transform,
  }));
  conferir(reduzido.verso === 'visible' && reduzido.frente === 'hidden' && reduzido.giro === 'none', 'com prefers-reduced-motion a carta revela sem animação 3D', JSON.stringify(reduzido));
  await pagina.emulateMedia({ reducedMotion: 'no-preference' });

  // 8. acessibilidade básica
  const a11y = await pagina.evaluate(() => {
    const semNome = [...document.querySelectorAll('button, a')].filter((b) => !b.closest('[hidden]') && !(b.getAttribute('aria-label') || b.textContent.trim()));
    const pequenos = [...document.querySelectorAll('button, a.passo-link')].filter((b) => { if (b.closest('[hidden]')) return false; const r = b.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((b) => `${b.id || b.className}:${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
    return { semNome: semNome.length, pequenos, lang: document.documentElement.lang };
  });
  conferir(a11y.semNome === 0 && a11y.pequenos.length === 0 && a11y.lang === 'pt-BR', 'botões com nome acessível e alvos de toque de 44 px ou mais', JSON.stringify(a11y));

  // 9. console
  conferir(errosNossos.length === 0, 'nenhum erro da página no console', errosNossos.slice(0, 3).join(' | '));
  nota(`erros de console vindos do YouTube e afins (não contam): ${errosTerceiros.length}${errosTerceiros.length ? ' · ex.: ' + errosTerceiros[0].slice(0, 160) : ''}`);
  await nav.close();
}

const iphone = { ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, locale: 'pt-BR' };
const cenarios = [
  { nome: 'iphone', motor: chromium, somObrigatorio: true, contexto: { ...iphone, defaultBrowserType: undefined, permissions: ['clipboard-read', 'clipboard-write'] } },
  { nome: 'desktop', motor: chromium, somObrigatorio: true, contexto: { viewport: { width: 1280, height: 800 }, locale: 'pt-BR', permissions: ['clipboard-read', 'clipboard-write'] } },
];
if (process.argv.includes('--webkit')) cenarios.push({ nome: 'iphone-webkit', motor: webkit, somObrigatorio: false, contexto: { ...iphone, defaultBrowserType: undefined } });

for (const c of cenarios) {
  try { await rodar(c); } catch (e) { conferir(false, `${c.nome}: o roteiro terminou`, String(e.message || e).split('\n')[0]); }
}
encerrarServidor();
const cab = `Teste de ponta a ponta (Playwright)\nData: ${new Date().toISOString()}\nCenários: ${cenarios.map((c) => c.nome).join(', ')}\n`;
const fim = `\nResultado: ${relatorio.filter((l) => l.startsWith('PASSOU')).length} passaram, ${falhas} falharam`;
writeFileSync(path.join(docs, 'relatorio-testes.txt'), cab + relatorio.join('\n') + '\n' + fim + '\n');
console.log(fim);
process.exit(falhas ? 1 : 0);
