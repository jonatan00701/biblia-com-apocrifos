// Sequência de leitura de cada aba: pasta/arquivo:capítulos
var sequenciaDeLeitura = {
  biblia: ["antigo-testamento/genesis:50","antigo-testamento/exodo:40","antigo-testamento/levitico:27","antigo-testamento/numeros:36","antigo-testamento/deuteronomio:34","antigo-testamento/josue:24","antigo-testamento/juizes:21","antigo-testamento/rute:4","antigo-testamento/1-samuel:31","antigo-testamento/2-samuel:24","antigo-testamento/1-reis:22","antigo-testamento/2-reis:25","antigo-testamento/1-cronicas:29","antigo-testamento/2-cronicas:36","antigo-testamento/esdras:10","antigo-testamento/neemias:13","antigo-testamento/ester:10","antigo-testamento/jo:42","antigo-testamento/salmos:150","antigo-testamento/proverbios:31","antigo-testamento/eclesiastes:12","antigo-testamento/cantico-dos-canticos:8","antigo-testamento/isaias:66","antigo-testamento/jeremias:52","antigo-testamento/lamentacoes:5","antigo-testamento/ezequiel:48","antigo-testamento/daniel:14","antigo-testamento/oseias:14","antigo-testamento/joel:4","antigo-testamento/amos:9","antigo-testamento/obadias:1","antigo-testamento/jonas:4","antigo-testamento/miqueias:7","antigo-testamento/naum:3","antigo-testamento/habacuque:3","antigo-testamento/sofonias:3","antigo-testamento/ageu:2","antigo-testamento/zacarias:14","antigo-testamento/malaquias:3","novo-testamento/mateus:28","novo-testamento/marcos:16","novo-testamento/lucas:24","novo-testamento/joao:21","novo-testamento/atos:28","novo-testamento/romanos:16","novo-testamento/1-corintios:16","novo-testamento/2-corintios:13","novo-testamento/galatas:6","novo-testamento/efesios:6","novo-testamento/filipenses:4","novo-testamento/colossenses:4","novo-testamento/1-tessalonicenses:5","novo-testamento/2-tessalonicenses:3","novo-testamento/1-timoteo:6","novo-testamento/2-timoteo:4","novo-testamento/tito:3","novo-testamento/filemom:1","novo-testamento/hebreus:13","novo-testamento/tiago:5","novo-testamento/1-pedro:5","novo-testamento/2-pedro:3","novo-testamento/1-joao:5","novo-testamento/2-joao:1","novo-testamento/3-joao:1","novo-testamento/judas:1","novo-testamento/apocalipse:22"],
  apocrifos: ["apocrifos/tobias:14","apocrifos/judite:16","apocrifos/1-macabeus:16","apocrifos/2-macabeus:15","apocrifos/sabedoria:19","apocrifos/eclesiastico:51","apocrifos/baruc:6","apocrifos/apocalipse-de-paulo:1","apocrifos/evangelho-de-nicodemos:1","apocrifos/evangelho-de-pedro:14","apocrifos/1-enoque:108","apocrifos/2-enoque:68","apocrifos/protoevangelho-de-tiago:25","apocrifos/3-enoque:54","apocrifos/1-esdras:9","apocrifos/2-esdras:16","apocrifos/evangelho-de-judas:1","apocrifos/apocalipse-de-pedro:1","apocrifos/epistola-aos-laodicenses:1","apocrifos/barnabe:21","apocrifos/epistolas-de-santo-inacio-de-antioquia:91","apocrifos/evangelho-apocrifo-de-joao:1","apocrifos/evangelho-dos-hebreus:15","apocrifos/evangelho-de-filipe:1","apocrifos/evangelho-de-maria-madalena:1","apocrifos/evangelho-de-tome:1","apocrifos/evangelho-valentino:63","apocrifos/oracao-de-azarias:1","apocrifos/1-clemente:65","apocrifos/2-clemente:20"],
  completo: ["antigo-testamento/genesis:50","antigo-testamento/exodo:40","antigo-testamento/levitico:27","antigo-testamento/numeros:36","antigo-testamento/deuteronomio:34","antigo-testamento/josue:24","antigo-testamento/juizes:21","antigo-testamento/rute:4","antigo-testamento/1-samuel:31","antigo-testamento/2-samuel:24","antigo-testamento/1-reis:22","antigo-testamento/2-reis:25","antigo-testamento/1-cronicas:29","antigo-testamento/2-cronicas:36","antigo-testamento/esdras:10","antigo-testamento/neemias:13","antigo-testamento/ester:10","antigo-testamento/jo:42","antigo-testamento/salmos:150","antigo-testamento/proverbios:31","antigo-testamento/eclesiastes:12","antigo-testamento/cantico-dos-canticos:8","antigo-testamento/isaias:66","antigo-testamento/jeremias:52","antigo-testamento/lamentacoes:5","antigo-testamento/ezequiel:48","antigo-testamento/daniel:14","antigo-testamento/oseias:14","antigo-testamento/joel:4","antigo-testamento/amos:9","antigo-testamento/obadias:1","antigo-testamento/jonas:4","antigo-testamento/miqueias:7","antigo-testamento/naum:3","antigo-testamento/habacuque:3","antigo-testamento/sofonias:3","antigo-testamento/ageu:2","antigo-testamento/zacarias:14","antigo-testamento/malaquias:3","novo-testamento/mateus:28","novo-testamento/marcos:16","novo-testamento/lucas:24","novo-testamento/joao:21","novo-testamento/atos:28","novo-testamento/romanos:16","novo-testamento/1-corintios:16","novo-testamento/2-corintios:13","novo-testamento/galatas:6","novo-testamento/efesios:6","novo-testamento/filipenses:4","novo-testamento/colossenses:4","novo-testamento/1-tessalonicenses:5","novo-testamento/2-tessalonicenses:3","novo-testamento/1-timoteo:6","novo-testamento/2-timoteo:4","novo-testamento/tito:3","novo-testamento/filemom:1","novo-testamento/hebreus:13","novo-testamento/tiago:5","novo-testamento/1-pedro:5","novo-testamento/2-pedro:3","novo-testamento/1-joao:5","novo-testamento/2-joao:1","novo-testamento/3-joao:1","novo-testamento/judas:1","novo-testamento/apocalipse:22","apocrifos/tobias:14","apocrifos/judite:16","apocrifos/1-macabeus:16","apocrifos/2-macabeus:15","apocrifos/sabedoria:19","apocrifos/eclesiastico:51","apocrifos/baruc:6","apocrifos/apocalipse-de-paulo:1","apocrifos/evangelho-de-nicodemos:1","apocrifos/evangelho-de-pedro:14","apocrifos/1-enoque:108","apocrifos/2-enoque:68","apocrifos/protoevangelho-de-tiago:25","apocrifos/3-enoque:54","apocrifos/1-esdras:9","apocrifos/2-esdras:16","apocrifos/evangelho-de-judas:1","apocrifos/apocalipse-de-pedro:1","apocrifos/epistola-aos-laodicenses:1","apocrifos/barnabe:21","apocrifos/epistolas-de-santo-inacio-de-antioquia:91","apocrifos/evangelho-apocrifo-de-joao:1","apocrifos/evangelho-dos-hebreus:15","apocrifos/evangelho-de-filipe:1","apocrifos/evangelho-de-maria-madalena:1","apocrifos/evangelho-de-tome:1","apocrifos/evangelho-valentino:63","apocrifos/oracao-de-azarias:1","apocrifos/1-clemente:65","apocrifos/2-clemente:20"],
};

