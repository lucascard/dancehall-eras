// Convenção das eras usada no jogo.
//
// É uma convenção de quem dança e de quem toca, e não uma regra oficial: as fronteiras
// mudam de professor para professor e de DJ para DJ. Adotamos a régua mais comum nas
// aulas de dança, porque o objetivo do jogo é ouvir a música e saber que passo cabe nela.
// As fontes estão em FONTES_CONVENCAO, no fim do arquivo, e no README.

export const ERAS = [
  {
    id: 'old',
    nome: 'Old School',
    curto: 'Old',
    de: 1979,
    ate: 2000,
    faixa: 'fim dos anos 70 até cerca de 2000',
    botao: 'anos 80 e 90',
    resumo: 'Do rub-a-dub com banda ao ragga digital dos anos 90. É a era do Bogle.',
  },
  {
    id: 'mid',
    nome: 'Middle School',
    curto: 'Middle',
    de: 2001,
    ate: 2009,
    faixa: 'de cerca de 2001 até cerca de 2009',
    botao: 'anos 2000',
    resumo: 'A década em que os dançarinos tomaram conta: Passa Passa, crews e músicas de passo.',
  },
  {
    id: 'new',
    nome: 'New School',
    curto: 'New',
    de: 2010,
    ate: null,
    faixa: 'de cerca de 2010 até hoje',
    botao: '2010 em diante',
    resumo: 'Melodia com Auto-Tune, trap dancehall e passos que viralizam em vídeo.',
  },
];

// Anos em que as fontes discordam sobre a era. Nada do banco pode cair aqui.
export const ZONAS_DE_FRONTEIRA = [
  { de: 2000, ate: 2002, entre: ['old', 'mid'] },
  { de: 2009, ate: 2011, entre: ['mid', 'new'] },
];

export function eraDoAno(ano) {
  const e = ERAS.find((x) => ano >= x.de && (x.ate === null || ano <= x.ate));
  return e ? e.id : null;
}

export function naFronteira(ano) {
  return ZONAS_DE_FRONTEIRA.some((z) => ano >= z.de && ano <= z.ate);
}

export const AVISO_CONVENCAO =
  'Isso é uma convenção de fãs, DJs e professores de dança, e as fronteiras variam. ' +
  'Aqui vale a régua mais usada nas aulas de dança. Em listas de música é comum ver os anos 90 ' +
  'chamados de Middle School: se você aprendeu assim, o som é o mesmo, só muda a etiqueta.';

// O que caracteriza cada era: como soa e o que se dança.
export const ESTUDO = {
  old: {
    soa: [
      'Começo dos anos 80, o rub-a-dub: banda tocando ao vivo, baixo e bateria pesados e minimalistas, eco e reverb de dub.',
      'Deejay "toasting", meio falado e meio cantado, por cima do riddim. Os mesmos riddims voltam em dezenas de músicas.',
      'Em 1985 chega o Sleng Teng, feito num teclado Casio MT-40: bateria eletrônica e baixo sintetizado no lugar da banda.',
      'Nos anos 90 vira ragga: batida digital seca, mais crua e agressiva, e deejays de voz grave e rouca.',
    ],
    danca: [
      'É a base de tudo: movimento ancorado no bounce, com o corpo solto e o joelho flexionado.',
      'Era do Bogle (Gerald Levy) e da crew Black Roses, que batizavam cada passo e ganhavam música para ele.',
      'O passo cabe numa contagem simples e se repete: dá para aprender olhando a pista.',
      'Butterfly, Bogle e World Dance saíram da Jamaica para o mundo no começo dos anos 90.',
    ],
    exemplos: ['smith-sleng-teng', 'nancy-bam-bam', 'buju-bogle'],
  },
  mid: {
    soa: [
      'Riddims digitais limpos e muito dançantes, com palmas e percussão sincopada, como o Diwali.',
      'Refrão forte e estrutura de música pop: é a fase do dancehall nas paradas do mundo.',
      'Músicas de passo: o deejay grita o nome da dança e narra o movimento, com o Elephant Man à frente.',
      'No fim da década o clima escurece, com vozes mais melancólicas e a rivalidade Gully contra Gaza.',
    ],
    danca: [
      'A década em que os dançarinos tomaram conta do dancehall: o passo vale tanto quanto a música.',
      'Festas de rua como a Passa Passa e crews com nome próprio: John Hype, Ding Dong e os Ravers Clavers, Ice, Ovamarz.',
      'Passos mais técnicos, com mais trabalho de pés e de braços, quase sempre com uma música que ensina.',
      'Pon di River, Signal di Plane, Nuh Linga e Gully Creepa são dessa leva.',
    ],
    exemplos: ['sean-get-busy', 'elephant-pon-de-river', 'mavado-weh-dem-a-do'],
  },
  new: {
    soa: [
      'Canto melódico com Auto-Tune: o deejay vira quase cantor.',
      'Mistura com pop, rap e afrobeats, e produção pensada para streaming.',
      'Do meio dos anos 2010 em diante, trap dancehall: grave de 808, hi-hats picados e andamento médio.',
      'Batidas mais espaçosas e minimalistas, com menos percussão do que nos anos 2000.',
    ],
    danca: [
      'Passos nascem em crew e se espalham por vídeo e desafio nas redes.',
      'Nova geração dos Ravers Clavers, com Kool Ravers e Silent Ravers, e puxadores como Chi Ching Ching.',
      'Sequências mais complexas, com mais detalhe de ombro, braço e mudança de nível.',
      'Syvah, Fling, Flairy e Lebeh Lebeh são dessa leva.',
    ],
    exemplos: ['popcaan-everything-nice', 'dingdong-fling', 'skillibeng-crocodile-teeth'],
  },
};

