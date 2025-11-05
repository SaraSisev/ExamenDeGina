// --- DESCARGAR CERTIFICADO ---
document.addEventListener('DOMContentLoaded', () => {
  const btnDescargar = document.getElementById('descargar');
  const contenedor = document.querySelector('.contenedor');

  if (btnDescargar && contenedor) {
    btnDescargar.addEventListener('click', async () => {
      try {
        // Mostrar mensaje de espera
        Swal.fire({
          title: 'Generando certificado PDF...',
          text: 'Por favor espera un momento',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        // Ocultar el botón mientras se captura
        btnDescargar.style.display = 'none';

        // Generar la imagen con html2canvas
        const canvas = await html2canvas(contenedor, { 
          scale: 3,
          backgroundColor: '#ffffff',
          logging: false,
          useCORS: true
        });

        // Obtener dimensiones del canvas
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        
        // Convertir canvas a imagen
        const imgData = canvas.toDataURL('image/png');

        // Crear PDF con jsPDF
        const { jsPDF } = window.jspdf;
        
        // Calcular dimensiones del PDF (landscape = horizontal)
        // Certificados suelen ser horizontales
        const pdf = new jsPDF({
          orientation: 'landscape', // horizontal
          unit: 'px',
          format: [imgWidth, imgHeight]
        });

        // Agregar la imagen al PDF
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

        // Descargar el PDF
        const nombreUsuario = localStorage.getItem('userRealName') || 'Usuario';
        const nombreArchivo = `Certificado_${nombreUsuario.replace(/\s+/g, '_')}_CertCode.pdf`;
        pdf.save(nombreArchivo);

        // Volver a mostrar el botón
        btnDescargar.style.display = 'block';

        // Cerrar el loading y mostrar éxito
        Swal.fire({
          icon: 'success',
          title: '¡Certificado descargado!',
          text: 'Tu certificado PDF se ha descargado correctamente',
          confirmButtonText: 'Aceptar',
          timer: 3000
        });

      } catch (err) {
        console.error("Error al generar el PDF:", err);
        
        btnDescargar.style.display = 'block';
        
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo generar el certificado PDF. Intenta de nuevo.',
          confirmButtonText: 'Aceptar'
        });
      }
    });
  } else {
    console.error('No se encontró el botón de descarga o el contenedor');
  }
});