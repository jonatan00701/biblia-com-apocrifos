// Guarda os arquivos do site no aparelho, para o aplicativo
// abrir e ler mesmo sem internet.
var nomeDoCache = "biblia-com-apocrifos-202612251245";
var arquivosEssenciais = [
  "index.html",
  "style.css",
  "script.js",
  "capitulo.js",
  "manifest.json",
  "icones/icone-192.png",
  "icones/icone-512.png"
];

self.addEventListener("install", function (evento) {
  self.skipWaiting();
  evento.waitUntil(
    caches.open(nomeDoCache).then(function (cache) {
      return cache.addAll(arquivosEssenciais);
    })
  );
});

self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    self.clients.claim().then(function () { return caches.keys(); }).then(function (nomes) {
      return Promise.all(
        nomes.map(function (nome) {
          if (nome != nomeDoCache) return caches.delete(nome);
        })
      );
    })
  );
});

// Primeiro tenta a internet e guarda a cópia; sem internet, usa a cópia.
// É assim que cada livro lido fica disponível offline.
self.addEventListener("fetch", function (evento) {
  evento.respondWith(
    fetch(evento.request, { cache: "no-cache" })
      .then(function (resposta) {
        var copia = resposta.clone();
        caches.open(nomeDoCache).then(function (cache) {
          cache.put(evento.request, copia);
        });
        return resposta;
      })
      .catch(function () {
        return caches.match(evento.request);
      })
  );
});
