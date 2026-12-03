// Dancehall Eras: flash cards para reconhecer a era de uma música e de um passo.
// Sem framework e sem build. O som vem só do player oficial do YouTube (IFrame API).
import { SONGS } from './songs.js';
import { STEPS, buscaNoYouTube } from './steps.js';
import { ERAS, ESTUDO, AVISO_CONVENCAO, CASOS_DE_FRONTEIRA, FONTES_CONVENCAO } from './eras.js';

// ───────────────────────── utilidades ─────────────────────────
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
const ERA = Object.fromEntries(ERAS.map((e) => [e.id, e]));

function el(tag, attrs = {}, filhos = []) {
  const no = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') no.className = v;
    else if (k === 'text') no.textContent = v;
    else if (k === 'html') no.innerHTML = v;
    else if (k.startsWith('on')) no.addEventListener(k.slice(2), v);
    else no.setAttribute(k, v === true ? '' : v);
  }
  for (const f of [].concat(filhos)) if (f !== null && f !== undefined) no.append(f);
  return no;
}

function embaralhar(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function vibrar(padrao) {
  try { if (navigator.vibrate) navigator.vibrate(padrao); } catch { /* sem vibração neste aparelho */ }
}

const ICONE_ERA = {
  // Old: disco de vinil. Middle: brilhante lapidado. New: barras de onda digital.
  old: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="16" cy="16" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".6"/><circle cx="16" cy="16" r="2.4" fill="currentColor"/></svg>',
  mid: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.5 28.5 16 16 28.5 3.5 16z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 10 22 16 16 22 10 16z" fill="currentColor"/></svg>',
  new: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 13v6"/><path d="M10.5 8v16"/><path d="M16 4v24"/><path d="M21.5 10v12"/><path d="M27 14v4"/></g></svg>',
};

// ───────────────────────── armazenamento (caixas de Leitner) ─────────────────────────
const CHAVE = 'dancehall-eras:v1';
// Em quantas rodadas a carta volta, por caixa. Errou: caixa 1, volta na rodada seguinte.
const INTERVALO = [0, 1, 2, 4, 7, 12];
const CAIXA_MAX = 5;

function statsVazio() {
  return { rodadas: 0, melhorSeq: 0, melhorNota: 0, era: { old: [0, 0], mid: [0, 0], new: [0, 0] } };
}

function carregar() {
  try {
    const bruto = JSON.parse(localStorage.getItem(CHAVE));
    if (bruto && bruto.v === 1 && bruto.cartas && bruto.stats) return bruto;
  } catch { /* armazenamento indisponível ou corrompido: começa do zero */ }
  return { v: 1, cartas: {}, rodada: { m: 0, p: 0 }, stats: { m: statsVazio(), p: statsVazio() } };
}

let memoria = carregar();

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(memoria)); } catch { /* modo privado: segue sem gravar */ }
}

// ───────────────────────── baralhos ─────────────────────────
const MODO = {
  m: { id: 'm', nome: 'Ouvido', descricao: 'Música → era' },
  p: { id: 'p', nome: 'Passo', descricao: 'Passo → era' },
};

const BARALHO = {
  m: SONGS.map((s) => ({ chave: 'm:' + s.id, era: s.era, dado: s })),
  p: STEPS.map((s) => ({ chave: 'p:' + s.id, era: s.era, dado: s })),
};

const TAMANHO_RODADA = 10;

function montarRodada(modo) {
  const n = (memoria.rodada[modo] || 0) + 1;
  memoria.rodada[modo] = n;
  // 3 cartas por era e mais uma, que roda entre as eras a cada rodada.
  const cota = { old: 3, mid: 3, new: 3 };
  cota[ERAS[(n - 1) % ERAS.length].id] += 1;

  const cartas = [];
  const reserva = { old: [], mid: [], new: [] };
  for (const era of ERAS) {
    const doEra = embaralhar(BARALHO[modo].filter((c) => c.era === era.id));
    const vencidas = [];
    const novas = [];
    const futuras = [];
    for (const c of doEra) {
      const reg = memoria.cartas[c.chave];
      if (!reg) novas.push(c);
      else if (reg.vence <= n) vencidas.push(c);
      else futuras.push(c);
    }
    const reg = (c) => memoria.cartas[c.chave];
    vencidas.sort((a, b) => reg(a).caixa - reg(b).caixa || reg(a).vence - reg(b).vence);
    futuras.sort((a, b) => reg(a).vence - reg(b).vence || reg(a).caixa - reg(b).caixa);
    const q = cota[era.id];
    // As vencidas (erradas primeiro) voltam antes, mas sempre sobra lugar para uma carta nova.
    const limiteVencidas = novas.length ? q - 1 : q;
    const ordem = [...vencidas.slice(0, limiteVencidas), ...novas, ...vencidas.slice(limiteVencidas), ...futuras];
    cartas.push(...ordem.slice(0, q));
    reserva[era.id] = ordem.slice(q);
  }

  // Embaralha sem deixar três cartas seguidas da mesma era.
  let ordemFinal = embaralhar(cartas);
  for (let t = 0; t < 40; t++) {
    const repetiu = ordemFinal.some((c, i) => i >= 2 && c.era === ordemFinal[i - 1].era && c.era === ordemFinal[i - 2].era);
    if (!repetiu) break;
    ordemFinal = embaralhar(cartas);
  }
  return { modo, n, cartas: ordemFinal.slice(0, TAMANHO_RODADA), reserva, i: 0, respostas: [], acertos: 0, seq: 0, melhorSeq: 0, respondida: false, trocas: 0 };
}

