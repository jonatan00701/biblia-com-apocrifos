// ===== Listas de livros: nome:capítulos =====
var textoAntigoTestamento =
  "Gênesis:50,Êxodo:40,Levítico:27,Números:36,Deuteronômio:34,Josué:24,Juízes:21,Rute:4,1Samuel:31,2Samuel:24,1Reis:22,2Reis:25,1Crônicas:29,2Crônicas:36,Esdras:10,Neemias:13,Ester:10,Jó:42,Salmos:150,Provérbios:31,Eclesiastes:12,Cântico dos Cânticos:8,Isaías:66,Jeremias:52,Lamentações:5,Ezequiel:48,Daniel:14,Oseias:14,Joel:4,Amós:9,Obadias:1,Jonas:4,Miqueias:7,Naum:3,Habacuque:3,Sofonias:3,Ageu:2,Zacarias:14,Malaquias:3";
var textoNovoTestamento =
  "Mateus:28,Marcos:16,Lucas:24,João:21,Atos:28,Romanos:16,1Coríntios:16,2Coríntios:13,Gálatas:6,Efésios:6,Filipenses:4,Colossenses:4,1Tessalonicenses:5,2Tessalonicenses:3,1Timóteo:6,2Timóteo:4,Tito:3,Filemom:1,Hebreus:13,Tiago:5,1Pedro:5,2Pedro:3,1João:5,2João:1,3João:1,Judas:1,Apocalipse:22";
var textoApocrifos =
  "Tobias:14,Judite:16,1 Macabeus:16,2 Macabeus:15,Sabedoria:19,Eclesiástico:51,Baruc:6,Apocalipse de Paulo:1,Evangelho de Nicodemos:1,Evangelho de Pedro:14,1 Enoque:108,2 Enoque:68,Protoevangelho de Tiago:25,3 Enoque:54,1 Esdras:9,2 Esdras:16,Evangelho de Judas:1,Apocalipse de Pedro:1,Epístola aos Laodicenses:1,Barnabé:21,Epístolas de Santo Inácio de Antioquia:91,Evangelho Apócrifo de João:1,Evangelho dos Hebreus:15,Evangelho de Filipe:1,Evangelho de Maria Madalena:1,Evangelho de Tomé:1,Evangelho Valentino:63,Oração de Azarias:1,1 Clemente:65,2 Clemente:20";

// Separa o nome do livro do número de capítulos
// Ex.: "Gênesis:50" vira nome "Gênesis" e 50 capítulos
function separarNomeECapitulos(texto) {
  return texto.split(",").map(function (item) {
    var partes = item.split(":");
    return { nome: partes[0], capitulos: +partes[1] };
  });
}

// Cada grupo guarda o nome que aparece na tela, a pasta das páginas e os livros
var biblia = [
  {
    nomeDoGrupo: "Antigo Testamento",
    pasta: "antigo-testamento",
    livros: separarNomeECapitulos(textoAntigoTestamento),
  },
  {
    nomeDoGrupo: "Novo Testamento",
    pasta: "novo-testamento",
    livros: separarNomeECapitulos(textoNovoTestamento),
  },
];

var apocrifos = [
  {
    nomeDoGrupo: "Apócrifos",
    pasta: "apocrifos",
    livros: separarNomeECapitulos(textoApocrifos),
  },
];

// Completo é só as duas listas juntas
var completo = biblia.concat(apocrifos);

