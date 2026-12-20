(function () {
  'use strict';

  var LANG = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
  if (['fr', 'en', 'es', 'de', 'it'].indexOf(LANG) === -1) LANG = 'fr';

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
      confirmedTitle: 'Réservation confirmée',
      refLabel: 'Référence de votre demande :',
      successText: 'Merci ! Notre équipe vous répondra sous 24h pour confirmer la disponibilité. Vous pouvez également envoyer votre demande directement par WhatsApp ou e-mail :',
      confirmedText: 'Votre hébergement est confirmé et bloqué immédiatement sur notre calendrier. Vous pouvez également retrouver votre récapitulatif via WhatsApp ou e-mail :',
      soldOutTag: 'Complet',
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
      confirmedTitle: 'Booking Confirmed',
      refLabel: 'Your booking reference:',
      successText: 'Thank you! Our team will reply within 24 hours to confirm availability. You can also send your request directly via WhatsApp or email:',
      confirmedText: 'Your accommodation is confirmed and reserved on our live calendar. You can also review your summary via WhatsApp or email:',
      soldOutTag: 'Sold out',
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
      confirmedTitle: 'Reserva confirmada',
      refLabel: 'Referencia de su solicitud:',
      successText: '¡Gracias! Nuestro equipo le responderá en menos de 24h para confirmar la disponibilidad. También puede enviarla por WhatsApp o correo:',
      confirmedText: 'Su alojamiento ha sido confirmado y bloqueado al instante en nuestro calendario. También puede consultar su resumen por WhatsApp o correo:',
      soldOutTag: 'Completo',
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
      confirmedTitle: 'Buchung bestätigt',
      refLabel: 'Ihre Buchungsreferenz:',
      successText: 'Vielen Dank! Unser Team antwortet innerhalb von 24 Stunden zur Bestätigung der Verfügbarkeit. Sie können Ihre Anfrage auch direkt per WhatsApp oder E-Mail senden:',
      confirmedText: 'Ihre Unterkunft wurde sofort in unserem Live-Kalender bestätigt. Sie können Ihre Übersicht auch per WhatsApp oder E-Mail abrufen:',
      soldOutTag: 'Ausgebucht',
      whatsapp: 'Per WhatsApp bestätigen',
      emailBtn: 'Per E-Mail senden',
      close: 'Schließen',
      required: 'Bitte füllen Sie die Pflichtfelder aus (Name, E-Mail, Telefon und Anreisedatum).'
    },
    it: {
      title: 'Richiesta di prenotazione',
      subtitle: 'Agafay Ecolodge · Deserto di Agafay, Marrakech',
      type: 'Soggiorno o esperienza desiderata',
      checkin: 'Data di arrivo',
      checkout: 'Data di partenza (opzionale per Pass / Attività)',
      adults: 'Adulti',
      children: 'Bambini',
      name: 'Nome completo',
      email: 'Indirizzo e-mail',
      phone: 'Telefono / WhatsApp',
      message: 'Messaggio o richieste particolari',
      submit: 'Invia richiesta',
      sending: 'Invio in corso...',
      successTitle: 'Richiesta registrata',
      confirmedTitle: 'Prenotazione confermata',
      refLabel: 'Riferimento della tua richiesta:',
      successText: 'Grazie! Il nostro team ti risponderà entro 24 ore per confermare la disponibilità. Puoi anche inviare la richiesta direttamente tramite WhatsApp o e-mail:',
      confirmedText: 'Il tuo alloggio è confermato e bloccato immediatamente sul nostro calendario. Puoi anche consultare il riepilogo tramite WhatsApp o e-mail:',
      soldOutTag: 'Completo',
      whatsapp: 'Conferma tramite WhatsApp',
      emailBtn: 'Invia tramite e-mail',
      close: 'Chiudi',
      required: 'Compila tutti i campi obbligatori (nome, e-mail, telefono e data di arrivo).'
    }
  };

  var OPTIONS_BY_LANG = {
    fr: [
      { value: 'tente-vue-piscine', baseName: 'Tente vue piscine', label: 'Tente vue piscine · 200 € / nuit' },
      { value: 'tente-vue-jardin', baseName: 'Tente vue jardin', label: 'Tente vue jardin · 200 € / nuit' },
      { value: 'tente-triple-vue-jardin', baseName: 'Tente triple vue jardin', label: 'Tente triple vue jardin · 280 € / nuit' },
      { value: 'suite-deluxe-baignoire', baseName: 'Suite Deluxe avec baignoire', label: 'Suite Deluxe avec baignoire · 300 € / nuit' },
      { value: 'chambre-royale-familiale', baseName: 'Chambre Royale Familiale (Piscine privée)', label: 'Chambre Royale Familiale (Piscine privée) · 500 € / nuit' },
      { value: 'pass-journee', label: 'Pass Journée · 45 €' },
      { value: 'pass-soiree', label: 'Pass Soirée (à partir de 19h) · 55 €' },
      { value: 'restaurant', label: 'Table au Restaurant Culinarium' },
      { value: 'experience', label: 'Activité / Expérience dans le désert d’Agafay' }
    ],
    en: [
      { value: 'tente-vue-piscine', baseName: 'Pool View Tent', label: 'Pool View Tent · €200 / night' },
      { value: 'tente-vue-jardin', baseName: 'Garden View Tent', label: 'Garden View Tent · €200 / night' },
      { value: 'tente-triple-vue-jardin', baseName: 'Triple Tent – Garden View', label: 'Triple Tent – Garden View · €280 / night' },
      { value: 'suite-deluxe-baignoire', baseName: 'Deluxe Suite with Bathtub', label: 'Deluxe Suite with Bathtub · €300 / night' },
      { value: 'chambre-royale-familiale', baseName: 'Royal Family Suite (Private Pool)', label: 'Royal Family Suite (Private Pool) · €500 / night' },
      { value: 'pass-journee', label: 'Day Pass · €45' },
      { value: 'pass-soiree', label: 'Evening Pass (from 7:00 PM) · €55' },
      { value: 'restaurant', label: 'Table at Culinarium Restaurant' },
      { value: 'experience', label: 'Desert Activity / Experience in Agafay' }
    ],
    es: [
      { value: 'tente-vue-piscine', baseName: 'Tienda Vista Piscina', label: 'Tienda Vista Piscina · 200 € / noche' },
      { value: 'tente-vue-jardin', baseName: 'Tienda Vista Jardín', label: 'Tienda Vista Jardín · 200 € / noche' },
      { value: 'tente-triple-vue-jardin', baseName: 'Tienda Triple Vista Jardín', label: 'Tienda Triple Vista Jardín · 280 € / noche' },
      { value: 'suite-deluxe-baignoire', baseName: 'Suite Deluxe con Bañera', label: 'Suite Deluxe con Bañera · 300 € / noche' },
      { value: 'chambre-royale-familiale', baseName: 'Habitación Real Familiar (Piscina Privada)', label: 'Habitación Real Familiar (Piscina Privada) · 500 € / noche' },
      { value: 'pass-journee', label: 'Day Pass · 45 €' },
      { value: 'pass-soiree', label: 'Pase de Noche (desde las 19:00) · 55 €' },
      { value: 'restaurant', label: 'Mesa en el Restaurante Culinarium' },
      { value: 'experience', label: 'Actividad / Experiencia en el desierto de Agafay' }
    ],
    de: [
      { value: 'tente-vue-piscine', baseName: 'Zelt mit Poolblick', label: 'Zelt mit Poolblick · 200 € / Nacht' },
      { value: 'tente-vue-jardin', baseName: 'Zelt mit Gartenblick', label: 'Zelt mit Gartenblick · 200 € / Nacht' },
      { value: 'tente-triple-vue-jardin', baseName: 'Dreibett-Zelt mit Gartenblick', label: 'Dreibett-Zelt mit Gartenblick · 280 € / Nacht' },
      { value: 'suite-deluxe-baignoire', baseName: 'Deluxe-Suite mit Badewanne', label: 'Deluxe-Suite mit Badewanne · 300 € / Nacht' },
      { value: 'chambre-royale-familiale', baseName: 'Königliches Familienzimmer (Privatpool)', label: 'Königliches Familienzimmer (Privatpool) · 500 € / Nacht' },
      { value: 'pass-journee', label: 'Tagespass (Day Pass) · 45 €' },
      { value: 'pass-soiree', label: 'Abendpass (ab 19:00 Uhr) · 55 €' },
      { value: 'restaurant', label: 'Tisch im Restaurant Culinarium' },
      { value: 'experience', label: 'Aktivität / Erlebnis in der Agafay-Wüste' }
    ],
    it: [
      { value: 'tente-vue-piscine', baseName: 'Tenda vista piscina', label: 'Tenda vista piscina · 200 € / notte' },
      { value: 'tente-vue-jardin', baseName: 'Tenda vista giardino', label: 'Tenda vista giardino · 200 € / notte' },
      { value: 'tente-triple-vue-jardin', baseName: 'Tenda tripla vista giardino', label: 'Tenda tripla vista giardino · 280 € / notte' },
      { value: 'suite-deluxe-baignoire', baseName: 'Suite Deluxe con vasca', label: 'Suite Deluxe con vasca · 300 € / notte' },
      { value: 'chambre-royale-familiale', baseName: 'Camera Reale Familiare (Piscina privata)', label: 'Camera Reale Familiare (Piscina privata) · 500 € / notte' },
      { value: 'pass-journee', label: 'Day Pass · 45 €' },
      { value: 'pass-soiree', label: 'Pass Serata (dalle 19:00) · 55 €' },
      { value: 'restaurant', label: 'Tavolo al Ristorante Culinarium' },
      { value: 'experience', label: 'Attività / Esperienza nel deserto di Agafay' }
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
      '#agafay-booking-modal{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;background:rgba(18,16,14,.78);backdrop-filter:blur(4px);padding:20px;font-family:inherit;overflow-y:auto;}' +
      '#agafay-booking-modal.is-open{display:flex;}' +
      '#agafay-booking-modal .abm-card{background:#f7f4ee;color:#1e1b18;width:100%;max-width:580px;max-height:92dvh;overflow-y:auto;padding:30px 32px;position:relative;box-shadow:0 24px 64px rgba(0,0,0,.35);border:1px solid rgba(30,27,24,.12);box-sizing:border-box;}' +
      '#agafay-booking-modal .abm-close{position:absolute;top:16px;right:16px;width:36px;height:36px;border-radius:9999px;background:rgba(30,27,24,.08);border:none;font-size:22px;line-height:1;cursor:pointer;color:#1e1b18;display:flex;align-items:center;justify-content:center;padding:0;}' +
      '#agafay-booking-modal .abm-close:hover{background:rgba(30,27,24,.16);}' +
      '#agafay-booking-modal h3{margin:0 0 6px;padding-right:44px;font-size:clamp(20px,5.2vw,26px);line-height:1.22;font-weight:400;letter-spacing:.01em;}' +
      '#agafay-booking-modal .abm-sub{margin:0 0 20px;padding-right:40px;font-size:12px;line-height:1.45;opacity:.7;text-transform:uppercase;letter-spacing:.07em;}' +
      '#agafay-booking-modal .abm-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}' +
      '#agafay-booking-modal .abm-field{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;}' +
      '#agafay-booking-modal .abm-field label{font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;opacity:.82;line-height:1.35;}' +
      '#agafay-booking-modal input,#agafay-booking-modal select,#agafay-booking-modal textarea{width:100%;padding:11px 12px;border:1px solid rgba(30,27,24,.25);background:#fff;color:#1e1b18;font-size:15px;font-family:inherit;box-sizing:border-box;}' +
      '#agafay-booking-modal .abm-btn{width:100%;padding:14px 20px;background:#1e1b18;color:#f7f4ee;border:none;font-size:13px;text-transform:uppercase;letter-spacing:.12em;cursor:pointer;margin-top:8px;display:inline-block;text-align:center;text-decoration:none;box-sizing:border-box;}' +
      '#agafay-booking-modal .abm-btn:hover{opacity:.9;}' +
      '#agafay-booking-modal .abm-btn--alt{background:#2d5a3d;margin-bottom:10px;}' +
      '#agafay-booking-modal .abm-err{color:#b02a2a;font-size:13px;margin-bottom:10px;display:none;}' +
      '#agafay-booking-modal .abm-ref{font-size:20px;font-weight:600;letter-spacing:.08em;padding:12px;background:#fff;border:1px dashed #1e1b18;text-align:center;margin:14px 0;}' +
      '@media(max-width:600px){#agafay-booking-modal{padding:14px 12px;align-items:flex-start;}#agafay-booking-modal .abm-grid{grid-template-columns:1fr;gap:0;}#agafay-booking-modal .abm-card{padding:24px 18px 26px;margin:auto 0;max-height:calc(100dvh - 28px);}#agafay-booking-modal input,#agafay-booking-modal select,#agafay-booking-modal textarea{font-size:16px;padding:12px;}}';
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
      '    <h4 id="abm-success-title" style="margin:0 0 8px;font-size:20px;">' + t.successTitle + '</h4>' +
      '    <p style="margin:0;font-size:14px;">' + t.refLabel + '</p>' +
      '    <div class="abm-ref" id="abm-ref-code"></div>' +
      '    <p id="abm-success-text" style="font-size:14px;line-height:1.5;margin-bottom:16px;">' + t.successText + '</p>' +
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
          roomId: sel.value,
          roomsCount: 1,
          serviceType: typeLabel,
          checkIn: checkin,
          checkOut: checkout === '-' ? '' : checkout,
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
        var isConfirmed = Boolean(res.data.beds24Confirmed || res.data.status === 'confirmee');
        var trackingUrl = res.data.trackingUrl || ('/suivi/?ref=' + encodeURIComponent(realRef) + '&token=' + encodeURIComponent(res.data.trackingToken || '') + '&lang=' + LANG);
        var summary =
          (isConfirmed ? 'Réservation confirmée Agafay Ecolodge\n' : 'Demande de réservation Agafay Ecolodge\n') +
          'Référence : ' + realRef + '\n' +
          'Prestation : ' + typeLabel + '\n' +
          'Arrivée : ' + checkin + ' | Départ : ' + checkout + '\n' +
          'Voyageurs : ' + adults + ' adulte(s), ' + children + ' enfant(s)\n' +
          (res.data.reservation && res.data.reservation.estimatedTotal ? 'Total : ' + res.data.reservation.estimatedTotal + '\n' : '') +
          'Nom : ' + name + '\n' +
          'E-mail : ' + email + '\n' +
          'Téléphone : ' + phone + '\n' +
          'Suivi en ligne : ' + trackingUrl + '\n' +
          'Message : ' + msg;

        modal.querySelector('#abm-success-title').textContent = isConfirmed ? t.confirmedTitle : t.successTitle;
        modal.querySelector('#abm-success-text').textContent = isConfirmed ? t.confirmedText : t.successText;
        modal.querySelector('#abm-ref-code').textContent = realRef;
        var trackEl = modal.querySelector('#abm-track-link');
        if (!trackEl) {
          trackEl = document.createElement('a');
          trackEl.id = 'abm-track-link';
          trackEl.style.cssText = 'display:inline-block;margin:10px 0 14px;padding:10px 18px;background:#1f2421;color:#fff;border-radius:999px;text-decoration:none;font-size:13px;';
          modal.querySelector('#abm-ref-code').insertAdjacentElement('afterend', trackEl);
        }
        trackEl.href = trackingUrl;
        trackEl.textContent = LANG === 'en' ? 'Track my request online →' : LANG === 'es' ? 'Seguir mi solicitud en línea →' : LANG === 'de' ? 'Anfrage online verfolgen →' : LANG === 'it' ? 'Segui la mia richiesta online →' : 'Suivre ma demande en ligne →';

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
    function syncModalAvailability() {
      var ci = form.checkin.value;
      var co = form.checkout.value;
      var ad = form.adults.value || '2';
      var ch = form.children.value || '0';
      var url = '/api/availability/?rooms=1&adults=' + encodeURIComponent(ad) + '&children=' + encodeURIComponent(ch);
      if (ci && co && co > ci) url += '&checkin=' + encodeURIComponent(ci) + '&checkout=' + encodeURIComponent(co);
      fetch(url, { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data || !data.rooms) return;
          var sel = form.type;
          for (var i = 0; i < sel.options.length; i++) {
            var optEl = sel.options[i];
            var meta = OPTIONS[i];
            var live = data.rooms[optEl.value];
            if (!meta || !meta.baseName || !live) continue;
            var priceText = live.totalPriceEur != null && ci && co && co > ci
              ? (LANG === 'en' ? 'Total €' + live.totalPriceEur : LANG === 'it' ? 'Totale ' + live.totalPriceEur + ' €' : 'Total ' + live.totalPriceEur + ' €')
              : (LANG === 'en' ? '€' + live.nightlyRateEur + ' / night' : LANG === 'es' ? live.nightlyRateEur + ' € / noche' : LANG === 'de' ? live.nightlyRateEur + ' € / Nacht' : LANG === 'it' ? live.nightlyRateEur + ' € / notte' : live.nightlyRateEur + ' € / nuit');
            var statusTag = ci && co && co > ci && !live.available ? ' (' + t.soldOutTag + ')' : '';
            optEl.textContent = meta.baseName + ' · ' + priceText + statusTag;
          }
        })
        .catch(function () {});
    }

    form.checkin.addEventListener('change', syncModalAvailability);
    form.checkout.addEventListener('change', syncModalAvailability);
    form.adults.addEventListener('change', syncModalAvailability);
    form.children.addEventListener('change', syncModalAvailability);
    modal._syncAvailability = syncModalAvailability;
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
    if (typeof modal._syncAvailability === 'function') modal._syncAvailability();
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
