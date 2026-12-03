// Banco de músicas. Cada faixa foi conferida uma a uma:
// - ano: lançamento original, com a fonte no campo "fonte";
// - era: pela convenção de eras.js, sempre longe das zonas de fronteira;
// - riddim: só quando a fonte confirma (senão fica null);
// - videoId: conferido pelo oEmbed e tocado de verdade no player incorporado
//   (relatórios em docs/relatorio-oembed.txt e docs/relatorio-player.txt);
// - inicio: segundo em que o trecho começa; trecho: duração em segundos;
// - dica: por que soa daquela era. Nada inventado: na dúvida, genérico e correto;
// - passo: id de um passo de steps.js ligado diretamente à música, quando existe.

const WP = 'https://en.wikipedia.org/wiki/';
const MB = 'MusicBrainz (primeiro lançamento)';

export const SONGS = [
  // ───────────── OLD SCHOOL: anos 80 ─────────────
  {
    id: 'eek-wa-do-dem', artist: 'Eek-A-Mouse', title: 'Wa-Do-Dem', year: 1981, era: 'old',
    riddim: null, videoId: 'pBFPgVID0Go', inicio: 25, trecho: 25,
    dica: 'Banda tocando no estilo rub-a-dub, baixo lento e pesado, e o "singjay" do Eek-A-Mouse cheio de sílabas inventadas. Nada de bateria eletrônica.',
    fonte: { nome: 'Wikipedia: Eek-A-Mouse; ' + MB, url: WP + 'Eek-A-Mouse' },
  },
  {
    id: 'nancy-bam-bam', artist: 'Sister Nancy', title: 'Bam Bam', year: 1982, era: 'old',
    riddim: 'Stalag', videoId: 'a9OopCd1gpE', inicio: 20, trecho: 25,
    dica: 'Deejay sobre o riddim Stalag, tocado por banda e com metais. Produção analógica do começo dos anos 80, com muito espaço para o baixo.',
    fonte: { nome: 'Wikipedia: Bam Bam (Sister Nancy song)', url: WP + 'Bam_Bam_(Sister_Nancy_song)' },
  },
  {
    id: 'yellowman-zungguzung', artist: 'Yellowman', title: 'Zungguzungguguzungguzeng', year: 1983, era: 'old',
    riddim: null, videoId: 'X-tfYbRK2OA', inicio: 30, trecho: 25,
    dica: 'Toasting melódico do Yellowman sobre base de banda, com baixo redondo e eco de dub. É o som de sound system antes do digital.',
    fonte: { nome: 'Wikipedia: Yellowman', url: WP + 'Yellowman' },
  },
  {
    id: 'levy-here-i-come', artist: 'Barrington Levy', title: 'Here I Come', year: 1985, era: 'old',
    riddim: null, videoId: 'sXOaRjtXRc8', inicio: 20, trecho: 25,
    dica: 'Cantor de voz aguda e cheia de vocalises sobre uma base de meados dos anos 80, ainda com cara de banda. Entrou na parada britânica em 1985.',
    fonte: { nome: 'Wikipedia: Barrington Levy', url: WP + 'Barrington_Levy' },
  },
  {
    id: 'smith-sleng-teng', artist: 'Wayne Smith', title: 'Under Mi Sleng Teng', year: 1985, era: 'old',
    riddim: 'Sleng Teng', videoId: 'H_STPoI_eoM', inicio: 12, trecho: 25,
    dica: 'O riddim que virou a chave do digital: nasceu de um preset do teclado Casio MT-40, com produção do King Jammy. Baixo sintetizado, sem banda.',
    fonte: { nome: 'Wikipedia: Under Mi Sleng Teng', url: WP + 'Under_Mi_Sleng_Teng' },
  },
  {
    id: 'tenor-ring-the-alarm', artist: 'Tenor Saw', title: 'Ring the Alarm', year: 1985, era: 'old',
    riddim: 'Stalag', videoId: 'UpjLLw-cVzU', inicio: 15, trecho: 25,
    dica: 'Tenor Saw canta em tom de lamento sobre o Stalag, um riddim dos anos 70 reaproveitado. A letra fala de clash entre sound systems.',
    fonte: { nome: 'Wikipedia: Tenor Saw', url: WP + 'Tenor_Saw' },
  },
  {
    id: 'supercat-boops', artist: 'Super Cat', title: 'Boops', year: 1985, era: 'old',
    riddim: 'Feel Like Jumping', videoId: 'mP3zd09wIno', inicio: 20, trecho: 25,
    dica: 'Deejay de fala rápida e ritmada sobre uma versão atualizada do riddim Feel Like Jumping, feita por Steely & Clevie. Meados dos anos 80.',
    fonte: { nome: 'Wikipedia: Super Cat', url: WP + 'Super_Cat' },
  },
  {
    id: 'halfpint-greetings', artist: 'Half Pint', title: 'Greetings', year: 1986, era: 'old',
    riddim: null, videoId: 'e8B7yYXqrjM', inicio: 25, trecho: 25,
    dica: 'Canto doce de singer sobre um riddim de meados dos anos 80, em andamento tranquilo. Bem longe da agressividade que viria nos anos 90.',
    fonte: { nome: 'Wikipedia: Half Pint', url: WP + 'Half_Pint' },
  },

  // ───────────── OLD SCHOOL: anos 90 ─────────────
  {
    id: 'shabba-ting-a-ling', artist: 'Shabba Ranks', title: 'Ting-A-Ling', year: 1992, era: 'old',
    riddim: null, videoId: 'wH_0_pijbZY', inicio: 35, trecho: 25,
    dica: 'A voz grave e rouca do Shabba num ragga digital seco, de bateria eletrônica dura. É a cara do começo dos anos 90.',
    fonte: { nome: 'Wikipedia: Shabba Ranks; ' + MB, url: WP + 'Shabba_Ranks' },
  },
  {
    id: 'chaka-murder-she-wrote', artist: 'Chaka Demus & Pliers', title: 'Murder She Wrote', year: 1992, era: 'old',
    riddim: 'Bam Bam', videoId: '2uiL5ewGP1w', inicio: 30, trecho: 25,
    dica: 'Dupla de deejay e cantor sobre o riddim Bam Bam, na versão de Sly & Robbie, com a percussão sincopada típica do começo dos anos 90.',
    fonte: { nome: 'Wikipedia: Murder She Wrote (song)', url: WP + 'Murder_She_Wrote_(song)' },
  },
  {
    id: 'buju-bogle', artist: 'Buju Banton', title: 'Bogle', year: 1992, era: 'old',
    riddim: null, videoId: 'o23i58dcGQk', inicio: 25, trecho: 25, passo: 'bogle',
    dica: 'A música que eternizou o passo Bogle. Buju bem jovem, de voz rouca, sobre batida digital crua do começo dos anos 90.',
    fonte: { nome: 'Wikipedia: Buju Banton; ' + MB, url: WP + 'Buju_Banton' },
  },
  {
    id: 'beenie-world-dance', artist: 'Beenie Man', title: 'World Dance', year: 1994, era: 'old',
    riddim: null, videoId: 'ibLgw87WVgg', inicio: 25, trecho: 25, passo: 'world-dance',
    dica: 'A música que espalhou o World Dance, passo do Bogle. Ragga digital de meados dos anos 90, com o deejay chamando a dança.',
    fonte: { nome: 'Jamaica Gleaner (18/08/2024); ' + MB, url: 'http://past.jamaica-gleaner.com/article/entertainment/20240818/six-decades-later-bogles-impact-jamaican-culture-unmatched' },
  },
  {
    id: 'terror-action', artist: 'Terror Fabulous & Nadine Sutherland', title: 'Action', year: 1994, era: 'old',
    riddim: null, videoId: 'j65rVC4oK2E', inicio: 30, trecho: 25,
    dica: 'Dueto clássico dos anos 90: deejay de voz grave respondendo ao refrão cantado, com produção digital de Dave Kelly.',
    fonte: { nome: 'Wikipedia: Terror Fabulous', url: WP + 'Terror_Fabulous' },
  },
  {
    id: 'ladysaw-sycamore-tree', artist: 'Lady Saw', title: 'Sycamore Tree', year: 1996, era: 'old',
    riddim: 'Joyride', videoId: 'orCDdj1ZkQ8', inicio: 25, trecho: 25,
    dica: 'Riddim Joyride: batida digital saltitante e limpa de meados dos anos 90, com a Lady Saw no comando. Entrou no álbum Passion, de 1997.',
    fonte: { nome: 'Wikipedia: Lady Saw; ' + MB, url: WP + 'Lady_Saw' },
  },
  {
    id: 'beenie-who-am-i', artist: 'Beenie Man', title: 'Who Am I (Sim Simma)', year: 1997, era: 'old',
    riddim: 'Playground', videoId: 'WI-xQ7IksUc', inicio: 30, trecho: 25,
    dica: 'Riddim Playground, de Jeremy Harding: batida digital minimalista, cheia de espaço, e o flow elástico do Beenie Man. Fim dos anos 90.',
    fonte: { nome: 'Wikipedia: Who Am I (Sim Simma)', url: WP + 'Who_Am_I_(Sim_Simma)' },
  },
  {
    id: 'vegas-heads-high', artist: 'Mr. Vegas', title: 'Heads High', year: 1998, era: 'old',
    riddim: null, videoId: 'tMPP1F45ptM', inicio: 30, trecho: 25,
    dica: 'Singjay de voz aguda e refrão cantado sobre batida digital de fim dos anos 90. Chegou à parada americana de R&B e hip hop.',
    fonte: { nome: 'Wikipedia: Mr. Vegas; ' + MB, url: WP + 'Mr._Vegas' },
  },

  // ───────────── MIDDLE SCHOOL ─────────────
  {
    id: 'elephant-pon-de-river', artist: 'Elephant Man', title: 'Pon de River, Pon de Bank', year: 2003, era: 'mid',
    riddim: null, videoId: 'HyFaOsvJAx8', inicio: 25, trecho: 25, passo: 'pon-di-river',
    dica: 'Elephant Man gritando comandos de dança: a fórmula dos anos 2000, quando o passo e a música nasciam juntos. O passo é do John Hype.',
    fonte: { nome: 'Jamaica Observer (27/09/2023); ' + MB, url: 'https://www.jamaicaobserver.com/2023/09/27/elephant-man-dancehalls-bad-boy-20231018-1901-393539/' },
  },
  {
    id: 'sean-get-busy', artist: 'Sean Paul', title: 'Get Busy', year: 2003, era: 'mid',
    riddim: 'Diwali', videoId: 'HXceurkQcCs', inicio: 30, trecho: 25,
    dica: 'Riddim Diwali, de Steven "Lenky" Marsden: as palmas sincopadas são inconfundíveis. É o auge do dancehall nas paradas do mundo.',
    fonte: { nome: 'Wikipedia: Get Busy', url: WP + 'Get_Busy' },
  },
  {
    id: 'elephant-signal-de-plane', artist: 'Elephant Man', title: 'Signal de Plane', year: 2003, era: 'mid',
    riddim: null, videoId: 'Yq4VyjTQwdI', inicio: 30, trecho: 25, passo: 'signal-di-plane',
    dica: 'Mais um hino de passo do Elephant Man, do álbum Good 2 Go. Energia de festa de rua, voz esganiçada e refrão de comando.',
    fonte: { nome: MB + ': álbum Good 2 Go, dezembro de 2003', url: 'https://musicbrainz.org/search?query=Signal+de+Plane+Elephant+Man&type=recording' },
  },
  {
    id: 'beenie-dude', artist: 'Beenie Man', title: 'Dude', year: 2003, era: 'mid',
    riddim: 'Fiesta', videoId: '6WX4Ugjh7dE', inicio: 35, trecho: 25,
    dica: 'Riddim Fiesta: batida limpa e dançante do começo dos anos 2000, com a Ms. Thing no refrão. Ganhou o mundo em 2004.',
    fonte: { nome: MB + ': Riddim Driven: Fiesta, 2003', url: 'https://musicbrainz.org/search?query=Dude+Beenie+Man&type=recording' },
  },
  {
    id: 'beenie-king-of-the-dancehall', artist: 'Beenie Man', title: 'King of the Dancehall', year: 2004, era: 'mid',
    riddim: null, videoId: 'D_rkOdie5KY', inicio: 30, trecho: 25,
    dica: 'Beenie Man em fase crossover, com produção polida para rádio e clube. O som do meio dos anos 2000.',
    fonte: { nome: MB, url: 'https://musicbrainz.org/search?query=King+of+the+Dancehall+Beenie+Man&type=recording' },
  },
  {
    id: 'sean-temperature', artist: 'Sean Paul', title: 'Temperature', year: 2005, era: 'mid',
    riddim: 'Applause', videoId: 'dW2MmuA1nI4', inicio: 30, trecho: 25,
    dica: 'Riddim Applause, de Rohan "Snowcone" Fuller: bateria acelerada e sintetizadores de clube. Dancehall pop do meio dos anos 2000.',
    fonte: { nome: 'Wikipedia: Temperature (Sean Paul song)', url: WP + 'Temperature_(Sean_Paul_song)' },
  },
  {
    id: 'elephant-willie-bounce', artist: 'Elephant Man', title: 'Willie Bounce', year: 2005, era: 'mid',
    riddim: null, videoId: 'r038-tDd8eI', inicio: 60, trecho: 25,
    dica: 'Homenagem ao Bogle, lançada em 2005, ano em que ele morreu. A letra descreve o passo, como era regra nos anos 2000.',
    fonte: { nome: 'LargeUp (09/01/2011); ' + MB, url: 'https://www.largeup.com/2011/01/09/toppa-top-10-dancehall-dances-of-the-decade/10/' },
  },
  {
    id: 'voicemail-wacky-dip', artist: 'Voicemail', title: 'Wacky Dip', year: 2005, era: 'mid',
    riddim: 'Jonkanoo', videoId: 'sqocxvuYsjI', inicio: 30, trecho: 25,
    dica: 'Riddim Jonkanoo. Tributo do trio Voicemail ao Bogle, o Mr. Wacky, que saiu depois da morte dele em 2005.',
    fonte: { nome: 'Wikipedia: Bogle (dancer); ' + MB, url: WP + 'Bogle_(dancer)' },
  },
  {
    id: 'dingdong-bad-man-forward', artist: 'Ding Dong', title: 'Bad Man Forward (Bad Man Pull Up)', year: 2006, era: 'mid',
    riddim: null, videoId: 'Zv41X4QlU50', inicio: 30, trecho: 25, passo: 'badman-forward',
    dica: 'Ding Dong, dançarino que virou artista, puxando o próprio passo. Batida mínima e seca do produtor Ricky Blaze, feita para a pista.',
    fonte: { nome: 'LargeUp (18/12/2013); Wikipedia: Ding Dong', url: 'https://www.largeup.com/2013/12/18/largeup-premiere-ding-dong/' },
  },
  {
    id: 'matterhorn-dutty-wine', artist: 'Tony Matterhorn', title: 'Dutty Wine', year: 2006, era: 'mid',
    riddim: 'Smash', videoId: 'cg0qluaxpOo', inicio: 35, trecho: 25, passo: 'dutty-wine',
    dica: 'Riddim Smash. Tony Matterhorn, que era selector, comandando a dança que virou febre em 2006.',
    fonte: { nome: 'Wikipedia: Dutty Wine', url: WP + 'Dutty_Wine' },
  },
  {
    id: 'mavado-weh-dem-a-do', artist: 'Mavado', title: 'Weh Dem a Do', year: 2006, era: 'mid',
    riddim: null, videoId: 'ZV_VhN5g9hk', inicio: 25, trecho: 25,
    dica: 'A voz melancólica e meio cantada do Mavado marca a virada mais sombria da segunda metade dos anos 2000. Entrou no álbum Gangsta for Life, de 2007.',
    fonte: { nome: MB, url: 'https://musicbrainz.org/search?query=Weh+Dem+a+Do+Mavado&type=recording' },
  },
  {
    id: 'vegas-hot-wuk', artist: 'Mr. Vegas', title: 'Hot Wuk', year: 2006, era: 'mid',
    riddim: null, videoId: 'nnBV4_ThOFo', inicio: 30, trecho: 25,
    dica: 'Refrão cantado do Mr. Vegas para a dança que tomou as festas em 2006 e 2007. Produção digital brilhante, feita para a pista.',
    fonte: { nome: MB + ': Strictly the Best 35, novembro de 2006', url: 'https://musicbrainz.org/search?query=Hot+Wuk+Mr.+Vegas&type=recording' },
  },
  {
    id: 'vegas-tek-weh-yuhself', artist: 'Mr. Vegas', title: 'Tek Weh Yuhself', year: 2007, era: 'mid',
    riddim: null, videoId: 'dFj5MAu2ocg', inicio: 25, trecho: 25, passo: 'tek-weh-yuhself',
    dica: 'Música de passo dos anos 2000: o refrão é o nome da dança, criada pela crew Black Blingaz.',
    fonte: { nome: MB + '; LargeUp (30/04/2010)', url: 'https://www.largeup.com/2010/04/30/caribbeans-best-dance-crew/' },
  },
  {
    id: 'elephant-nuh-linga', artist: 'Elephant Man', title: 'Nuh Linga', year: 2008, era: 'mid',
    riddim: null, videoId: 'MWkdLxD-i7I', inicio: 25, trecho: 25, passo: 'nuh-linga',
    dica: 'Elephant Man ensinando o passo do Ovamarz, o mesmo que o Usain Bolt levou para as Olimpíadas de 2008.',
    fonte: { nome: 'LargeUp (09/01/2011); ' + MB, url: 'https://www.largeup.com/2011/01/09/toppa-top-10-dancehall-dances-of-the-decade/3/' },
  },
  {
    id: 'elephant-gully-creepa', artist: 'Elephant Man', title: 'Gully Creepa', year: 2008, era: 'mid',
    riddim: 'Creepa', videoId: 'BhbYDKzovWo', inicio: 35, trecho: 25, passo: 'gully-creepa',
    dica: 'Riddim Creepa. O passo é do Ice, do grupo Roses, e ficou famoso no mundo com o Usain Bolt em Pequim.',
    fonte: { nome: 'Riddim World: Creepa Riddim (2008); Jamaica Observer (06/08/2021)', url: 'https://riddimsworld.com/creepa-riddim-seanizzle-records/' },
  },

  // ───────────── NEW SCHOOL ─────────────
  {
    id: 'spice-so-mi-like-it', artist: 'Spice', title: 'So Mi Like It', year: 2013, era: 'new',
    riddim: null, videoId: 'OeowI8_J7ck', inicio: 30, trecho: 25,
    dica: 'Spice em flow direto sobre batida eletrônica acelerada, com produção de clube dos anos 2010.',
    fonte: { nome: MB + ': single de outubro de 2013', url: 'https://musicbrainz.org/search?query=So+Mi+Like+It+Spice&type=recording' },
  },
  {
    id: 'popcaan-everything-nice', artist: 'Popcaan', title: 'Everything Nice', year: 2014, era: 'new',
    riddim: null, videoId: 'vuKGQ0Xdmm4', inicio: 30, trecho: 25,
    dica: 'Popcaan cantando melodia doce com Auto-Tune sobre a produção atmosférica do Dubbel Dutch. Mais canção do que deejay: marca dos anos 2010.',
    fonte: { nome: MB + ': álbum Where We Come From, 2014', url: 'https://musicbrainz.org/search?query=Everything+Nice+Popcaan&type=recording' },
  },
  {
    id: 'charly-party-animal', artist: 'Charly Black', title: 'Gyal You a Party Animal', year: 2014, era: 'new',
    riddim: 'Jambe-An', videoId: 'xPeIm20TYjI', inicio: 35, trecho: 25,
    dica: 'Riddim Jambe-An, de Kurt Riley. Dancehall melódico e leve, que estourou na América Latina em 2016.',
    fonte: { nome: 'Qobuz: Charly Black; MusicBrainz: Jambe-An Riddim', url: 'https://www.qobuz.com/us-en/interpreter/charly-black/613672' },
  },
  {
    id: 'alkaline-champion-boy', artist: 'Alkaline', title: 'Champion Boy', year: 2015, era: 'new',
    riddim: 'Fire Starta', videoId: 'tdyKjebTj7s', inicio: 30, trecho: 25,
    dica: 'Riddim Fire Starta. Alkaline com flow melódico e voz tratada, a cara da geração dos anos 2010.',
    fonte: { nome: MB + ': Fire Starta Riddim, novembro de 2015', url: 'https://musicbrainz.org/search?query=Champion+Boy+Alkaline&type=recording' },
  },
  {
    id: 'kartel-fever', artist: 'Vybz Kartel', title: 'Fever', year: 2016, era: 'new',
    riddim: null, videoId: 'Ss1pb3MlWm4', inicio: 30, trecho: 25,
    dica: 'Do álbum King of the Dancehall. Kartel quase sussurra a melodia sobre uma batida lenta e espaçosa: dancehall dos anos 2010 colado no pop.',
    fonte: { nome: MB + ': álbum King of the Dancehall, junho de 2016', url: 'https://musicbrainz.org/search?query=Fever+Vybz+Kartel&type=recording' },
  },
  {
    id: 'konshens-bruk-off-yuh-back', artist: 'Konshens', title: 'Bruk Off Yuh Back', year: 2016, era: 'new',
    riddim: null, videoId: 'kTVJMiqtx6U', inicio: 30, trecho: 25,
    dica: 'Batida enxuta, grave sintético e refrão repetitivo de pista. Som da segunda metade dos anos 2010.',
    fonte: { nome: MB + ': single de dezembro de 2016', url: 'https://musicbrainz.org/search?query=Bruk+Off+Yuh+Back+Konshens&type=recording' },
  },
  {
    id: 'chiching-roast-or-fry', artist: 'Chi Ching Ching', title: 'Roast or Fry (Breadfruit)', year: 2016, era: 'new',
    riddim: 'Wicked Wicked', videoId: 'IGdtxQM8TuI', inicio: 30, trecho: 25, passo: 'breadfruit',
    dica: 'Riddim Wicked Wicked. Chi Ching Ching no papel de puxador de passo da nova geração: a música chama a dança Breadfruit.',
    fonte: { nome: MB + ': Strictly the Best 55, 2016; Jamaican Music Atlas', url: 'https://jamaicamusicatlas.com/entity/dance/breadfruit' },
  },
  {
    id: 'dingdong-fling', artist: 'Ding Dong', title: 'Fling Yuh Shoulda', year: 2017, era: 'new',
    riddim: null, videoId: 'hX60QPrpZ14', inicio: 30, trecho: 25, passo: 'fling',
    dica: 'Ding Dong e os Ravers Clavers na fase nova: a música do passo Fling, do Kool Ravers, que tomou conta dos vídeos de dança em 2017.',
    fonte: { nome: 'LargeUp (01/12/2017); ' + MB, url: 'https://www.largeup.com/2017/12/01/chronixx-likes-dance-ravers-clavers/' },
  },
  {
    id: 'aidonia-yeah-yeah', artist: 'Aidonia', title: 'Yeah Yeah', year: 2017, era: 'new',
    riddim: null, videoId: 'VwqKYECaV20', inicio: 30, trecho: 25,
    dica: 'Aidonia com flow rápido e cortado sobre uma batida saltada de 2017, da mesma temporada do passo Genna Bounce.',
    fonte: { nome: 'Canal oficial AidoniaVEVO: publicado em julho de 2017', url: 'https://www.youtube.com/watch?v=VwqKYECaV20' },
  },
  {
    id: 'dingdong-lebeh-lebeh', artist: 'Ding Dong', title: 'Lebeh Lebeh', year: 2017, era: 'new',
    riddim: null, videoId: 'BUCTrcSGvsU', inicio: 40, trecho: 25, passo: 'lebeh-lebeh',
    dica: 'Mais um hit de passo do Ding Dong com os Ravers Clavers, de 2017. Refrão de comando, pensado para vídeo de dança.',
    fonte: { nome: 'Canal oficial DingDongVEVO: publicado em outubro de 2017; LargeUp (01/12/2017)', url: 'https://www.youtube.com/watch?v=BUCTrcSGvsU' },
  },
  {
    id: 'popcaan-family', artist: 'Popcaan', title: 'Family', year: 2017, era: 'new',
    riddim: null, videoId: '7CJ1LGcsdYs', inicio: 35, trecho: 25,
    dica: 'Popcaan cantado e emotivo, com a voz tratada, sobre base lenta. Dancehall melódico do fim dos anos 2010.',
    fonte: { nome: MB + ': single de outubro de 2017', url: 'https://musicbrainz.org/search?query=Family+Popcaan&type=recording' },
  },
  {
    id: 'shenseea-blessed', artist: 'Shenseea', title: 'Blessed', year: 2019, era: 'new',
    riddim: null, videoId: 'cg3myULHqiE', inicio: 25, trecho: 25,
    dica: 'Produção do Rvssian com participação do rapper Tyga: dancehall de gravadora grande, colado no pop e no rap americano.',
    fonte: { nome: 'Jamaica Observer (11/04/2022); Billboard', url: 'https://www.jamaicaobserver.com/2022/04/11/gold-for-shenseea-and-tyga-in-canada/' },
  },
  {
    id: 'skillibeng-crocodile-teeth', artist: 'Skillibeng', title: 'Crocodile Teeth', year: 2020, era: 'new',
    riddim: null, videoId: 'rMWdX1_cEXg', inicio: 25, trecho: 25,
    dica: 'Trap dancehall: grave pesado, hi-hats picados e o flow falado do Skillibeng. Som dos anos 2020.',
    fonte: { nome: MB + ': single de setembro de 2020', url: 'https://musicbrainz.org/search?query=Crocodile+Teeth+Skillibeng&type=recording' },
  },
  {
    id: 'masicka-update', artist: 'Masicka', title: 'Update', year: 2021, era: 'new',
    riddim: null, videoId: 'bNjQUtXiX8o', inicio: 30, trecho: 25,
    dica: 'Masicka com flow de rap sobre batida de trap dancehall. Som dos anos 2020.',
    fonte: { nome: 'Canal oficial MasickagenahsydeVEVO: publicado em outubro de 2021', url: 'https://www.youtube.com/watch?v=bNjQUtXiX8o' },
  },
  {
    id: 'valiant-dunce-cheque', artist: 'Valiant', title: 'Dunce Cheque', year: 2022, era: 'new',
    riddim: null, videoId: '0YmXuop8yAk', inicio: 25, trecho: 25,
    dica: 'Valiant, da leva de 2022: flow cantado e arrastado sobre base de trap dancehall.',
    fonte: { nome: MB + ': single de novembro de 2022', url: 'https://musicbrainz.org/search?query=Dunce+Cheque+Valiant&type=recording' },
  },
  {
    id: 'teejay-drift', artist: 'Teejay', title: 'Drift', year: 2023, era: 'new',
    riddim: null, videoId: 'oe5029rb8vo', inicio: 30, trecho: 25,
    dica: 'Hit de 2023 que virou desafio de dança nas redes. Batida enxuta, grave forte e refrão curto.',
    fonte: { nome: 'Canal oficial Teejay: visualizer publicado em setembro de 2023', url: 'https://www.youtube.com/watch?v=oe5029rb8vo' },
  },
];
