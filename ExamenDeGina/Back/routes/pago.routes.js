const express = require("express");
const router = express.Router();
const { 
  realizarPago, 
  verificarPago, 
  registrarExamenRealizado,   // ← IMPORTAR
  verificarExamenRealizado    // ← IMPORTAR
} = require("../controllers/pago.controller");

// POST para realizar pago
router.post("/realizar", realizarPago);

// GET para verificar si usuario ya pagó
router.get("/verificar", verificarPago);

// ← NUEVAS RUTAS
// POST para registrar que el usuario terminó el examen
router.post("/registrar-examen", registrarExamenRealizado);

// GET para verificar si el usuario ya hizo el examen
router.get("/verificar-examen", verificarExamenRealizado);

module.exports = router;