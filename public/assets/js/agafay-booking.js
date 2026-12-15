(function () {
  'use strict';

  var LANG = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
  if (['fr', 'en', 'es', 'de'].indexOf(LANG) === -1) LANG = 'fr';

  var I18N = {
    fr: {
      title: 'Demande de réservation',
      subtitle: 'Agafay Ecolodge · Désert d’Agafay, Marrakech',
      type: 'Prestation souhaitée',
      checkin: 'Date d’arrivée',
      checkout: 'Date de départ (optionnel pour Pass / Activité)',
      adults: 'Adultes',
      children: 'Enfants',
      name: 'Nom complet',
      email: 'Adresse e-mail',
      phone: 'Téléphone / WhatsApp',
      message: 'Message ou demandes particulières',
      submit: 'Envoyer ma demande',
      sending: 'Envoi en cours...',
      successTitle: 'Demande enregistrée',
      refLabel: 'Référence de votre demande :',
      successText: 'Merci ! Notre équipe vous répondra sous 24h pour confirmer la disponibilité. Vous pouvez également envoyer votre demande directement par WhatsApp ou e-mail :',
      whatsapp: 'Confirmer via WhatsApp',
      emailBtn: 'Envoyer par e-mail',
      close: 'Fermer',
      required: 'Veuillez remplir les champs obligatoires (nom, e-mail, téléphone et date d’arrivée).'
    },
    en: {
      title: 'Booking Request',
      subtitle: 'Agafay Ecolodge · Agafay Desert, Marrakech',
      type: 'Selected Experience / Stay',
      checkin: 'Check-in Date',
      checkout: 'Check-out Date (optional for Pass / Activity)',
      adults: 'Adults',
      children: 'Children',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone / WhatsApp',
      message: 'Message or special requests',
      submit: 'Send Booking Request',
      sending: 'Sending...',
      successTitle: 'Request Registered',
      refLabel: 'Your booking reference:',
      successText: 'Thank you! Our team will reply within 24 hours to confirm availability. You can also send your request directly via WhatsApp or email:',
      whatsapp: 'Confirm via WhatsApp',
      emailBtn: 'Send via Email',
      close: 'Close',
      required: 'Please fill in the required fields (name, email, phone and check-in date).'
    },
    es: {
      title: 'Solicitud de reserva',
      subtitle: 'Agafay Ecolodge · Desierto de Agafay, Marrakech',
      type: 'Estancia o experiencia deseada',
      checkin: 'Fecha de llegada',
      checkout: 'Fecha de salida (opcional para Pass / Actividad)',
      adults: 'Adultos',
      children: 'Niños',
      name: 'Nombre completo',
      email: 'Correo electrónico',
      phone: 'Teléfono / WhatsApp',
      message: 'Mensaje o peticiones especiales',
      submit: 'Enviar solicitud',
      sending: 'Enviando...',
      successTitle: 'Solicitud registrada',
      refLabel: 'Referencia de su solicitud:',
      successText: '¡Gracias! Nuestro equipo le responderá en menos de 24h para confirmar la disponibilidad. También puede enviarla por WhatsApp o correo:',
      whatsapp: 'Confirmar por WhatsApp',
      emailBtn: 'Enviar por correo',
      close: 'Cerrar',
      required: 'Por favor complete los campos obligatorios (nombre, correo, teléfono y fecha de llegada).'
    },
    de: {
      title: 'Buchungsanfrage',
      subtitle: 'Agafay Ecolodge · Agafay-Wüste, Marrakesch',
      type: 'Gewünschte Leistung',
      checkin: 'Anreisedatum',
      checkout: 'Abreisedatum (optional für Pass / Aktivität)',
      adults: 'Erwachsene',
      children: 'Kinder',
      name: 'Vollständiger Name',
      email: 'E-Mail-Adresse',
      phone: 'Telefon / WhatsApp',
      message: 'Nachricht oder besondere Wünsche',
      submit: 'Anfrage senden',
      sending: 'Wird gesendet...',
      successTitle: 'Anfrage registriert',
      refLabel: 'Ihre Buchungsreferenz:',
      successText: 'Vielen Dank! Unser Team antwortet innerhalb von 24 Stunden zur Bestätigung der Verfügbarkeit. Sie können Ihre Anfrage auch direkt per WhatsApp oder E-Mail senden:',
      whatsapp: 'Per WhatsApp bestätigen',
      emailBtn: 'Per E-Mail senden',
      close: 'Schließen',
      required: 'Bitte füllen Sie die Pflichtfelder aus (Name, E-Mail, Telefon und Anreisedatum).'
    }
  };

  var OPTIONS_BY_LANG = {
    fr: [
      { value: 'tente-vue-piscine', label: 'Tente vue piscine · 200 € / nuit' },
      { value: 'tente-vue-jardin', label: 'Tente vue jardin · 220 € / nuit' },
      { value: 'tente-triple-vue-jardin', label: 'Tente triple vue jardin · 220 € / nuit' },
      { value: 'suite-deluxe-baignoire', label: 'Suite Deluxe avec baignoire · 300 € / nuit' },
      { value: 'chambre-royale-familiale', label: 'Chambre Royale Familiale (Piscine privée) · 420 € / nuit' },
      { value: 'pass-journee', label: 'Pass Journée · 400 MAD' },
      { value: 'pass-soiree', label: 'Pass Soirée (à partir de 19h) · 550 MAD' },
      { value: 'restaurant', label: 'Table au Restaurant Culinarium' },
      { value: 'experience', label: 'Activité / Expérience dans le désert d’Agafay' }
    ],
    en: [
      { value: 'tente-vue-piscine', label: 'Pool View Tent · €200 / night' },
      { value: 'tente-vue-jardin', label: 'Garden View Tent · €220 / night' },
      { value: 'tente-triple-vue-jardin', label: 'Triple Tent – Garden View · €220 / night' },
      { value: 'suite-deluxe-baignoire', label: 'Deluxe Suite with Bathtub · €300 / night' },
      { value: 'chambre-royale-familiale', label: 'Royal Family Suite (Private Pool) · €420 / night' },
      { value: 'pass-journee', label: 'Day Pass · 400 MAD' },
      { value: 'pass-soiree', label: 'Evening Pass (from 7:00 PM) · 550 MAD' },
      { value: 'restaurant', label: 'Table at Culinarium Restaurant' },
      { value: 'experience', label: 'Desert Activity / Experience in Agafay' }
    ],
    es: [
      { value: 'tente-vue-piscine', label: 'Tienda Vista Piscina · 200 € / noche' },
      { value: 'tente-vue-jardin', label: 'Tienda Vista Jardín · 220 € / noche' },
      { value: 'tente-triple-vue-jardin', label: 'Tienda Triple Vista Jardín · 220 € / noche' },
      { value: 'suite-deluxe-baignoire', label: 'Suite Deluxe con Bañera · 300 € / noche' },
      { value: 'chambre-royale-familiale', label: 'Habitación Real Familiar (Piscina Privada) · 420 € / noche' },
      { value: 'pass-journee', label: 'Day Pass · 400 MAD' },
      { value: 'pass-soiree', label: 'Pase de Noche (desde las 19:00) · 550 MAD' },
      { value: 'restaurant', label: 'Mesa en el Restaurante Culinarium' },
      { value: 'experience', label: 'Actividad / Experiencia en el desierto de Agafay' }
    ],
    de: [
      { value: 'tente-vue-piscine', label: 'Zelt mit Poolblick · 200 € / Nacht' },
      { value: 'tente-vue-jardin', label: 'Zelt mit Gartenblick · 220 € / Nacht' },
      { value: 'tente-triple-vue-jardin', label: 'Dreibett-Zelt mit Gartenblick · 220 € / Nacht' },
      { value: 'suite-deluxe-baignoire', label: 'Deluxe-Suite mit Badewanne · 300 € / Nacht' },
      { value: 'chambre-royale-familiale', label: 'Königliches Familienzimmer (Privatpool) · 420 € / Nacht' },
      { value: 'pass-journee', label: 'Tagespass (Day Pass) · 400 MAD' },
      { value: 'pass-soiree', label: 'Abendpass (ab 19:00 Uhr) · 550 MAD' },
      { value: 'restaurant', label: 'Tisch im Restaurant Culinarium' },
      { value: 'experience', label: 'Aktivität / Erlebnis in der Agafay-Wüste' }
    ]
  };
  var OPTIONS = OPTIONS_BY_LANG[LANG] || OPTIONS_BY_LANG.fr;

  var t = I18N[LANG];

  function detectDefaultOption() {
    var p = window.location.pathname.toLowerCase();
    for (var i = 0; i < OPTIONS.length; i++) {
      if (p.indexOf(OPTIONS[i].value) !== -1) return OPTIONS[i].value;
    }
    if (p.indexOf('/experiences/') !== -1) return 'experience';
    return 'tente-vue-piscine';
  }

  function generateRef() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    var rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return 'AGF-' + y + m + day + '-' + rand;
  }

  function injectModal() {
    if (document.getElementById('agafay-booking-modal')) return;

    var style = document.createElement('style');
    style.textContent =
      '#agafay-booking-modal{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;background:rgba(18,16,14,.78);backdrop-filter:blur(4px);padding:20px;font-family:inherit;}' +
      '#agafay-booking-modal.is-open{display:flex;}' +
      '#agafay-booking-modal .abm-card{background:#f7f4ee;color:#1e1b18;width:100%;max-width:580px;max-height:92vh;overflow-y:auto;padding:32px;position:relative;box-shadow:0 24px 64px rgba(0,0,0,.35);border:1px solid rgba(30,27,24,.12);}' +
      '#agafay-booking-modal .abm-close{position:absolute;top:16px;right:18px;background:none;border:none;font-size:28px;line-height:1;cursor:pointer;color:#1e1b18;padding:4px 8px;}' +
      '#agafay-booking-modal h3{margin:0 0 4px;font-size:26px;font-weight:400;letter-spacing:.01em;}' +
      '#agafay-booking-modal .abm-sub{margin:0 0 22px;font-size:13px;opacity:.7;text-transform:uppercase;letter-spacing:.08em;}' +
      '#agafay-booking-modal .abm-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}' +
      '#agafay-booking-modal .abm-field{display:flex;flex-direction:column;gap:5px;margin-bottom:14px;}' +
      '#agafay-booking-modal .abm-field label{font-size:12px;text-transform:uppercase;letter-spacing:.06em;opacity:.8;}' +
      '#agafay-booking-modal input,#agafay-booking-modal select,#agafay-booking-modal textarea{width:100%;padding:10px 12px;border:1px solid rgba(30,27,24,.25);background:#fff;color:#1e1b18;font-size:14px;font-family:inherit;box-sizing:border-box;}' +
      '#agafay-booking-modal .abm-btn{width:100%;padding:14px 20px;background:#1e1b18;color:#f7f4ee;border:none;font-size:13px;text-transform:uppercase;letter-spacing:.12em;cursor:pointer;margin-top:6px;display:inline-block;text-align:center;text-decoration:none;box-sizing:border-box;}' +
      '#agafay-booking-modal .abm-btn:hover{opacity:.9;}' +
      '#agafay-booking-modal .abm-btn--alt{background:#2d5a3d;margin-bottom:10px;}' +
      '#agafay-booking-modal .abm-err{color:#b02a2a;font-size:13px;margin-bottom:10px;display:none;}' +
      '#agafay-booking-modal .abm-ref{font-size:20px;font-weight:600;letter-spacing:.08em;padding:12px;background:#fff;border:1px dashed #1e1b18;text-align:center;margin:14px 0;}' +
      '@media(max-width:600px){#agafay-booking-modal .abm-grid{grid-template-columns:1fr;}#agafay-booking-modal .abm-card{padding:22px;}}';
    document.head.appendChild(style);

    var optsHtml = OPTIONS.map(function (o) {
      return '<option value="' + o.value + '">' + o.label + '</option>';
    }).join('');

    var modal = document.createElement('div');
    modal.id = 'agafay-booking-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML =
      '<div class="abm-card">' +
      '  <button type="button" class="abm-close" aria-label="' + t.close + '">&times;</button>' +
      '  <h3>' + t.title + '</h3>' +
      '  <p class="abm-sub">' + t.subtitle + '</p>' +
      '  <form id="abm-form" novalidate>' +
      '    <div class="abm-field"><label for="abm-type">' + t.type + ' *</label><select id="abm-type" name="type">' + optsHtml + '</select></div>' +
      '    <div class="abm-grid">' +
      '      <div class="abm-field"><label for="abm-checkin">' + t.checkin + ' *</label><input type="date" id="abm-checkin" name="checkin" required></div>' +
      '      <div class="abm-field"><label for="abm-checkout">' + t.checkout + '</label><input type="date" id="abm-checkout" name="checkout"></div>' +
      '    </div>' +
      '    <div class="abm-grid">' +
      '      <div class="abm-field"><label for="abm-adults">' + t.adults + '</label><input type="number" id="abm-adults" name="adults" min="1" max="20" value="2"></div>' +
      '      <div class="abm-field"><label for="abm-children">' + t.children + '</label><input type="number" id="abm-children" name="children" min="0" max="15" value="0"></div>' +
      '    </div>' +
      '    <div class="abm-field"><label for="abm-name">' + t.name + ' *</label><input type="text" id="abm-name" name="name" required></div>' +
      '    <div class="abm-grid">' +
      '      <div class="abm-field"><label for="abm-email">' + t.email + ' *</label><input type="email" id="abm-email" name="email" required></div>' +
      '      <div class="abm-field"><label for="abm-phone">' + t.phone + ' *</label><input type="tel" id="abm-phone" name="phone" required></div>' +
      '    </div>' +
      '    <div class="abm-field"><label for="abm-msg">' + t.message + '</label><textarea id="abm-msg" name="message" rows="3"></textarea></div>' +
      '    <div class="abm-err" id="abm-err"></div>' +
      '    <button type="submit" class="abm-btn">' + t.submit + '</button>' +
      '  </form>' +
      '  <div id="abm-success" style="display:none;">' +
      '    <h4 style="margin:0 0 8px;font-size:20px;">' + t.successTitle + '</h4>' +
      '    <p style="margin:0;font-size:14px;">' + t.refLabel + '</p>' +
      '    <div class="abm-ref" id="abm-ref-code"></div>' +
      '    <p style="font-size:14px;line-height:1.5;margin-bottom:16px;">' + t.successText + '</p>' +
      '    <a id="abm-wa-link" class="abm-btn abm-btn--alt" target="_blank" rel="noopener noreferrer">' + t.whatsapp + '</a>' +
      '    <a id="abm-mail-link" class="abm-btn">' + t.emailBtn + '</a>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(modal);

    function closeModal() {
      modal.classList.remove('is-open');
    }

    modal.querySelector('.abm-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    var form = modal.querySelector('#abm-form');
    var errEl = modal.querySelector('#abm-err');
    var succEl = modal.querySelector('#abm-success');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var phone = form.phone.value.trim();
      var checkin = form.checkin.value;
      if (!name || !email || !phone || !checkin) {
        errEl.textContent = t.required;
        errEl.style.display = 'block';
        return;
      }
      errEl.style.display = 'none';

      var ref = generateRef();
      var sel = form.type;
      var typeLabel = sel.options[sel.selectedIndex].text;
      var checkout = form.checkout.value || '-';
      var adults = form.adults.value || '2';
      var children = form.children.value || '0';
      var msg = form.message.value.trim() || '-';

      var record = {
        ref: ref,
        type: typeLabel,
        checkin: checkin,
        checkout: checkout,
        adults: adults,
        children: children,
        name: name,
        email: email,
        phone: phone,
        message: msg,
        lang: LANG,
        createdAt: new Date().toISOString()
      };

      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = t.sending; }

      fetch('/api/reservations/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang: LANG,
          serviceType: typeLabel,
          checkIn: checkin,
          checkOut: checkout,
          adults: Number(adults) || 2,
          children: Number(children) || 0,
          guestName: name,
          guestEmail: email,
          guestPhone: phone,
          message: msg
        })
      })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.data && res.data.error || 'Erreur');
        var realRef = res.data.reference || ref;
        var trackingUrl = res.data.trackingUrl || ('/suivi/?ref=' + encodeURIComponent(realRef) + '&token=' + encodeURIComponent(res.data.trackingToken || '') + '&lang=' + LANG);
        var summary =
          'Demande de réservation Agafay Ecolodge\n' +
          'Référence : ' + realRef + '\n' +
          'Prestation : ' + typeLabel + '\n' +
          'Arrivée : ' + checkin + ' | Départ : ' + checkout + '\n' +
          'Voyageurs : ' + adults + ' adulte(s), ' + children + ' enfant(s)\n' +
          'Nom : ' + name + '\n' +
          'E-mail : ' + email + '\n' +
          'Téléphone : ' + phone + '\n' +
          'Suivi en ligne : ' + trackingUrl + '\n' +
          'Message : ' + msg;

        modal.querySelector('#abm-ref-code').textContent = realRef;
        var trackEl = modal.querySelector('#abm-track-link');
        if (!trackEl) {
          trackEl = document.createElement('a');
          trackEl.id = 'abm-track-link';
          trackEl.style.cssText = 'display:inline-block;margin:10px 0 14px;padding:10px 18px;background:#1f2421;color:#fff;border-radius:999px;text-decoration:none;font-size:13px;';
          modal.querySelector('#abm-ref-code').insertAdjacentElement('afterend', trackEl);
        }
        trackEl.href = trackingUrl;
        trackEl.textContent = LANG === 'en' ? 'Track my request online →' : LANG === 'es' ? 'Seguir mi solicitud en línea →' : LANG === 'de' ? 'Anfrage online verfolgen →' : 'Suivre ma demande en ligne →';

        modal.querySelector('#abm-wa-link').href = 'https://wa.me/212661616836?text=' + encodeURIComponent(summary);
        modal.querySelector('#abm-mail-link').href =
          'mailto:contact@agafayecolodge.com?cc=agafayecolodge@gmail.com&subject=' +
          encodeURIComponent('[' + realRef + '] Demande de réservation - ' + typeLabel) +
          '&body=' + encodeURIComponent(summary);

        form.style.display = 'none';
        succEl.style.display = 'block';
      })
      .catch(function (err) {
        var errEl = modal.querySelector('#abm-err');
        if (errEl) { errEl.textContent = err.message || t.required; errEl.style.display = 'block'; }
      })
      .finally(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = t.submit; }
      });
    });
  }

  window.openAgafayBooking = function (preset) {
    injectModal();
    var modal = document.getElementById('agafay-booking-modal');
    var form = modal.querySelector('#abm-form');
    var succEl = modal.querySelector('#abm-success');
    form.style.display = 'block';
    succEl.style.display = 'none';
    modal.querySelector('#abm-err').style.display = 'none';
    var sel = modal.querySelector('#abm-type');
    sel.value = preset || detectDefaultOption();
    modal.classList.add('is-open');
  };

  document.addEventListener('click', function (e) {
    var langBtn = e.target.closest('.agf-lang-btn');
    if (langBtn) {
      e.preventDefault();
      e.stopPropagation();
      var dd = langBtn.closest('.agf-lang-dd');
      var menu = dd && dd.querySelector('.agf-lang-menu');
      if (menu) {
        var open = menu.style.display === 'flex';
        menu.style.display = open ? 'none' : 'flex';
        langBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      }
      return;
    }
    if (!e.target.closest('.agf-lang-dd')) {
      document.querySelectorAll('.agf-lang-menu').forEach(function (m) {
        m.style.display = 'none';
      });
      document.querySelectorAll('.agf-lang-btn').forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
      });
    }

    var trigger = e.target.closest('[data-agafay-booking], .booking .button.--submit, a[href="#reserver"]');
    if (trigger) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var preset = trigger.getAttribute('data-agafay-booking') || '';
      window.openAgafayBooking(preset || undefined);
      return;
    }

    var navLink = e.target.closest('a[href]');
    if (navLink && navLink.target !== '_blank') {
      var rawHref = navLink.getAttribute('href') || '';
      if (
        rawHref &&
        rawHref.charAt(0) !== '#' &&
        rawHref.indexOf('mailto:') !== 0 &&
        rawHref.indexOf('tel:') !== 0 &&
        rawHref.indexOf('javascript:') !== 0
      ) {
        try {
          var targetUrl = new URL(navLink.href, window.location.origin);
          if (targetUrl.origin === window.location.origin) {
            e.preventDefault();
            e.stopImmediatePropagation();
            window.location.assign(targetUrl.href);
            return;
          }
        } catch (err) {}
      }
    }
  }, true);
})();