// Versículos que podem aparecer na tela inicial, um por dia
var versiculosDoDia = [
  { referencia: "Romanos 5:8", texto: "Pois bem, a prova de que Deus nos ama é que Cristo morreu por nós, quando éramos ainda pecadores." },
  { referencia: "Tiago 1:5", texto: "Se a alguém de vós falta sabedoria, peça-a a Deus, que a concede generosamente a todos, sem impor condições; e ela lhe será dada." },
  { referencia: "Rute 1:16", texto: "Rute, porém, disse: “Não insistas comigo para eu te abandonar e deixar a tua companhia. Para onde fores, eu irei, e onde quer que passes a noite, pernoitarei contigo. O teu povo é o meu povo, o teu Deus é o meu Deus," },
  { referencia: "Jeremias 29:11", texto: "Sei muito bem do projeto que tenho em relação a vós – oráculo do SENHOR! É um projeto de felicidade, não de sofrimento: dar vos um futuro, uma esperança!" },
  { referencia: "1 Coríntios 10:13", texto: "Não tendes sido provados além do que é humanamente suportável. Deus é Fiel e não permitirá que sejais provados acima de vossas forças. Pelo contrário, junto com a provação ele providenciará o bom êxito, para que possais suportá-la. Não pactuar com a idolatria" },
  { referencia: "João 8:32", texto: "E conhecereis a verdade, e a verdade vos libertará." },
  { referencia: "Isaías 41:10", texto: "Não tenhas medo, que eu estou contigo. Não te assustes, que sou o teu Deus. Eu te dou coragem, sim, eu te ajudo. Sim, eu te seguro com minha mão vitoriosa." },
  { referencia: "Apocalipse 22:13", texto: "Eu sou o Alfa e o Ômega, o Primeiro e o Último, o Começo e o Fim." },
  { referencia: "Hebreus 13:5", texto: "Que vossa conduta não seja inspirada pelo amor ao dinheiro. Contentai-vos com o que tendes, porque ele próprio disse: “Eu nunca te deixarei, jamais te abandonarei”." },
  { referencia: "Salmos 23:1", texto: "O SENHOR é o meu Pastor; de nada terei falta." },
  { referencia: "Sofonias 3:17", texto: "O Senhor teu Deus está a teu lado como valente libertador! Por tua causa ele está contente e alegre, apaixonado de amor por ti, por tua causa está saltando de alegria," },
  { referencia: "Eclesiastes 3:1", texto: "Para tudo há uma ocasião certa; há um tempo certo para cada propósito debaixo do céu:" },
  { referencia: "Atos 16:31", texto: "Paulo e Silas responderam: “Crê no Senhor Jesus, e serás salvo, como também todos os de tua casa”." },
  { referencia: "João 3:16", texto: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna." },
  { referencia: "Provérbios 16:3", texto: "Revela ao Senhor tuas tarefas, e teus projetos se realizarão." },
  { referencia: "Isaías 53:5", texto: "Mas estava sendo traspassado por causa de nossas rebeldias, estava sendo esmagado por nossos pecados. O castigo que teríamos de pagar caiu sobre ele, com os seus ferimentos veio a cura para nós." },
  { referencia: "Filipenses 4:6", texto: "Não vos preocupeis com coisa alguma, mas, em toda ocasião, apresentai a Deus os vossos pedidos, em orações e súplicas, acompanhadas de ação de graças." },
  { referencia: "Romanos 8:28", texto: "Sabemos que tudo contribui para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu desígnio." },
  { referencia: "Mateus 11:28", texto: "Venham a mim, todos vocês que estão cansados de tentarem obedecer ao grande número de leis que seus líderes religiosos dizem para vocês obedecerem. [MET] Eu farei com que vocês possam deixar de tentar obedecer todas essas leis." },
  { referencia: "Eclesiastes 12:13", texto: "Agora que já se ouviu tudo, aqui está a conclusão: Tema a Deus e obedeça aos seus mandamentos, . porque isso é o essencial para o homem" },
  { referencia: "Mateus 6:33", texto: "Pelo contrário, preocupem-se primeiro com deixar que Ele dirija completamente sua vida, e procurem agir de maneira justa. Como resultado, todas as coisas que precisam serão dadas a vocês {Deus lhes dará todas as coisas que precisam}." },
  { referencia: "Salmos 121:1", texto: "Levanto os meus olhos para os montes e pergunto: De onde me vem o socorro?" },
  { referencia: "Lamentações 3:22", texto: "Há bondade no Senhor, sem fim, misericórdia que não acaba!" },
  { referencia: "Atos 1:8", texto: "Mas recebereis o poder do Espírito Santo que virá sobre vós, para serdes minhas testemunhas em Jerusalém, por toda a Judéia e Samaria, e até os confins da terra”." },
  { referencia: "Efésios 6:10", texto: "Enfim, fortalecei-vos no Senhor, no poder de sua força;" },
  { referencia: "Tobias 4:15", texto: "Assim, o que não gostas, não o faças a ninguém. Não bebas vinho até embriagar-te, e a embriaguez não te acompanhe em teu caminho." },
  { referencia: "Marcos 10:27", texto: "Olhando bem para eles, Jesus lhes disse: “ Para os homens isso é impossível, mas não para Deus. Para Deus tudo é possível!”" },
  { referencia: "Jeremias 33:3", texto: "Clama por mim, que eu te ouvirei e te mostrarei coisas grandiosas e sublimes, que tu não conheces." },
  { referencia: "1 Pedro 5:7", texto: "Lançai sobre ele toda a vossa preocupação, pois ele é quem cuida de vós." },
  { referencia: "Deuteronômio 31:8", texto: "O próprio Senhor, que é teu guia, marchará à tua frente, estará contigo e não te deixará nem te abandonará. Por isso não deverás temer nem te acovardar”. A leitura periódica da Lei" },
  { referencia: "1 João 1:9", texto: "Se reconhecemos nossos pecados, então Deus se mostra fiel e justo, para nos perdoar os pecados e nos purificar de toda injustiça." },
  { referencia: "Isaías 40:31", texto: "mas os que esperam no SENHOR, renovam suas forças, criam asas como águia, correm e não se afadigam, andam, andam e nunca se cansam. Deus convoca Ciro, rei da Pérsia" },
  { referencia: "Filipenses 4:13", texto: "Tudo posso naquele que me dá força." },
  { referencia: "Salmos 46:1", texto: "Deus é o nosso refúgio e a nossa fortaleza, auxílio sempre presente na adversidade." },
  { referencia: "Gênesis 1:1", texto: "No princípio, Deus criou o céu e a terra." },
  { referencia: "Sabedoria 1:1", texto: "Amai a justiça, vós que governais a terra; pensai corretamente sobre o Senhor e com integridade de coração procurai-o." },
  { referencia: "Habacuque 3:19", texto: "O Senhor Deus é minha força, ele me dá pés ligeiros como os da gazela e me faz caminhar nas alturas. [Ao diretor do coro: com cítaras.]" },
  { referencia: "1 Coríntios 13:4", texto: "O amor é paciente, é benfazejo; não é invejoso, não é presunçoso nem se incha de orgulho;" },
  { referencia: "Daniel 3:17", texto: "Existe o nosso Deus a quem cultuamos ele nos pode livrar da fornalha acesa, salvando-nos da tua mão." },
  { referencia: "Hebreus 11:1", texto: "A fé é a certeza daquilo que ainda se espera, a demonstração de realidades que não se vêem." },
  { referencia: "Salmos 19:1", texto: "Os céus declaram a glória de Deus; o firmamento proclama a obra das suas mãos." },
  { referencia: "Lucas 15:7", texto: "Eu vos digo: assim haverá no céu alegria por um só pecador que se converte, mais do que por noventa e nove justos que não precisam de conversão." },
  { referencia: "Efésios 2:8", texto: "É pela graça que fostes salvos, mediante a fé. E isso não vem de vós: é dom de Deus!" },
  { referencia: "João 1:1", texto: "NO princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus." },
  { referencia: "Mateus 28:20", texto: "Ensinem-nas a obedecerem a tudo quanto estou mandando vocês. Lembrem-se de que estarei com vocês para sempre, até o final desta era”. Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Bold Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Font: Italic Indent: First line:" },
  { referencia: "Apocalipse 21:4", texto: "Ele enxugará toda lágrima dos seus olhos. A morte não existirá mais, e não haverá mais luto, nem grito, nem dor, porque as coisas anteriores passaram”." },
  { referencia: "Salmos 90:12", texto: "Ensina-nos a contar os nossos dias para que o nosso coração alcance sabedoria." },
  { referencia: "Colossenses 3:23", texto: "Tudo que fizerdes, fazei-o de coração, como para o Senhor e não para seres humanos," },
  { referencia: "Gênesis 28:15", texto: "Estou contigo e te guardarei aonde quer que vás, e te reconduzirei a esta terra. Nunca te abandonarei até cumprir o que te prometi”." },
  { referencia: "Êxodo 14:14", texto: "O Senhor combaterá por vós; e vós, ficai tranqüilos" },
  { referencia: "Miqueias 6:8", texto: "Já te foi indicado, ó homem, o que é bom, o que o Senhor exige de ti. É só praticar o direito, amar a misericórdia e caminhar humildemente com teu Deus. Castigo de Jerusalém pela injustiça social" },
  { referencia: "João 14:6", texto: "Disse-lhe Jesus: Eu sou o caminho, e a verdade e a vida; ninguém vem ao Pai, senão por mim." },
  { referencia: "Deuteronômio 6:5", texto: "Amarás o Senhor teu Deus com todo o teu coração, com toda a tua alma e com todas as tuas forças." },
  { referencia: "Lucas 1:37", texto: "pois para Deus nada é impossível”." },
  { referencia: "1 João 4:8", texto: "Quem não ama, não chegou a conhecer a Deus, pois Deus é amor." },
  { referencia: "Romanos 12:2", texto: "Não vos conformeis com este mundo, mas transformai-vos, renovando vossa maneira de pensar e julgar, para que possais distinguir o que é da vontade de Deus, a saber, o que é bom, o que lhe agrada, o que é perfeito." },
  { referencia: "Josué 1:9", texto: "Não te ordenei que sejas forte e corajoso? Não tenhas medo, não te acovardes, pois o Senhor, teu Deus, estará contigo por onde quer que vás”. Preparativos para a travessia do rio Jordão" },
  { referencia: "Eclesiástico 2:1", texto: "Filho, se te apresentas para servir a Deus, permanece na justiça e no temor e prepara tua alma para a provação." },
  { referencia: "1 Samuel 16:7", texto: "Mas o Senhor disse-lhe: “Não te impressiones com a sua aparência, nem com a sua grande estatura; não é este que eu quero. . Meu olhar não é o dos homens: o homem vê a aparência, o Senhor vê o coração”." },
  { referencia: "Evangelho de Tomé 1:1", texto: "E ele disse: \"Quem quer que descubra a interpretação destas sentenças não provará a morte\"." },
  { referencia: "Provérbios 3:5", texto: "Confia no Senhor de todo o teu coração e não te apóies na tua própria prudência:" },
  { referencia: "Provérbios 18:10", texto: "Torre fortificada é o nome do Senhor: a ela acorre o justo e fica seguro." },
  { referencia: "Gálatas 5:22", texto: "O fruto do Espírito, porém, é: amor, alegria, paz, paciência, amabilidade, bondade, lealdade," },
  { referencia: "Êxodo 20:12", texto: "Honra teu pai e tua mãe, para que vivas longos anos na terra que o Senhor teu Deus te dará." },
  { referencia: "Salmos 51:10", texto: "Cria em mim um coração puro, ó Deus, e renova dentro de mim um espírito estável." },
];

// Escolhe o versículo pela data: muda à meia-noite, igual para todo mundo
function versiculoDeHoje() {
  var hoje = new Date();
  var numeroDoDia = Math.floor(Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) / 86400000);
  return versiculosDoDia[numeroDoDia % versiculosDoDia.length];
}

