# Bíblia + Apócrifos

Aplicativo web de leitura da Bíblia com os livros apócrifos, feito com
HTML5, CSS3 e JavaScript puros, sem frameworks e sem servidor: basta abrir
o `index.html` no navegador.

## O que tem aqui

- **96 livros**: 39 do Antigo Testamento, 27 do Novo Testamento e 30 apócrifos
- **1.900 capítulos** e mais de 41 mil versículos
- Três formas de navegar pelas abas: **Bíblia** (66 livros), **Apócrifos**
  (30 livros) e **Completo** (os 96, em ordem de leitura)
- **Versículo do dia** na tela inicial, um diferente a cada dia
- Leitura contínua: ao terminar um livro, o botão de avançar leva direto ao
  primeiro capítulo do próximo livro da aba
- Barra de leitura com capítulo anterior, nome do livro e próximo capítulo;
  tocar no nome do livro volta para a aba de onde ele foi aberto
- Tema claro e escuro seguindo o sistema

## Como funciona

Cada livro é uma página HTML própria, guardada na pasta da sua seção
(`antigo-testamento/`, `novo-testamento/` ou `apocrifos/`), e cada capítulo
é uma âncora dentro dela, por exemplo `antigo-testamento/genesis.html#capitulo-1`.
Assim não é preciso uma página por capítulo.

A divisão do código é estrita:

- **HTML5**: o conteúdo, o texto dos livros
- **CSS3**: o design, em `style.css`
- **JavaScript**: a interatividade, em `script.js` (telas e listas de livros)
  e `capitulo.js` (mostrar o capítulo escolhido e montar a barra de leitura)

Os nomes de variáveis e funções são inteiros e em português, para o código
se explicar pelo nome.

## Estrutura

```
index.html            página inicial, com as abas
script.js             listas de livros, telas e versículo do dia
capitulo.js           leitura de um capítulo e barra de navegação
style.css             todo o visual do aplicativo e das páginas dos livros
antigo-testamento/    39 livros
novo-testamento/      27 livros
apocrifos/            30 livros
```

## Como usar

Abra o `index.html` em qualquer navegador. Não precisa instalar nada.
