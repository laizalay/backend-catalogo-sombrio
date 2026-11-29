/* ==========================================================
   ROTAS — FICHAS
   Aqui ficam as quatro operações do CRUD:
   Create  -> POST   /api/fichas
   Read    -> GET    /api/fichas  e  GET /api/fichas/:id
   Update  -> PUT    /api/fichas/:id
   Delete  -> DELETE /api/fichas/:id
   ========================================================== */

const express = require("express");
const Ficha = require("../models/Ficha");

const router = express.Router();

/* ----- LISTAR todas as fichas ----- */
router.get("/", async (req, res) => {
  try {
    // sort({ createdAt: -1 }) traz as mais novas primeiro
    const fichas = await Ficha.find().sort({ createdAt: -1 });
    res.json(fichas);
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar as fichas." });
  }
});

/* ----- BUSCAR uma ficha pelo id ----- */
router.get("/:id", async (req, res) => {
  try {
    const ficha = await Ficha.findById(req.params.id);

    if (!ficha) {
      return res.status(404).json({ erro: "Ficha não encontrada." });
    }

    res.json(ficha);
  } catch (erro) {
    res.status(400).json({ erro: "Id inválido." });
  }
});

/* ----- CRIAR uma ficha nova ----- */
router.post("/", async (req, res) => {
  try {
    // req.body é o que o aplicativo enviou no corpo da requisição
    const novaFicha = await Ficha.create({
      nome: req.body.nome,
      classe: req.body.classe,
      raca: req.body.raca,
      nivel: req.body.nivel
    });

    // 201 significa "criado com sucesso"
    res.status(201).json(novaFicha);
  } catch (erro) {
    res.status(400).json({ erro: "Dados inválidos. Confira os campos." });
  }
});

/* ----- EDITAR uma ficha ----- */
router.put("/:id", async (req, res) => {
  try {
    const fichaAtualizada = await Ficha.findByIdAndUpdate(
      req.params.id,
      {
        nome: req.body.nome,
        classe: req.body.classe,
        raca: req.body.raca,
        nivel: req.body.nivel
      },
      {
        new: true, // devolve a versão já atualizada
        runValidators: true // aplica as regras do model
      }
    );

    if (!fichaAtualizada) {
      return res.status(404).json({ erro: "Ficha não encontrada." });
    }

    res.json(fichaAtualizada);
  } catch (erro) {
    res.status(400).json({ erro: "Não foi possível atualizar a ficha." });
  }
});

/* ----- EXCLUIR uma ficha ----- */
router.delete("/:id", async (req, res) => {
  try {
    const fichaRemovida = await Ficha.findByIdAndDelete(req.params.id);

    if (!fichaRemovida) {
      return res.status(404).json({ erro: "Ficha não encontrada." });
    }

    res.json({ mensagem: "Ficha excluída com sucesso." });
  } catch (erro) {
    res.status(400).json({ erro: "Não foi possível excluir a ficha." });
  }
});

module.exports = router;
