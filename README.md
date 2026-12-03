# Dancehall Eras

Flash cards para treinar o ouvido e o passo: a música (ou o passo) é **Old School, Middle School ou New School**?

Site estático, sem build e sem backend. O som vem só do player oficial do YouTube incorporado.

## Como jogar

- **Ouvido (música → era):** rodada de 10 cartas, equilibrada entre as eras. Toque no disco, ouça o trecho de 25 s e escolha a era nos 3 botões (teclas `1`, `2`, `3`). A carta vira e mostra artista, música, ano, riddim, por que soa daquela era e 2 ou 3 passos que cabem na música.
- **Passo (passo → era):** aparece o nome do passo, com o criador escondido até a carta virar. Baralho separado.
- **Como reconhecer:** tela de estudo com "como soa" e "o que se dança" de cada era, exemplos para ouvir e os casos de fronteira.
- `Pull up!` toca o trecho de novo (`R`), `10 s a mais` estende (`M`), `Espaço` toca e pausa, `Enter` passa para a próxima.
- As cartas erradas voltam na rodada seguinte; as certas demoram cada vez mais (caixas de Leitner, gravadas no `localStorage` do navegador).
- No fim, o resumo pode ser compartilhado (Web Share, com cópia do texto como alternativa).

**No iPhone:** o Safari bloqueia som sem toque direto. Se o trecho não começar, o jogo avisa: dê play uma vez no player do YouTube (a "cabine", logo abaixo) e o resto da rodada toca pelos botões do jogo.

**Sem espiar:** os termos do YouTube não deixam esconder nem cobrir o player, e ele mostra o título da música. Por isso a cabine fica abaixo dos botões de resposta.

## A convenção das eras

É uma convenção de fãs, DJs e professores de dança, e as fronteiras variam. O jogo usa a régua mais comum nas aulas de dança, porque a ideia é ouvir a música e saber que passo cabe nela:

| Era | Período | Som | Dança |
| --- | --- | --- | --- |
| Old School | fim dos anos 70 até cerca de 2000 | rub-a-dub com banda, digital a partir do Sleng Teng (1985), ragga dos anos 90 | Bogle e a crew Black Roses |
| Middle School | cerca de 2001 a 2009 | riddims limpos e dançantes, crossover pop, músicas de passo | Passa Passa, John Hype, Ding Dong, Ice, Ovamarz |
| New School | cerca de 2010 até hoje | melodia com Auto-Tune, trap dancehall | Ravers Clavers, Chi Ching Ching, passos que viralizam em vídeo |

Atenção: em listas de música (e na primeira versão do pedido deste jogo) é comum chamar os anos 90 de Middle School, com Old School só até 1989 e New School a partir de 2005. As fontes de dança abaixo colocam os anos 90 e o Bogle em Old School, e foi essa a régua adotada. Para trocar, basta mudar `ERAS` em `eras.js` e o campo `era` das músicas dos anos 90: o validador acusa qualquer incoerência.

Para não errar classificação, o banco evita os anos em que as fontes discordam (2000 a 2002 e 2009 a 2011). As músicas vão de 1981 a 1998, de 2003 a 2008 e de 2013 a 2023.

Fontes da convenção:

