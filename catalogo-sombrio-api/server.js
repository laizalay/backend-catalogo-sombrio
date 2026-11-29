/* ==========================================================
   SERVIDOR — CATÁLOGO SOMBRIO API
   Ponto de entrada da aplicação. Aqui a gente liga o Express,
   conecta no MongoDB e registra as rotas.
   ========================================================== */

require("dotenv").config(); // lê as variáveis do arquivo .env

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const rotasFichas = require("./routes/fichas");

const app = express();

/* ----- MIDDLEWARES -----
   Middleware é um código que roda em TODA requisição,
   antes de chegar nas rotas. */

// Libera o acesso do aplicativo, que roda em outro endereço
app.use(cors());

// Permite que o Express leia JSON enviado no corpo da requisição
app.use(express.json());

/* ----- ROTAS ----- */

// Rota de teste, só para ver se o servidor está no ar
app.get("/", (req, res) => {
  res.json({ mensagem: "API do Catálogo Sombrio está funcionando." });
});

// Todas as rotas de fichas começam com /api/fichas
app.use("/api/fichas", rotasFichas);

/* ----- CONEXÃO COM O BANCO E INÍCIO DO SERVIDOR ----- */

const PORTA = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Conectado ao MongoDB.");

    app.listen(PORTA, () => {
      console.log(`Servidor rodando na porta ${PORTA}.`);
    });
  })
  .catch((erro) => {
    console.error("Erro ao conectar no MongoDB:", erro.message);
  });
