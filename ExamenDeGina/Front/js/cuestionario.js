const API_QUESTIONS = "http://localhost:3000/api/questions";
const API_PAGO = "http://localhost:3000/api/pago";
const btnIniciar = document.getElementById("btnIniciar");
const formularioCuestionario = document.getElementById("formularioCuestionario");
const listaPreguntas = document.getElementById("listaPreguntas");
const resultado = document.getElementById("resultado");
const dia = document.getElementById("dia");
const btnCertificado = document.getElementById("btnCertificado");
const btnenviar = document.getElementById("btn-enviar");
let preguntas = [];

// Mostrar fecha cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    const date = new Date();
    const [month, day, year] = [
        date.getMonth() + 1,
        date.getDate(),
        date.getFullYear(),
    ];
    
    dia.textContent = `${day}/${month}/${year}`;
    
    // Ocultar el botón enviar al inicio
    if (btnenviar) {
        btnenviar.style.display = "none";
    }

    // Verificar si el usuario ya hizo el examen
    verificarExamenRealizado();
});

// ← NUEVA FUNCIÓN: Verificar si el usuario ya hizo el examen
async function verificarExamenRealizado() {
    const userName = localStorage.getItem('userName');
    
    if (!userName) {
        return; // No hay usuario logueado
    }

    try {
        const res = await fetch(`${API_PAGO}/verificar-examen?usuarioId=${userName}`);
        const data = await res.json();

        if (data.realizado) {
            // El usuario ya hizo el examen, deshabilitar el botón
            btnIniciar.disabled = true;
            btnIniciar.textContent = "Ya realizaste este examen";
            btnIniciar.style.backgroundColor = "#999";
            btnIniciar.style.cursor = "not-allowed";
                        
            Swal.fire({
                icon: 'info',
                title: 'Examen ya realizado',
                text: 'Ya completaste este examen. Solo se permite un intento por cuenta.',
                confirmButtonText: 'Entendido'
            });
        }
    } catch (error) {
        console.error('Error al verificar examen realizado:', error);
    }
}

// Función para verificar si el usuario ya pagó
async function verificarEstadoPago() {
    const userName = localStorage.getItem('userName');
    
    if (!userName) {
        return; // No hay usuario logueado
    }

    try {
        const res = await fetch(`${API_PAGO}/verificar?usuarioId=${userName}`);
        const data = await res.json();

        if (data.pagado) {
            // El usuario ya pagó, habilitar el botón de iniciar
            localStorage.setItem('examenPagado', 'true');
        }
    } catch (error) {
        console.error('Error al verificar pago:', error);
    }
}

