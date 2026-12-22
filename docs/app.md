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

Vou retornar em um api rest (json) o nome do podcast, nome do episódio, imagem de capa, link, category

```js
[
  {
    podcastName: "flow"
    episode: "CBUM - Flow #139"
    videoId: ""
    cover: ""
    link: ""
    category: ["saúde", "bodybuilder"]
  },
  {
    podcastName: "flow"
    episode: "CBUM - Flow #139"
    videoId: ""
    cover: ""
    link: ""
    category: ["saúde", "bodybuilder"]
  },
]
```
