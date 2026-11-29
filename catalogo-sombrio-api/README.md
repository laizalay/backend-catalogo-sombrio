# Catálogo Sombrio - API

API REST do aplicativo Catálogo Sombrio, um organizador de fichas de personagens de RPG. Desenvolvida como trabalho da disciplina de desenvolvimento de aplicativos.

Esta é a parte **backend** do projeto. O aplicativo que consome esta API está em outro repositório.

---

## Tecnologias

- Node.js
- Express
- MongoDB com Mongoose
- CORS e dotenv

---

## Como rodar o projeto

### 1. Pré-requisitos

- Node.js instalado
- MongoDB rodando localmente, ou uma conta gratuita no MongoDB Atlas

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo chamado `.env` na raiz do projeto, copiando o modelo do `.env.example`:

```
MONGODB_URI=mongodb://127.0.0.1:27017/catalogo-sombrio
PORT=3000
```

Se estiver usando o MongoDB Atlas, substitua o valor de `MONGODB_URI` pela string de conexão fornecida pelo site.

### 4. Iniciar o servidor

```bash
npm start
```

O servidor sobe em `http://localhost:3000`. Para confirmar que está funcionando, abra esse endereço no navegador: deve aparecer uma mensagem em JSON.

---

## Rotas da API

Todas as rotas de fichas começam com `/api/fichas`.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/fichas` | Lista todas as fichas |
| GET | `/api/fichas/:id` | Busca uma ficha pelo id |
| POST | `/api/fichas` | Cria uma ficha nova |
| PUT | `/api/fichas/:id` | Atualiza uma ficha existente |
| DELETE | `/api/fichas/:id` | Exclui uma ficha |

### Formato de uma ficha

```json
{
  "nome": "Thorin",
  "classe": "Bárbaro",
  "raça": "Anão",
  "nivel": 5
}
```

O campo `nivel` aceita números de 1 a 20. Os campos `nome`, `classe` e `raca` são obrigatórios.

### Exemplo de requisição

```bash
curl -X POST http://localhost:3000/api/fichas \
  -H "Content-Type: application/json" \
  -d '{"nome":"Thorin","classe":"Bárbaro","raca":"Anão","nivel":5}'
```

---

## Estrutura do projeto

```
backend/
├── server.js          Configuração do Express e conexão com o banco
├── models/
│   └── Ficha.js       Schema do Mongoose
├── routes/
│   └── fichas.js      Rotas do CRUD
├── .env               Variáveis de ambiente (não vai para o Git)
└── .env.example       Modelo do arquivo .env
```

---

## Autoria

Desenvolvido por Laiza Maria, 2026.
