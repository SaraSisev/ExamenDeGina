const QUESTIONS = require("../data/questions");

// Función auxiliar para obtener 8 preguntas aleatorias
function obtenerPreguntasAleatorias(cantidad) {
  const mezcladas = [...QUESTIONS].sort(() => Math.random() - 0.5);
  return mezcladas.slice(0, cantidad);
}

const iniciarCuestionario = (req, res) => {
  console.log("[CUESTIONARIO] Iniciando cuestionario");

  // Obtener 8 preguntas al azar
  const seleccionadas = obtenerPreguntasAleatorias(8);

  // Enviar preguntas sin mostrar la respuesta correcta
  const preguntasPublicas = seleccionadas.map(({ id, text, options }) => ({
    id,
    text,
    options
  }));

  res.status(200).json({
    mensaje: "Cuestionario iniciado. ¡Éxito!",
    preguntas: preguntasPublicas
  });
};

const enviarRespuestas = (req, res) => {
  console.log("[CUESTIONARIO] Evaluando respuestas");
  console.log(JSON.stringify(req.body, null, 2));

  const respuestasUsuario = Array.isArray(req.body.respuestas)
    ? req.body.respuestas
    : [];

  let puntaje = 0;
  const detalles = [];

  for (const respuesta of respuestasUsuario) {
    const preguntaOriginal = QUESTIONS.find(q => q.id === respuesta.id);

    if (preguntaOriginal) {
      const esCorrecto = respuesta.respuesta === preguntaOriginal.correct;
      if (esCorrecto) puntaje++;

      detalles.push({
        id: preguntaOriginal.id,
        texto: preguntaOriginal.text,
        tuRespuesta: respuesta.respuesta,
        respuestaCorrecta: preguntaOriginal.correct,
        correcto: esCorrecto
      });
    }
  }

  return res.status(200).json({
    mensaje: "Respuestas evaluadas",
    puntaje,
    total: respuestasUsuario.length,
    detalles
  });
};

module.exports = { iniciarCuestionario, enviarRespuestas };
