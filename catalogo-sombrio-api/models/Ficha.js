/* ==========================================================
   MODEL — FICHA
   O "model" descreve como uma ficha é guardada no MongoDB.
   O Mongoose usa esse desenho (schema) para validar os dados
   antes de salvar.
   ========================================================== */

const mongoose = require("mongoose");

const fichaSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true // remove espaços sobrando no começo e no fim
    },
    classe: {
      type: String,
      required: true,
      trim: true
    },
    raca: {
      type: String,
      required: true,
      trim: true
    },
    nivel: {
      type: Number,
      required: true,
      min: 1,
      max: 20
    }
  },
  {
    // Cria automaticamente os campos createdAt e updatedAt
    timestamps: true
  }
);

// "Ficha" vira a coleção "fichas" no banco
module.exports = mongoose.model("Ficha", fichaSchema);
