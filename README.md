# 🎙️ Podcast Manager

Um gerenciador de podcasts inspirado no estilo de interface da Netflix, projetado para centralizar e organizar episódios de podcasts em vídeo em um único lugar, categorizados por temas.

## 📖 Descrição

O **Podcast Manager** é uma API REST desenvolvida para facilitar o acesso a conteúdos de podcasts em vídeo. O objetivo principal é permitir que o usuário navegue por diferentes episódios através de categorias específicas ou realize buscas filtradas, simulando a experiência de grandes plataformas de streaming.

## 🚀 Features

* **Listagem por Categorias:** Os episódios são agrupados em seções como Saúde, Fitness, Mentalidade e Humor.
* **Filtro de Conteúdo:** Busca dinâmica de episódios pelo nome do podcast ou nome do episódio.
* **Interface de Dados:** Retorno de metadados completos, incluindo link do vídeo, ID e imagem de capa (thumbnail).

## 🛠️ Tecnologias Utilizadas

* **Node.js**: Ambiente de execução.
* **TypeScript**: Superset de JavaScript para tipagem estática e melhor manutenção.
* **Módulo HTTP Nativo**: Utilizado para criação do servidor sem dependências externas pesadas.
* **Arquitetura MVC (parcial)**: Organização em Controllers e Rotas.

## 🧬 Estrutura de Dados

Os episódios seguem o seguinte padrão de resposta JSON:

```json
{
  "podcastName": "Flow",
  "episode": "CBUM - Flow 319",
  "videoId": "pQSuQmUfS30",
  "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg",
  "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
  "category": ["esporte", "bodybuilding"]
}

```

## 🛣️ Endpoints

### 1. Listar Episódios

Retorna todos os episódios disponíveis no banco de dados.

* **URL:** `/api/list`
* **Método:** `GET`

### 2. Filtrar Episódios

Filtra episódios com base em um parâmetro de busca.

* **URL:** `/api/episode?p={nome}`
* **Método:** `GET`
* **Exemplo:** `http://localhost:3333/api/episode?p=flow`

## ⚙️ Como Executar

1. **Clone o repositório:**
```bash
git clone https://github.com/seu-usuario/podcast-manager.git

```


2. **Instale as dependências:**
```bash
npm install

```


3. **Inicie o servidor:**
```bash
npm run start:dev

```


*O servidor iniciará na porta `3333` por padrão.*

## 📁 Estrutura de Pastas (Exemplo)

```text
src/
├── controllers/     # Lógica de controle das requisições
├── models/          # Definição das interfaces e tipos
├── routes/          # Definição dos caminhos da API
├── utils/           # Métodos auxiliares (ex: enum de métodos HTTP)
└── app.ts           # Ponto de entrada e gerenciamento de rotas

```

---

