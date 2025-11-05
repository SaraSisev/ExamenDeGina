// Array para almacenar los pagos en memoria
const pagos = [];
const examenesRealizados = []; // ← NUEVO: Almacenar quién ya hizo el examen

const realizarPago = (req, res) => {
  const { usuarioId } = req.body;

  if (!usuarioId) {
    return res.status(400).json({ 
      error: "Falta el ID del usuario" 
    });
  }

  // Verificar si el usuario ya pagó
  const yaPago = pagos.find(p => p.usuarioId === usuarioId);

  if (yaPago) {
    return res.status(400).json({ 
      error: "Este usuario ya realizó el pago" 
    });
  }

  // Registrar el pago
  const nuevoPago = {
    usuarioId,
    fecha: new Date().toISOString(),
    pagado: true
  };

  pagos.push(nuevoPago);

  console.log('[PAGO] Pago registrado:', nuevoPago);
  console.log('[PAGOS] Lista de pagos:', pagos);

  return res.status(200).json({
    mensaje: "Pago realizado exitosamente",
    pago: nuevoPago
  });
};

const verificarPago = (req, res) => {
  const { usuarioId } = req.query;

  if (!usuarioId) {
    return res.status(400).json({ 
      error: "Falta el ID del usuario" 
    });
  }

  const pago = pagos.find(p => p.usuarioId === usuarioId);

  return res.status(200).json({
    pagado: !!pago,
    pago: pago || null
  });
};

// ← NUEVA FUNCIÓN: Registrar que el usuario realizó el examen
const registrarExamenRealizado = (req, res) => {
  const { usuarioId } = req.body;

  if (!usuarioId) {
    return res.status(400).json({ 
      error: "Falta el ID del usuario" 
    });
  }

  // Verificar si ya hizo el examen
  const yaRealizado = examenesRealizados.find(e => e.usuarioId === usuarioId);

  if (yaRealizado) {
    return res.status(400).json({ 
      error: "Este usuario ya realizó el examen",
      yaRealizado: true
    });
  }

  // Registrar el examen
  const nuevoExamen = {
    usuarioId,
    fecha: new Date().toISOString(),
    realizado: true
  };

  examenesRealizados.push(nuevoExamen);

  console.log('[EXAMEN] Examen registrado como realizado:', nuevoExamen);
  console.log('[EXAMENES] Lista de exámenes realizados:', examenesRealizados);

  return res.status(200).json({
    mensaje: "Examen registrado como realizado",
    examen: nuevoExamen
  });
};

const verificarExamenRealizado = (req, res) => {
  const { usuarioId } = req.query;

  if (!usuarioId) {
    return res.status(400).json({ 
      error: "Falta el ID del usuario" 
    });
  }

  const examen = examenesRealizados.find(e => e.usuarioId === usuarioId);

  return res.status(200).json({
    realizado: !!examen,
    examen: examen || null
  });
};

module.exports = { 
  realizarPago, 
  verificarPago, 
  registrarExamenRealizado,  // ← EXPORTAR
  verificarExamenRealizado   // ← EXPORTAR
};