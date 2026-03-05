// script.js

document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('btn-download');

  if (!btn) return;

  btn.addEventListener('click', function () {
    const element = document.getElementById('document-content');

    if (!element) {
      console.error('No se encontró el contenedor #document-content');
      return;
    }

    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10);
    const filename = `Incubalab_Portafolio_Emprendimientos_${dateStr}.pdf`;

    const options = {
      margin: [12, 10, 12, 10],
      filename: filename,
      image: {
        type: 'jpeg',
        quality: 0.98
      },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        scrollY: 0
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      },
      pagebreak: {
        mode: ['avoid-all', 'css', 'legacy']
      }
    };

    btn.disabled = true;
    btn.textContent = 'Generando PDF…';

    html2pdf()
      .set(options)
      .from(element)
      .save()
      .then(function () {
        btn.disabled = false;
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round"
               stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Descargar como PDF
        `;
      })
      .catch(function (err) {
        console.error('Error al generar el PDF:', err);
        btn.disabled = false;
        btn.textContent = 'Error — Reintentar';
      });
  });
});
$