// Función para procesar el pago
async function procesarPago() {
    const userName = localStorage.getItem('userName');

    if (!userName) {
        Swal.fire({
            icon: 'warning',
            title: 'Debes iniciar sesión',
            text: 'Por favor inicia sesión para realizar el pago',
            confirmButtonText: 'Aceptar'
        });
        return false;
    }

    try {
        const res = await fetch(`${API_PAGO}/realizar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuarioId: userName })
        });

        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('examenPagado', 'true');
            Swal.fire({
                icon: 'success',
                title: '¡Pago exitoso!',
                text: 'Ya puedes iniciar el examen',
                confirmButtonText: 'Continuar'
            });
            return true;
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Error en el pago',
                text: data.error,
                confirmButtonText: 'Aceptar'
            });
            return false;
        }
    } catch (error) {
        console.error('Error:', error);
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo procesar el pago',
            confirmButtonText: 'Aceptar'
        });
        return false;
    }
}

// Iniciar cuestionario
btnIniciar.addEventListener("click", async () => {
    const userName = localStorage.getItem('userName');
    
    // Verificar si el usuario está logueado
    if (!userName) {
        Swal.fire({
            icon: 'warning',
            title: 'Debes iniciar sesión',
            text: 'Por favor inicia sesión para acceder al examen',
            confirmButtonText: 'Aceptar'
        });
        return;
    }

    // ← VERIFICAR SI YA HIZO EL EXAMEN
    try {
        const resExamen = await fetch(`${API_PAGO}/verificar-examen?usuarioId=${userName}`);
        const dataExamen = await resExamen.json();

        if (dataExamen.realizado) {
            Swal.fire({
                icon: 'warning',
                title: 'Examen ya realizado',
                text: 'Ya completaste este examen. Solo se permite un intento por cuenta.',
                confirmButtonText: 'Entendido'
            });
            return;
        }
    } catch (error) {
        console.error('Error al verificar examen:', error);
    }

    // Verificar si ya pagó
    const yaPago = localStorage.getItem('examenPagado') === 'true';

    if (!yaPago) {
        // Mostrar diálogo de pago
        const result = await Swal.fire({
            title: 'Pago requerido',
            text: 'Debes realizar el pago para acceder al examen',
            icon: 'info',
            showCancelButton: true,
            confirmButtonText: 'Realizar pago',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33'
        });

        if (result.isConfirmed) {
            const pagoExitoso = await procesarPago();
            if (!pagoExitoso) {
                return; // No continuar si el pago falló
            }
        } else {
            return; // Usuario canceló el pago
        }
    }

    // Si llegó aquí, el usuario pagó o ya había pagado antes
    try {
        const res = await fetch(`${API_QUESTIONS}/start`, { method: "POST" });
        const data = await res.json();
        preguntas = data.preguntas;

        listaPreguntas.innerHTML = "";
        
        // Mezclar las opciones de cada pregunta
        preguntas.forEach(pregunta => {
            const div = document.createElement("div");
            div.className = "pregunta-card";
            
            // Crear una copia de las opciones y mezclarlas aleatoriamente
            const opcionesMezcladas = [...pregunta.options].sort(() => Math.random() - 0.5);
            
            div.innerHTML = `
                <p><strong>${pregunta.id}.</strong> ${pregunta.text}</p>
                ${opcionesMezcladas.map(opcion => `
                    <label>
                        <input type="radio" name="pregunta_${pregunta.id}" value="${opcion}">
                        ${opcion}
                    </label>
                `).join("")}
            `;
            listaPreguntas.appendChild(div);
        });

        formularioCuestionario.style.display = "block";
        btnIniciar.style.display = "none";
        resultado.innerHTML = "";
        btnCertificado.style.display = "none";
        btnenviar.style.display = "block";

        Swal.fire({
            icon: 'info',
            title: 'Cuestionario iniciado',
            text: `${preguntas.length} preguntas cargadas. Recuerda: solo tienes un intento.`,
            confirmButtonText: 'Comenzar'
        });
        
    } catch (error) {
        console.error("Error:", error);
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo cargar el cuestionario',
            confirmButtonText: 'Aceptar'
        });
    }
});

// Enviar respuestas
formularioCuestionario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userName = localStorage.getItem('userName');
    
    const respuestas = preguntas.map(pregunta => {
        const seleccionado = document.querySelector(`input[name="pregunta_${pregunta.id}"]:checked`);
        return { 
            id: pregunta.id, 
            respuesta: seleccionado ? seleccionado.value : "" 
        };
    });

    try {
        const res = await fetch(`${API_QUESTIONS}/submit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ respuestas })
        });
        const data = await res.json();

        // ← REGISTRAR QUE EL USUARIO YA HIZO EL EXAMEN
        try {
            await fetch(`${API_PAGO}/registrar-examen`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuarioId: userName })
            });
            console.log('✅ Examen registrado como realizado para:', userName);
        } catch (error) {
            console.error('Error al registrar examen:', error);
        }

        resultado.innerHTML = `
            <h2>Resultado: ${data.puntaje}/${data.total} (${Math.round((data.puntaje/data.total)*100)}%)</h2>
            ${data.detalles.map(detalle => `
                <div class="resultado-detalle">
                    <p><strong>${detalle.id}. ${detalle.texto}</strong></p>
                    <p>Tu respuesta: <span class="${detalle.correcto ? 'correcto' : 'incorrecto'}">${detalle.tuRespuesta || "(sin responder)"}</span></p>
                    <p>Respuesta correcta: <span class="correcto">${detalle.respuestaCorrecta}</span></p>
                    <p class="${detalle.correcto ? 'correcto' : 'incorrecto'}">
                        ${detalle.correcto ? "✓ Correcto" : "✗ Incorrecto"}
                    </p>
                </div>
            `).join("")}
        `;

        formularioCuestionario.style.display = "none";
        btnenviar.style.display = "none";
        btnIniciar.style.display = "none"; // ← YA NO SE PUEDE REINTENTAR

        if (data.puntaje === data.total && data.total === 8) {
            // ✅ CASO: APROBADO
            console.log("✅ USUARIO APROBADO - Puede descargar certificado");
            
            btnCertificado.style.display = "block";

            Swal.fire({
                icon: 'success',
                title: '¡Perfecto! 🎉',
                text: '¡Has obtenido 8/8! Puedes descargar tu certificado',
                confirmButtonText: 'Genial'
            });
        } else {
            btnCertificado.style.display = "none";

            Swal.fire({
                icon: 'error',
                title: `Resultado: ${data.puntaje}/${data.total}`,
                text: 'No alcanzaste el puntaje mínimo. El examen solo se puede realizar una vez por cuenta.',
                confirmButtonText: 'Entendido'
            });
        }
    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudieron enviar las respuestas',
            confirmButtonText: 'Aceptar'
        });
    }
});

// EVENTO DEL BOTÓN CERTIFICADO
btnCertificado.addEventListener("click", () => {
    localStorage.setItem('certificadoAprobado', 'true');
    localStorage.setItem('fechaCertificado', new Date().toISOString());
    window.location.href = "certificado.html";
});