// ===== Estado da tela =====
// tela: "inicio", "biblia", "apocrifos", "completo", "tema"
//       ou "capitulos" (capítulos do livro escolhido)
var estado = {
  tela: "inicio",
  livroEscolhido: null,
  pastaDoLivroEscolhido: null,
  telaAnterior: "inicio",
  temaEscolhido: null,
  busca: "",
};
var elementoPrincipal = document.getElementById("principal");

// Capítulos que não existem no texto (o Evangelho Valentino pula do 20 para o 28)
var capitulosInexistentes = { "Evangelho Valentino": [21, 22, 23, 24, 25, 26, 27] };

// Qual lista mostrar em cada aba
function listaAtual() {
  if (estado.tela == "apocrifos") return apocrifos;
  if (estado.tela == "completo") return completo;
  return biblia;
}

// Tira acentos e deixa minúsculo, para a busca achar "genesis" e "Gênesis"
function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// ===== Continuar lendo =====
// Guarda o último capítulo aberto neste aparelho (só aqui, sem conta).
function guardarUltimaLeitura(livro, pasta, capitulo, aba) {
  try {
    localStorage.setItem(
      "biblia-ultima-leitura",
      JSON.stringify({ livro: livro, pasta: pasta, capitulo: capitulo, aba: aba })
    );
  } catch (erro) {}
}
function ultimaLeitura() {
  try {
    return JSON.parse(localStorage.getItem("biblia-ultima-leitura"));
  } catch (erro) {
    return null;
  }
}
function continuarLendo() {
  var ultima = ultimaLeitura();
  if (!ultima) return;
  window.location.href =
    ultima.pasta + "/" + nomeDoArquivo(ultima.livro) +
    ".html?aba=" + (ultima.aba || "completo") + "#capitulo-" + ultima.capitulo;
}

