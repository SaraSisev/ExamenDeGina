const express = require("express");
const router = express.Router();
const { recibirMensaje } = require("../controllers/contacto.controller");

// Ruta POST para recibir mensajes del formulario
router.post("/", recibirMensaje);

module.exports = router;