function registrarResposta(carta, acertou, rodada) {
  const reg = memoria.cartas[carta.chave] || { caixa: 0, vistas: 0, acertos: 0, vence: 0 };
  reg.vistas += 1;
  if (acertou) {
    reg.acertos += 1;
    reg.caixa = Math.min(CAIXA_MAX, Math.max(1, reg.caixa) + 1);
  } else {
    reg.caixa = 1;
  }
  reg.vence = rodada.n + INTERVALO[reg.caixa];
  memoria.cartas[carta.chave] = reg;
  const st = memoria.stats[rodada.modo];
  st.era[carta.era][1] += 1;
  if (acertou) st.era[carta.era][0] += 1;
  salvar();
}

// ───────────────────────── som: player oficial do YouTube ─────────────────────────
// Regras seguidas: nada cobre o player, ele fica visível e com mais de 200 px,
// e o áudio nunca é baixado nem separado do vídeo. Só usamos a IFrame API.
const som = {
  player: null,
  pronto: false,
  estado: 'parado', // parado | carregando | tocando | pausado | fim | bloqueado | erro | semplayer
  clip: null, // { videoId, inicio, trecho }
  fim: 0,
  parouNoFim: false,
  pendente: null,
  vigia: null,
  relogio: null,
  aoMudar: () => {},
  aoErro: () => {},

  definir(estado) {
    if (this.estado === estado) return;
    this.estado = estado;
    document.body.dataset.som = estado;
    this.aoMudar(estado);
  },

  iniciar() {
    return new Promise((resolver) => {
      const falhou = () => { if (!this.pronto) { this.definir('semplayer'); resolver(false); } };
      const tempo = setTimeout(falhou, 15000);
      window.onYouTubeIframeAPIReady = () => {
        this.player = new window.YT.Player('yt', {
          width: '100%',
          height: '100%',
          playerVars: { playsinline: 1, rel: 0, controls: 1, fs: 0, disablekb: 1, iv_load_policy: 3, hl: 'pt-BR', origin: location.origin },
          events: {
            onReady: () => {
              clearTimeout(tempo);
              this.pronto = true;
              const quadro = this.player.getIframe && this.player.getIframe();
              if (quadro) quadro.setAttribute('title', 'Player do YouTube');
              if (this.pendente) { const p = this.pendente; this.pendente = null; p(); }
              resolver(true);
            },
            onStateChange: (e) => this.mudou(e.data),
            onError: (e) => this.erro(e.data),
          },
        });
      };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      s.onerror = () => { clearTimeout(tempo); falhou(); };
      document.head.append(s);
    });
  },

  mudou(codigo) {
    // -1 não iniciado, 0 terminou, 1 tocando, 2 pausado, 3 carregando, 5 na agulha
    if (codigo === 1) {
      clearTimeout(this.vigia);
      this.parouNoFim = false;
      this.definir('tocando');
      this.ligarRelogio();
    } else if (codigo === 2) {
      this.desligarRelogio();
      this.definir(this.parouNoFim ? 'fim' : 'pausado');
    } else if (codigo === 3) {
      if (this.estado !== 'tocando') this.definir('carregando');
    } else if (codigo === 0) {
      this.desligarRelogio();
      this.parouNoFim = true;
      this.definir('fim');
    }
  },

  erro(codigo) {
    clearTimeout(this.vigia);
    this.desligarRelogio();
    this.definir('erro');
    this.aoErro(codigo, this.clip);
  },

  ligarRelogio() {
    this.desligarRelogio();
    this.relogio = setInterval(() => {
      if (!this.player || !this.clip) return;
      let t = 0;
      try { t = this.player.getCurrentTime(); } catch { return; }
      if (t >= this.fim) {
        this.parouNoFim = true;
        this.player.pauseVideo();
      }
    }, 150);
  },

  desligarRelogio() { clearInterval(this.relogio); this.relogio = null; },

  // Toca um trecho. Deve ser chamado dentro de um gesto do usuário (clique ou tecla).
  tocarTrecho(clip) {
    this.clip = clip;
    this.fim = clip.inicio + clip.trecho;
    this.parouNoFim = false;
    if (this.estado === 'semplayer') return;
    this.definir('carregando');
    const disparar = () => {
      this.player.loadVideoById({ videoId: clip.videoId, startSeconds: clip.inicio });
      clearTimeout(this.vigia);
      this.vigia = setTimeout(() => this.conferirBloqueio(), 4500);
    };
    if (this.pronto) disparar(); else this.pendente = disparar;
  },

  // Deixa um vídeo na agulha, sem tocar (usado na passagem de som do início).
  preparar(clip) {
    this.clip = clip;
    this.fim = clip.inicio + clip.trecho;
    this.parouNoFim = false;
    const disparar = () => this.player.cueVideoById({ videoId: clip.videoId, startSeconds: clip.inicio });
    if (this.pronto) disparar(); else this.pendente = disparar;
  },

  conferirBloqueio() {
    if (!this.player || this.estado === 'tocando' || this.estado === 'erro') return;
    let codigo = -1;
    try { codigo = this.player.getPlayerState(); } catch { /* segue como bloqueado */ }
    if (codigo === 3) { this.vigia = setTimeout(() => this.conferirBloqueio(), 4000); return; }
    if (codigo !== 1) this.definir('bloqueado');
  },

  alternar() {
    if (!this.clip || !this.pronto) return false;
    if (this.estado === 'tocando' || this.estado === 'carregando') this.player.pauseVideo();
    else if (this.estado === 'pausado') this.player.playVideo();
    else if (this.estado === 'fim') this.deNovo();
    else this.tocarTrecho(this.clip);
    return true;
  },

  deNovo() {
    if (!this.clip || !this.pronto) return;
    if (['parado', 'bloqueado', 'erro'].includes(this.estado)) { this.tocarTrecho(this.clip); return; }
    this.fim = this.clip.inicio + this.clip.trecho;
    this.parouNoFim = false;
    this.player.seekTo(this.clip.inicio, true);
    this.player.playVideo();
  },

  mais(segundos = 10) {
    if (!this.clip || !this.pronto) return;
    if (['parado', 'bloqueado', 'erro'].includes(this.estado)) { this.tocarTrecho(this.clip); return; }
    let agora = this.fim;
    try { agora = this.player.getCurrentTime(); } catch { /* usa o fim atual */ }
    this.fim = Math.max(this.fim, agora) + segundos;
    this.parouNoFim = false;
    this.player.playVideo();
  },

  pausar() {
    if (this.pronto && (this.estado === 'tocando' || this.estado === 'carregando')) {
      try { this.player.pauseVideo(); } catch { /* player ainda sem vídeo */ }
    }
  },
};