// Mostra só o capítulo do endereço (#capitulo-3) e esconde os outros.
// Sem capítulo no endereço, mostra o livro inteiro, com o menu de capítulos.
// Também monta a barra de baixo: capítulo anterior, nome e próximo.
function mostrarCapitulo() {
  var identificadorDoCapitulo = location.hash.slice(1);
  var secoesDosCapitulos = document.querySelectorAll("main section");
  var cabecalhoDoLivro = document.querySelector("header");
  var menuDeCapitulos = document.querySelector("nav.capitulos");
  var secaoAtual = null;
  secoesDosCapitulos.forEach(function (secao) {
    if (secao.id == identificadorDoCapitulo) secaoAtual = secao;
  });
  // Sem capítulo válido no endereço, mostra o livro inteiro
  // em vez de esconder tudo e deixar a página em branco.
  if (!secaoAtual) {
    secoesDosCapitulos.forEach(function (secao) {
      secao.classList.remove("oculto");
    });
    cabecalhoDoLivro.classList.remove("oculto");
    menuDeCapitulos.classList.remove("oculto");
    desenharBarraDoCapitulo(null);
    return;
  }
  // Lendo um capítulo, o cabeçalho e o menu de capítulos saem da frente:
  // avançar ou retroceder vai direto ao texto do capítulo.
  secoesDosCapitulos.forEach(function (secao) {
    secao.classList.toggle("oculto", secao != secaoAtual);
  });
  cabecalhoDoLivro.classList.add("oculto");
  menuDeCapitulos.classList.add("oculto");
  window.scrollTo(0, 0);
  desenharBarraDoCapitulo(secaoAtual);
}