- Festival Art de Rien, ["Danse dancehall: histoire, premiers pas et cours"](https://www.festival-art-de-rien.fr/danse-dancehall-origines-pas-cours/): Old School do Bogle, Middle School de cerca de 2002 a 2010, New School a partir de 2010.
- Swing Maniacs (Barcelona), [aulas de dancehall](https://www.swingmaniacs.com/en/estilos/257/dance-hall): Old School "dos anos 80 até 2000".
- Wildcat Sound, ["Middle School demonstration"](https://www.wildcatsound.com/web/index.php/webzine/91-middle-school-steps): Old School começa nos anos 80 com o Bogle; Middle School entre 2001 e 2005.
- Wikipedia, ["Bogle dance"](https://en.wikipedia.org/wiki/Bogle_dance): o passo Bogle, dos anos 90, é chamado de "Old School".
- DancehallMag, ["Every Era of Dancehall Explained"](https://www.dancehallmag.com/2026/09/14/style/every-era-of-dancehall-explained-from-early-80s-rub-a-dub-to-2026-trap-dancehall.html): como soa cada fase.
- LargeUp, ["Toppa Top 10: Dancehall Dances of the Decade"](https://www.largeup.com/2011/01/09/toppa-top-10-dancehall-dances-of-the-decade/): os anos 2000 como a década dos dançarinos.

## Fontes dos passos

Cada passo de `steps.js` leva as próprias fontes (elas aparecem na carta do modo Passo). As principais:

- Jamaica Gleaner, ["Six decades later, Bogle's impact on Jamaican culture is unmatched"](http://past.jamaica-gleaner.com/article/entertainment/20240818/six-decades-later-bogles-impact-jamaican-culture-unmatched) (2024): Bogle (1992), Urkle e World Dance (meados dos anos 90, com a música do Beenie Man em 1994).
- Jamaica Observer, ["Bogle at 60: our top 10 favorite Mr Wacky dances"](https://www.jamaicaobserver.com/2024/08/23/bogle-60-top-10-favorite-mr-wacky-dances/) (2024): Jerry Springer (1999).
- Jamaica Gleaner, ["Dancehall queens: the legacy continues"](https://www.pressreader.com/jamaica/jamaica-gleaner/20181112/281998968482355) (2018) e Wikipedia, ["Butterfly dance"](https://en.wikipedia.org/wiki/Butterfly_dance): Butterfly, popularizado em 1992 pela Dancehall Queen Carlene.
- Jamaica Observer, ["Elephant Man, dancehall's bad boy"](https://www.jamaicaobserver.com/2023/09/27/elephant-man-dancehalls-bad-boy-20231018-1901-393539/) (2023): Pon di River, criado por John Hype.
- LargeUp, ["Toppa Top 10: Dancehall Dances of the Decade"](https://www.largeup.com/2011/01/09/toppa-top-10-dancehall-dances-of-the-decade/) (2011): Badman Forward (Ding Dong), Gully Creepa (Ice), Nuh Linga (Ovamarz), Tek Weh Yuhself, Pon di River.
- LargeUp, ["Caribbean's Best Dance Crew?"](https://www.largeup.com/2010/04/30/caribbeans-best-dance-crew/) (2010): Tek Weh Yuhself, da crew Black Blingaz.
- Wikipedia, ["Dutty Wine"](https://en.wikipedia.org/wiki/Dutty_Wine): autoria disputada, febre de 2006.
- LargeUp, [estreia do clipe de "Syvah"](https://www.largeup.com/2013/12/18/largeup-premiere-ding-dong/) (2013): Syvah, e "Bad Man Forward" como single de 2006.
- LargeUp, [clipe de dança de "Likes"](https://www.largeup.com/2017/12/01/chronixx-likes-dance-ravers-clavers/) (2017): Fling Yuh Shoulda (Kool Ravers) e Lebeh Lebeh entre os passos de 2017.
- Jamaica Observer, ["Silent Ravers gets Flairy"](https://www.jamaicaobserver.com/2018/01/08/silent-ravers-gets-flairy/) (2018): Flairy.
- Wikipedia, ["Ding Dong (reggae musician)"](https://en.wikipedia.org/wiki/Ding_Dong_(reggae_musician)) e [Jamaican Music Atlas](https://jamaicamusicatlas.com/entity/dance): Shampoo, Breadfruit, Tatty e Signal di Plane.

Três passos entram com a autoria marcada como "sem registro confiável" ou "disputada" (Tatty, Signal di Plane e Dutty Wine) e o Butterfly como "sem criador único": a era deles é clara, o criador não. Willie Bounce, Wacky Dip, Log On, Skip to My Lou e Nuh Behavior ficaram de fora do quiz, porque cada escola os ensina numa era; eles aparecem na tela de estudo como casos de fronteira.

## Conferir o banco

```sh
npm install                       # só para os testes (Playwright)
node scripts/validar.mjs          # campos, era x ano, ids, contagens, fontes
node scripts/validar.mjs --online # refaz o oEmbed de todos os vídeos -> docs/relatorio-oembed.txt
node scripts/conferir-player.mjs  # toca cada vídeo no player incorporado -> docs/relatorio-player.txt
node scripts/testar.mjs           # rodadas completas em iPhone 390x844 e desktop -> docs/*.png
```

O ano de cada música vem da fonte indicada no campo `fonte` de `songs.js` (Wikipedia, MusicBrainz, imprensa jamaicana ou o canal oficial). O riddim só aparece quando a fonte confirma.

## Publicar no GitHub Pages

1. Crie um repositório e suba a pasta (o `node_modules/` já está no `.gitignore`).
2. No GitHub: Settings → Pages → Source: "Deploy from a branch" → branch `main`, pasta `/ (root)`.
3. Em um ou dois minutos o jogo fica em `https://<usuario>.github.io/<repositorio>/`.

Não há build: `index.html`, `styles.css`, `app.js`, `songs.js`, `steps.js` e `eras.js` são servidos como estão. Precisa de https (ou localhost) para o player do YouTube aceitar a página.

Para rodar em casa: `python3 -m http.server 4173` e abra `http://localhost:4173`.

## Regras do YouTube seguidas

- Só o player oficial incorporado (IFrame API); nada é baixado nem extraído.
- O player fica visível, com pelo menos 200x200 px, e nada é desenhado por cima dele (os avisos do jogo ficam no fluxo da página, nunca flutuando).
- Erros do player (2, 5, 100, 101, 150, 153) trocam a carta por outra da mesma era e avisam.
