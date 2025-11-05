// controllers/contacto.controller.js
const mensajes = []; // almacén temporal en memoria

const recibirMensaje = (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !mensaje) {
    return res.status(400).json({ error: "Faltan datos en el formulario" });
  }

  const nuevoMensaje = {
    nombre,
    correo,
    mensaje,
    fecha: new Date().toLocaleString()
  };

  // Guardar el mensaje
  mensajes.push(nuevoMensaje);

  // 📢 Mostrar en terminal del servidor
  console.log("Mensaje recibido:");
  console.log(JSON.stringify(nuevoMensaje, null, 2));

  // 🧠 También mostrar en navegador (frontend)
  res.status(200).json({
    ok: true,
    mensaje: "Mensaje recibido correctamente",
    datos: nuevoMensaje
  });
};

module.exports = { recibirMensaje };