const TEXTO_ERRO_YT = {
  2: 'o endereço do vídeo veio errado',
  5: 'o navegador não conseguiu tocar esse vídeo',
  100: 'o vídeo saiu do ar',
  101: 'o dono não deixa tocar fora do YouTube',
  150: 'o dono não deixa tocar fora do YouTube',
  153: 'o YouTube não reconheceu esta página',
};

// ───────────────────────── ondas: visual reativo ao estado do player ─────────────────────────
// Não lê o áudio (o YouTube não permite). A onda reage só ao estado: tocando, pausado, carregando.
const ondas = {
  tela: null, ctx: null, largura: 0, altura: 0, amp: 0.05, alvo: 0.05, t: 0, quadro: null, ultimo: 0, cor: '#f3e9d6',

  iniciar(tela) {
    this.tela = tela;
    this.ctx = tela.getContext('2d');
    this.medir();
    new ResizeObserver(() => { this.medir(); this.desenhar(); }).observe(tela);
    reduzMovimento.addEventListener('change', () => this.acordar());
    document.addEventListener('visibilitychange', () => this.acordar());
    this.acordar();
  },

  medir() {
    const r = this.tela.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.largura = Math.max(1, r.width);
    this.altura = Math.max(1, r.height);
    this.tela.width = Math.round(this.largura * dpr);
    this.tela.height = Math.round(this.altura * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  definirAlvo(estado) {
    this.alvo = { tocando: 1, carregando: 0.38, pausado: 0.14, fim: 0.14, bloqueado: 0.08 }[estado] ?? 0.06;
    this.acordar();
  },

  definirCor(cor) { this.cor = cor; this.acordar(); },

  acordar() {
    cancelAnimationFrame(this.quadro);
    if (!this.tela || document.hidden || document.body.dataset.view !== 'jogo') return;
    if (reduzMovimento.matches) { this.amp = this.alvo; this.desenhar(); return; }
    this.ultimo = performance.now();
    const passo = (agora) => {
      const dt = Math.min(0.05, (agora - this.ultimo) / 1000);
      this.ultimo = agora;
      this.amp += (this.alvo - this.amp) * Math.min(1, dt * 5);
      this.t += dt * (0.6 + this.amp * 1.8);
      this.desenhar();
      this.quadro = requestAnimationFrame(passo);
    };
    this.quadro = requestAnimationFrame(passo);
  },

  desenhar() {
    const { ctx, largura: w, altura: h } = this;
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    const meio = h / 2;
    const pulso = 0.78 + 0.22 * Math.abs(Math.sin(this.t * 2.6));
    const camadas = [
      { f: 1.6, v: 1.0, a: 0.42, alfa: 0.95, esp: 2.2 },
      { f: 2.7, v: -1.35, a: 0.28, alfa: 0.5, esp: 1.6 },
      { f: 4.3, v: 1.9, a: 0.18, alfa: 0.28, esp: 1.2 },
    ];
    for (const c of camadas) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const p = x / w;
        const envelope = Math.sin(Math.PI * p) ** 1.5;
        const y = meio + Math.sin(p * Math.PI * 2 * c.f + this.t * c.v * 2.2) * Math.sin(p * 9.5 + this.t * 0.7) * c.a * h * this.amp * pulso * envelope
          + Math.sin(p * Math.PI * 2 * c.f * 0.5 + this.t * c.v) * c.a * h * 0.35 * this.amp * envelope;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = this.cor;
      ctx.globalAlpha = c.alfa;
      ctx.lineWidth = c.esp;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  },
};

function corDaEra(eraId) {
  return getComputedStyle(document.documentElement).getPropertyValue(`--era-${eraId}`).trim() || '#f3e9d6';
}

// ───────────────────────── navegação entre telas ─────────────────────────
let rodada = null;
let ultimoModo = 'm';
const TELAS = ['home', 'jogo', 'resumo', 'estudo'];

function irPara(tela) {
  document.body.dataset.view = tela;
  for (const t of TELAS) $('#tela-' + t).hidden = t !== tela;
  const mostrarCabine = tela === 'home' || tela === 'estudo' || (tela === 'jogo' && rodada && rodada.modo === 'm');
  if (!mostrarCabine) som.pausar();
  $('#cabine').hidden = !mostrarCabine;
  atualizarCabine();
  window.scrollTo({ top: 0, behavior: 'auto' });
  const titulo = $('#tela-' + tela + ' h1');
  if (titulo) titulo.focus({ preventScroll: true });
  ondas.acordar();
}

let tocandoNoEstudo = null;
let passagemDeSom = null;

function atualizarCabine() {
  const tela = document.body.dataset.view;
  const txt = $('#cabine-texto');
  if (som.estado === 'semplayer') {
    txt.textContent = 'Não consegui carregar o player do YouTube. Confira a conexão ou o bloqueador de anúncios e recarregue a página.';
    return;
  }
  if (tela === 'home') {
    txt.textContent = passagemDeSom
      ? `Passagem de som: dê play aqui uma vez (${passagemDeSom.artist}, "${passagemDeSom.title}"). No iPhone, isso libera o som para a rodada inteira.`
      : 'Passagem de som: dê play aqui uma vez. No iPhone, isso libera o som para a rodada inteira.';
  } else if (tela === 'jogo') {
    txt.textContent = 'O título da música aparece neste player: sem espiar até responder. Nos sound systems, o selector raspava o selo do disco para esconder a música dos rivais.';
  } else if (tela === 'estudo') {
    txt.textContent = tocandoNoEstudo
      ? `Na agulha: ${tocandoNoEstudo.artist}, "${tocandoNoEstudo.title}" (${tocandoNoEstudo.year}).`
      : 'Escolha um exemplo acima para ouvir aqui.';
  }
}

// ───────────────────────── tela inicial ─────────────────────────
function desenharRegua() {
  const lista = $('#regua');
  lista.replaceChildren(...ERAS.map((e) => el('li', { class: 'regua-item', 'data-era': e.id }, [
    el('span', { class: 'era-ico', html: ICONE_ERA[e.id] }),
    el('div', { class: 'regua-txt' }, [
      el('b', { text: e.nome }),
      el('span', { class: 'regua-faixa', text: e.faixa }),
      el('span', { class: 'regua-resumo', text: e.resumo }),
    ]),
  ])));
  $('#aviso-convencao').textContent = AVISO_CONVENCAO;
  $('#aviso-convencao-2').textContent = AVISO_CONVENCAO;
}

function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

function desenharProgresso() {
  const bloco = $('#bloco-progresso');
  const temHistorico = memoria.stats.m.rodadas + memoria.stats.p.rodadas > 0;
  bloco.hidden = !temHistorico;
  if (!temHistorico) return;
  const caixas = [];
  for (const modo of ['m', 'p']) {
    const st = memoria.stats[modo];
    if (!st.rodadas) continue;
    const baralho = BARALHO[modo];
    const vistas = baralho.filter((c) => memoria.cartas[c.chave]).length;
    const firmes = baralho.filter((c) => (memoria.cartas[c.chave] || {}).caixa >= 4).length;
    caixas.push(el('div', { class: 'prog-modo' }, [
      el('h3', { class: 'prog-nome', text: `${MODO[modo].nome} · ${MODO[modo].descricao}` }),
      el('p', { class: 'prog-linha', text: `${st.rodadas} ${st.rodadas === 1 ? 'rodada' : 'rodadas'} · melhor nota ${st.melhorNota} de ${TAMANHO_RODADA} · melhor sequência ${st.melhorSeq}` }),
      el('ul', { class: 'prog-eras' }, ERAS.map((e) => {
        const [ok, total] = st.era[e.id];
        return el('li', { 'data-era': e.id }, [
          el('span', { class: 'prog-era-nome', text: e.nome }),
          el('span', { class: 'barra', role: 'img', 'aria-label': `${e.nome}: ${ok} de ${total} acertos` }, el('i', { style: `width:${pct(ok, total)}%` })),
          el('span', { class: 'prog-era-num', text: total ? `${ok}/${total} · ${pct(ok, total)}%` : 'sem cartas' }),
        ]);
      })),
      el('p', { class: 'prog-linha prog-fraca', text: `Baralho: ${vistas} de ${baralho.length} cartas vistas · ${firmes} firmes na memória` }),
    ]));
  }
  $('#progresso').replaceChildren(...caixas);
}

// ───────────────────────── jogo ─────────────────────────
function desenharRespostas() {
  const grupo = $('#respostas');
  grupo.replaceChildren(...ERAS.map((e, i) => {
    const [a, b] = e.nome.split(' ');
    return el('button', {
      class: 'resposta', type: 'button', 'data-era': e.id,
      'aria-label': `${e.nome}, ${e.botao}. Tecla ${i + 1}`,
      onclick: () => responder(e.id),
    }, [
      el('kbd', { text: String(i + 1), 'aria-hidden': 'true' }),
      el('span', { class: 'era-ico', html: ICONE_ERA[e.id] }),
      el('b', { html: `${a}<br>${b}` }),
      el('small', { text: e.botao }),
    ]);
  }));
}

function desenharLeds() {
  const leds = $('#leds');
  leds.replaceChildren(...rodada.cartas.map((c, i) => {
    const r = rodada.respostas[i];
    const estado = r ? (r.acertou ? 'certo' : 'errado') : i === rodada.i ? 'atual' : 'espera';
    const rotulo = r ? `Carta ${i + 1}: ${r.acertou ? 'acerto' : 'erro'}` : i === rodada.i ? `Carta ${i + 1}: agora` : `Carta ${i + 1}: falta`;
    return el('li', { class: 'led led-' + estado, 'data-era': r ? c.era : null, 'aria-label': rotulo }, el('span', { 'aria-hidden': 'true', text: r ? (r.acertou ? '✓' : '✕') : '' }));
  }));
}

function atualizarPlacar() {
  const a = $('#placar-acertos');
  const s = $('#placar-seq');
  a.firstElementChild.textContent = rodada.acertos;
  a.setAttribute('aria-label', `Acertos: ${rodada.acertos}`);
  s.firstElementChild.textContent = rodada.seq;
  s.setAttribute('aria-label', `Sequência de acertos: ${rodada.seq}`);
  s.classList.toggle('quente', rodada.seq >= 3);
}

function clipDe(musica) {
  return { videoId: musica.videoId, inicio: musica.inicio, trecho: musica.trecho };
}

function comecar(modo) {
  ultimoModo = modo;
  rodada = montarRodada(modo);
  salvar();
  $('#jogo-modo').textContent = `Modo ${MODO[modo].nome}`;
  $('#frente-ouvido').hidden = modo !== 'm';
  $('#frente-passo').hidden = modo !== 'p';
  $('#controles-som').hidden = modo !== 'm';
  irPara('jogo');
  mostrarCarta({ tocar: modo === 'm' });
}

function mostrarCarta({ tocar = false } = {}) {
  const carta = rodada.cartas[rodada.i];
  rodada.respondida = false;
  const total = rodada.cartas.length;
  $('#jogo-titulo').textContent = `Carta ${rodada.i + 1} de ${total}`;
  const cartaEl = $('#carta');
  cartaEl.classList.remove('virada', 'acertou', 'errou');
  cartaEl.removeAttribute('data-era');
  $('#face-verso').setAttribute('aria-hidden', 'true');
  $('#face-verso').inert = true;
  $('#face-frente').removeAttribute('aria-hidden');
  $('#face-frente').inert = false;
  $('#respostas').hidden = false;
  $('#revelacao').hidden = true;
  for (const b of $('#respostas').children) b.disabled = false;
  $('#anuncio').textContent = '';
  ondas.definirCor(corDaEra('neutra'));
  desenharLeds();
  atualizarPlacar();
  if (rodada.modo === 'm') {
    som.clip = clipDe(carta.dado);
    som.fim = som.clip.inicio + som.clip.trecho;
    if (tocar) som.tocarTrecho(som.clip);
    else if (som.estado !== 'semplayer') som.definir('parado');
    atualizarBotaoTocar();
  } else {
    $('#passo-nome').textContent = carta.dado.nome;
    ondas.definirAlvo('pausado');
  }
}

function atualizarBotaoTocar() {
  const botao = $('#btn-tocar');
  const estado = som.estado;
  const tocando = estado === 'tocando' || estado === 'carregando';
  botao.classList.toggle('tocando', tocando);
  botao.setAttribute('aria-label', tocando ? 'Pausar o trecho' : estado === 'fim' ? 'Tocar o trecho de novo' : 'Tocar o trecho');
  const txt = {
    parado: 'Aperte o play para ouvir',
    carregando: 'Colocando o disco na agulha…',
    tocando: 'Tocando. Que era é essa?',
    pausado: 'Pausado',
    fim: 'Acabou o trecho. Pull up ou mais 10 s?',
    bloqueado: 'O navegador pede um toque direto: aperte o play no player do YouTube logo abaixo, só desta vez.',
    erro: 'Esse disco pulou. Trocando de carta…',
    semplayer: 'Sem player do YouTube. Confira a conexão e recarregue.',
  }[estado] || '';
  $('#som-estado').textContent = txt;
  $('#som-estado').classList.toggle('alerta', estado === 'bloqueado' || estado === 'semplayer');
  ondas.definirAlvo(rodada && rodada.modo === 'p' ? 'pausado' : estado);
}

function passosPara(musica) {
  const daEra = embaralhar(STEPS.filter((p) => p.era === musica.era));
  const ligado = musica.passo ? daEra.find((p) => p.id === musica.passo) : null;
  const resto = daEra.filter((p) => p !== ligado);
  return [ligado, ...resto].filter(Boolean).slice(0, 3).map((p) => ({ passo: p, ligado: p === ligado }));
}

function itemDePasso({ passo, ligado }) {
  const quem = passo.criador || 'autoria sem registro único';
  return el('li', {}, el('a', { class: 'passo-link', href: buscaNoYouTube(passo), target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${passo.nome}, ${quem}, ${passo.periodo}. Buscar o passo no YouTube, abre em outra aba` }, [
    el('span', { class: 'passo-link-txt' }, [
      el('b', { text: passo.nome }),
      el('small', { text: `${quem} · ${passo.periodo}${ligado ? ' · é o passo desta música' : ''}` }),
    ]),
    el('span', { class: 'passo-link-ir', 'aria-hidden': 'true', text: 'ver ↗' }),
  ]));
}

function responder(eraId) {
  if (!rodada || rodada.respondida || document.body.dataset.view !== 'jogo') return;
  const carta = rodada.cartas[rodada.i];
  const acertou = eraId === carta.era;
  rodada.respondida = true;
  rodada.respostas[rodada.i] = { chave: carta.chave, era: carta.era, marcou: eraId, acertou };
  if (acertou) { rodada.acertos += 1; rodada.seq += 1; rodada.melhorSeq = Math.max(rodada.melhorSeq, rodada.seq); } else { rodada.seq = 0; }
  registrarResposta(carta, acertou, rodada);
  vibrar(acertou ? 30 : [70, 50, 70]);

  const era = ERA[carta.era];
  const d = carta.dado;
  const cartaEl = $('#carta');
  cartaEl.dataset.era = carta.era;
  cartaEl.classList.add('virada', acertou ? 'acertou' : 'errou');
  $('#face-verso').removeAttribute('aria-hidden');
  $('#face-verso').inert = false;
  $('#face-frente').setAttribute('aria-hidden', 'true');
  $('#face-frente').inert = true;
  $('#carimbo').className = 'carimbo ' + (acertou ? 'carimbo-certo' : 'carimbo-errado');
  $('#carimbo .carimbo-ico').textContent = acertou ? '✓' : '✕';
  $('#carimbo-txt').textContent = acertou ? 'Acertou' : 'Errou';
  $('#verso-era').replaceChildren(el('span', { class: 'era-ico', html: ICONE_ERA[carta.era] }), el('b', { text: era.nome }), el('small', { text: era.faixa }));

  const dados = [];
  if (!acertou) dados.push(['Você marcou', ERA[eraId].nome]);
  if (rodada.modo === 'm') {
    $('#verso-titulo').textContent = d.title;
    $('#verso-artista').textContent = d.artist;
    dados.push(['Ano', String(d.year)]);
    if (d.riddim) dados.push(['Riddim', d.riddim]);
    $('#rev-dica-titulo').textContent = `Por que soa ${era.nome}`;
    $('#rev-dica').textContent = d.dica;
    $('#rev-dica-bloco').hidden = false;
    $('#rev-passos-titulo').textContent = 'Passos que cabem nessa música';
    $('#rev-passos').replaceChildren(...passosPara(d).map(itemDePasso));
  } else {
    $('#verso-titulo').textContent = d.nome;
    $('#verso-artista').textContent = d.criador ? `Criador: ${d.criador}` : d.criadorNota;
    dados.push(['Quando', d.periodo]);
    if (d.musica) dados.push(['Música', d.musica]);
    $('#rev-dica-titulo').textContent = 'Como é o passo';
    $('#rev-dica').textContent = d.comoE || '';
    $('#rev-dica-bloco').hidden = !d.comoE;
    $('#rev-passos-titulo').textContent = 'Para ver e conferir';
    $('#rev-passos').replaceChildren(
      el('li', {}, el('a', { class: 'passo-link', href: buscaNoYouTube(d), target: '_blank', rel: 'noopener noreferrer' }, [
        el('span', { class: 'passo-link-txt' }, [el('b', { text: 'Ver o passo no YouTube' }), el('small', { text: 'Abre uma busca em outra aba' })]),
        el('span', { class: 'passo-link-ir', 'aria-hidden': 'true', text: 'ver ↗' }),
      ])),
      ...d.fontes.map((f) => el('li', {}, el('a', { class: 'passo-link passo-link-fonte', href: f.url, target: '_blank', rel: 'noopener noreferrer' }, [
        el('span', { class: 'passo-link-txt' }, [el('b', { text: 'Fonte' }), el('small', { text: f.nome })]),
        el('span', { class: 'passo-link-ir', 'aria-hidden': 'true', text: 'ler ↗' }),
      ]))),
    );
  }
  $('#verso-dados').replaceChildren(...dados.flatMap(([k, v]) => [el('dt', { text: k }), el('dd', { text: v })]));

  const ultima = rodada.i === rodada.cartas.length - 1;
  $('#btn-proxima-txt').textContent = ultima ? 'Ver o resultado' : 'Próxima carta';
  $('#respostas').hidden = true;
  $('#revelacao').hidden = false;
  ondas.definirCor(corDaEra(carta.era));
  desenharLeds();
  atualizarPlacar();
  const fala = rodada.modo === 'm'
    ? `${acertou ? 'Acertou' : 'Errou'}. ${era.nome}. ${d.artist}, ${d.title}, ${d.year}.`
    : `${acertou ? 'Acertou' : 'Errou'}. ${era.nome}. ${d.nome}, ${d.criador || 'autoria sem registro único'}, ${d.periodo}.`;
  $('#anuncio').textContent = fala;
  $('#btn-proxima').focus({ preventScroll: true });
}

function proxima() {
  if (!rodada || !rodada.respondida) return;
  rodada.i += 1;
  if (rodada.i >= rodada.cartas.length) { encerrar(); return; }
  mostrarCarta({ tocar: rodada.modo === 'm' });
  window.scrollTo({ top: 0, behavior: reduzMovimento.matches ? 'auto' : 'smooth' });
  $('#jogo-titulo').focus({ preventScroll: true });
}

function tratarErroDoPlayer(codigo) {
  const motivo = TEXTO_ERRO_YT[codigo] || 'o YouTube não deixou tocar';
  const tela = document.body.dataset.view;
  if (tela === 'estudo') { avisar(`Esse exemplo não tocou: ${motivo}. Tente outro.`); return; }
  if (tela !== 'jogo' || !rodada || rodada.modo !== 'm') return;
  if (rodada.respondida) { avisar(`O vídeo parou: ${motivo}. A carta já valeu, pode seguir.`); atualizarBotaoTocar(); return; }
  const atual = rodada.cartas[rodada.i];
  rodada.trocas += 1;
  const substituta = rodada.trocas <= 6 ? rodada.reserva[atual.era].shift() : null;
  if (substituta) {
    rodada.cartas[rodada.i] = substituta;
    avisar(`Esse disco pulou: ${motivo}. Troquei por outra carta.`);
    mostrarCarta({ tocar: true });
    return;
  }
  rodada.cartas.splice(rodada.i, 1);
  avisar(`Esse disco pulou: ${motivo}. Pulei a carta.`);
  if (rodada.i >= rodada.cartas.length) { if (rodada.cartas.length) encerrar(); else irPara('home'); return; }
  mostrarCarta({ tocar: rodada.trocas <= 6 });
}

// ───────────────────────── resumo ─────────────────────────
function fraseDaNota(acertos, total) {
  const p = total ? acertos / total : 0;
  if (p === 1) return 'Rodada perfeita. Ouvido de selector!';
  if (p >= 0.8) return 'Ouvido afiado. Faltou pouco para gabaritar.';
  if (p >= 0.5) return 'No caminho. As cartas erradas voltam mais cedo para você pegar o jeito.';
  return 'Toda lenda começou errando. As cartas erradas voltam já na próxima rodada.';
}

function textoParaCompartilhar() {
  const total = rodada.cartas.length;
  const porEra = ERAS.map((e) => {
    const rs = rodada.respostas.filter((r) => r.era === e.id);
    return `${e.nome} ${rs.filter((r) => r.acertou).length}/${rs.length}`;
  }).join(' · ');
  const trilha = rodada.respostas.map((r) => (r.acertou ? '✅' : '❌')).join('');
  const endereco = location.origin + location.pathname;
  return [
    `Dancehall Eras · modo ${MODO[rodada.modo].nome}`,
    `${rodada.acertos} de ${total} · melhor sequência ${rodada.melhorSeq}`,
    trilha,
    porEra,
    `Que era é essa? ${endereco}`,
  ].join('\n');
}

function encerrar() {
  const st = memoria.stats[rodada.modo];
  st.rodadas += 1;
  st.melhorSeq = Math.max(st.melhorSeq, rodada.melhorSeq);
  st.melhorNota = Math.max(st.melhorNota, rodada.acertos);
  salvar();
  som.pausar();

  const total = rodada.cartas.length;
  $('#resumo-modo').textContent = `Fim da rodada · ${MODO[rodada.modo].nome}`;
  $('#resumo-acertos').textContent = rodada.acertos;
  $('#resumo-total').textContent = total;
  $('#resumo-titulo').setAttribute('aria-label', `${rodada.acertos} de ${total} acertos`);
  $('#resumo-frase').textContent = `${fraseDaNota(rodada.acertos, total)} Melhor sequência: ${rodada.melhorSeq}.`;
  $('#resumo-eras').replaceChildren(...ERAS.map((e) => {
    const rs = rodada.respostas.filter((r) => r.era === e.id);
    const ok = rs.filter((r) => r.acertou).length;
    return el('div', { class: 'resumo-era', 'data-era': e.id }, [
      el('span', { class: 'era-ico', html: ICONE_ERA[e.id] }),
      el('b', { text: e.nome }),
      el('span', { class: 'barra', role: 'img', 'aria-label': `${e.nome}: ${ok} de ${rs.length}` }, el('i', { style: `width:${pct(ok, rs.length)}%` })),
      el('span', { class: 'resumo-era-num', text: `${ok}/${rs.length}` }),
    ]);
  }));
  $('#resumo-lista').replaceChildren(...rodada.cartas.map((c, i) => {
    const r = rodada.respostas[i];
    const nome = rodada.modo === 'm' ? `${c.dado.artist}, "${c.dado.title}" (${c.dado.year})` : `${c.dado.nome} (${c.dado.periodo})`;
    return el('li', { class: r.acertou ? 'certo' : 'errado', 'data-era': c.era }, [
      el('span', { class: 'resumo-marca', 'aria-hidden': 'true', text: r.acertou ? '✓' : '✕' }),
      el('span', { class: 'resumo-nome' }, [el('b', { text: nome }), el('small', { text: r.acertou ? ERA[c.era].nome : `${ERA[c.era].nome} · você marcou ${ERA[r.marcou].nome}` })]),
      el('span', { class: 'sr-only', text: r.acertou ? 'acerto' : 'erro' }),
    ]);
  }));
  const erradas = rodada.respostas.filter((r) => !r.acertou).length;
  $('#resumo-leitner').textContent = erradas
    ? `${erradas} ${erradas === 1 ? 'carta errada volta' : 'cartas erradas voltam'} já na próxima rodada. As que você acertou demoram mais para voltar.`
    : 'Nenhuma carta errada. As que você acertou vão demorar mais para voltar, e entram cartas novas.';
  $('#resumo-texto').hidden = true;
  $('#btn-outro-modo').textContent = rodada.modo === 'm' ? 'Jogar o modo Passo' : 'Jogar o modo Ouvido';
  desenharProgresso();
  irPara('resumo');
}

async function compartilhar() {
  const texto = textoParaCompartilhar();
  if (navigator.share) {
    try { await navigator.share({ title: 'Dancehall Eras', text: texto }); return; } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(texto);
    avisar('Resultado copiado. É só colar na conversa.');
  } catch {
    const area = $('#resumo-texto');
    area.hidden = false;
    area.value = texto;
    area.focus();
    area.select();
    avisar('Copie o texto que apareceu abaixo.');
  }
}

// ───────────────────────── modo estudo ─────────────────────────
function desenharEstudo() {
  $('#estudo-eras').replaceChildren(...ERAS.map((e) => {
    const est = ESTUDO[e.id];
    const passos = STEPS.filter((p) => p.era === e.id);
    return el('article', { class: 'estudo-era', 'data-era': e.id, 'aria-labelledby': `estudo-${e.id}` }, [
      el('header', { class: 'estudo-cab' }, [
        el('span', { class: 'era-ico', html: ICONE_ERA[e.id] }),
        el('div', {}, [el('h2', { id: `estudo-${e.id}`, text: e.nome }), el('p', { class: 'estudo-faixa', text: e.faixa })]),
      ]),
      el('div', { class: 'estudo-colunas' }, [
        el('section', { class: 'estudo-col' }, [el('h3', { text: 'Como soa' }), el('ul', {}, est.soa.map((t) => el('li', { text: t })))]),
        el('section', { class: 'estudo-col' }, [el('h3', { text: 'O que se dança' }), el('ul', {}, est.danca.map((t) => el('li', { text: t })))]),
      ]),
      el('h3', { class: 'estudo-sub', text: 'Ouça a era' }),
      el('div', { class: 'estudo-exemplos' }, est.exemplos.map((id) => {
        const s = SONGS.find((x) => x.id === id);
        return el('button', { class: 'exemplo', type: 'button', 'data-musica': s.id, 'aria-label': `Ouvir ${s.artist}, ${s.title}, de ${s.year}`, onclick: () => tocarExemplo(s) }, [
          el('span', { class: 'exemplo-play', 'aria-hidden': 'true', text: '▶' }),
          el('span', { class: 'exemplo-txt' }, [el('b', { text: s.title }), el('small', { text: `${s.artist} · ${s.year}${s.riddim ? ' · riddim ' + s.riddim : ''}` })]),
        ]);
      })),
      el('h3', { class: 'estudo-sub', text: 'Passos da era' }),
      el('ul', { class: 'rev-passos' }, passos.map((p) => itemDePasso({ passo: p, ligado: false }))),
    ]);
  }));
  $('#fronteira').replaceChildren(...CASOS_DE_FRONTEIRA.map((c) => el('li', {}, [el('b', { text: c.nome }), el('span', { text: c.texto })])));
  $('#fontes').replaceChildren(...FONTES_CONVENCAO.map((f) => el('li', {}, [
    el('a', { href: f.url, target: '_blank', rel: 'noopener noreferrer', text: f.nome }),
    el('span', { text: f.nota }),
  ])));
}

function tocarExemplo(musica) {
  tocandoNoEstudo = musica;
  for (const b of document.querySelectorAll('.exemplo')) b.classList.toggle('ativo', b.dataset.musica === musica.id);
  som.tocarTrecho(clipDe(musica));
  atualizarCabine();
}

// ───────────────────────── avisos ─────────────────────────
let tempoAviso = null;
function avisar(texto, ms = 4500) {
  const t = $('#toast');
  t.textContent = texto;
  t.hidden = false;
  requestAnimationFrame(() => t.classList.add('visivel'));
  t.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(() => {
    t.classList.remove('visivel');
    setTimeout(() => { t.hidden = true; }, 300);
  }, ms);
}

// ───────────────────────── ligações ─────────────────────────
function ligar() {
  $('#btn-inicio').addEventListener('click', () => { desenharProgresso(); irPara('home'); });
  for (const id of ['#btn-estudo', '#btn-estudo-2']) $(id).addEventListener('click', () => irPara('estudo'));
  $('#btn-jogar-ouvido').addEventListener('click', () => comecar('m'));
  $('#btn-jogar-passo').addEventListener('click', () => comecar('p'));
  $('#btn-estudo-jogar').addEventListener('click', () => comecar('m'));
  $('#btn-tocar').addEventListener('click', () => {
    if (!som.pronto && som.estado !== 'semplayer') { som.tocarTrecho(som.clip); return; }
    som.alternar();
  });
  $('#btn-de-novo').addEventListener('click', () => som.deNovo());
  $('#btn-mais').addEventListener('click', () => som.mais(10));
  $('#btn-proxima').addEventListener('click', proxima);
  $('#btn-compartilhar').addEventListener('click', compartilhar);
  $('#btn-de-novo-rodada').addEventListener('click', () => comecar(ultimoModo));
  $('#btn-outro-modo').addEventListener('click', () => comecar(ultimoModo === 'm' ? 'p' : 'm'));
  $('#btn-zerar').addEventListener('click', () => {
    if (!window.confirm('Zerar todo o progresso e as caixas de memória?')) return;
    try { localStorage.removeItem(CHAVE); } catch { /* nada a apagar */ }
    memoria = carregar();
    desenharProgresso();
    avisar('Progresso zerado.');
  });

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const alvo = e.target;
    const etiqueta = alvo && alvo.tagName;
    if (etiqueta === 'TEXTAREA' || etiqueta === 'INPUT') return;
    if (document.body.dataset.view !== 'jogo' || !rodada) return;
    const emControle = etiqueta === 'BUTTON' || etiqueta === 'A';
    const tecla = e.key.toLowerCase();
    if (['1', '2', '3'].includes(tecla)) { e.preventDefault(); responder(ERAS[Number(tecla) - 1].id); return; }
    if (rodada.modo === 'm') {
      if ((tecla === ' ' || tecla === 'k') && !(emControle && tecla === ' ')) { e.preventDefault(); $('#btn-tocar').click(); return; }
      if (tecla === 'r') { e.preventDefault(); som.deNovo(); return; }
      if (tecla === 'm' || tecla === '+') { e.preventDefault(); som.mais(10); return; }
    }
    if ((tecla === 'enter' && !emControle) || tecla === 'n') { if (rodada.respondida) { e.preventDefault(); proxima(); } }
  });

  document.addEventListener('visibilitychange', () => { if (document.hidden) som.pausar(); });

  som.aoMudar = (estado) => {
    if (document.body.dataset.view === 'jogo' && rodada && rodada.modo === 'm') atualizarBotaoTocar();
    if (estado === 'semplayer') atualizarCabine();
    if (estado === 'bloqueado' && document.body.dataset.view !== 'jogo') {
      avisar('O navegador pede um toque direto: aperte o play no player do YouTube, no fim da página, só desta vez.', 7000);
    }
  };
  som.aoErro = (codigo) => tratarErroDoPlayer(codigo);
}

function iniciar() {
  desenharRegua();
  desenharRespostas();
  desenharEstudo();
  desenharProgresso();
  ligar();
  ondas.iniciar($('#ondas'));
  ondas.definirCor(corDaEra('neutra'));
  irPara('home');
  som.iniciar().then((ok) => {
    if (!ok) { atualizarCabine(); return; }
    // Passagem de som: deixa um exemplo já revelado na agulha, para liberar o áudio no iPhone.
    if (document.body.dataset.view === 'home' && !som.clip) {
      passagemDeSom = SONGS.find((s) => s.id === 'nancy-bam-bam') || SONGS[0];
      som.preparar(clipDe(passagemDeSom));
      atualizarCabine();
    }
  });
  // Ganchos para os testes automáticos.
  window.__dhe = {
    memoria: () => memoria,
    rodada: () => rodada,
    som,
    simularErro: (codigo) => som.erro(codigo),
    chave: CHAVE,
  };
}

iniciar();