function desenharBarraDoCapitulo(secaoAtual) {
  var barraAntiga = document.querySelector(".barra-do-capitulo");
  if (barraAntiga) barraAntiga.remove();
  if (!secaoAtual) return;

  var secoes = Array.from(document.querySelectorAll("main section"));
  var posicaoAtual = secoes.indexOf(secaoAtual);
  var secaoAnterior = secoes[posicaoAtual - 1];
  var secaoProxima = secoes[posicaoAtual + 1];
  var nomeDoLivro = document.querySelector("header h1").textContent;
  var numeroDoCapitulo = secaoAtual.querySelector(".numero-do-capitulo").textContent;

  // Acabou o livro, a leitura continua no livro seguinte da aba;
  // só some a seta no primeiro e no último livro da sequência.
  var enderecoAnterior = secaoAnterior
    ? "#" + secaoAnterior.id
    : enderecoDoLivroVizinho(-1);
  var enderecoProximo = secaoProxima
    ? "#" + secaoProxima.id
    : enderecoDoLivroVizinho(1);

  var barra = document.createElement("div");
  barra.className = "barra-do-capitulo";
  barra.innerHTML =
    '<a class="' + (enderecoAnterior ? "" : "escondido") + '" href="' +
    (enderecoAnterior || "") + '">‹</a>' +
    "<a class=\"nome-do-livro-na-barra\" href=\"../index.html#" + abaDeOrigem() + "\">" + nomeDoLivro + " " + numeroDoCapitulo + "</a>" +
    '<a class="' + (enderecoProximo ? "" : "escondido") + '" href="' +
    (enderecoProximo || "") + '">›</a>';
  document.body.appendChild(barra);
}

window.addEventListener("hashchange", mostrarCapitulo);
mostrarCapitulo();

// A aba de onde o livro foi aberto vem no endereço (?aba=biblia).
function abaDeOrigem() {
  var aba = new URLSearchParams(location.search).get("aba");
  return ["biblia", "apocrifos", "completo"].indexOf(aba) != -1 ? aba : "inicio";
}

// Endereço do primeiro capítulo do próximo livro da aba (direcao 1)
// ou do último capítulo do livro anterior (direcao -1).
// Devolve vazio quando não há livro vizinho na sequência.
function enderecoDoLivroVizinho(direcao) {
  var aba = abaDeOrigem();
  var sequencia = sequenciaDeLeitura[aba] || sequenciaDeLeitura.completo;
  var caminhoAtual = location.pathname.split("/").slice(-2).join("/").replace(".html", "");
  var posicaoDoLivro = -1;
  sequencia.forEach(function (item, indice) {
    if (item.split(":")[0] == caminhoAtual) posicaoDoLivro = indice;
  });
  var vizinho = sequencia[posicaoDoLivro + direcao];
  if (!vizinho) return "";
  var partes = vizinho.split(":");
  var capituloDoVizinho = direcao == 1 ? 1 : partes[1];
  return "../" + partes[0] + ".html?aba=" + aba + "#capitulo-" + capituloDoVizinho;
}
