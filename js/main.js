/**
 * Proyecto: Discover Estonia - Fase 4 (Programación Web - UNAD)
 * Descripción: Implementación de menús desplegables, slider automático/manual
 * y personalización dinámica del DOM por hora del día e idioma.
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. MENÚS DESPLEGABLES (Eventos mouseover y mouseout)
  // =========================================================================
  const dropdownItems = document.querySelectorAll('.has-dropdown');

  dropdownItems.forEach((item) => {
    const submenu = item.querySelector('.dropdown-menu');
    const trigger = item.querySelector('a');

    if (!submenu) return;

    // Mostrar submenú al pasar el cursor (mouseover)
    item.addEventListener('mouseover', () => {
      submenu.classList.add('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
    });

    // Ocultar submenú al retirar el cursor (mouseout)
    item.addEventListener('mouseout', () => {
      submenu.classList.remove('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });

    // Soporte accesible adicional para navegación por teclado (Escape)
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        submenu.classList.remove('is-open');
        if (trigger) {
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
      }
    });
  });

  // =========================================================================
  // 2. SLIDER DE IMÁGENES (setInterval + navegación manual)
  // =========================================================================
  const heroSlider = document.getElementById('hero-slider');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const indicatorContainer = document.getElementById('slider-dots');

  // Diapositivas con las imágenes reales del proyecto en /images
  const slides = [
    {
      image: 'images/hero-home.jpg',
      titleEs: 'Descubre Estonia',
      descEs: 'Un portal hacia paisajes que parecen suspendidos en el tiempo, bogs cubiertos de niebla y una conexión pura con la naturaleza del norte.',
      titleEn: 'Discover Estonia',
      descEn: 'A gateway to landscapes suspended in time, mist-covered bogs, and a pure connection with northern nature.'
    },
    {
      image: 'images/hero-naturaleza.jpg',
      titleEs: 'Naturaleza Intacta y Silencio Báltico',
      descEs: 'Más del 50% del territorio está cubierto por bosques salvajes y turberas milenarias protegidas.',
      titleEn: 'Untouched Nature & Baltic Silence',
      descEn: 'Over 50% of the territory is covered by wild forests and ancient protected peat bogs.'
    },
    {
      image: 'images/hero-cultura.jpg',
      titleEs: 'Historia Medieval y Canto Coral',
      descEs: 'Recorre las murallas del siglo XIII de Tallin y vive la tradición viva del festival Laulupidu.',
      titleEn: 'Medieval History & Choral Song',
      descEn: 'Walk along Tallinn’s 13th-century walls and experience the living tradition of the Laulupidu festival.'
    },
    {
      image: 'images/hero-tecnologia.jpg',
      titleEs: 'La Primera Nación 100% Digital',
      descEs: 'Cuna de la e-Residency y epicentro europeo de innovación tecnológica y servicios públicos en línea.',
      titleEn: 'The First 100% Digital Nation',
      descEn: 'Birthplace of e-Residency and European hub for technological innovation and online public services.'
    }
  ];

  let currentSlide = 0;
  let slideInterval = null;
  let currentLang = 'es';

  function renderSlide(index) {
    if (!heroSlider) return;
    const slide = slides[index];
    const heroTitle = document.getElementById('hero-title');
    const heroDesc = document.getElementById('hero-desc');

    heroSlider.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('${slide.image}')`;

    if (heroTitle && heroDesc) {
      heroTitle.textContent = currentLang === 'es' ? slide.titleEs : slide.titleEn;
      heroDesc.textContent = currentLang === 'es' ? slide.descEs : slide.descEn;
    }

    if (indicatorContainer) {
      const dots = indicatorContainer.querySelectorAll('.slider-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === index);
        dot.setAttribute('aria-current', idx === index ? 'true' : 'false');
      });
    }
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    renderSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderSlide(currentSlide);
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
  }

  if (heroSlider) {
    if (indicatorContainer) {
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = idx === 0 ? 'slider-dot active' : 'slider-dot';
        dot.setAttribute('aria-label', `Ir a la diapositiva ${idx + 1}`);
        dot.addEventListener('click', () => {
          currentSlide = idx;
          renderSlide(currentSlide);
          startAutoSlide();
        });
        indicatorContainer.appendChild(dot);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoSlide();
      });
    }

    heroSlider.addEventListener('mouseover', stopAutoSlide);
    heroSlider.addEventListener('mouseout', startAutoSlide);

    startAutoSlide();
  }

  // =========================================================================
  // 3. MENSAJES PERSONALIZADOS (Manipulación del DOM por hora e idioma)
  // =========================================================================
  const greetingBadge = document.getElementById('dynamic-greeting');
  const btnLangEs = document.getElementById('btn-lang-es');
  const btnLangEn = document.getElementById('btn-lang-en');

  const i18n = {
    es: {
      navInicio: 'Inicio',
      navNaturaleza: 'Naturaleza',
      navCultura: 'Cultura & Tradición',
      navTech: 'E-Estonia',
      ctaBtn: 'Explorar ahora',
      sec1Tag: 'Explora la diversidad',
      sec1Title: 'Tres mundos por descubrir',
      morning: '¡Buenos días! Bienvenido a Estonia — Hora local detectada',
      afternoon: '¡Buenas tardes! Explora el espíritu báltico — Hora local detectada',
      evening: '¡Buenas noches! Descubre la magia nocturna del norte — Hora local detectada'
    },
    en: {
      navInicio: 'Home',
      navNaturaleza: 'Nature',
      navCultura: 'Culture & Tradition',
      navTech: 'E-Estonia',
      ctaBtn: 'Explore now',
      sec1Tag: 'Explore diversity',
      sec1Title: 'Three worlds to discover',
      morning: 'Good morning! Welcome to Estonia — Local time detected',
      afternoon: 'Good afternoon! Explore the Baltic spirit — Local time detected',
      evening: 'Good evening! Discover the northern night magic — Local time detected'
    }
  };

  function updateGreetingByTime() {
    if (!greetingBadge) return;
    const now = new Date();
    const hour = now.getHours();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let timeKey = 'morning';
    if (hour >= 12 && hour < 19) {
      timeKey = 'afternoon';
    } else if (hour >= 19 || hour < 5) {
      timeKey = 'evening';
    }

    greetingBadge.textContent = `${i18n[currentLang][timeKey]} (${formattedTime})`;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    if (btnLangEs && btnLangEn) {
      btnLangEs.classList.toggle('active-lang', lang === 'es');
      btnLangEn.classList.toggle('active-lang', lang === 'en');
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });

    updateGreetingByTime();
    renderSlide(currentSlide);
  }

  if (btnLangEs) {
    btnLangEs.addEventListener('click', (e) => {
      e.preventDefault();
      applyLanguage('es');
    });
  }

  if (btnLangEn) {
    btnLangEn.addEventListener('click', (e) => {
      e.preventDefault();
      applyLanguage('en');
    });
  }

  updateGreetingByTime();
});