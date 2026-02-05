# Podcast Manager

### Descrição
Um app ao estilo netflix, aonde eu possa centralizar diferentes episódios separados por categoria

### Domínio
Podcasts feitos em vídeo

### Features
- Listar os episódios de podcasts em seções de categorias
    - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome/canal de podcast

## Como

### Feature
- Listar os episódios de podcasts em seções de categorias
#### Como vou implementar
    Vou retornar em uma API Rest (json) o nome do podcast, nome do episódio, imagem de capa, link e categoria
    
    ```js
    [
    {
        podcastName: "Flow",
        episode: "CBUM - Flow 319",
        videoId: "pQSuQmUfS30",
        cover: "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCeNGQeHGq3EN9VBoh7CCsKQU0L4Q",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
        category: ["esporte", "bodybuilding"]
    },
    ]
    ```