// Casos que ficaram de fora do quiz de propósito, porque as fontes discordam.
export const CASOS_DE_FRONTEIRA = [
  {
    nome: 'Willie Bounce e Wacky Dip',
    texto:
      'São passos do Bogle, que morreu em janeiro de 2005, e as músicas que os espalharam saíram em 2005. ' +
      'Há professor que ensina como Old School, por serem do Bogle, e há quem ensine como Middle School, pela data.',
  },
  {
    nome: 'Log On',
    texto:
      'A música do Elephant Man é de 2001, bem em cima da virada entre Old e Middle School.',
  },
  {
    nome: 'Skip to My Lou e Nuh Behavior',
    texto:
      'Passos da virada dos anos 2000 para os 2010, entre Middle e New School. Cada escola põe de um lado.',
  },
];

export const FONTES_CONVENCAO = [
  {
    nome: 'Festival Art de Rien: "Danse dancehall: histoire, premiers pas et cours"',
    url: 'https://www.festival-art-de-rien.fr/danse-dancehall-origines-pas-cours/',
    nota: 'Old School popularizado pelo Bogle; Middle School de cerca de 2002 a 2010; New School a partir de 2010.',
  },
  {
    nome: 'Swing Maniacs (Barcelona): aulas de dancehall',
    url: 'https://www.swingmaniacs.com/en/estilos/257/dance-hall',
    nota: 'Old School "dos anos 80 até 2000", depois Middle School e New School.',
  },
  {
    nome: 'Wildcat Sound: "Steps and moves: Middle School demonstration"',
    url: 'https://www.wildcatsound.com/web/index.php/webzine/91-middle-school-steps',
    nota: 'Old School começa nos anos 80 com o Bogle; Middle School entre 2001 e 2005, com John Hype.',
  },
  {
    nome: 'Wikipedia: "Bogle dance"',
    url: 'https://en.wikipedia.org/wiki/Bogle_dance',
    nota: 'O passo Bogle, dos anos 90, é hoje chamado de passo "Old School".',
  },
  {
    nome: 'DancehallMag: "Every Era of Dancehall Explained"',
    url: 'https://www.dancehallmag.com/2026/09/14/style/every-era-of-dancehall-explained-from-early-80s-rub-a-dub-to-2026-trap-dancehall.html',
    nota: 'Como soa cada fase: rub-a-dub, digital e ragga, crossover dos anos 2000, trap dancehall.',
  },
  {
    nome: 'LargeUp: "Toppa Top 10: Dancehall Dances of the Decade"',
    url: 'https://www.largeup.com/2011/01/09/toppa-top-10-dancehall-dances-of-the-decade/',
    nota: 'Os anos 2000 como a década em que os dançarinos tomaram conta do dancehall.',
  },
];
