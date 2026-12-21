/* VAN PRINT — interacciones del sitio */
(function () {
  'use strict';
  var WA_NUMBER = '212656905906'; // número de WhatsApp: formato internacional, sin +, espacios ni 0 inicial

  // Móvil (Android, iPhone, iPad): wa.me en la misma pestaña -> el sistema abre la app de WhatsApp directamente.
  // Ordenador: WhatsApp Web directamente, sin la página intermedia "Abrir WhatsApp" de wa.me.
  var ua = navigator.userAgent || '';
  var IS_MOBILE = /Android|iPhone|iPad|iPod|Mobile|IEMobile|Opera Mini/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // iPadOS

  function waUrl(msg) {
    var text = msg ? encodeURIComponent(msg) : '';
    if (IS_MOBILE) return 'https://wa.me/' + WA_NUMBER + (text ? '?text=' + text : '');
    return 'https://web.whatsapp.com/send?phone=' + WA_NUMBER + (text ? '&text=' + text : '');
  }

  function openWa(url) {
    if (IS_MOBILE) { window.location.href = url; return; }
    var w = window.open(url, '_blank');
    if (w) { w.opener = null; } else { window.location.href = url; } // si el navegador bloquea la ventana
  }

  // Compartido con el personalizador de productos (customizer.js)
  // Cloudinary (opcional): con estos 2 datos, las imágenes del cliente llegan solas como enlaces en el mensaje.
  // Los dos son públicos. NUNCA pongas aquí el "API Secret".
  var CLOUDINARY = { name: 'nidffcsb', preset: 'VAN PRINT' };
  window.VANPRINT = { waUrl: waUrl, openWa: openWa, isMobile: IS_MOBILE, cloud: CLOUDINARY };

  // 1) Todos los enlaces con data-wa abren WhatsApp con un mensaje ya escrito
  //    (el HTML ya trae un enlace https://wa.me/...?text=... válido aunque JavaScript no cargue)
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waUrl(a.getAttribute('data-wa'));
    a.rel = 'noopener noreferrer';
    if (IS_MOBILE) a.removeAttribute('target'); else a.target = '_blank';
    a.addEventListener('click', function () {
      // Eventos de conversión (si instalas Google Analytics 4 o Meta Pixel)
      if (window.gtag) window.gtag('event', 'whatsapp_click', { label: a.getAttribute('data-wa') || '' });
      if (window.fbq) window.fbq('track', 'Contact');
    });
  });

  // 2) Formulario de pedido -> mensaje de WhatsApp
  document.querySelectorAll('form[data-wa-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [form.getAttribute('data-wa-form')];
      form.querySelectorAll('[name]').forEach(function (f) {
        if (f.value && f.value.trim()) lines.push('• ' + f.getAttribute('data-label') + ': ' + f.value.trim());
      });
      if (window.gtag) window.gtag('event', 'whatsapp_form');
      openWa(waUrl(lines.join('\n')));
    });
  });

  // 3) Menú móvil
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.main-nav');
  function setHdr() {
    if (header) document.documentElement.style.setProperty('--hdr', header.getBoundingClientRect().bottom + 'px');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setHdr();
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // 4) Sombra de la cabecera al hacer scroll
  window.addEventListener('scroll', function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // 5) Animaciones de entrada
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
