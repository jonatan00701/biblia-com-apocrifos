// ===== Listas de livros: nome:capítulos =====
var AT =
  "Gênesis:50,Êxodo:40,Levítico:27,Números:36,Deuteronômio:34,Josué:24,Juízes:21,Rute:4,1Samuel:31,2Samuel:24,1Reis:22,2Reis:25,1Crônicas:29,2Crônicas:36,Esdras:10,Neemias:13,Ester:10,Jó:42,Salmos:150,Provérbios:31,Eclesiastes:12,Cântico dos Cânticos:8,Isaías:66,Jeremias:52,Lamentações:5,Ezequiel:48,Daniel:14,Oseias:14,Joel:4,Amós:9,Obadias:1,Jonas:4,Miqueias:7,Naum:3,Habacuque:3,Sofonias:3,Ageu:2,Zacarias:14,Malaquias:3";
var NT =
  "Mateus:28,Marcos:16,Lucas:24,João:21,Atos:28,Romanos:16,1Coríntios:16,2Coríntios:13,Gálatas:6,Efésios:6,Filipenses:4,Colossenses:4,1Tessalonicenses:5,2Tessalonicenses:3,1Timóteo:6,2Timóteo:4,Tito:3,Filemom:1,Hebreus:13,Tiago:5,1Pedro:5,2Pedro:3,1João:5,2João:1,3João:1,Judas:1,Apocalipse:22";
var AP =
  "Tobias:14,Judite:16,1 Macabeus:16,2 Macabeus:15,Sabedoria:19,Eclesiástico:51,Baruc:6,Apocalipse de Paulo:1,Evangelho de Nicodemos:1,Evangelho de Pedro:14,1 Enoque:108,2 Enoque:68,Protoevangelho de Tiago:25,3 Enoque:54,1 Esdras:9,2 Esdras:16,Evangelho de Judas:1,Apocalipse de Pedro:1,Epístola aos Laodicenses:1,Barnabé:21,Epístolas de Santo Inácio de Antioquia:91,Evangelho Apócrifo de João:1,Evangelho dos Hebreus:15,Evangelho de Filipe:1,Evangelho de Maria Madalena:1,Evangelho de Tomé:1,Evangelho Valentino:63,Oração de Azarias:1,1 Clemente:65,2 Clemente:20";

// Separa o nome do livro do número de capítulos
function parse(s) {
  return s.split(",").map(function (x) {
    var p = x.split(":");
    return { n: p[0], c: +p[1] };
  });
}

// Cada grupo "g" guarda a pasta "p" onde ficam as páginas dos livros "l"
var biblia = [
  { g: "Antigo Testamento", p: "antigo-testamento", l: parse(AT) },
  { g: "Novo Testamento", p: "novo-testamento", l: parse(NT) },
];

var apocrifos = [{ g: "Apócrifos", p: "apocrifos", l: parse(AP) }];

// Completo é só as duas listas juntas, sem repetir o parse
var completo = biblia.concat(apocrifos);

// ===== Estado da tela =====
var S = { v: "home", b: null, p: null, prev: "home" },
  m = document.getElementById("m");

// Qual lista mostrar em cada aba
function listaAtual() {
  if (S.v == "ap") return apocrifos;
  if (S.v == "all") return completo;
  return biblia;
}

function render() {
  var h = "";
  document.querySelectorAll("nav button").forEach(function (b) {
    b.className = b.dataset.v == (S.v == "chap" ? S.prev : S.v) ? "on" : "";
  });

  if (S.v == "home") {
    h =
      '<h1>Bom dia</h1><div class="card"><div class="mu">Versículo do Dia · 1 Enoque 1:12</div><p class="verse">Eis que Ele vem com dezenas de milhares dos Seus santos para executar julgamento sobre os pecadores…</p><button class="book" style="border:0" onclick="go(\'ap\')">Ler no app <b>→</b></button></div><div class="card"><b>Apócrifos adicionados</b><p class="mu">Use as abas: Bíblia (66 livros), Apócrifos (30 livros) ou Completo, com tudo em ordem de leitura: Antigo Testamento, Novo Testamento e Apócrifos.</p></div>';
  } else if (S.v == "books" || S.v == "ap" || S.v == "all") {
    h = "<h1>" + { ap: "Apócrifos", all: "Bíblia completa", books: "Bíblia" }[S.v] + "</h1>";
    var n = 0;
    listaAtual().forEach(function (g, gi) {
      h += '<div class="sec">' + g.g + "</div>";
      g.l.forEach(function (b, bi) {
        h +=
          '<button class="book" onclick="pick(' +
          gi +
          "," +
          bi +
          ')"><span>' +
          (S.v == "all" ? "<small>" + ++n + "&nbsp;&nbsp;</small>" : "") +
          "<b>" +
          b.n +
          "</b></span><small>" +
          b.c +
          " cap.</small></button>";
      });
    });
  } else if (S.v == "chap") {
    h =
      '<div class="top"><button onclick="go(S.prev)">← Livros</button></div><h1>' +
      S.b.n +
      '</h1><div class="chs">';
    for (var i = 1; i <= S.b.c; i++)
      h += '<button onclick="open_(' + i + ')">' + i + "</button>";
    h += "</div>";
  }

  m.innerHTML = h;
  m.scrollTop = 0;
}

function go(v) {
  S.v = v;
  render();
}

function pick(g, b) {
  var grupo = listaAtual()[g];
  S.b = grupo.l[b];
  S.p = grupo.p;
  S.prev = S.v;
  S.v = "chap";
  render();
}

// Nome do livro -> nome do arquivo (ex.: "1Samuel" -> "1-samuel.html")
var FIX = { Obadias: "abdias" };
function slug_(s) {
  s = FIX[s] || s;
  s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  s = s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return s.replace(/^(\d)(?=[a-z])/, "$1-");
}

// Estes 7 estão na lista AP, mas os arquivos ainda estão na pasta antigo-testamento.
// Se um dia você mover os arquivos para a pasta apocrifos, pode apagar esta lista.
var PASTA_FIX = {
  Tobias: "antigo-testamento",
  Judite: "antigo-testamento",
  "1 Macabeus": "antigo-testamento",
  "2 Macabeus": "antigo-testamento",
  Sabedoria: "antigo-testamento",
  "Eclesiástico": "antigo-testamento",
  Baruc: "antigo-testamento",
};

function open_(c) {
  // Um livro = uma página; o capítulo é só uma âncora (#capitulo-N) dentro dela.
  var pasta = PASTA_FIX[S.b.n] || S.p;
  window.location.href = pasta + "/" + slug_(S.b.n) + ".html#capitulo-" + c;
}

document.querySelectorAll("nav button").forEach(function (b) {
  b.onclick = function () {
    go(b.dataset.v);
  };
});

render();
