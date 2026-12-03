// Banco de passos. Só entram passos cuja era é clara nas fontes.
// - ano: ano de referência para conferir a era (criação ou a música que espalhou o passo);
// - periodo: como o ano aparece na carta;
// - criador: quem criou, segundo a fonte. Quando a autoria é disputada ou não está
//   documentada, criador fica null e criadorNota explica (nada de chute);
// - musica: a faixa que espalhou o passo, quando existe;
// - fontes: de onde saiu cada afirmação.
// Passos de era duvidosa (Willie Bounce, Wacky Dip, Log On, Skip to My Lou) ficaram de fora
// de propósito: ver CASOS_DE_FRONTEIRA em eras.js.

const GLEANER_BOGLE = {
  nome: 'Jamaica Gleaner: "Six decades later, Bogle\'s impact on Jamaican culture is unmatched" (18/08/2024)',
  url: 'http://past.jamaica-gleaner.com/article/entertainment/20240818/six-decades-later-bogles-impact-jamaican-culture-unmatched',
};
const WIKI_BOGLE = { nome: 'Wikipedia: "Bogle (dancer)"', url: 'https://en.wikipedia.org/wiki/Bogle_(dancer)' };
const LARGEUP_DECADA = (pag) => ({
  nome: 'LargeUp: "Toppa Top 10: Dancehall Dances of the Decade" (09/01/2011)',
  url: `https://www.largeup.com/2011/01/09/toppa-top-10-dancehall-dances-of-the-decade/${pag}/`,
});
const LARGEUP_2017 = {
  nome: 'LargeUp: clipe de dança de "Likes", do Chronixx, com os Ravers Clavers (01/12/2017)',
  url: 'https://www.largeup.com/2017/12/01/chronixx-likes-dance-ravers-clavers/',
};
const WIKI_DING = { nome: 'Wikipedia: "Ding Dong (reggae musician)"', url: 'https://en.wikipedia.org/wiki/Ding_Dong_(reggae_musician)' };
const ATLAS = (slug) => ({ nome: 'Jamaican Music Atlas', url: `https://jamaicamusicatlas.com/entity/dance/${slug}` });