// ===== Temas =====
// Cada tema procura palavras nos versículos já cadastrados acima;
// nenhum texto é criado ou alterado aqui, só encontrado.
var temas = [
  { nome: "Amor", palavras: ["amor", "ama", "amou"] },
  { nome: "Fé", palavras: ["fé", "crê", "creia"] },
  { nome: "Esperança", palavras: ["esperança", "esperam", "futuro"] },
  { nome: "Força", palavras: ["força", "fortaleza", "corajoso", "coragem"] },
  { nome: "Sabedoria", palavras: ["sabedoria", "justiça", "prudência"] },
  { nome: "Paz", palavras: ["paz", "tranqüilos", "descanso", "cansados"] },
];
function abrirTema(indiceDoTema) {
  estado.temaEscolhido = temas[indiceDoTema];
  estado.tela = "tema";
  desenharTela();
}
function versiculosDoTema(tema) {
  return versiculosDoDia.filter(function (versiculo) {
    var texto = normalizar(versiculo.texto);
    return tema.palavras.some(function (palavra) {
      return texto.indexOf(normalizar(palavra)) != -1;
    });
  });
}

function cartaoDoVersiculo(versiculo, rotulo, comBotaoDoApp) {
  var botaoDoApp = comBotaoDoApp
    ? '<button class="botao-ler-no-app" onclick="instalarAplicativo()">Ler no app <b>→</b></button>'
    : "";
  return (
    '<article class="cartao cartao-versiculo"><div class="versiculo-cabecalho">' +
    '<div class="texto-apagado">' + rotulo + " · " + versiculo.referencia + "</div>" +
    botaoDoApp +
    '</div><p class="versiculo">' + versiculo.texto + "</p></article>"
  );
}

