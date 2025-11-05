const express = require("express");
const authRoutes = require("./routes/auth.routes");
const questionsRoutes = require("./routes/questions.routes");
const contactoRoutes = require("./routes/contacto.routes");
const pagoRoutes = require("./routes/pago.routes"); 
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const ALLOWED_ORIGINS = [
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://localhost:5501',
    'http://127.0.0.1:5501',
    'http://192.168.1.69:5000',
    'http://192.168.1.69:5001'
];

app.use(cors({ 
    origin: function (origin, callback) {
        if (!origin || ALLOWED_ORIGINS.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Not allowed by CORS: ' + origin));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    optionsSuccessStatus: 200
}));

// Montar rutas bajo /api
app.use("/api", authRoutes);
app.use("/api/questions", questionsRoutes);
app.use("/api/contacto", contactoRoutes);
app.use("/api/pago", pagoRoutes); // ← AGREGAR

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});