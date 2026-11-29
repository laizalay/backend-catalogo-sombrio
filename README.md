# Catálogo Sombrio - API (Backend)

> Repositório do **backend**. O aplicativo que consome esta API está em: `https://github.com/laizalay/backend-catalogo-sombrio`

---

## Sobre a aplicação

O **Catálogo Sombrio** é um organizador de fichas de personagens de RPG. A ideia nasceu da dificuldade de manter fichas de mesa organizadas em papel ou em anotações soltas no celular: o aplicativo centraliza todos os personagens em um só lugar, com os dados salvos em um servidor e acessíveis de qualquer aparelho.

A aplicação é composta por duas partes, desenvolvidas e versionadas separadamente:

| Parte | Tecnologias | Repositório |
|---|---|---|
| **Aplicativo** | React Native, Expo | `catalogo-sombrio-app` |
| **API** (este) | Node.js, Express, MongoDB | `catalogo-sombrio-api` |

O aplicativo não guarda nada localmente: toda informação é enviada para esta API, que valida os dados e os persiste em um banco MongoDB. Dessa forma, as fichas continuam existindo mesmo que o aplicativo seja desinstalado.

A entidade principal é a **Ficha**, que representa um personagem e possui quatro atributos: nome, classe, raça e nível. Sobre ela está implementado um CRUD completo, ou seja, as quatro operações básicas de persistência: criar, listar, editar e excluir.

Este projeto é a evolução de um trabalho anterior da mesma temática, originalmente desenvolvido como aplicação web em HTML, CSS e JavaScript puro.

---

## O papel do backend

Esta API é responsável por:

- Receber as requisições vindas do aplicativo
- Validar os dados antes de gravar, garantindo que os campos obrigatórios existam e que o nível esteja entre 1 e 20
- Persistir as fichas no MongoDB
- Devolver as respostas em JSON, com os códigos de status adequados

A arquitetura segue uma separação simples de responsabilidades: o `server.js` cuida da configuração e da conexão, a pasta `models` descreve o formato dos dados e a pasta `routes` concentra as operações.

---

## Tecnologias

- **Node.js** como ambiente de execução
- **Express** para criar o servidor e organizar as rotas
- **MongoDB** como banco de dados
- **Mongoose** para modelar os dados e conversar com o banco
- **CORS** para permitir que o aplicativo, que roda em outro endereço, acesse a API
- **dotenv** para manter credenciais fora do código

## Estrutura do projeto

```
catalogo-sombrio-api/
├── server.js           Configuração do Express e conexão com o banco
├── package.json
├── .env                Variáveis de ambiente (não versionado)
├── .env.example        Modelo das variáveis necessárias
├── models/
│   └── Ficha.js        Schema do Mongoose
└── routes/
    └── fichas.js       Rotas do CRUD
```

O arquivo `.env` está listado no `.gitignore` por conter a string de conexão do banco, que inclui credenciais de acesso.

---

## Autoria

Desenvolvido por Laiza Maria, 2026.
Trabalho da disciplina de desenvolvimento de aplicativos.
