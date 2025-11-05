// --- Manejo del modal de login y logout ---
document.addEventListener('DOMContentLoaded', function() {
  // Verificar si hay sesión activa al cargar la página
  verificarSesion();

  // Abrir/cerrar modal de login
  document.getElementById('loginBtn').onclick = () => {
    document.getElementById('loginModal').style.display = 'block';
  };

  document.getElementById('closeModal').onclick = () => {
    document.getElementById('loginModal').style.display = 'none';
  };

  window.onclick = (e) => {
    if (e.target === document.getElementById('loginModal')) {
      document.getElementById('loginModal').style.display = 'none';
    }
  };

  // Manejar logout
  document.getElementById('logoutBtn').onclick = cerrarSesion;

  // Manejar cambio de visibilidad del nombre
  document.getElementById('mostrarNombre').addEventListener('change', (e) => {
    const mostrarNombre = e.target.checked;
    localStorage.setItem('showName', mostrarNombre);
    actualizarVisibilidadNombre(mostrarNombre);
  });
});

// Capturamos el formulario
const form = document.getElementById("formLogin");

// Escuchamos el evento "submit"
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const login = document.getElementById("login").value;
  const contrasena = document.getElementById("password").value;
  const nombre = document.getElementById("nombre").value;

  try {
    const res = await fetch("http://localhost:3000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cuenta: login,
        contrasena: contrasena,
        nombre: nombre
      })
    });

    let data;
    try {
      data = await res.json();
    } catch (parseErr) {
      console.warn("Respuesta no JSON del servidor", parseErr);
      data = {};
    }

    if (res.ok) {
      const cuenta = data.usuario?.cuenta;
      const nombreUsuario = data.usuario?.nombre;//Se obtiene el nombre del usuario
      const token = data.token;
      
      localStorage.setItem('token', token);
      localStorage.setItem('userName', cuenta);
      localStorage.setItem('userRealName', nombreUsuario);
      
      // Guardar preferencia de mostrar nombre (por defecto true)
      if (!localStorage.getItem('showName')) {
        localStorage.setItem('showName', 'true');
      }
      
      Swal.fire({
        icon: 'success',
        title: 'Acceso permitido',
        text: nombreUsuario,
        confirmButtonText: 'Aceptar'
      });
      
      actualizarUIConSesion();
      
      document.getElementById('loginModal').style.display = 'none';
      document.getElementById("login").value = "";
      document.getElementById("password").value = "";
      document.getElementById("nombre").value = "";
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error de acceso',
        text: data?.error ?? `Error ${res.status}`,
        confirmButtonText: 'Aceptar'
      });
      document.getElementById("login").value = "";
      document.getElementById("password").value = "";
      document.getElementById("nombre").value = "";
    }

  } catch (err) {
    console.error("Error al conectar con el servidor:", err);
    Swal.fire({
      icon: 'error',
      title: 'Error de conexión',
      text: 'No se pudo conectar con el servidor',
      confirmButtonText: 'Aceptar'
    });
  }
});

// --- Función para verificar si hay sesión activa ---
function verificarSesion() {
  const nombreUsuario = localStorage.getItem('userName');
  const mostrarNombre = localStorage.getItem('showName') !== 'false';
  
  if (nombreUsuario) {
    actualizarUIConSesion();
    document.getElementById('mostrarNombre').checked = mostrarNombre;
    actualizarVisibilidadNombre(mostrarNombre);
  } else {
    actualizarUISinSesion();
  }
}

// --- Actualizar UI cuando hay sesión ---
function actualizarUIConSesion() {
  const mostrarNombre = localStorage.getItem('showName') !== 'false';
  actualizarVisibilidadNombre(mostrarNombre);
  
  document.getElementById('loginBtn').style.display = 'none';
  document.getElementById('logoutBtn').style.display = 'inline-block';
  document.getElementById('userSettings').style.display = 'inline-block';
}

// --- Actualizar UI cuando NO hay sesión ---
function actualizarUISinSesion() {
  document.getElementById('userName').textContent = '';
  document.getElementById('loginBtn').style.display = 'inline-block';
  document.getElementById('logoutBtn').style.display = 'none';
  document.getElementById('userSettings').style.display = 'none';
}

// --- Función para actualizar visibilidad del nombre ---
function actualizarVisibilidadNombre(mostrarNombre) {
  const nombreReal = localStorage.getItem('userRealName');
  const elementoNombre = document.getElementById('userName');
  
  if (mostrarNombre && nombreReal) {
    elementoNombre.textContent = nombreReal;
  } else {
    elementoNombre.textContent = '';
  }
}

// --- Función para hacer logout ---
async function cerrarSesion() {
  try {
    const res = await fetch("http://localhost:3000/api/logout", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (res.ok) {
      Swal.fire({
        icon: 'success',
        title: 'Sesión cerrada',
        text: 'Sesión cerrada correctamente',
        confirmButtonText: 'Aceptar'
      });
    } else {
      const data = await res.json();
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: data?.error ?? 'Error al cerrar sesión',
        confirmButtonText: 'Aceptar'
      });
    }
  } catch (err) {
    console.error("Error al conectar con el servidor:", err);
    Swal.fire({
      icon: 'error',
      title: 'Error de conexión',
      text: 'No se pudo conectar con el servidor',
      confirmButtonText: 'Aceptar'
    });
  } finally {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRealName');
    localStorage.removeItem('showName');
    actualizarUISinSesion();
  }
}

//Poner la fecha
document.addEventListener('DOMContentLoaded', function() {
    const date = new Date();
    const [month, day, year] = [
        date.getMonth() + 1,
        date.getDate(),
        date.getFullYear(),
    ];
    
    dia.textContent = `${day}/${month}/${year}`;
});

const btnpagar=document.getElementById("btn-pagar");
const btnexamen=document.getElementById("btn-examen");
btnpagar.addEventListener('click',function(){
  document.getElementById("btn-examen").disabled=false;
});

btnexamen.addEventListener('click',function(){
  window.location.href = "cuestionario.html"; 
});