export const STEPS = [
  // ───────────── OLD SCHOOL ─────────────
  {
    id: 'bogle', nome: 'Bogle', era: 'old', ano: 1992, periodo: 'início dos anos 90',
    criador: 'Gerald "Bogle" Levy', criadorNota: null,
    musica: 'Buju Banton, "Bogle" (1992)',
    comoE: 'O corpo ondula para a frente e para trás, e os braços sobem e descem acompanhando a onda.',
    fontes: [GLEANER_BOGLE, { nome: 'Wikipedia: "Bogle dance"', url: 'https://en.wikipedia.org/wiki/Bogle_dance' }],
  },
  {
    id: 'butterfly', nome: 'Butterfly', era: 'old', ano: 1992, periodo: 'estourou em 1992',
    criador: null, criadorNota: 'Sem criador único: o movimento é mais antigo e foi popularizado em 1992 pela Dancehall Queen Carlene.',
    musica: 'Admiral Bailey, "Butterfly"',
    comoE: 'As pernas abrem e fecham sem parar, como asas de borboleta.',
    fontes: [
      { nome: 'Jamaica Gleaner: "Dancehall queens: the legacy continues" (12/11/2018)', url: 'https://www.pressreader.com/jamaica/jamaica-gleaner/20181112/281998968482355' },
      { nome: 'Wikipedia: "Butterfly dance"', url: 'https://en.wikipedia.org/wiki/Butterfly_dance' },
    ],
  },
  {
    id: 'world-dance', nome: 'World Dance', era: 'old', ano: 1994, periodo: 'meados dos anos 90',
    criador: 'Gerald "Bogle" Levy', criadorNota: null,
    musica: 'Beenie Man, "World Dance" (1994)',
    comoE: null,
    fontes: [GLEANER_BOGLE, WIKI_BOGLE],
  },
  {
    id: 'tatty', nome: 'Tatty', era: 'old', ano: 1994, periodo: 'primeira metade dos anos 90',
    criador: null, criadorNota: 'Criador sem registro confiável. O passo ficou ligado à música do Snagga Puss.',
    musica: 'Snagga Puss, "Tatie"',
    comoE: null,
    fontes: [
      ATLAS('tatie'),
      { nome: 'Jamaica Observer: "22 of the most popular dancehall moves" (06/07/2020)', url: 'https://www.jamaicaobserver.com/2020/07/06/22-of-the-most-popular-dancehall-moves/' },
    ],
  },
  {
    id: 'urkle', nome: 'Urkle', era: 'old', ano: 1995, periodo: 'meados dos anos 90',
    criador: 'Gerald "Bogle" Levy', criadorNota: null,
    musica: null,
    comoE: null,
    fontes: [GLEANER_BOGLE, WIKI_BOGLE],
  },
  {
    id: 'jerry-springer', nome: 'Jerry Springer', era: 'old', ano: 1999, periodo: '1999',
    criador: 'Gerald "Bogle" Levy', criadorNota: null,
    musica: null,
    comoE: null,
    fontes: [
      { nome: 'Jamaica Observer: "Bogle at 60: our top 10 favorite Mr Wacky dances" (23/08/2024)', url: 'https://www.jamaicaobserver.com/2024/08/23/bogle-60-top-10-favorite-mr-wacky-dances/' },
      WIKI_BOGLE,
    ],
  },

  // ───────────── MIDDLE SCHOOL ─────────────
  {
    id: 'pon-di-river', nome: 'Pon di River', era: 'mid', ano: 2003, periodo: '2003',
    criador: 'John Hype', criadorNota: null,
    musica: 'Elephant Man, "Pon de River, Pon de Bank" (2003)',
    comoE: 'Inclina o corpo para trás e chuta um pé para a frente, trazendo a mão oposta.',
    fontes: [
      { nome: 'Jamaica Observer: "Elephant Man, dancehall\'s bad boy" (27/09/2023)', url: 'https://www.jamaicaobserver.com/2023/09/27/elephant-man-dancehalls-bad-boy-20231018-1901-393539/' },
      LARGEUP_DECADA(9),
    ],
  },
  {
    id: 'signal-di-plane', nome: 'Signal di Plane', era: 'mid', ano: 2003, periodo: 'por volta de 2003',
    criador: null, criadorNota: 'Criador sem registro confiável. Quem espalhou o passo foi o Elephant Man.',
    musica: 'Elephant Man, "Signal de Plane" (álbum Good 2 Go, 2003)',
    comoE: 'Os braços abrem e sinalizam, como quem orienta um avião na pista.',
    fontes: [ATLAS('signal-di-plane'), { nome: 'MusicBrainz: Elephant Man, álbum Good 2 Go (dezembro de 2003)', url: 'https://musicbrainz.org/search?query=Signal+de+Plane+Elephant+Man&type=recording' }],
  },
  {
    id: 'badman-forward', nome: 'Badman Forward, Badman Pull Up', era: 'mid', ano: 2006, periodo: '2006',
    criador: 'Ding Dong', criadorNota: null,
    musica: 'Ding Dong, "Bad Man Forward, Bad Man Pull Up" (2006)',
    comoE: 'Muito pulo agressivo com o joelho subindo, sempre no ritmo da letra.',
    fontes: [
      LARGEUP_DECADA(6),
      { nome: 'LargeUp: estreia do clipe de "Syvah" (18/12/2013)', url: 'https://www.largeup.com/2013/12/18/largeup-premiere-ding-dong/' },
    ],
  },
  {
    id: 'dutty-wine', nome: 'Dutty Wine', era: 'mid', ano: 2006, periodo: '2006',
    criador: null, criadorNota: 'Autoria disputada: várias dançarinas reivindicam o passo, entre elas a Mad Michelle.',
    musica: 'Tony Matterhorn, "Dutty Wine" (2006)',
    comoE: 'O pescoço gira sem parar enquanto as pernas e o quadril acompanham.',
    fontes: [{ nome: 'Wikipedia: "Dutty Wine"', url: 'https://en.wikipedia.org/wiki/Dutty_Wine' }],
  },
  {
    id: 'tek-weh-yuhself', nome: 'Tek Weh Yuhself', era: 'mid', ano: 2007, periodo: '2007',
    criador: 'Black Blingaz', criadorNota: null,
    musica: 'Mr. Vegas, "Tek Weh Yuhself" (2007)',
    comoE: 'Toca um calcanhar e depois o outro, com um pulinho na volta e os braços cruzados.',
    fontes: [
      { nome: 'LargeUp: "Caribbean\'s Best Dance Crew?" (30/04/2010)', url: 'https://www.largeup.com/2010/04/30/caribbeans-best-dance-crew/' },
      LARGEUP_DECADA(8),
    ],
  },
  {
    id: 'gully-creepa', nome: 'Gully Creepa', era: 'mid', ano: 2008, periodo: '2008',
    criador: 'Ice, do grupo Roses', criadorNota: null,
    musica: 'Elephant Man, "Gully Creepa" (2008)',
    comoE: 'Um pé desliza como um rolo enquanto as costas e o ombro trabalham, e o corpo avança sorrateiro.',
    fontes: [
      LARGEUP_DECADA(5),
      { nome: 'Jamaica Observer: "Dance moves that revolutionized dancehall" (06/08/2021)', url: 'https://www.jamaicaobserver.com/2021/08/06/dance-moves-that-revolutionized-dancehall/' },
    ],
  },
  {
    id: 'nuh-linga', nome: 'Nuh Linga', era: 'mid', ano: 2008, periodo: '2008',
    criador: 'Ovamarz, dos Ravers Clavers', criadorNota: null,
    musica: 'Elephant Man, "Nuh Linga" (2008)',
    comoE: 'Muito movimento de tronco, o pé varrendo o chão e estalo de dedos.',
    fontes: [LARGEUP_DECADA(3)],
  },

  // ───────────── NEW SCHOOL ─────────────
  {
    id: 'syvah', nome: 'Syvah', era: 'new', ano: 2013, periodo: '2013',
    criador: 'Ding Dong e os Ravers Clavers', criadorNota: null,
    musica: 'Ding Dong, "Syvah" (clipe de dezembro de 2013)',
    comoE: null,
    fontes: [
      { nome: 'LargeUp: estreia do clipe de "Syvah" (18/12/2013)', url: 'https://www.largeup.com/2013/12/18/largeup-premiere-ding-dong/' },
      ATLAS('syvah'),
    ],
  },
  {
    id: 'shampoo', nome: 'Shampoo', era: 'new', ano: 2014, periodo: '2014',
    criador: 'Ding Dong e os Ravers Clavers', criadorNota: null,
    musica: 'Ding Dong, "Shampoo" (2014)',
    comoE: 'As mãos imitam o gesto de lavar o cabelo.',
    fontes: [ATLAS('shampoo'), WIKI_DING],
  },
  {
    id: 'breadfruit', nome: 'Breadfruit (Roast or Fry)', era: 'new', ano: 2016, periodo: '2016',
    criador: 'Chi Ching Ching', criadorNota: null,
    musica: 'Chi Ching Ching, "Roast or Fry (Breadfruit)" (2016)',
    comoE: 'A coreografia imita o preparo da fruta-pão.',
    fontes: [ATLAS('breadfruit')],
  },
  {
    id: 'fling', nome: 'Fling (Fling Yuh Shoulda)', era: 'new', ano: 2017, periodo: '2017',
    criador: 'Kool Ravers, dos Ravers Clavers', criadorNota: null,
    musica: 'Ding Dong, "Fling Yuh Shoulda" (2017)',
    comoE: 'Como diz o nome, o passo é jogar o ombro.',
    fontes: [LARGEUP_2017, ATLAS('fling')],
  },
  {
    id: 'flairy', nome: 'Flairy', era: 'new', ano: 2017, periodo: '2017',
    criador: 'Silent Ravers (Taje Pinnock)', criadorNota: null,
    musica: 'Ding Dong, "Flairy"',
    comoE: null,
    fontes: [{ nome: 'Jamaica Observer: "Silent Ravers gets Flairy" (08/01/2018)', url: 'https://www.jamaicaobserver.com/2018/01/08/silent-ravers-gets-flairy/' }],
  },
  {
    id: 'lebeh-lebeh', nome: 'Lebeh Lebeh', era: 'new', ano: 2017, periodo: '2017',
    criador: 'Ravers Clavers, a crew do Ding Dong', criadorNota: null,
    musica: 'Ding Dong, "Lebeh Lebeh" (2017)',
    comoE: null,
    fontes: [LARGEUP_2017, WIKI_DING],
  },
];

export function buscaNoYouTube(passo) {
  return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`${passo.nome} dancehall step`);
}
