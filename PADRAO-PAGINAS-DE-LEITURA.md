# Padrão de navegação das páginas de leitura

Toda página que apresenta uma obra publicada deve usar o componente compartilhado `/assets/book-reader.js`.

## Estrutura obrigatória no body

Cada obra informa seu acervo de origem e o mundo ao qual pertence:

```html
<body
  class="book-reader-page"
  data-reader-archive="/caminho/do/acervo/"
  data-reader-archive-label="Nome do acervo"
  data-reader-world="/caminho/do/mundo/"
  data-reader-world-label="Nome do mundo"
>
```

Exemplos:

- Conto: arquivo `/narrativas/contos/`, mundo `/narrativas/`.
- Novela: arquivo `/narrativas/novelas/`, mundo `/narrativas/`.
- Poema: arquivo `/poemas/poemas/`, mundo `/poemas/`.
- Salmo: arquivo `/salmos/`, mundo `/poemas/`.
- Bestiário: arquivo `/bestiario/acervo/`, mundo `/bestiario/`.
- Estruturas filosóficas: arquivo `/escritos/estruturas/`, mundo `/escritos/`.
- Reflexões: arquivo `/escritos/reflexoes/`, mundo `/escritos/`.

## Script obrigatório

Antes de fechar o `body`, incluir:

```html
<script src="/assets/book-reader.js" defer></script>
```

A página também deve carregar `/assets/style.css`.

## O que o componente faz

- Mantém no cabeçalho o acesso compacto ao Arquivo geral.
- Remove a navegação global e os menus de acervo durante a leitura.
- Insere, antes do título, o retorno ao acervo específico.
- Insere, depois do conteúdo da obra, o retorno ao mundo de origem.

Não criar manualmente esses dois links nas páginas individuais. O script os insere a partir dos quatro atributos `data-reader-*`, mantendo o padrão único e evitando divergências.
