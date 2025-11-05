const express = require("express");
const router = express.Router();
const { iniciarCuestionario, enviarRespuestas } = require("../controllers/questions.controller");

// POST que envía preguntas
router.post("/start", iniciarCuestionario);

// POST que recibe y evalúa respuestas
router.post("/submit", enviarRespuestas);

module.exports = router;