/* script.js - Comportamiento dinámico */

/* ---------- Mensaje según la hora ---------- */
function actualizarSaludo() {
  const saludoEl = document.getElementById('saludo');
  if (!saludoEl) return;
  const hora = new Date().getHours();
  let texto = '';

  if (hora < 12) {
    texto = '¡Buenos días! Prepárate para conocer lo mejor de las Fiestas del San Pedro.';
  } else if (hora < 18) {
    texto = '¡Buenas tardes! Disfruta de la cultura y tradición huilense.';
  } else {
    texto = '¡Buenas noches! Vive la magia y alegría del San Pedro.';
  }
  saludoEl.textContent = texto;
}
actualizarSaludo();

/* ---------- Menú desplegable (accesible) ---------- */
(function initMenu() {
  const hasSub = document.querySelector('.has-submenu');
  if (!hasSub) return;
  const toggle = hasSub.querySelector('.submenu-toggle');
  const submenu = hasSub.querySelector('.submenu');

  // Abrir/cerrar con mouse
  hasSub.addEventListener('mouseenter', () => {
    hasSub.classList.add('open');
    hasSub.setAttribute('aria-expanded', 'true');
  });
  hasSub.addEventListener('mouseleave', () => {
    hasSub.classList.remove('open');
    hasSub.setAttribute('aria-expanded', 'false');
  });

  // Soporte para teclado / accesibilidad
  toggle.addEventListener('click', (e) => {
    const abierto = hasSub.classList.toggle('open');
    hasSub.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    if (abierto) submenu.querySelector('a')?.focus();
  });

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hasSub.classList.remove('open');
      hasSub.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
})();

/* ---------- Slider de imágenes ---------- */
(function initSlider() {
  const imagenes = [
    'img/slider1.jpg',
    'img/slider2.jpg',
    'img/slider3.jpg',
    'img/slider4.jpg'
  ];
  const sliderImage = document.getElementById('sliderImage');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');
  let index = 0;
  let intervalo = null;
  const INTERVAL_MS = 4000;

  if (!sliderImage || !prevBtn || !nextBtn || !dotsContainer) return;

  // Crear dots
  imagenes.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.setAttribute('aria-label', `Ir a la imagen ${i+1}`);
    btn.addEventListener('click', () => {
      irA(i);
      reiniciarIntervalo();
    });
    dotsContainer.appendChild(btn);
  });

  const dots = Array.from(dotsContainer.children);

  function render() {
    sliderImage.src = imagenes[index];
    // actualizar alt (mejorar accesibilidad)
    sliderImage.alt = `Imagen ${index+1} del festival`;
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  function siguiente() {
    index = (index + 1) % imagenes.length;
    render();
  }

  function anterior() {
    index = (index - 1 + imagenes.length) % imagenes.length;
    render();
  }

  function irA(i) {
    index = (i + imagenes.length) % imagenes.length;
    render();
  }

  nextBtn.addEventListener('click', () => { siguiente(); reiniciarIntervalo(); });
  prevBtn.addEventListener('click', () => { anterior(); reiniciarIntervalo(); });

  // Pausa al pasar el ratón (mejora la experiencia)
  const sliderRoot = document.getElementById('slider');
  sliderRoot.addEventListener('mouseenter', pauseInterval);
  sliderRoot.addEventListener('mouseleave', startInterval);

  // Intervalo automático
  function startInterval(){
    if (intervalo) return;
    intervalo = setInterval(siguiente, INTERVAL_MS);
  }
  function pauseInterval(){
    if (intervalo) { clearInterval(intervalo); intervalo = null; }
  }
  function reiniciarIntervalo(){
    pauseInterval();
    startInterval();
  }

  // Inicialización
  render();
  startInterval();

  // Navegación por teclado: ← y → cuando el slider tiene foco
  sliderRoot.tabIndex = 0;
  sliderRoot.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { siguiente(); reiniciarIntervalo(); }
    if (e.key === 'ArrowLeft') { anterior(); reiniciarIntervalo(); }
  });
})();

/* ---------- Footer: año actual ---------- */
(function setYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
