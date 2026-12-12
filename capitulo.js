// Mostra só o capítulo do endereço (#capitulo-3) e esconde os outros.
// Sem capítulo no endereço, mostra o livro inteiro.
// Também monta a barra de baixo: capítulo anterior, nome e próximo.
function mostrarCapitulo() {
  var identificadorDoCapitulo = location.hash.slice(1);
  var secoesDosCapitulos = document.querySelectorAll("main section");
  if (!identificadorDoCapitulo) {
    secoesDosCapitulos.forEach(function (secao) {
      secao.style.display = "";
    });
    desenharBarraDoCapitulo(null);
    return;
  }
  var secaoAtual = null;
  // Se o capítulo do endereço não existe, mostra o livro inteiro
  // em vez de esconder tudo e deixar a página em branco.
  var capituloExiste = false;
  secoesDosCapitulos.forEach(function (secao) {
    if (secao.id == identificadorDoCapitulo) capituloExiste = true;
  });
  if (!capituloExiste) {
    secoesDosCapitulos.forEach(function (secao) {
      secao.style.display = "";
    });
    desenharBarraDoCapitulo(null);
    return;
  }
  secoesDosCapitulos.forEach(function (secao) {
    secao.style.display = secao.id == identificadorDoCapitulo ? "" : "none";
    if (secao.id == identificadorDoCapitulo) secaoAtual = secao;
  });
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

  var barra = document.createElement("div");
  barra.className = "barra-do-capitulo";
  barra.innerHTML =
    '<a class="' + (secaoAnterior ? "" : "escondido") + '" href="#' +
    (secaoAnterior ? secaoAnterior.id : "") + '">‹</a>' +
    "<span>" + nomeDoLivro + " " + numeroDoCapitulo + "</span>" +
    '<a class="' + (secaoProxima ? "" : "escondido") + '" href="#' +
    (secaoProxima ? secaoProxima.id : "") + '">›</a>';
  document.body.appendChild(barra);
}

window.addEventListener("hashchange", mostrarCapitulo);
mostrarCapitulo();
