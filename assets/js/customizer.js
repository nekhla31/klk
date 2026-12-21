/* =========================================================
   VAN PRINT — Personalizador de productos
   El cliente sube su imagen, la ve sobre el producto, la mueve / escala
   y la envía por WhatsApp. Todo ocurre en el navegador (sin servidor):
   compatible con GitHub Pages.
   Uso en una página:  <div data-customizer data-types="tshirt,hoodie"></div>
   Tipos: tshirt, hoodie, mug, card, tote, cushion, frame (cuadro vertical), frameh (horizontal)
   ========================================================= */
(function () {
  'use strict';
  var roots = document.querySelectorAll('[data-customizer]');
  if (!roots.length || !window.HTMLCanvasElement || !window.Path2D) return;

  var LANG = (document.documentElement.lang || 'es').slice(0, 2) === 'fr' ? 'fr' : 'es';
  var TXT = {
    es: {
      types: { tshirt: 'Camiseta', hoodie: 'Sudadera', mug: 'Taza', card: 'Tarjeta de visita', tote: 'Bolsa tote', cushion: 'Cojín', frame: 'Cuadro vertical', frameh: 'Cuadro horizontal' },
      colors: { white: 'Blanco', black: 'Negro', grey: 'Gris', navy: 'Azul marino', red: 'Rojo', natural: 'Natural' },
      product: 'Producto', color: 'Color', fit: 'Talla', fitNone: 'por confirmar', size: 'Tamaño del diseño',
      upload: 'Subir mi diseño', change: 'Cambiar imagen',
      drop: 'Pulsa aquí o arrastra tu imagen', formats: 'PNG, JPG o WEBP · Ideal: PNG con fondo transparente',
      center: '⟲ Centrar', remove: '✕ Quitar', hint: 'Arrastra el diseño para moverlo',
      stepsTitle: 'Envíanos tu diseño en 2 pasos', sendTitle: 'Envíanos tu diseño',
      stepMsg: 'Enviar el mensaje a VAN PRINT', stepImg: 'Enviar mis imágenes',
      sendAll: 'Enviar mi diseño por WhatsApp', save: 'Guardar mi vista previa',
      privacy: '🔒 Tu imagen no se sube a ningún servidor: solo se usa en tu navegador.',
      privacyCloud: '🔒 Tu imagen solo se sube cuando pulsas enviar. Se guarda en Cloudinary y quien tenga el enlace del mensaje puede verla.',
      sent: '💬 Envía el mensaje, vuelve a esta página y pulsa el paso 2: elige WhatsApp y el chat de VAN PRINT.',
      shared: '✅ Si has elegido el chat de VAN PRINT, tus imágenes ya están en camino. ¡Gracias!',
      saved: '✅ Vista previa guardada. En el chat de WhatsApp, pulsa 📎 y adjúntala con tu archivo original.',
      paste: '📋 Vista previa copiada. En el chat de WhatsApp pulsa Ctrl+V (Cmd+V en Mac) y envía. Adjunta también tu archivo original con 📎.',
      attach: '✅ Vista previa descargada. En el chat de WhatsApp, pulsa 📎 y adjúntala con tu archivo original.',
      uploading: '⏳ Subiendo tus imágenes…', ready: '✅ Imágenes incluidas en el mensaje. Si WhatsApp no se ha abierto, pulsa otra vez el botón.',
      changed: 'Has cambiado el diseño durante la subida. Pulsa enviar otra vez.',
      upFail: '⚠️ No se han podido subir las imágenes. Pulsa enviar otra vez y adjúntalas en el chat.',
      msgAttach: 'Ahora os envío la vista previa y mi diseño original. ¿Me pasáis presupuesto?',
      msgLinks: '• Vista previa: {mock}\n• Diseño original: {orig}\n¿Me pasáis presupuesto?',
      disclaimer: 'Vista previa orientativa. Antes de imprimir te enviamos la prueba definitiva.',
      noImage: 'Primero sube tu diseño 🙂',
      lowRes: '⚠️ Tu imagen es pequeña ({w}×{h} px). Para una impresión nítida, envíanos el archivo en mayor calidad.',
      badFile: 'No hemos podido abrir este archivo. Prueba con una imagen PNG o JPG.',
      saveFail: 'Tu navegador no permite guardar la vista previa. Haz una captura de pantalla y envíanosla.',
      msg: 'Hola VAN PRINT 👋 He diseñado mi producto en vuestra web:\n• Producto: {p}\n• Color: {c}{s}\n• Mi archivo: {f}{bg}\n{end}',
      msgFit: '\n• Talla: {s}',
      msgBg: '\n• Fondo: quitar el fondo (sin fondo)',
      rotation: 'Rotación', rotate90: '↻ 90°',
      bg: 'Fondo de la imagen', bgOn: '✨ Quitar el fondo', bgTol: 'Intensidad',
      bgAll: 'Quitar también el fondo dentro del diseño (p. ej. dentro de las letras)',
      bgHelp: 'Funciona mejor con logos sobre fondo liso (blanco o de un solo color). Si se borra parte del diseño, baja la intensidad.',
      bgAlready: '✅ Tu imagen ya tiene el fondo transparente.',
      bgNone: 'No hemos detectado un fondo liso. Prueba a subir la intensidad o envíanos la imagen: quitamos el fondo nosotros.',
      bgFail: 'No se ha podido quitar el fondo de esta imagen en tu navegador. Envíanosla y lo hacemos nosotros.',
      fileName: 'vanprint-mi-diseno', aria: 'Vista previa del producto con tu diseño'
    },
    fr: {
      types: { tshirt: 'T-shirt', hoodie: 'Sweat', mug: 'Mug', card: 'Carte de visite', tote: 'Tote bag', cushion: 'Coussin', frame: 'Tableau vertical', frameh: 'Tableau horizontal' },
      colors: { white: 'Blanc', black: 'Noir', grey: 'Gris', navy: 'Bleu marine', red: 'Rouge', natural: 'Naturel' },
      product: 'Produit', color: 'Couleur', fit: 'Taille', fitNone: 'à préciser', size: 'Taille du design',
      upload: 'Importer mon design', change: 'Changer d’image',
      drop: 'Cliquez ici ou glissez votre image', formats: 'PNG, JPG ou WEBP · Idéal : PNG à fond transparent',
      center: '⟲ Centrer', remove: '✕ Retirer', hint: 'Faites glisser le design pour le déplacer',
      stepsTitle: 'Envoyez-nous votre design en 2 étapes', sendTitle: 'Envoyez-nous votre design',
      stepMsg: 'Envoyer le message à VAN PRINT', stepImg: 'Envoyer mes images',
      sendAll: 'Envoyer mon design sur WhatsApp', save: 'Enregistrer mon aperçu',
      privacy: '🔒 Votre image n’est envoyée sur aucun serveur : elle reste dans votre navigateur.',
      privacyCloud: '🔒 Votre image n’est mise en ligne que lorsque vous cliquez sur envoyer. Elle est stockée chez Cloudinary et visible par toute personne ayant le lien du message.',
      sent: '💬 Envoyez le message, revenez sur cette page et appuyez sur l’étape 2 : choisissez WhatsApp puis la discussion VAN PRINT.',
      shared: '✅ Si vous avez choisi la discussion VAN PRINT, vos images sont en route. Merci !',
      saved: '✅ Aperçu enregistré. Dans WhatsApp, appuyez sur 📎 et joignez-le avec votre fichier original.',
      paste: '📋 Aperçu copié. Dans la discussion WhatsApp, faites Ctrl+V (Cmd+V sur Mac) et envoyez. Joignez aussi votre fichier original avec 📎.',
      attach: '✅ Aperçu téléchargé. Dans la discussion WhatsApp, cliquez sur 📎 et joignez-le avec votre fichier original.',
      uploading: '⏳ Envoi de vos images…', ready: '✅ Images ajoutées au message. Si WhatsApp ne s’est pas ouvert, cliquez à nouveau sur le bouton.',
      changed: 'Vous avez modifié le design pendant l’envoi. Cliquez à nouveau sur envoyer.',
      upFail: '⚠️ Les images n’ont pas pu être mises en ligne. Cliquez à nouveau sur envoyer et joignez-les dans la discussion.',
      msgAttach: 'Je vous envoie l’aperçu et mon design original. Pouvez-vous m’envoyer un devis ?',
      msgLinks: '• Aperçu : {mock}\n• Design original : {orig}\nPouvez-vous m’envoyer un devis ?',
      disclaimer: 'Aperçu indicatif. Nous vous envoyons le BAT définitif avant impression.',
      noImage: 'Importez d’abord votre design 🙂',
      lowRes: '⚠️ Votre image est petite ({w}×{h} px). Pour une impression nette, envoyez-nous le fichier en meilleure qualité.',
      badFile: 'Impossible d’ouvrir ce fichier. Essayez avec une image PNG ou JPG.',
      saveFail: 'Votre navigateur ne permet pas d’enregistrer l’aperçu. Faites une capture d’écran et envoyez-la-nous.',
      msg: 'Bonjour VAN PRINT 👋 J’ai créé mon produit sur votre site :\n• Produit : {p}\n• Couleur : {c}{s}\n• Mon fichier : {f}{bg}\n{end}',
      msgFit: '\n• Taille : {s}',
      msgBg: '\n• Fond : à supprimer (sans fond)',
      rotation: 'Rotation', rotate90: '↻ 90°',
      bg: 'Fond de l’image', bgOn: '✨ Supprimer le fond', bgTol: 'Intensité',
      bgAll: 'Supprimer aussi le fond à l’intérieur du design (ex. dans les lettres)',
      bgHelp: 'Fonctionne au mieux avec un logo sur fond uni (blanc ou une seule couleur). Si une partie du design disparaît, baissez l’intensité.',
      bgAlready: '✅ Votre image a déjà un fond transparent.',
      bgNone: 'Aucun fond uni détecté. Augmentez l’intensité ou envoyez-nous l’image : nous supprimerons le fond pour vous.',
      bgFail: 'Impossible de supprimer le fond de cette image dans votre navigateur. Envoyez-la-nous, nous le ferons.',
      fileName: 'vanprint-mon-design', aria: 'Aperçu du produit avec votre design'
    }
  };
  var t = TXT[LANG];

  // ---------- Pedido de tarjetas de visita ----------
  // Opciones que ve el cliente: cambia, añade o quita valores aquí (el primero, o "def", sale ya elegido)
  var CARD = {
    es: {
      hi: 'Hola VAN PRINT 👋 Quiero pedir tarjetas de visita:',
      opts: [
        { k: 'qty', l: 'Cantidad', v: ['100', '500', '1000', '2000', '3000'] },
        { k: 'print', l: 'Impresión', v: ['Una cara', 'Doble cara'], def: 1 },
        { k: 'lam', l: 'Laminado', v: ['Mate', 'Brillo'] },
        { k: 'paper', l: 'Papel', v: ['350 g – Estándar'] },
        { k: 'corner', l: 'Esquinas', v: ['Rectas', 'Redondeadas'] }
      ],
      design: 'Diseño', designQ: '¿Quieres que te hagamos el diseño?', no: 'No, ya tengo mi diseño', yes: 'Sí, diseñadla vosotros',
      noS: 'No, tengo mi diseño', yesS: 'Sí, quiero que lo hagáis vosotros',
      total: 'Total', quote: 'Presupuesto gratis por WhatsApp',
      a: 'Anverso', b: 'Reverso', upA: 'Sube el anverso', upB: 'Sube el reverso',
      types: 'Archivos: PNG, JPG, PDF, AI, PSD · Máx. 10 MB', pick: 'Pulsa para elegir el archivo o arrástralo aquí', change: 'Pulsa para cambiarlo', del: '✕ Quitar',
      big: 'Este archivo pesa más de 10 MB. Envíanoslo directamente en el chat de WhatsApp.',
      bad: 'Formato no admitido. Usa PNG, JPG, PDF, AI o PSD.',
      doc: 'Archivo listo para enviar', needA: 'Sube primero el anverso, o elige que hagamos el diseño nosotros 🙂',
      needB: 'Falta el reverso: súbelo o elige «Una cara».', view: 'vista previa', orig: 'archivo original'
    },
    fr: {
      hi: 'Bonjour VAN PRINT 👋 Je souhaite commander des cartes de visite :',
      opts: [
        { k: 'qty', l: 'Quantité', v: ['100', '500', '1000', '2000', '3000'] },
        { k: 'print', l: 'Impression', v: ['Recto', 'Recto verso'], def: 1 },
        { k: 'lam', l: 'Pelliculage', v: ['Mat', 'Brillant'] },
        { k: 'paper', l: 'Papier', v: ['350 g – Standard'] },
        { k: 'corner', l: 'Coins', v: ['Droits', 'Arrondis'] }
      ],
      design: 'Conception', designQ: 'Voulez-vous que nous créions le design ?', no: 'Non, j’ai déjà mon design', yes: 'Oui, créez-le pour moi',
      noS: 'Non, j’ai mon design', yesS: 'Oui, je souhaite que vous le créiez',
      total: 'Total', quote: 'Devis gratuit sur WhatsApp',
      a: 'Recto', b: 'Verso', upA: 'Importer le recto', upB: 'Importer le verso',
      types: 'Fichiers : PNG, JPG, PDF, AI, PSD · Max. 10 Mo', pick: 'Cliquez pour choisir le fichier ou glissez-le ici', change: 'Cliquez pour le changer', del: '✕ Retirer',
      big: 'Ce fichier dépasse 10 Mo. Envoyez-le-nous directement dans la discussion WhatsApp.',
      bad: 'Format non accepté. Utilisez PNG, JPG, PDF, AI ou PSD.',
      doc: 'Fichier prêt à envoyer', needA: 'Importez d’abord le recto, ou choisissez que nous créions le design 🙂',
      needB: 'Il manque le verso : importez-le ou choisissez « Recto ».', view: 'aperçu', orig: 'fichier original'
    }
  }[LANG];
  var DOC = /\.(pdf|ai|psd)$/i, MAX_FILE = 10 * 1024 * 1024; // 10 MB: límite del plan gratuito de Cloudinary

  var VP = window.VANPRINT || {
    isMobile: /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),
    waUrl: function (m) { return 'https://wa.me/212656905906?text=' + encodeURIComponent(m); },
    openWa: function (u) { window.open(u, '_blank'); }
  };

  // Cuenta de Cloudinary (se configura en main.js). Vacía = las imágenes se envían a mano.
  var CLOUD = VP.cloud || {};
  var USE_CLOUD = !!(CLOUD.name && CLOUD.preset && window.fetch && window.Promise);

  var ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z"/></svg>';

  var COLORS = { white: '#f4f4f6', black: '#1d1d22', grey: '#9b9ca4', navy: '#1f2b4d', red: '#c4262e', natural: '#eee3c8' };
  var DARK = { black: true, navy: true, red: true };

  // Tallas que se ofrecen en camisetas y sudaderas (cambia esta lista si hace falta)
  var SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  // Formas dibujadas en un lienzo de 240×240. area = zona de impresión [x, y, ancho, alto]
  var SHAPES = {
    tshirt: {
      sizes: true, colors: ['white', 'black', 'grey', 'navy', 'red'], bx: [12, 228], shade: 'cloth',
      body: 'M80 28 40 48 12 92l34 18 12-17v123h124V93l12 17 34-18-28-44-40-20c-8 15-24 23-40 23s-32-8-40-23Z',
      lines: ['M80 28c8 15 24 23 40 23s32-8 40-23'], area: [84, 68, 72, 100]
    },
    hoodie: {
      sizes: true, colors: ['black', 'grey', 'white', 'navy', 'red'], bx: [16, 224], shade: 'cloth',
      body: 'M86 40c6-16 62-16 68 0l40 18 30 98-30 10-14-52v116H60V114l-14 52-30-10 30-98Z',
      over: [{ d: 'M86 40c0 26 16 40 34 40s34-14 34-40c-6-16-62-16-68 0Z', a: 0.16 }],
      lines: ['M110 80v26', 'M130 80v26', 'M86 184h68v32H86Z'], area: [84, 94, 72, 82]
    },
    mug: {
      colors: ['white'], bx: [44, 172], shade: 'cylinder',
      back: [{ d: 'M172 86h14a30 30 0 0 1 0 60h-14', w: 13 }],
      body: 'M44 52h128v132a24 24 0 0 1-24 24H68a24 24 0 0 1-24-24Z', rim: [108, 52, 64, 10], area: [56, 74, 104, 116]
    },
    card: {
      colors: ['white', 'black'], bx: [20, 220], shade: 'paper', full: true,
      body: 'M26 56h188a6 6 0 0 1 6 6v118a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6V62a6 6 0 0 1 6-6Z', area: [20, 56, 200, 130]
    },
    tote: {
      colors: ['natural', 'black', 'white'], bx: [44, 196], shade: 'cloth',
      back: [{ d: 'M86 96c0-50 30-50 30 0', w: 6 }, { d: 'M124 96c0-50 30-50 30 0', w: 6 }],
      body: 'M50 94h140l6 132H44Z', area: [72, 116, 96, 92]
    },
    // inner = hueco del marco donde va la imagen (la imagen lo llena entero)
    frame: {
      colors: ['black', 'white', 'natural'], bx: [48, 192], shade: 'cloth',
      body: 'M48 20H192V210H48Z', inner: 'M57 29H183V201H57Z', area: [57, 29, 126, 172]
    },
    frameh: {
      colors: ['black', 'white', 'natural'], bx: [16, 224], shade: 'cloth',
      body: 'M16 44H224V196H16Z', inner: 'M25 53H215V187H25Z', area: [25, 53, 190, 134]
    },
    cushion: {
      colors: ['white', 'grey', 'natural', 'black'], bx: [28, 212], shade: 'pillow',
      body: 'M40 46Q120 34 200 46Q212 120 200 194Q120 206 40 194Q28 120 40 46Z', area: [54, 58, 132, 124]
    }
  };

  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function build(root) {
    var types = (root.getAttribute('data-types') || 'tshirt').split(',').map(function (s) { return s.trim(); })
      .filter(function (s) { return SHAPES[s]; });
    if (!types.length) types = ['tshirt'];
    var isCard = types.length === 1 && types[0] === 'card';

    function cardForm() {
      return '<div class="cz-form">' + CARD.opts.map(function (o) {
        return '<label class="cz-frow"><span>' + o.l + '</span><select data-opt="' + o.k + '">' + o.v.map(function (v, i) {
          return '<option value="' + i + '"' + (i === (o.def || 0) ? ' selected' : '') + '>' + v + '</option>';
        }).join('') + '</select></label>';
      }).join('') +
        '<fieldset class="cz-design"><legend>' + CARD.design + '</legend><p class="cz-small">' + CARD.designQ + '</p>' +
          '<label><input type="radio" name="cz-design" value="0" checked> ' + CARD.no + '</label>' +
          '<label><input type="radio" name="cz-design" value="1"> ' + CARD.yes + '</label></fieldset>' +
        '<div class="cz-total"><b>' + CARD.total + '</b><span>' + CARD.quote + '</span></div></div>';
    }
    function cardZones() {
      return '<div class="cz-zones">' + ['a', 'b'].map(function (f) {
        return '<div class="cz-zone" data-face="' + f + '"><b>' + (f === 'a' ? CARD.upA : CARD.upB) + '</b><small>' + CARD.types + '</small>' +
          '<label class="cz-zbox"><input type="file" accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp,.pdf,.ai,.psd" aria-label="' + (f === 'a' ? CARD.upA : CARD.upB) + '">' +
          '<span class="cz-zico">⬆️</span><span class="cz-zname"></span><small class="cz-zhint"></small></label>' +
          '<button type="button" class="cz-mini cz-zdel" hidden>' + CARD.del + '</button></div>';
      }).join('') + '</div>';
    }

    var html =
      '<div class="cz">' +
        '<div class="cz-stage">' +
          '<canvas width="1000" height="1000" tabindex="0" role="img" aria-label="' + t.aria + '"></canvas>' +
          '<button type="button" class="cz-drop"><span class="cz-drop-ico">⬆️</span><b>' + t.upload + '</b><small>' + t.drop + '</small></button>' +
          '<p class="cz-hint">' + t.hint + '</p>' +
          (isCard ? '<div class="cz-faces"><button type="button" class="cz-tab" data-side="a">' + CARD.a + '</button><button type="button" class="cz-tab" data-side="b">' + CARD.b + '</button></div>' : '') +
        '</div>' +
        '<div class="cz-panel">' +
          (types.length > 1 ? '<div><span class="cz-label">' + t.product + '</span><div class="cz-tabs">' +
            types.map(function (ty) { return '<button type="button" class="cz-tab" data-type="' + ty + '">' + t.types[ty] + '</button>'; }).join('') +
          '</div></div>' : '') +
          (isCard ? cardForm() : '') +
          '<div class="cz-opts">' +
          '<div class="cz-colors-wrap"><span class="cz-label">' + t.color + '</span><div class="cz-swatches"></div></div>' +
          '<div class="cz-sizes-wrap"><span class="cz-label">' + t.fit + '</span><div class="cz-sizes">' +
            SIZES.map(function (s) { return '<button type="button" class="cz-size" data-size="' + s + '" aria-pressed="false">' + s + '</button>'; }).join('') +
          '</div></div></div>' +
          '<div' + (isCard ? ' hidden' : '') + '><label class="btn btn-dark cz-upload"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,image/*" hidden><span class="cz-upload-txt">⬆️ ' + t.upload + '</span></label>' +
          '<p class="cz-small" style="margin-top:8px">' + t.formats + '</p></div>' +
          (isCard ? cardZones() : '') +
          '<div class="cz-edit" hidden><span class="cz-label">' + t.size + '</span>' +
            '<input class="cz-range" type="range" min="20" max="160" value="100" aria-label="' + t.size + '">' +
            '<span class="cz-label">' + t.rotation + ' <output class="cz-rot-val">0°</output></span>' +
            '<input class="cz-range cz-rot" type="range" min="-180" max="180" step="1" value="0" aria-label="' + t.rotation + '">' +
            '<div class="cz-row"><button type="button" class="cz-mini cz-center">' + t.center + '</button><button type="button" class="cz-mini cz-r90">' + t.rotate90 + '</button><button type="button" class="cz-mini cz-remove">' + t.remove + '</button></div>' +
            '<div class="cz-bg"><span class="cz-label">' + t.bg + '</span>' +
              '<label class="cz-switch"><input type="checkbox" class="cz-bg-on"><span class="cz-switch-ui"></span><b>' + t.bgOn + '</b></label>' +
              '<div class="cz-bg-opts" hidden>' +
                '<span class="cz-sub">' + t.bgTol + '</span>' +
                '<input class="cz-range cz-tol" type="range" min="5" max="130" value="40" aria-label="' + t.bgTol + '">' +
                '<label class="cz-check"><input type="checkbox" class="cz-bg-all"> ' + t.bgAll + '</label>' +
                '<p class="cz-small">' + t.bgHelp + '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<p class="cz-warn" hidden></p>' +
          '<div class="cz-steps"><span class="cz-label cz-steps-title"></span>' +
            '<a class="btn btn-wa cz-send" href="#" rel="noopener noreferrer"></a>' +
            '<button type="button" class="btn btn-outline cz-save"></button>' +
            '<p class="cz-note" hidden></p>' +
          '</div>' +
          '<p class="cz-small"><span class="cz-privacy"></span><br>' + t.disclaimer + '</p>' +
        '</div>' +
      '</div>';
    root.innerHTML = html;

    var q = function (s) { return root.querySelector(s); };
    var st = {
      type: types[0], color: SHAPES[types[0]].colors[0], size: '', img: null, orig: null, file: null, url: null,
      rot: 0, bgOn: false, bgAll: false, tol: 40, bgTm: 0,
      x: 120, y: 120, w: 0, h: 0, baseW: 0, ratio: 1, pct: 100, dragging: false, mock: null, tm: 0, raf: 0,
      canvas: q('canvas'), stage: q('.cz-stage'), input: q('input[type=file]'), range: q('.cz-range'),
      edit: q('.cz-edit'), warn: q('.cz-warn'), note: q('.cz-note'), send: q('.cz-send'), swatches: q('.cz-swatches')
    };
    st.ctx = st.canvas.getContext('2d');

    // ---------- Caras (las tarjetas tienen anverso "a" y reverso "b"; el resto de productos solo "a") ----------
    var FK = ['img', 'orig', 'file', 'url', 'doc', 'rot', 'bgOn', 'bgAll', 'tol', 'x', 'y', 'w', 'h', 'baseW', 'ratio', 'pct'];
    var faces = {}, blank;
    st.doc = false; st.face = 'a'; st.card = {}; st.design = false;
    if (isCard) CARD.opts.forEach(function (o) { st.card[o.k] = o.def || 0; });
    function snap() { var o = {}; FK.forEach(function (k) { o[k] = st[k]; }); return o; }
    blank = snap();
    function swap(f) { // cambia de cara sin tocar la interfaz
      if (f === st.face) return;
      faces[st.face] = snap(); st.face = f;
      var o = faces[f] || blank; FK.forEach(function (k) { st[k] = o[k]; });
    }
    function getFace(f) { return f === st.face ? st : (faces[f] || blank); }
    function sides() { // caras con archivo que se van a enviar
      if (!isCard) return ['a'];
      return (st.card.print ? ['a', 'b'] : ['a']).filter(function (f) { return !!getFace(f).file; });
    }
    function hasAny() { return isCard ? sides().length > 0 : !!st.img; }
    function setFace(f) {
      if (f !== st.face) {
        if (st.bgTm) { clearTimeout(st.bgTm); applyBg(); }
        swap(f);
      }
      syncFace(); draw();
    }
    function syncFace() {
      if (!isCard) return;
      st.range.value = st.pct; st.rotRange.value = st.rot; st.rotVal.textContent = st.rot + '°';
      q('.cz-bg-on').checked = st.bgOn; q('.cz-bg-opts').hidden = !st.bgOn;
      q('.cz-bg-all').checked = st.bgAll; q('.cz-tol').value = st.tol;
      st.edit.hidden = !st.img;
      st.stage.classList.toggle('has-img', !!(st.img || st.doc));
      q('.cz-hint').hidden = !st.img;
      q('.cz-drop b').textContent = st.face === 'a' ? CARD.upA : CARD.upB;
      q('.cz-faces').hidden = !st.card.print;
      root.querySelectorAll('[data-side]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-side') === st.face); });
      root.querySelectorAll('.cz-zone').forEach(function (z) {
        var f = z.getAttribute('data-face'), file = getFace(f).file;
        z.hidden = f === 'b' && !st.card.print;
        z.classList.toggle('ok', !!file);
        z.querySelector('.cz-zico').textContent = file ? '✅' : '⬆️';
        z.querySelector('.cz-zname').textContent = file ? file.name : CARD.pick;
        z.querySelector('.cz-zhint').textContent = file ? CARD.change : '';
        z.querySelector('.cz-zdel').hidden = !file;
      });
    }
    function pick() { (isCard ? q('.cz-zone[data-face="' + st.face + '"] input') : st.input).click(); }

    function showWarn(msg) { st.warn.textContent = msg || ''; st.warn.hidden = !msg; }
    function showNote(msg) { st.note.textContent = msg || ''; st.note.hidden = !msg; }

    // ---------- Colores y tipos ----------
    function drawSwatches() {
      var cols = SHAPES[st.type].colors;
      if (cols.indexOf(st.color) < 0) st.color = cols[0];
      q('.cz-colors-wrap').hidden = cols.length < 2;
      q('.cz-sizes-wrap').hidden = !SHAPES[st.type].sizes;
      q('.cz-opts').hidden = cols.length < 2 && !SHAPES[st.type].sizes;
      st.swatches.innerHTML = cols.map(function (c) {
        return '<button type="button" class="cz-sw" data-color="' + c + '" style="background:' + COLORS[c] + '" aria-label="' + t.colors[c] + '" title="' + t.colors[c] + '" aria-pressed="' + (c === st.color) + '"></button>';
      }).join('');
    }
    function markTabs() {
      root.querySelectorAll('.cz-tab[data-type]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-type') === st.type); });
    }
    root.addEventListener('click', function (e) {
      var tab = e.target.closest('.cz-tab'), sw = e.target.closest('.cz-sw'), sz = e.target.closest('.cz-size');
      if (tab && tab.hasAttribute('data-side')) { setFace(tab.getAttribute('data-side')); return; }
      if (tab) { st.type = tab.getAttribute('data-type'); markTabs(); drawSwatches(); if (st.img) fit(true); update(); }
      if (sw) { st.color = sw.getAttribute('data-color'); drawSwatches(); update(); }
      if (sz) { // la talla no cambia la imagen: solo se actualiza el mensaje
        st.size = sz.getAttribute('data-size');
        root.querySelectorAll('.cz-size').forEach(function (b) { b.setAttribute('aria-pressed', b === sz); });
        updateLink();
      }
    });

    // ---------- Imagen ----------
    function fit(keepPct) {
      var a = SHAPES[st.type].area;
      var iw = st.img.naturalWidth || st.img.width || 300, ih = st.img.naturalHeight || st.img.height || 300;
      var s = Math.min(a[2] / iw, a[3] / ih) * (SHAPES[st.type].full ? 0.7 : 0.9);
      // Diseño con las proporciones de una tarjeta: ocupa toda la tarjeta
      if (SHAPES[st.type].inner) s = Math.max(a[2] / iw, a[3] / ih);
      if (SHAPES[st.type].full && Math.abs((ih / iw) / (a[3] / a[2]) - 1) < 0.08) s = Math.max(a[2] / iw, a[3] / ih);
      st.baseW = iw * s; st.ratio = ih / iw;
      if (!keepPct) { st.pct = 100; st.range.value = 100; }
      st.x = a[0] + a[2] / 2; st.y = a[1] + a[3] / 2;
      sizeIt();
    }
    function sizeIt() { st.w = st.baseW * st.pct / 100; st.h = st.w * st.ratio; }

    function loadFile(file) {
      if (!file) return;
      var face = st.face;
      if (isCard) {
        if (file.size > MAX_FILE) { showWarn(CARD.big); return; }
        if (DOC.test(file.name)) { // PDF, AI, PSD: el navegador no puede dibujarlos, pero se envían igual
          if (st.url) URL.revokeObjectURL(st.url);
          st.img = st.orig = st.url = null; st.doc = true; st.file = file; st.bgOn = false;
          showWarn(''); showNote(''); syncFace(); update(); return;
        }
        if (!/\.(png|jpe?g|webp)$/i.test(file.name)) { showWarn(CARD.bad); return; }
      }
      if (!/^image\//.test(file.type) && !/\.(png|jpe?g|webp|gif|svg)$/i.test(file.name)) { showWarn(t.badFile); return; }
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        if (isCard) setFace(face);
        st.doc = false;
        if (st.url) URL.revokeObjectURL(st.url);
        st.url = url; st.orig = st.img = img; st.file = file;
        st.rot = 0; st.rotRange.value = 0; st.rotVal.textContent = '0°';
        fit(false);
        st.stage.classList.add('has-img'); st.edit.hidden = false;
        q('.cz-upload-txt').textContent = '🔄 ' + t.change;
        var w = img.naturalWidth, h = img.naturalHeight;
        showWarn(w && w < 800 && !/svg/i.test(file.type) ? fmt(t.lowRes, { w: w, h: h }) : '');
        showNote('');
        syncFace();
        if (st.bgOn) applyBg(); else update();
      };
      img.onerror = function () { URL.revokeObjectURL(url); showWarn(t.badFile); };
      img.src = url;
    }
    st.input.addEventListener('change', function () { loadFile(st.input.files[0]); st.input.value = ''; });
    q('.cz-drop').addEventListener('click', pick);
    st.canvas.addEventListener('click', function () { if (!st.img) pick(); });
    ['dragenter', 'dragover'].forEach(function (ev) {
      st.stage.addEventListener(ev, function (e) { e.preventDefault(); st.stage.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      st.stage.addEventListener(ev, function (e) { e.preventDefault(); st.stage.classList.remove('over'); });
    });
    st.stage.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]); });

    st.range.addEventListener('input', function () { if (!st.img) return; st.pct = +st.range.value; sizeIt(); update(); });
    q('.cz-center').addEventListener('click', function () { if (st.img) { fit(true); update(); } });
    q('.cz-remove').addEventListener('click', function () {
      if (st.url) URL.revokeObjectURL(st.url);
      st.img = st.orig = st.file = st.url = st.mock = null; st.doc = false;
      st.rot = 0; st.rotRange.value = 0; st.rotVal.textContent = '0°';
      st.stage.classList.remove('has-img'); st.edit.hidden = true;
      q('.cz-upload-txt').textContent = '⬆️ ' + t.upload;
      showWarn(''); showNote(''); syncFace(); update();
    });
    if (isCard) {
      root.querySelectorAll('.cz-zone').forEach(function (z) {
        var f = z.getAttribute('data-face'), inp = z.querySelector('input'), box = z.querySelector('.cz-zbox');
        inp.addEventListener('change', function () { var file = inp.files[0]; if (file) { setFace(f); loadFile(file); } inp.value = ''; });
        z.querySelector('.cz-zdel').addEventListener('click', function () { setFace(f); q('.cz-remove').click(); });
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(function (ev) {
          box.addEventListener(ev, function (e) {
            e.preventDefault(); box.classList.toggle('over', ev === 'dragenter' || ev === 'dragover');
            if (ev === 'drop' && e.dataTransfer && e.dataTransfer.files[0]) { setFace(f); loadFile(e.dataTransfer.files[0]); }
          });
        });
      });
      root.addEventListener('change', function (e) {
        var k = e.target.getAttribute('data-opt');
        if (e.target.name === 'cz-design') { st.design = e.target.value === '1'; showWarn(''); updateLink(); return; }
        if (!k) return;
        st.card[k] = +e.target.value;
        if (k === 'print') { setFace(st.card.print ? st.face : 'a'); showWarn(''); update(); }
        else if (k === 'corner') update(); // cambia el dibujo
        else updateLink();
      });
    }

    // ---------- Rotación ----------
    st.rotRange = q('.cz-rot'); st.rotVal = q('.cz-rot-val');
    function setRot(v) {
      v = ((Math.round(v) + 180) % 360 + 360) % 360 - 180;
      st.rot = v; st.rotRange.value = v; st.rotVal.textContent = v + '°';
      update();
    }
    st.rotRange.addEventListener('input', function () { if (st.img) setRot(+st.rotRange.value); });
    q('.cz-r90').addEventListener('click', function () { if (st.img) setRot(st.rot + 90); });

    // ---------- Quitar el fondo (fondo liso, en el navegador) ----------
    function removeBg(src) {
      var iw = src.naturalWidth || src.width, ih = src.naturalHeight || src.height;
      var k = Math.min(1, 1600 / Math.max(iw, ih));
      var w = Math.max(1, Math.round(iw * k)), h = Math.max(1, Math.round(ih * k));
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(src, 0, 0, w, h);
      var id = x.getImageData(0, 0, w, h), d = id.data, n = w * h, i, p, px;

      // 1) Color del fondo = color más frecuente en los bordes
      var buckets = {}, best = null, transparent = 0, total = 0;
      function sample(j) {
        var q4 = j * 4; total++;
        if (d[q4 + 3] < 20) { transparent++; return; }
        var key = (d[q4] >> 4) + ',' + (d[q4 + 1] >> 4) + ',' + (d[q4 + 2] >> 4);
        var o = buckets[key] || (buckets[key] = { n: 0, r: 0, g: 0, b: 0 });
        o.n++; o.r += d[q4]; o.g += d[q4 + 1]; o.b += d[q4 + 2];
        if (!best || o.n > best.n) best = o;
      }
      for (i = 0; i < w; i++) { sample(i); sample((h - 1) * w + i); }
      for (i = 0; i < h; i++) { sample(i * w); sample(i * w + w - 1); }
      if (!best || transparent > total * 0.5) return { already: true };
      var br = best.r / best.n, bgc = best.g / best.n, bb = best.b / best.n;
      var tol = st.tol, tol2 = tol * tol, soft = tol * 1.7, soft2 = soft * soft;
      function dist2(j) { var q4 = j * 4, r = d[q4] - br, g = d[q4 + 1] - bgc, b = d[q4 + 2] - bb; return r * r + g * g + b * b; }
      function isBg(j) { return d[j * 4 + 3] < 20 || dist2(j) <= tol2; }

      // 2) Marcar el fondo: conectado a los bordes, o todo ese color
      var mark = new Uint8Array(n), count = 0;
      if (st.bgAll) {
        for (i = 0; i < n; i++) if (isBg(i)) { mark[i] = 1; count++; }
      } else {
        var stack = new Int32Array(n), sp = 0;
        var push = function (j) { if (!mark[j] && isBg(j)) { mark[j] = 1; count++; stack[sp++] = j; } };
        for (i = 0; i < w; i++) { push(i); push((h - 1) * w + i); }
        for (i = 0; i < h; i++) { push(i * w); push(i * w + w - 1); }
        while (sp) {
          i = stack[--sp]; px = i % w;
          if (px > 0) push(i - 1);
          if (px < w - 1) push(i + 1);
          if (i >= w) push(i - w);
          if (i < n - w) push(i + w);
        }
      }
      // 3) Borrar el fondo y suavizar el borde para evitar el halo
      for (i = 0; i < n; i++) if (mark[i]) d[i * 4 + 3] = 0;
      for (i = 0; i < n; i++) {
        if (mark[i]) continue;
        px = i % w;
        if (!((px > 0 && mark[i - 1]) || (px < w - 1 && mark[i + 1]) || (i >= w && mark[i - w]) || (i < n - w && mark[i + w]))) continue;
        var dd = dist2(i);
        if (dd < soft2) { p = i * 4 + 3; d[p] = Math.round(d[p] * clamp((Math.sqrt(dd) - tol) / (soft - tol), 0, 1)); }
      }
      x.putImageData(id, 0, 0);
      return { canvas: c, ratio: count / n };
    }
    function applyBg() {
      st.bgTm = 0;
      if (!st.orig) { update(); return; }
      showWarn('');
      if (!st.bgOn) { st.img = st.orig; update(); return; }
      var r;
      try { r = removeBg(st.orig); } catch (err) { r = null; }
      if (!r) { st.img = st.orig; showWarn(t.bgFail); }
      else if (r.already) { st.img = st.orig; showNote(t.bgAlready); }
      else { st.img = r.canvas; if (r.ratio < 0.02) showWarn(t.bgNone); }
      update();
    }
    var bgOpts = q('.cz-bg-opts');
    q('.cz-bg-on').addEventListener('change', function (e) {
      st.bgOn = e.target.checked; bgOpts.hidden = !st.bgOn; applyBg();
    });
    q('.cz-bg-all').addEventListener('change', function (e) { st.bgAll = e.target.checked; applyBg(); });
    q('.cz-tol').addEventListener('input', function (e) {
      st.tol = +e.target.value;
      clearTimeout(st.bgTm); st.bgTm = setTimeout(applyBg, 120);
    });

    // ---------- Mover el diseño (ratón y dedo) ----------
    function pt(e) {
      var r = st.canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width * 240, y: (e.clientY - r.top) / r.height * 240 };
    }
    function moveTo(x, y) {
      var a = SHAPES[st.type].area;
      st.x = clamp(x, a[0], a[0] + a[2]); st.y = clamp(y, a[1], a[1] + a[3]);
    }
    st.canvas.addEventListener('pointerdown', function (e) {
      if (!st.img) return;
      var p = pt(e);
      st.dragging = true; st.dx = st.x - p.x; st.dy = st.y - p.y;
      st.stage.classList.add('dragging');
      try { st.canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      e.preventDefault(); draw();
    });
    st.canvas.addEventListener('pointermove', function (e) {
      if (!st.dragging) return;
      var p = pt(e); moveTo(p.x + st.dx, p.y + st.dy);
      if (!st.raf) st.raf = requestAnimationFrame(function () { st.raf = 0; draw(); });
    });
    function endDrag() { if (!st.dragging) return; st.dragging = false; st.stage.classList.remove('dragging'); update(); }
    st.canvas.addEventListener('pointerup', endDrag);
    st.canvas.addEventListener('pointercancel', endDrag);
    st.canvas.addEventListener('keydown', function (e) {
      if (!st.img) return;
      var k = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
      if (k) { e.preventDefault(); moveTo(st.x + k[0], st.y + k[1]); update(); }
    });

    // ---------- Dibujo ----------
    function cardPath(r) { // rectángulo de 200×130 con esquinas de radio r
      return 'M' + (20 + r) + ' 56H' + (220 - r) + 'A' + r + ' ' + r + ' 0 0 1 220 ' + (56 + r) + 'V' + (186 - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (220 - r) + ' 186H' + (20 + r) +
        'A' + r + ' ' + r + ' 0 0 1 20 ' + (186 - r) + 'V' + (56 + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (20 + r) + ' 56Z';
    }
    function draw() {
      var c = st.canvas, ctx = st.ctx, W = c.width, S = W / 240;
      var sh = SHAPES[st.type], col = COLORS[st.color], dark = !!DARK[st.color];
      var line = dark ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.28)';
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, W, W);
      var bg = ctx.createLinearGradient(0, 0, 0, W);
      bg.addColorStop(0, '#f8f9fc'); bg.addColorStop(1, '#e8eaf1');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, W);

      ctx.setTransform(S, 0, 0, S, 0, 0);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      (sh.back || []).forEach(function (b) {
        var p = new Path2D(b.d);
        ctx.lineWidth = b.w + 1.6; ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.stroke(p);
        ctx.lineWidth = b.w; ctx.strokeStyle = col; ctx.stroke(p);
      });
      var body = new Path2D(isCard ? cardPath(st.card.corner ? 15 : 1.5) : sh.body);
      ctx.save();
      ctx.shadowColor = 'rgba(20,20,40,.28)'; ctx.shadowBlur = 7 * S; ctx.shadowOffsetY = 4 * S;
      ctx.fillStyle = col; ctx.fill(body);
      ctx.restore();

      var inner = sh.inner ? new Path2D(sh.inner) : null;
      if (inner) { ctx.fillStyle = '#fff'; ctx.fill(inner); }
      if (st.img) {
        ctx.save(); ctx.clip(inner || body);
        ctx.translate(st.x, st.y);
        ctx.rotate(st.rot * Math.PI / 180);
        ctx.drawImage(st.img, -st.w / 2, -st.h / 2, st.w, st.h);
        ctx.restore();
      }
      if (st.doc && st.file) { // PDF, AI o PSD: se muestra el nombre del archivo
        ctx.save(); ctx.textAlign = 'center'; ctx.fillStyle = dark ? '#fff' : '#16161d';
        ctx.font = '700 22px Montserrat, Arial, sans-serif'; ctx.fillText(st.file.name.split('.').pop().toUpperCase(), 120, 116);
        ctx.font = '600 8px Montserrat, Arial, sans-serif'; ctx.fillText(st.file.name.length > 38 ? st.file.name.slice(0, 35) + '…' : st.file.name, 120, 133);
        ctx.font = '500 7px Montserrat, Arial, sans-serif'; ctx.fillText('✓ ' + CARD.doc, 120, 147);
        ctx.restore();
      }
      (sh.over || []).forEach(function (o) { ctx.fillStyle = 'rgba(0,0,0,' + o.a + ')'; ctx.fill(new Path2D(o.d)); });

      // Sombreado para dar volumen
      ctx.save(); ctx.clip(body);
      var g, x0 = sh.bx[0], x1 = sh.bx[1];
      if (sh.shade === 'cylinder') {
        g = ctx.createLinearGradient(x0, 0, x1, 0);
        g.addColorStop(0, 'rgba(0,0,0,.22)'); g.addColorStop(0.16, 'rgba(0,0,0,0)');
        g.addColorStop(0.3, 'rgba(255,255,255,.38)'); g.addColorStop(0.44, 'rgba(255,255,255,0)');
        g.addColorStop(0.84, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.26)');
      } else if (sh.shade === 'pillow') {
        g = ctx.createRadialGradient(120, 115, 15, 120, 120, 118);
        g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(0.65, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.24)');
      } else if (sh.shade === 'paper') {
        g = ctx.createLinearGradient(20, 56, 220, 186);
        g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.06)');
      } else {
        g = ctx.createLinearGradient(x0, 0, x1, 0);
        g.addColorStop(0, 'rgba(0,0,0,.12)'); g.addColorStop(0.22, 'rgba(0,0,0,0)');
        g.addColorStop(0.78, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.12)');
      }
      ctx.fillStyle = g; ctx.fillRect(0, 0, 240, 240);
      ctx.restore();

      ctx.lineWidth = 1; ctx.strokeStyle = line; ctx.stroke(body);
      if (inner) { ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.stroke(inner); }
      ctx.lineWidth = 1.1;
      (sh.lines || []).forEach(function (d) { ctx.stroke(new Path2D(d)); });
      if (sh.rim) {
        var r = sh.rim;
        ctx.beginPath(); ctx.ellipse(r[0], r[1], r[2], r[3], 0, 0, Math.PI * 2);
        ctx.fillStyle = '#e4e5ec'; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r[0], r[1] + 1.5, r[2] - 6, r[3] - 3, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#cfd1da'; ctx.fill();
      }
      // Guía de la zona de impresión mientras se arrastra (no aparece en la imagen guardada)
      if (st.dragging) {
        var a = sh.area;
        ctx.setLineDash([3, 3]); ctx.lineWidth = 0.8; ctx.strokeStyle = 'rgba(236,0,140,.8)';
        ctx.strokeRect(a[0], a[1], a[2], a[3]); ctx.setLineDash([]);
      }
      // Firma en la vista previa
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.font = '600 ' + Math.round(W * 0.024) + 'px Montserrat, Arial, sans-serif';
      ctx.fillStyle = 'rgba(14,14,18,.45)'; ctx.textAlign = 'right';
      ctx.fillText('VAN PRINT · ' + t.types[st.type] + (sh.colors.length > 1 ? ' · ' + t.colors[st.color] : '') + (isCard ? ' · ' + CARD[st.face] : ''), W - 26, W - 24);
    }

    // ---------- Envío ----------
    // cloud: las imágenes se suben a Cloudinary y el mensaje lleva los enlaces (llegan solas)
    // share (móvil): 1) mensaje al chat  2) menú compartir con las imágenes
    // paste (ordenador): la vista previa se copia y se pega en el chat con Ctrl+V
    function mode() {
      if (USE_CLOUD && !st.cloudFail) return 'cloud';
      return VP.isMobile ? 'share' : 'paste';
    }
    function cardMessage() {
      var sep = LANG === 'fr' ? ' : ' : ': ', ask = t.msgLinks.split('\n').pop();
      var L = [CARD.hi], add = function (k, v) { L.push('• ' + k + sep + v); };
      add(t.product, t.types.card);
      CARD.opts.forEach(function (o) { add(o.l, o.v[st.card[o.k]]); });
      add(CARD.design, st.design ? CARD.yesS : CARD.noS);
      add(t.color, t.colors[st.color]);
      if (st.links) st.links.forEach(function (l) {
        add(CARD[l.face] + ' (' + CARD.view + ')', l.mock); add(CARD[l.face] + ' (' + CARD.orig + ')', l.orig);
      });
      else sides().forEach(function (f) { add(CARD[f], getFace(f).file.name); });
      if (sides().some(function (f) { return getFace(f).bgOn; })) L.push(t.msgBg.slice(1));
      L.push(st.links || !hasAny() ? ask : t.msgAttach, location.href.split('#')[0]);
      return L.join('\n');
    }
    function message() {
      if (isCard) return cardMessage();
      var a = SHAPES[st.type];
      return fmt(t.msg, {
        p: t.types[st.type], c: a.colors.length > 1 ? t.colors[st.color] : '-', f: st.file ? st.file.name : '-',
        s: a.sizes ? fmt(t.msgFit, { s: st.size || t.fitNone }) : '',
        bg: st.bgOn ? t.msgBg : '',
        end: st.links ? fmt(t.msgLinks, st.links[0]) : t.msgAttach
      }) + '\n' + location.href.split('#')[0];
    }
    function updateLink() {
      st.send.href = VP.waUrl(message());
      if (VP.isMobile) st.send.removeAttribute('target'); else st.send.target = '_blank';
    }
    function labels() {
      var m = mode(), n = function (i, c) { return m === 'share' ? '<span class="cz-n' + c + '">' + i + '</span> ' : ''; };
      q('.cz-steps-title').textContent = m === 'share' ? t.stepsTitle : t.sendTitle;
      st.send.innerHTML = ICON_WA + n(1, ' cz-n-wa') + '<span>' + (m === 'share' ? t.stepMsg : t.sendAll) + '</span>';
      q('.cz-save').innerHTML = n(2, '') + '<span>' + (m === 'share' ? t.stepImg : t.save) + '</span>';
      q('.cz-privacy').textContent = USE_CLOUD ? t.privacyCloud : t.privacy;
    }
    function ensureMocks() { // una vista previa por cara
      if (st.mock) return Promise.resolve(st.mock);
      var cur = st.face, jobs = sides().map(function (f) {
        swap(f); draw(); // toBlob guarda el lienzo tal como está en este momento
        return new Promise(function (ok, ko) {
          st.canvas.toBlob(function (b) {
            if (!b) { ko(new Error('toBlob')); return; }
            ok(new File([b], t.fileName + '-' + st.type + (isCard ? '-' + CARD[f].toLowerCase() : '') + '.png', { type: 'image/png' }));
          }, 'image/png');
        });
      });
      swap(cur); draw();
      return Promise.all(jobs);
    }
    function exportSoon() {
      clearTimeout(st.tm); st.mock = null;
      if (!hasAny()) return;
      st.tm = setTimeout(function () {
        if (st.dragging) { exportSoon(); return; }
        var v = st.ver;
        ensureMocks().then(function (fs) { if (v === st.ver) st.mock = fs; }).catch(function () { st.mock = null; });
      }, 250);
    }
    function update() { st.ver = (st.ver || 0) + 1; st.links = null; draw(); updateLink(); exportSoon(); }

    function download(blob, note) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = blob.name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      showNote(note || t.saved);
    }
    q('.cz-save').addEventListener('click', function () {
      if (!hasAny()) { showWarn(t.noImage); pick(); return; }
      if (mode() === 'share' && st.mock && navigator.canShare) {
        var both = st.mock.concat(sides().map(function (f) { return getFace(f).file; })), files = navigator.canShare({ files: both }) ? both : st.mock;
        if (navigator.canShare({ files: files })) {
          navigator.share({ files: files })
            .then(function () { showNote(t.shared); })
            .catch(function (err) { if (!err || err.name !== 'AbortError') st.mock.forEach(function (f) { download(f); }); });
          return;
        }
      }
      ensureMocks().then(function (fs) { fs.forEach(function (f) { download(f); }); }).catch(function () { showWarn(t.saveFail); });
    });

    function upload(file) {
      var fd = new FormData();
      fd.append('file', file); fd.append('upload_preset', CLOUD.preset);
      var ctl = window.AbortController ? new AbortController() : null;
      var tm = setTimeout(function () { if (ctl) ctl.abort(); }, 60000);
      return fetch('https://api.cloudinary.com/v1_1/' + encodeURIComponent(CLOUD.name) + '/image/upload',
        { method: 'POST', body: fd, signal: ctl ? ctl.signal : undefined })
        .then(function (r) { if (!r.ok) throw new Error('upload ' + r.status); return r.json(); })
        .then(function (j) { clearTimeout(tm); if (!j.secure_url) throw new Error('no url');
            // f_<formato>: sin esto Cloudinary recomprime la imagen; asi se recibe el archivo original intacto
            // png: imagen de la primera página, para ver los PDF, AI y PSD sin abrir el archivo
            return {
              url: j.format ? j.secure_url.replace('/upload/', '/upload/f_' + j.format + '/') : j.secure_url,
              png: j.secure_url.replace('/upload/', '/upload/f_png/').replace(/\.[^.\/]+$/, '.png')
            };
          },
          function (err) { clearTimeout(tm); throw err; });
    }
    function sendCloud() {
      if (st.busy) return;
      st.busy = true; showWarn(''); showNote(t.uploading); st.send.setAttribute('aria-busy', 'true');
      // La pestaña se abre ya (dentro del clic) para que el navegador no la bloquee
      var win = VP.isMobile ? null : window.open('', '_blank'), v = st.ver;
      var list = sides().map(function (f) { var o = getFace(f); return { face: f, file: o.file, doc: o.doc }; });
      ensureMocks().then(function (fs) {
        return Promise.all(list.map(function (s, i) {
          return Promise.all([s.doc ? null : upload(fs[i]), s.file.vpUp || upload(s.file)]);
        }));
      }).then(function (u) {
        u.forEach(function (r, i) { list[i].file.vpUp = r[1]; }); // el original no se vuelve a subir si solo cambia la vista previa
        if (v !== st.ver) { if (win) win.close(); showNote(t.changed); return; } // cambió el diseño durante la subida
        st.links = u.map(function (r, i) { return { face: list[i].face, mock: r[0] ? r[0].url : r[1].png, orig: r[1].url }; }); updateLink(); showNote(t.ready);
        if (win) { win.opener = null; win.location.href = st.send.href; }
        else if (VP.isMobile) location.href = st.send.href;
      }).catch(function () {
        if (win) win.close();
        st.cloudFail = true; labels(); showNote(''); showWarn(t.upFail);
      }).then(function () { st.busy = false; st.send.removeAttribute('aria-busy'); });
    }
    function sendPaste() {
      var url = st.send.href;
      ensureMocks().then(function (fs) {
        var f = fs[0];
        fs.slice(1).forEach(function (x) { download(x); }); // solo se puede copiar una imagen: el reverso se descarga
        if (!navigator.clipboard || !navigator.clipboard.write || !window.ClipboardItem) { download(f, t.attach); return; }
        return navigator.clipboard.write([new ClipboardItem({ 'image/png': f })])
          .then(function () { showNote(t.paste); }, function () { download(f, t.attach); });
      }).catch(function () { showWarn(t.saveFail); }).then(function () { VP.openWa(url); });
    }
    st.send.addEventListener('click', function (e) {
      if (isCard && !st.design) {
        var miss = !getFace('a').file ? 'a' : (st.card.print && !getFace('b').file ? 'b' : '');
        if (miss) { e.preventDefault(); setFace(miss); showWarn(miss === 'a' ? CARD.needA : CARD.needB); pick(); return; }
      }
      if (!isCard && !st.img) { e.preventDefault(); showWarn(t.noImage); pick(); return; }
      showWarn(''); updateLink();
      if (!hasAny()) return; // tarjeta sin archivos: diseño a cargo de VAN PRINT, basta con el mensaje
      if (window.gtag) window.gtag('event', 'whatsapp_customizer', { label: st.type });
      var m = mode();
      if (m === 'share' || st.links) { if (m === 'share') showNote(t.sent); return; } // enlace normal
      e.preventDefault();
      if (m === 'cloud') sendCloud(); else sendPaste();
    });

    // Inicio
    labels(); markTabs(); drawSwatches(); syncFace(); update();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  }

  roots.forEach(build);
})();
