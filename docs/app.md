# Podcast Manager

### Descrição

Um app ao estilo netflix, aonde possa centralizar diferentes episódios de postcasts serparados por categoria

### Domínio

Podcasts feitos em vídeo

### Features

- Listar os podcasts em sessões de categorias
  - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como

#### Feature:

Listar os episódios podcasts em sessões de categorias

### Como vou implementar

GET: retorna lista de episódios

response:

```js
[
  {
    podcastName: "flow",
    episode: "CBUM - Flow #139",
    videoId: "",
    cover: "",
    link: "",
    category: ["saúde", "bodybuilder"],
  },
  {
    podcastName: "flow",
    episode: "CBUM - Flow #139",
    videoId: "",
    cover: "",
    link: "",
    category: ["saúde", "bodybuilder"],
  },
];
```

GET: retorna lista de episódios baseado em um parametro enviado pelo cliente do nome do podcast