// Setinha do hero (celular e computador): recolhe/expande como bloco do VS Code
function alternarHero(botao) {
  var hero = document.getElementById("hero-saudacao");
  if (!hero) return;
  var recolhido = hero.classList.toggle("recolhido");
  // A setinha é um SVG que gira pelo CSS conforme o hero abre/fecha
  botao.setAttribute("aria-expanded", recolhido ? "false" : "true");
}

function desenharTela() {
  var htmlDaTela = "";

  // Marca a aba atual nas barras de cima e de baixo
  document.querySelectorAll("[data-tela]").forEach(function (botaoDaAba) {
    var telaDaAba =
      estado.tela == "capitulos" || estado.tela == "tema"
        ? estado.telaAnterior
        : estado.tela;
    botaoDaAba.classList.toggle("ativa", botaoDaAba.dataset.tela == telaDaAba);
  });

  if (estado.tela == "inicio") {
    var versiculo = versiculoDeHoje();
    var hora = new Date().getHours();
    var saudacao = hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";
    var ultima = ultimaLeitura();

    htmlDaTela =
      '<section class="hero recolhido" id="hero-saudacao"><p class="hero-rotulo">96 livros · 1.900 capítulos</p>' +
      '<div class="hero-titulo"><h1>' + saudacao + "</h1>" +
      '<button class="hero-setinha" type="button" onclick="alternarHero(this)" aria-expanded="false" aria-label="Expandir ou recolher">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg></button></div>' +
      '<div class="hero-corpo"><p class="hero-texto">Leia a Bíblia com os livros apócrifos, capítulo a capítulo, no celular ou no computador.</p>' +
      '<label class="busca"><span aria-hidden="true">⌕</span><input id="campo-busca" type="search" placeholder="Buscar um livro…" value="' +
      estado.busca.replace(/"/g, "&quot;") +
      '" oninput="buscarLivro(this.value)"></label>' +
      '<div id="resultado-busca">' + resultadoDaBusca() + "</div></div></section>";

    // Continuar lendo (ou começar, para quem chega agora)
    if (ultima) {
      htmlDaTela +=
        '<section class="cartao continuar"><div><div class="texto-apagado">Continuar lendo</div><b>' +
        ultima.livro + " " + ultima.capitulo +
        '</b></div><button class="botao-destaque" onclick="continuarLendo()">Continuar →</button></section>';
    } else {
      htmlDaTela +=
        '<section class="cartao continuar"><div><div class="texto-apagado">Comece por aqui</div><b>Gênesis 1</b></div>' +
        '<button class="botao-destaque" onclick="comecarLeitura()">Ler →</button></section>';
    }

    htmlDaTela += cartaoDoVersiculo(versiculo, "Versículo do Dia", true);

    // Busca por temas
    htmlDaTela += '<h2 class="titulo-secao">Versículos sobre…</h2><div class="temas">';
    temas.forEach(function (tema, indice) {
      htmlDaTela +=
        '<button class="tema" onclick="abrirTema(' + indice + ')">' + tema.nome + "</button>";
    });
    htmlDaTela += "</div>";

    // Atalhos das coleções
    htmlDaTela +=
      '<h2 class="titulo-secao">Coleções</h2><div class="colecoes">' +
      '<button class="colecao" onclick="irParaTela(\'biblia\')"><b>Bíblia</b><small>66 livros · Antigo e Novo Testamento</small></button>' +
      '<button class="colecao" onclick="irParaTela(\'apocrifos\')"><b>Apócrifos</b><small>30 livros adicionados</small></button>' +
      '<button class="colecao" onclick="irParaTela(\'completo\')"><b>Completo</b><small>Tudo em ordem de leitura</small></button>' +
      "</div>" +
      '<div class="cartao"><b>Apócrifos adicionados</b><p class="texto-apagado">Use as abas: Bíblia (66 livros), Apócrifos (30 livros) ou Completo, com tudo em ordem de leitura: Antigo Testamento, Novo Testamento e Apócrifos.</p></div>';
  } else if (estado.tela == "tema") {
    var achados = versiculosDoTema(estado.temaEscolhido);
    htmlDaTela =
      '<div class="topo"><button onclick="irParaTela(\'inicio\')">← Início</button></div>' +
      "<h1>Versículos sobre " + estado.temaEscolhido.nome.toLowerCase() + "</h1>";
    if (!achados.length)
      htmlDaTela += '<p class="texto-apagado">Nenhum versículo deste tema por enquanto.</p>';
    achados.forEach(function (versiculo) {
      htmlDaTela += cartaoDoVersiculo(versiculo, "Versículo");
    });
  } else if (estado.tela == "biblia" || estado.tela == "apocrifos" || estado.tela == "completo") {
    var tituloDaTela = { apocrifos: "Apócrifos", completo: "Bíblia completa", biblia: "Bíblia" }[estado.tela];
    htmlDaTela =
      "<h1>" + tituloDaTela + "</h1>" +
      '<label class="busca"><span aria-hidden="true">⌕</span><input id="campo-busca" type="search" placeholder="Buscar nesta lista…" value="' +
      estado.busca.replace(/"/g, "&quot;") +
      '" oninput="buscarLivro(this.value)"></label>' +
      '<div id="lista-de-livros">' + listaDeLivros() + "</div>";
  } else if (estado.tela == "capitulos") {
    htmlDaTela =
      '<div class="topo"><button onclick="irParaTela(estado.telaAnterior)">← Livros</button></div><h1 class="titulo-do-livro">' +
      estado.livroEscolhido.nome +
      '</h1><p class="texto-apagado">' + estado.livroEscolhido.capitulos +
      ' capítulos</p><div class="grade-de-capitulos">';
    for (var capitulo = 1; capitulo <= estado.livroEscolhido.capitulos; capitulo++) {
      // O Evangelho Valentino pula do capítulo 20 para o 28 no texto,
      // então os botões 21 a 27 não aparecem.
      if (estado.livroEscolhido.nome == "Evangelho Valentino" && capitulo >= 21 && capitulo <= 27)
        continue;
      htmlDaTela += '<button onclick="abrirCapitulo(' + capitulo + ')">' + capitulo + "</button>";
    }
    htmlDaTela += "</div>";
  }

  elementoPrincipal.innerHTML = htmlDaTela;
  elementoPrincipal.scrollTop = 0;
  window.scrollTo(0, 0);
}

// Lista de livros da aba atual, já filtrada pela busca
function listaDeLivros() {
  var html = "";
  var numeroDoLivro = 0;
  var busca = normalizar(estado.busca.trim());
  listaAtual().forEach(function (grupo, indiceDoGrupo) {
    var livrosDoGrupo = "";
    grupo.livros.forEach(function (livro, indiceDoLivro) {
      numeroDoLivro++;
      if (busca && normalizar(livro.nome).indexOf(busca) == -1) return;
      livrosDoGrupo +=
        '<button class="livro" onclick="escolherLivro(' +
        indiceDoGrupo + "," + indiceDoLivro +
        ')"><span><small>' + numeroDoLivro + "&nbsp;&nbsp;</small><b>" +
        livro.nome + "</b></span><small>" + livro.capitulos + " cap.</small></button>";
    });
    if (livrosDoGrupo)
      html +=
        '<div class="titulo-do-grupo">' + grupo.nomeDoGrupo + '</div><div class="grade-de-livros">' +
        livrosDoGrupo + "</div>";
  });
  return html || '<p class="texto-apagado">Nenhum livro com esse nome nesta lista.</p>';
}

// Resultado da busca do Início: procura em todas as coleções
function resultadoDaBusca() {
  var busca = normalizar(estado.busca.trim());
  if (!busca) return "";
  var html = '<div class="grade-de-livros resultado">';
  var achou = false;
  completo.forEach(function (grupo, indiceDoGrupo) {
    grupo.livros.forEach(function (livro, indiceDoLivro) {
      if (normalizar(livro.nome).indexOf(busca) == -1) return;
      achou = true;
      html +=
        '<button class="livro" onclick="escolherDaBusca(' +
        indiceDoGrupo + "," + indiceDoLivro +
        ')"><span><b>' + livro.nome + "</b> <small>" + grupo.nomeDoGrupo +
        "</small></span><small>" + livro.capitulos + " cap.</small></button>";
    });
  });
  html += "</div>";
  return achou ? html : '<p class="texto-apagado">Nenhum livro com esse nome.</p>';
}

function buscarLivro(texto) {
  estado.busca = texto;
  // Atualiza só o resultado, sem redesenhar a tela e perder o foco do campo
  var alvo =
    document.getElementById("resultado-busca") ||
    document.getElementById("lista-de-livros");
  if (alvo)
    alvo.innerHTML =
      estado.tela == "inicio" ? resultadoDaBusca() : listaDeLivros();
}

function irParaTela(tela) {
  estado.tela = tela;
  estado.busca = "";
  desenharTela();
}

function escolherLivro(indiceDoGrupo, indiceDoLivro) {
  var grupo = listaAtual()[indiceDoGrupo];
  estado.livroEscolhido = grupo.livros[indiceDoLivro];
  estado.pastaDoLivroEscolhido = grupo.pasta;
  estado.telaAnterior = estado.tela;
  estado.tela = "capitulos";
  desenharTela();
}

// Livro achado pela busca do Início vem da lista Completo
function escolherDaBusca(indiceDoGrupo, indiceDoLivro) {
  var grupo = completo[indiceDoGrupo];
  estado.livroEscolhido = grupo.livros[indiceDoLivro];
  estado.pastaDoLivroEscolhido = grupo.pasta;
  estado.telaAnterior = "completo";
  estado.tela = "capitulos";
  desenharTela();
}

function comecarLeitura() {
  guardarUltimaLeitura("Gênesis", "antigo-testamento", 1, "completo");
  window.location.href = "antigo-testamento/genesis.html?aba=completo#capitulo-1";
}

// Nome do livro -> nome do arquivo (ex.: "1Samuel" -> "1-samuel.html")
function nomeDoArquivo(nomeDoLivro) {
  var nome = nomeDoLivro;
  nome = nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  nome = nome.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return nome.replace(/^(\d)(?=[a-z])/, "$1-");
}

function abrirCapitulo(capitulo) {
  // Um livro = uma página; o capítulo é só uma âncora (#capitulo-N) dentro dela.
  var nomeDoLivro = estado.livroEscolhido.nome;
  var pasta = estado.pastaDoLivroEscolhido;
  guardarUltimaLeitura(nomeDoLivro, pasta, capitulo, estado.telaAnterior);
  window.location.href = pasta + "/" + nomeDoArquivo(nomeDoLivro) + ".html?aba=" + estado.telaAnterior + "#capitulo-" + capitulo;
}

// Clique nas abas de cima e de baixo
document.querySelectorAll("[data-tela]").forEach(function (botaoDaAba) {
  botaoDaAba.onclick = function () {
    irParaTela(botaoDaAba.dataset.tela);
  };
});

// Se o endereço traz uma aba (#biblia, #apocrifos, #completo), abre nela:
// é assim que o botão do meio da leitura volta para a aba de origem.
// Mas ao recarregar a página, tudo volta para a tela de início.
var navegacao = performance.getEntriesByType("navigation")[0];
var recarregou = navegacao && navegacao.type == "reload";
if (recarregou) {
  estado.tela = "inicio";
  if (location.hash)
    history.replaceState(null, "", location.pathname + location.search);
} else {
  var abaDoEndereco = location.hash.slice(1);
  if (["biblia", "apocrifos", "completo"].indexOf(abaDoEndereco) != -1)
    estado.tela = abaDoEndereco;
}
desenharTela();

// O navegador avisa quando o aplicativo pode ser instalado;
// guardamos esse aviso para o botão "Ler no app" usar.
var avisoDeInstalacao = null;
window.addEventListener("beforeinstallprompt", function (evento) {
  evento.preventDefault();
  avisoDeInstalacao = evento;
});

// Botão "Ler no app": começa a instalação do aplicativo.
// Se já estiver instalado ou o navegador não permitir, abre a leitura.
function instalarAplicativo() {
  if (!avisoDeInstalacao) {
    irParaTela("completo");
    return;
  }
  avisoDeInstalacao.prompt();
  avisoDeInstalacao = null;
}
