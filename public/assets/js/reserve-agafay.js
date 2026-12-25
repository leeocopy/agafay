(function () {
  'use strict';

  function detectLang() {
    const p = window.location.pathname.toLowerCase();
    if (p.startsWith('/en/') || p === '/en') return 'en';
    if (p.startsWith('/es/') || p === '/es') return 'es';
    if (p.startsWith('/de/') || p === '/de') return 'de';
    if (p.startsWith('/it/') || p === '/it') return 'it';
    const htmlLang = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
    return ['fr', 'en', 'es', 'de', 'it'].includes(htmlLang) ? htmlLang : 'fr';
  }

  const LANG = detectLang();
  const PREFIX = LANG === 'fr' ? '' : `/${LANG}`;

  const LOCALE = {
    fr: {
      months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
      weekdays: ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"],
      adultOne: "adulte",
      adultMany: "adultes",
      nightOne: "nuit",
      nightMany: "nuits",
      monthSelectAria: "Mois et année",
      prevMonth: "Mois précédent",
      nextMonth: "Mois suivant",
      statusRange: (a, b, n, u) => `Du ${a} au ${b} · ${n} ${u}`,
      statusPickDep: "Sélectionnez votre date de départ",
      statusPickArr: "Sélectionnez votre date d’arrivée",
      step1Title: "1. Dates &amp; Voyageurs",
      roomLabel: (i) => `Chambre ${i + 1}`,
      guestsLabelShort: "Voyageurs",
      familyNote: "Les familles et enfants sont les bienvenus à Agafay Ecolodge.",
      addRoom: "+ Ajouter un hébergement",
      removeRoom: "Retirer",
      available: "Disponible",
      soldOutLegend: "Complet",
      yourSelection: "Votre sélection",
      clearDates: "Effacer",
      chooseAccommodation: "Choisir l’hébergement",
      step2Title: "2. Hébergements &amp; Pass Agafay",
      offersCount: "5 lodges &amp; 2 Pass",
      capacity: "Capacité",
      rate: "Tarif",
      featuresBtn: "Équipements &amp; détails",
      totalWord: "Total",
      pickSelect: "Sélectionner",
      pickVerify: "Vérifier / Choisir",
      step3Title: "3. Vos coordonnées",
      civility: "Civilité",
      civilityOptions: ["–", "M.", "Mme", "Famille"],
      firstName: "Prénom *",
      lastName: "Nom *",
      email: "E-mail *",
      phone: "Téléphone / WhatsApp *",
      country: "Pays",
      countryOptions: ["Maroc", "France", "Italie", "Belgique", "Suisse", "Pays-Bas", "Espagne", "Allemagne", "Royaume-Uni", "Portugal", "États-Unis", "Canada", "Émirats arabes unis", "Luxembourg", "Autre"],
      noteLabel: "Message ou demandes particulières (transfert Marrakech, activités, allergies...)",
      acceptPrefix: "J’accepte la",
      privacyText: "politique de confidentialité",
      formError: "Veuillez remplir tous les champs obligatoires.",
      seeSummary: "Voir le récapitulatif",
      step4Title: "4. Récapitulatif &amp; Confirmation",
      arrival: "Arrivée",
      departure: "Départ",
      guests: "Voyageurs",
      service: "Prestation",
      estimate: "Estimation",
      confirmBtn: "Confirmer ma demande",
      savingBtn: "Enregistrement en cours...",
      serverError: "Erreur serveur",
      submitError: "Erreur lors de l’envoi de votre demande.",
      retryBtn: "Confirmer la demande",
      trackBtn: (ref) => `Suivre ma demande en ligne (${ref}) →`,
      doneTitle: (ref) => `Demande enregistrée · Réf. ${ref}`,
      doneBody: (first) => `Merci ${first} ! Notre équipe d’Agafay Ecolodge vous répondra sous 24h pour confirmer votre disponibilité. Vous pouvez envoyer directement votre récapitulatif :`,
      doneTitleConfirmed: (ref) => `Réservation confirmée · Réf. ${ref}`,
      doneBodyConfirmed: (first) => `Merci ${first} ! Votre hébergement est immédiatement confirmé et bloqué sur notre calendrier. Vous pouvez retrouver ou partager votre récapitulatif :`,
      soldOut: "Complet sur ces dates",
      minStayLabel: (n) => `Min. ${n} nuits`,
      maxGuestsLabel: (n) => `Max. ${n} pers.`,
      checkingAvail: "Vérification...",
      waConfirm: "Confirmer sur WhatsApp",
      mailSend: "Envoyer par e-mail",
      waSummaryHead: "Demande de réservation Agafay Ecolodge",
      waRef: "Référence",
      waService: "Prestation",
      waDates: "Dates",
      waGuests: "Voyageurs",
      waEstimate: "Total estimé",
      waClient: "Client",
      waEmail: "E-mail",
      waPhone: "Téléphone",
      waMsg: "Message",
      defaultService: "Séjour Agafay Ecolodge",
      rooms: {
        "tente-vue-piscine": {
          title: "Tente vue piscine – Salle de bain privée",
          occ: "2 personnes",
          priceLabel: "200 € / nuit",
          text: "Évadez-vous dans notre Tente vue piscine alliant authenticité nomade et confort raffiné : salle de bain privée, terrasse aménagée et vue directe sur la piscine face au désert d’Agafay.",
          features: ["Salle de bain privée", "Terrasse vue piscine", "Climatisation", "Wi-Fi gratuit", "Accès piscine principale", "Blanchisserie", "Site sécurisé"],
        },
        "tente-vue-jardin": {
          title: "Tente vue jardin – Salle de bain privée",
          occ: "2 personnes",
          priceLabel: "200 € / nuit",
          text: "Niché dans un écrin de verdure au calme absolu, ce lodge-tente offre une terrasse ombragée vue jardin, une salle de bain privée et tout le confort éco-luxe de l’oasis.",
          features: ["Salle de bain privée", "Terrasse ombragée vue jardin", "Climatisation", "Wi-Fi gratuit", "Accès piscine principale", "Blanchisserie"],
        },
        "tente-triple-vue-jardin": {
          title: "Tente triple – Vue jardin & salle de bain privée",
          occ: "2 à 3 personnes",
          priceLabel: "280 € / nuit",
          text: "Spacieuse tente triple idéale entre amis ou en petite famille, avec vue apaisante sur nos jardins écologiques, salle de bain privée et accès complet à la piscine.",
          features: ["Capacité 3 personnes", "Salle de bain privée", "Terrasse vue jardin", "Climatisation", "Wi-Fi gratuit", "Accès piscine principale"],
        },
        "suite-deluxe-baignoire": {
          title: "Suite Deluxe avec baignoire (option communicante)",
          occ: "Max. 2 personnes",
          priceLabel: "300 € / nuit",
          text: "Suite élégante avec baignoire privative, option chambres communicantes et vue panoramique sur les dunes rocailleuses du désert d’Agafay.",
          features: ["Baignoire privative", "Option communicante", "Vue panoramique désert", "Climatisation", "Smart TV", "Wi-Fi gratuit", "Accès piscine principale"],
        },
        "chambre-royale-familiale": {
          title: "Chambre Royale Familiale – Piscine privée",
          occ: "Jusqu’à 3 personnes",
          priceLabel: "500 € / nuit",
          text: "Notre hébergement signature : suite familiale spacieuse dotée de sa propre piscine privée, terrasse intime face aux sommets de l’Atlas et service attentionné.",
          features: ["Piscine privée", "Suite familiale spacieuse", "Terrasse face à l’Atlas", "Salle de bain privée", "Climatisation", "Smart TV", "Wi-Fi gratuit"],
        },
        "pass-journee": {
          title: "Pass Journée – Piscine & Déjeuner au Culinarium",
          occ: "1 à 4 personnes",
          priceLabel: "45 € / pers.",
          text: "Profitez d’une journée d’évasion à 20 minutes de Marrakech : accès piscine avec transat, serviette et déjeuner au restaurant Culinarium (12h00–15h30).",
          features: ["Accès piscine", "Transat & serviette", "Déjeuner au Culinarium (12h–15h30)", "Wi-Fi gratuit"],
        },
        "pass-soiree": {
          title: "Pass Soirée – Dîner sous les étoiles (à partir de 19h)",
          occ: "1 à 4 personnes",
          priceLabel: "55 € / pers.",
          text: "Vivez la magie du désert d’Agafay dès 19h00 : ambiance féerique aux bougies, feu de camp et dîner gastronomique au Culinarium (19h00–22h30).",
          features: ["À partir de 19h00", "Dîner sous les étoiles (19h–22h30)", "Feu de camp & ambiance musicale", "Vue désert nocturne"],
        },
      },
    },
    en: {
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      weekdays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
      adultOne: "adult",
      adultMany: "adults",
      nightOne: "night",
      nightMany: "nights",
      monthSelectAria: "Month and year",
      prevMonth: "Previous month",
      nextMonth: "Next month",
      statusRange: (a, b, n, u) => `From ${a} to ${b} · ${n} ${u}`,
      statusPickDep: "Select your departure date",
      statusPickArr: "Select your arrival date",
      step1Title: "1. Dates &amp; Guests",
      roomLabel: (i) => `Room ${i + 1}`,
      guestsLabelShort: "Guests",
      familyNote: "Families and children are warmly welcome at Agafay Ecolodge.",
      addRoom: "+ Add an accommodation",
      removeRoom: "Remove",
      available: "Available",
      soldOutLegend: "Sold out",
      yourSelection: "Your selection",
      clearDates: "Clear",
      chooseAccommodation: "Choose accommodation",
      step2Title: "2. Accommodations &amp; Agafay Passes",
      offersCount: "5 lodges &amp; 2 Passes",
      capacity: "Capacity",
      rate: "Rate",
      featuresBtn: "Amenities &amp; details",
      totalWord: "Total",
      pickSelect: "Select",
      pickVerify: "Check / Choose",
      step3Title: "3. Your details",
      civility: "Title",
      civilityOptions: ["–", "Mr.", "Ms.", "Family"],
      firstName: "First name *",
      lastName: "Last name *",
      email: "Email *",
      phone: "Phone / WhatsApp *",
      country: "Country",
      countryOptions: ["Morocco", "France", "Italy", "Belgium", "Switzerland", "Netherlands", "Spain", "Germany", "United Kingdom", "Portugal", "United States", "Canada", "United Arab Emirates", "Luxembourg", "Other"],
      noteLabel: "Message or special requests (Marrakech transfer, activities, allergies...)",
      acceptPrefix: "I accept the",
      privacyText: "privacy policy",
      formError: "Please fill in all required fields.",
      seeSummary: "View summary",
      step4Title: "4. Summary &amp; Confirmation",
      arrival: "Check-in",
      departure: "Check-out",
      guests: "Guests",
      service: "Selection",
      estimate: "Estimate",
      confirmBtn: "Confirm my request",
      savingBtn: "Submitting request...",
      serverError: "Server error",
      submitError: "Error submitting your request.",
      retryBtn: "Confirm request",
      trackBtn: (ref) => `Track my request online (${ref}) →`,
      doneTitle: (ref) => `Request registered · Ref. ${ref}`,
      doneBody: (first) => `Thank you ${first}! Our Agafay Ecolodge team will reply within 24 hours to confirm availability. You can also send your summary directly:`,
      doneTitleConfirmed: (ref) => `Booking confirmed · Ref. ${ref}`,
      doneBodyConfirmed: (first) => `Thank you ${first}! Your accommodation is confirmed and reserved on our live calendar. You can review or share your summary:`,
      soldOut: "Sold out on these dates",
      minStayLabel: (n) => `Min. ${n} nights`,
      maxGuestsLabel: (n) => `Max. ${n} guests`,
      checkingAvail: "Checking...",
      waConfirm: "Confirm on WhatsApp",
      mailSend: "Send by email",
      waSummaryHead: "Booking Request Agafay Ecolodge",
      waRef: "Reference",
      waService: "Selection",
      waDates: "Dates",
      waGuests: "Guests",
      waEstimate: "Estimated total",
      waClient: "Guest",
      waEmail: "Email",
      waPhone: "Phone",
      waMsg: "Message",
      defaultService: "Agafay Ecolodge Stay",
      rooms: {
        "tente-vue-piscine": {
          title: "Pool View Tent – Private Bathroom",
          occ: "2 guests",
          priceLabel: "€200 / night",
          text: "Escape to our Pool View Tent blending nomadic authenticity with refined comfort: private bathroom, furnished terrace, and direct pool view facing the Agafay Desert.",
          features: ["Private bathroom", "Pool-view terrace", "Air conditioning", "Free Wi-Fi", "Main pool access", "Laundry service", "24/7 secured site"],
        },
        "tente-vue-jardin": {
          title: "Garden View Tent – Private Bathroom",
          occ: "2 guests",
          priceLabel: "€200 / night",
          text: "Nestled in a peaceful green oasis, this lodge tent offers a shaded garden-view terrace, private bathroom, and understated eco-luxury comfort.",
          features: ["Private bathroom", "Shaded garden terrace", "Air conditioning", "Free Wi-Fi", "Main pool access", "Laundry service"],
        },
        "tente-triple-vue-jardin": {
          title: "Triple Tent – Garden View & Private Bathroom",
          occ: "2 to 3 guests",
          priceLabel: "€280 / night",
          text: "Spacious triple tent ideal for friends or small families, overlooking our organic gardens with a private bathroom and full pool access.",
          features: ["Sleeps up to 3", "Private bathroom", "Garden-view terrace", "Air conditioning", "Free Wi-Fi", "Main pool access"],
        },
        "suite-deluxe-baignoire": {
          title: "Deluxe Suite with Bathtub (Interconnecting Option)",
          occ: "Max. 2 guests",
          priceLabel: "€300 / night",
          text: "Elegant suite featuring a private bathtub, optional interconnecting rooms, and sweeping panoramic views of the rocky Agafay dunes.",
          features: ["Private bathtub", "Interconnecting option", "Panoramic desert view", "Air conditioning", "Smart TV", "Free Wi-Fi", "Main pool access"],
        },
        "chambre-royale-familiale": {
          title: "Royal Family Suite – Private Pool",
          occ: "Up to 3 guests",
          priceLabel: "€500 / night",
          text: "Our signature accommodation: spacious family suite with its own private swimming pool, intimate terrace facing the Atlas peaks, and dedicated service.",
          features: ["Private pool", "Spacious family suite", "Atlas mountain terrace", "Private bathroom", "Air conditioning", "Smart TV", "Free Wi-Fi"],
        },
        "pass-journee": {
          title: "Day Pass – Pool Access & Lunch at Culinarium",
          occ: "1 to 4 guests",
          priceLabel: "€45 / guest",
          text: "Enjoy a relaxing desert escape just 20 minutes from Marrakech: panoramic pool access with sunbed, towel, and lunch at Culinarium restaurant (12:00 PM – 3:30 PM).",
          features: ["Swimming pool access", "Sunbed & towel", "Lunch at Culinarium (12:00–3:30 PM)", "Free Wi-Fi"],
        },
        "pass-soiree": {
          title: "Evening Pass – Dinner Under the Stars (from 7:00 PM)",
          occ: "1 to 4 guests",
          priceLabel: "€55 / guest",
          text: "Experience the magic of the Agafay Desert from 7:00 PM: candlelit oasis atmosphere, campfire, and gourmet dinner at Culinarium (7:00 PM – 10:30 PM).",
          features: ["From 7:00 PM", "Dinner under the stars (7:00–10:30 PM)", "Campfire & live ambiance", "Night desert views"],
        },
      },
    },
    es: {
      months: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
      weekdays: ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"],
      adultOne: "adulto",
      adultMany: "adultos",
      nightOne: "noche",
      nightMany: "noches",
      monthSelectAria: "Mes y año",
      prevMonth: "Mes anterior",
      nextMonth: "Mes siguiente",
      statusRange: (a, b, n, u) => `Del ${a} al ${b} · ${n} ${u}`,
      statusPickDep: "Seleccione su fecha de salida",
      statusPickArr: "Seleccione su fecha de llegada",
      step1Title: "1. Fechas &amp; Huéspedes",
      roomLabel: (i) => `Habitación ${i + 1}`,
      guestsLabelShort: "Huéspedes",
      familyNote: "Las familias y los niños son bienvenidos en Agafay Ecolodge.",
      addRoom: "+ Añadir un alojamiento",
      removeRoom: "Eliminar",
      available: "Disponible",
      soldOutLegend: "Completo",
      yourSelection: "Su selección",
      clearDates: "Borrar",
      chooseAccommodation: "Elegir alojamiento",
      step2Title: "2. Alojamientos &amp; Pases Agafay",
      offersCount: "5 lodges &amp; 2 Pases",
      capacity: "Capacidad",
      rate: "Tarifa",
      featuresBtn: "Servicios &amp; detalles",
      totalWord: "Total",
      pickSelect: "Seleccionar",
      pickVerify: "Verificar / Elegir",
      step3Title: "3. Sus datos",
      civility: "Tratamiento",
      civilityOptions: ["–", "Sr.", "Sra.", "Familia"],
      firstName: "Nombre *",
      lastName: "Apellidos *",
      email: "Correo electrónico *",
      phone: "Teléfono / WhatsApp *",
      country: "País",
      countryOptions: ["Marruecos", "Francia", "Italia", "Bélgica", "Suiza", "Países Bajos", "España", "Alemania", "Reino Unido", "Portugal", "Estados Unidos", "Canadá", "Emiratos Árabes Unidos", "Luxemburgo", "Otro"],
      noteLabel: "Mensaje o peticiones especiales (traslado desde Marrakech, actividades, alergias...)",
      acceptPrefix: "Acepto la",
      privacyText: "política de privacidad",
      formError: "Por favor complete todos los campos obligatorios.",
      seeSummary: "Ver resumen",
      step4Title: "4. Resumen &amp; Confirmación",
      arrival: "Llegada",
      departure: "Salida",
      guests: "Huéspedes",
      service: "Servicio",
      estimate: "Estimación",
      confirmBtn: "Confirmar mi solicitud",
      savingBtn: "Registrando solicitud...",
      serverError: "Error del servidor",
      submitError: "Error al enviar su solicitud.",
      retryBtn: "Confirmar solicitud",
      trackBtn: (ref) => `Seguir mi solicitud en línea (${ref}) →`,
      doneTitle: (ref) => `Solicitud registrada · Ref. ${ref}`,
      doneBody: (first) => `¡Gracias ${first}! Nuestro equipo de Agafay Ecolodge le responderá en menos de 24h para confirmar disponibilidad. También puede enviar su resumen directamente:`,
      doneTitleConfirmed: (ref) => `Reserva confirmada · Ref. ${ref}`,
      doneBodyConfirmed: (first) => `¡Gracias ${first}! Su alojamiento ha sido confirmado y reservado al instante en nuestro calendario. Puede consultar o compartir su resumen:`,
      soldOut: "Completo en estas fechas",
      minStayLabel: (n) => `Mín. ${n} noches`,
      maxGuestsLabel: (n) => `Máx. ${n} pers.`,
      checkingAvail: "Comprobando...",
      waConfirm: "Confirmar por WhatsApp",
      mailSend: "Enviar por correo",
      waSummaryHead: "Solicitud de reserva Agafay Ecolodge",
      waRef: "Referencia",
      waService: "Servicio",
      waDates: "Fechas",
      waGuests: "Huéspedes",
      waEstimate: "Total estimado",
      waClient: "Cliente",
      waEmail: "Correo",
      waPhone: "Teléfono",
      waMsg: "Mensaje",
      defaultService: "Estancia Agafay Ecolodge",
      rooms: {
        "tente-vue-piscine": {
          title: "Tienda Vista Piscina – Baño privado",
          occ: "2 personas",
          priceLabel: "200 € / noche",
          text: "Escápese a nuestra Tienda Vista Piscina combinando autenticidad nómada y confort refinado: baño privado, terraza equipada y vista directa a la piscina frente al desierto de Agafay.",
          features: ["Baño privado", "Terraza vista piscina", "Aire acondicionado", "Wi-Fi gratuito", "Acceso piscina principal", "Lavandería", "Recinto seguro"],
        },
        "tente-vue-jardin": {
          title: "Tienda Vista Jardín – Baño privado",
          occ: "2 personas",
          priceLabel: "200 € / noche",
          text: "Rodeada de calma en nuestro oasis verde, esta tienda lodge ofrece terraza sombreada al jardín, baño privado y todo el confort eco-lujo.",
          features: ["Baño privado", "Terraza sombreada al jardín", "Aire acondicionado", "Wi-Fi gratuito", "Acceso piscina principal", "Lavandería"],
        },
        "tente-triple-vue-jardin": {
          title: "Tienda Triple – Vista jardín y baño privado",
          occ: "2 a 3 personas",
          priceLabel: "280 € / noche",
          text: "Amplia tienda triple ideal para amigos o familias pequeñas, con vistas serenas a nuestros jardines ecológicos, baño privado y acceso completo a la piscina.",
          features: ["Capacidad 3 personas", "Baño privado", "Terraza vista jardín", "Aire acondicionado", "Wi-Fi gratuito", "Acceso piscina principal"],
        },
        "suite-deluxe-baignoire": {
          title: "Suite Deluxe con bañera (opción comunicada)",
          occ: "Máx. 2 personas",
          priceLabel: "300 € / noche",
          text: "Elegante suite con bañera privada, opción de habitaciones comunicadas y vistas panorámicas a las dunas minerales del desierto de Agafay.",
          features: ["Bañera privada", "Opción comunicada", "Vista panorámica desierto", "Aire acondicionado", "Smart TV", "Wi-Fi gratuito", "Acceso piscina principal"],
        },
        "chambre-royale-familiale": {
          title: "Habitación Real Familiar – Piscina privada",
          occ: "Hasta 3 personas",
          priceLabel: "500 € / noche",
          text: "Nuestro alojamiento insignia: amplia suite familiar con piscina privada propia, terraza íntima frente a las cumbres del Atlas y servicio atento.",
          features: ["Piscina privada", "Suite familiar espaciosa", "Terraza frente al Atlas", "Baño privado", "Aire acondicionado", "Smart TV", "Wi-Fi gratuito"],
        },
        "pass-journee": {
          title: "Day Pass – Piscina & Almuerzo en Culinarium",
          occ: "1 a 4 personas",
          priceLabel: "45 € / pers.",
          text: "Disfrute de un día de evasión a 20 minutos de Marrakech: acceso a la piscina con tumbona, toalla y almuerzo en el restaurante Culinarium (12:00–15:30).",
          features: ["Acceso a piscina", "Tumbona y toalla", "Almuerzo en Culinarium (12h–15h30)", "Wi-Fi gratuito"],
        },
        "pass-soiree": {
          title: "Pase de Noche – Cena bajo las estrellas (desde las 19h)",
          occ: "1 a 4 personas",
          priceLabel: "55 € / pers.",
          text: "Viva la magia del desierto de Agafay desde las 19:00: ambiente mágico con velas, hoguera y cena gastronómica en Culinarium (19:00–22:30).",
          features: ["Desde las 19:00", "Cena bajo las estrellas (19h–22h30)", "Hoguera y ambiente musical", "Vistas nocturnas del desierto"],
        },
      },
    },
    de: {
      months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
      weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      adultOne: "Erwachsener",
      adultMany: "Erwachsene",
      nightOne: "Nacht",
      nightMany: "Nächte",
      monthSelectAria: "Monat und Jahr",
      prevMonth: "Vorheriger Monat",
      nextMonth: "Nächster Monat",
      statusRange: (a, b, n, u) => `Vom ${a} bis ${b} · ${n} ${u}`,
      statusPickDep: "Wählen Sie Ihr Abreisedatum",
      statusPickArr: "Wählen Sie Ihr Anreisedatum",
      step1Title: "1. Daten &amp; Gäste",
      roomLabel: (i) => `Zimmer ${i + 1}`,
      guestsLabelShort: "Gäste",
      familyNote: "Familien und Kinder sind in der Agafay Ecolodge herzlich willkommen.",
      addRoom: "+ Unterkunft hinzufügen",
      removeRoom: "Entfernen",
      available: "Verfügbar",
      soldOutLegend: "Ausgebucht",
      yourSelection: "Ihre Auswahl",
      clearDates: "Zurücksetzen",
      chooseAccommodation: "Unterkunft wählen",
      step2Title: "2. Unterkünfte &amp; Agafay Pässe",
      offersCount: "5 Lodges &amp; 2 Pässe",
      capacity: "Kapazität",
      rate: "Preis",
      featuresBtn: "Ausstattung &amp; Details",
      totalWord: "Gesamt",
      pickSelect: "Auswählen",
      pickVerify: "Prüfen / Auswählen",
      step3Title: "3. Ihre Kontaktdaten",
      civility: "Anrede",
      civilityOptions: ["–", "Herr", "Frau", "Familie"],
      firstName: "Vorname *",
      lastName: "Nachname *",
      email: "E-Mail *",
      phone: "Telefon / WhatsApp *",
      country: "Land",
      countryOptions: ["Marokko", "Frankreich", "Italien", "Belgien", "Schweiz", "Niederlande", "Spanien", "Deutschland", "Vereinigtes Königreich", "Portugal", "Vereinigte Staaten", "Kanada", "Vereinigte Arabische Emirate", "Luxemburg", "Anderes"],
      noteLabel: "Nachricht oder besondere Wünsche (Transfer ab Marrakesch, Aktivitäten, Allergien...)",
      acceptPrefix: "Ich akzeptiere die",
      privacyText: "Datenschutzerklärung",
      formError: "Bitte füllen Sie alle Pflichtfelder aus.",
      seeSummary: "Zusammenfassung ansehen",
      step4Title: "4. Zusammenfassung &amp; Bestätigung",
      arrival: "Anreise",
      departure: "Abreise",
      guests: "Gäste",
      service: "Leistung",
      estimate: "Geschätzt",
      confirmBtn: "Anfrage bestätigen",
      savingBtn: "Wird gesendet...",
      serverError: "Serverfehler",
      submitError: "Fehler beim Senden Ihrer Anfrage.",
      retryBtn: "Anfrage bestätigen",
      trackBtn: (ref) => `Anfrage online verfolgen (${ref}) →`,
      doneTitle: (ref) => `Anfrage registriert · Ref. ${ref}`,
      doneBody: (first) => `Vielen Dank ${first}! Unser Team der Agafay Ecolodge antwortet innerhalb von 24 Stunden, um die Verfügbarkeit zu bestätigen. Sie können Ihre Zusammenfassung auch direkt senden:`,
      doneTitleConfirmed: (ref) => `Buchung bestätigt · Ref. ${ref}`,
      doneBodyConfirmed: (first) => `Vielen Dank ${first}! Ihre Unterkunft wurde sofort in unserem Live-Kalender bestätigt und reserviert. Hier ist Ihre Übersicht:`,
      soldOut: "Für diese Daten ausgebucht",
      minStayLabel: (n) => `Mind. ${n} Nächte`,
      maxGuestsLabel: (n) => `Max. ${n} Pers.`,
      checkingAvail: "Wird geprüft...",
      waConfirm: "Per WhatsApp bestätigen",
      mailSend: "Per E-Mail senden",
      waSummaryHead: "Buchungsanfrage Agafay Ecolodge",
      waRef: "Referenz",
      waService: "Leistung",
      waDates: "Daten",
      waGuests: "Gäste",
      waEstimate: "Geschätzter Gesamtpreis",
      waClient: "Gast",
      waEmail: "E-Mail",
      waPhone: "Telefon",
      waMsg: "Nachricht",
      defaultService: "Aufenthalt Agafay Ecolodge",
      rooms: {
        "tente-vue-piscine": {
          title: "Zelt mit Poolblick – Privates Bad",
          occ: "2 Personen",
          priceLabel: "200 € / Nacht",
          text: "Entfliehen Sie in unser Zelt mit Poolblick – eine Verbindung aus nomadischer Authentizität und gehobenem Komfort mit eigenem Bad, möblierter Terrasse und direktem Poolblick auf die Agafay-Wüste.",
          features: ["Privates Bad", "Terrasse mit Poolblick", "Klimaanlage", "Kostenloses WLAN", "Zugang zum Hauptpool", "Wäscheservice", "Gesicherte Anlage"],
        },
        "tente-vue-jardin": {
          title: "Zelt mit Gartenblick – Privates Bad",
          occ: "2 Personen",
          priceLabel: "200 € / Nacht",
          text: "Eingebettet in absolute Ruhe inmitten grüner Oasengärten bietet dieses Zelt eine schattige Gartenterrasse, ein privates Bad und diskreten Öko-Luxus.",
          features: ["Privates Bad", "Schattige Gartenterrasse", "Klimaanlage", "Kostenloses WLAN", "Zugang zum Hauptpool", "Wäscheservice"],
        },
        "tente-triple-vue-jardin": {
          title: "Dreibett-Zelt – Gartenblick & privates Bad",
          occ: "2 bis 3 Personen",
          priceLabel: "280 € / Nacht",
          text: "Geräumiges Dreibett-Zelt ideal für Freunde oder kleine Familien, mit ruhigem Blick auf unsere ökologischen Gärten, privatem Bad und vollem Poolzugang.",
          features: ["Für bis zu 3 Personen", "Privates Bad", "Terrasse mit Gartenblick", "Klimaanlage", "Kostenloses WLAN", "Zugang zum Hauptpool"],
        },
        "suite-deluxe-baignoire": {
          title: "Deluxe-Suite mit Badewanne (Verbindungsoption)",
          occ: "Max. 2 Personen",
          priceLabel: "300 € / Nacht",
          text: "Elegante Suite mit eigener Badewanne, optionaler Zimmerverbindung und Panoramablick auf die mineralischen Dünen der Agafay-Wüste.",
          features: ["Private Badewanne", "Verbindungsoption", "Wüstenpanoramablick", "Klimaanlage", "Smart-TV", "Kostenloses WLAN", "Zugang zum Hauptpool"],
        },
        "chambre-royale-familiale": {
          title: "Königliches Familienzimmer – Privatpool",
          occ: "Bis zu 3 Personen",
          priceLabel: "500 € / Nacht",
          text: "Unsere Signatur-Unterkunft: großzügige Familiensuite mit eigenem Privatpool, intimer Terrasse mit Blick auf das Atlasgebirge und persönlichem Service.",
          features: ["Privatpool", "Großzügige Familiensuite", "Terrasse mit Atlasblick", "Privates Bad", "Klimaanlage", "Smart-TV", "Kostenloses WLAN"],
        },
        "pass-journee": {
          title: "Tagespass – Pool & Mittagessen im Culinarium",
          occ: "1 bis 4 Personen",
          priceLabel: "45 € / Pers.",
          text: "Genießen Sie einen erholsamen Tag nur 20 Minuten von Marrakesch entfernt: Poolzugang mit Sonnenliege, Handtuch und Mittagessen im Culinarium (12:00–15:30).",
          features: ["Poolzugang", "Sonnenliege & Handtuch", "Mittagessen im Culinarium (12:00–15:30)", "Kostenloses WLAN"],
        },
        "pass-soiree": {
          title: "Abendpass – Dinner unter dem Sternenhimmel (ab 19 Uhr)",
          occ: "1 bis 4 Personen",
          priceLabel: "55 € / Pers.",
          text: "Erleben Sie die Magie der Agafay-Wüste ab 19:00 Uhr: stimmungsvolles Kerzenlicht, Lagerfeuer und Gourmet-Dinner im Culinarium (19:00–22:30).",
          features: ["Ab 19:00 Uhr", "Dinner unter Sternen (19:00–22:30)", "Lagerfeuer & Live-Atmosphäre", "Nächtlicher Wüstenblick"],
        },
      },
    },
    it: {
      months: ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"],
      weekdays: ["Lu", "Ma", "Me", "Gi", "Ve", "Sa", "Do"],
      adultOne: "adulto",
      adultMany: "adulti",
      nightOne: "notte",
      nightMany: "notti",
      monthSelectAria: "Mese e anno",
      prevMonth: "Mese precedente",
      nextMonth: "Mese successivo",
      statusRange: (a, b, n, u) => `Dal ${a} al ${b} · ${n} ${u}`,
      statusPickDep: "Seleziona la data di partenza",
      statusPickArr: "Seleziona la data di arrivo",
      step1Title: "1. Date e Ospiti",
      roomLabel: (i) => `Camera ${i + 1}`,
      guestsLabelShort: "Ospiti",
      familyNote: "Famiglie e bambini sono i benvenuti ad Agafay Ecolodge.",
      addRoom: "+ Aggiungi un alloggio",
      removeRoom: "Rimuovi",
      available: "Disponibile",
      soldOutLegend: "Completo",
      yourSelection: "La tua selezione",
      clearDates: "Cancella",
      chooseAccommodation: "Scegli l’alloggio",
      step2Title: "2. Alloggi e Pass Agafay",
      offersCount: "5 lodge e 2 Pass",
      capacity: "Capacità",
      rate: "Tariffa",
      featuresBtn: "Dotazioni e dettagli",
      totalWord: "Totale",
      pickSelect: "Seleziona",
      pickVerify: "Verifica / Scegli",
      step3Title: "3. I tuoi dati",
      civility: "Titolo",
      civilityOptions: ["–", "Sig.", "Sig.ra", "Famiglia"],
      firstName: "Nome *",
      lastName: "Cognome *",
      email: "E-mail *",
      phone: "Telefono / WhatsApp *",
      country: "Paese",
      countryOptions: ["Marocco", "Italia", "Francia", "Belgio", "Svizzera", "Paesi Bassi", "Spagna", "Germania", "Regno Unito", "Portogallo", "Stati Uniti", "Canada", "Emirati Arabi Uniti", "Lussemburgo", "Altro"],
      noteLabel: "Messaggio o richieste particolari (transfer Marrakech, attività, allergie...)",
      acceptPrefix: "Accetto l’",
      privacyText: "informativa sulla privacy",
      formError: "Compila tutti i campi obbligatori.",
      seeSummary: "Vedi il riepilogo",
      step4Title: "4. Riepilogo e Conferma",
      arrival: "Arrivo",
      departure: "Partenza",
      guests: "Ospiti",
      service: "Servizio",
      estimate: "Stima",
      confirmBtn: "Conferma la richiesta",
      savingBtn: "Salvataggio in corso...",
      serverError: "Errore del server",
      submitError: "Errore durante l’invio della richiesta.",
      retryBtn: "Conferma la richiesta",
      trackBtn: (ref) => `Segui la mia richiesta online (${ref}) →`,
      doneTitle: (ref) => `Richiesta registrata · Rif. ${ref}`,
      doneBody: (first) => `Grazie ${first}! Il nostro team di Agafay Ecolodge ti risponderà entro 24 ore per confermare la disponibilità. Puoi inviare direttamente il riepilogo:`,
      doneTitleConfirmed: (ref) => `Prenotazione confermata · Rif. ${ref}`,
      doneBodyConfirmed: (first) => `Grazie ${first}! Il tuo alloggio è confermato e bloccato immediatamente sul nostro calendario. Puoi consultare o condividere il riepilogo:`,
      soldOut: "Completo in queste date",
      minStayLabel: (n) => `Min. ${n} notti`,
      maxGuestsLabel: (n) => `Max. ${n} ospiti`,
      checkingAvail: "Verifica...",
      waConfirm: "Conferma su WhatsApp",
      mailSend: "Invia tramite e-mail",
      waSummaryHead: "Richiesta di prenotazione Agafay Ecolodge",
      waRef: "Riferimento",
      waService: "Servizio",
      waDates: "Date",
      waGuests: "Ospiti",
      waEstimate: "Totale stimato",
      waClient: "Cliente",
      waEmail: "E-mail",
      waPhone: "Telefono",
      waMsg: "Messaggio",
      defaultService: "Soggiorno Agafay Ecolodge",
      rooms: {
        "tente-vue-piscine": {
          title: "Tenda vista piscina – Bagno privato",
          occ: "2 persone",
          priceLabel: "200 € / notte",
          text: "Concediti una fuga nella nostra Tenda vista piscina tra autenticità nomade e comfort raffinato: bagno privato, terrazza arredata e vista diretta sulla piscina davanti al deserto di Agafay.",
          features: ["Bagno privato", "Terrazza vista piscina", "Aria condizionata", "Wi-Fi gratuito", "Accesso piscina principale", "Lavanderia", "Tenuta custodita"],
        },
        "tente-vue-jardin": {
          title: "Tenda vista giardino – Bagno privato",
          occ: "2 persone",
          priceLabel: "200 € / notte",
          text: "Immersa in un’oasi di verde e quiete assoluta, questa tenda-lodge offre terrazza ombreggiata vista giardino, bagno privato e tutto il comfort eco-luxury.",
          features: ["Bagno privato", "Terrazza ombreggiata vista giardino", "Aria condizionata", "Wi-Fi gratuito", "Accesso piscina principale", "Lavanderia"],
        },
        "tente-triple-vue-jardin": {
          title: "Tenda tripla – Vista giardino e bagno privato",
          occ: "da 2 a 3 persone",
          priceLabel: "280 € / notte",
          text: "Spaziosa tenda tripla ideale tra amici o in famiglia, con vista rilassante sui nostri giardini ecologici, bagno privato e accesso completo alla piscina.",
          features: ["Capacità 3 persone", "Bagno privato", "Terrazza vista giardino", "Aria condizionata", "Wi-Fi gratuito", "Accesso piscina principale"],
        },
        "suite-deluxe-baignoire": {
          title: "Suite Deluxe con vasca (opzione comunicante)",
          occ: "Max 2 persone",
          priceLabel: "300 € / notte",
          text: "Suite elegante con vasca privata, opzione camere comunicanti e vista panoramica sulle dune rocciose del deserto di Agafay.",
          features: ["Vasca privata", "Opzione comunicante", "Vista panoramica deserto", "Aria condizionata", "Smart TV", "Wi-Fi gratuito", "Accesso piscina principale"],
        },
        "chambre-royale-familiale": {
          title: "Camera Reale Familiare – Piscina privata",
          occ: "Fino a 3 persone",
          priceLabel: "500 € / notte",
          text: "Il nostro alloggio signature: ampia suite familiare con piscina privata, terrazza intima rivolta verso le vette dell’Atlante e servizio attento.",
          features: ["Piscina privata", "Ampia suite familiare", "Terrazza vista Atlante", "Bagno privato", "Aria condizionata", "Smart TV", "Wi-Fi gratuito"],
        },
        "pass-journee": {
          title: "Day Pass – Piscina e Pranzo al Culinarium",
          occ: "da 1 a 4 persone",
          priceLabel: "45 € / pers.",
          text: "Goditi una giornata di evasione a 20 minuti da Marrakech: accesso piscina con lettino, telo e pranzo al ristorante Culinarium (12:00–15:30).",
          features: ["Accesso piscina", "Lettino e telo", "Pranzo al Culinarium (12:00–15:30)", "Wi-Fi gratuito"],
        },
        "pass-soiree": {
          title: "Pass Serata – Cena sotto le stelle (dalle 19:00)",
          occ: "da 1 a 4 persone",
          priceLabel: "55 € / pers.",
          text: "Vivi la magia del deserto di Agafay dalle 19:00: atmosfera incantata a lume di candela, falò e cena gourmet al Culinarium (19:00–22:30).",
          features: ["Dalle 19:00", "Cena sotto le stelle (19:00–22:30)", "Falò e atmosfera musicale", "Vista deserto notturno"],
        },
      },
    },
  };

  const T = LOCALE[LANG] || LOCALE.fr;
  const CURR_UNIT = LANG === 'fr' ? { nuit: '€', mad: 'MAD' } : LANG === 'en' ? { nuit: '€', mad: 'MAD' } : LANG === 'es' ? { nuit: '€', mad: 'MAD' } : { nuit: '€', mad: 'MAD' };

  const baseRooms = [
    { id: "tente-vue-piscine", min: 1, max: 3, price: 200, currency: "€", perNight: true, extra: 3, photos: ["/PHOTO/new/piscine-tent-1.jpg", "/PHOTO/new/piscine-tent-bath-1.jpg", "/PHOTO/new/piscine-tent-view-1.jpg"] },
    { id: "tente-vue-jardin", min: 1, max: 3, price: 200, currency: "€", perNight: true, extra: 3, photos: ["/PHOTO/new/jardin-tent-1.jpg", "/PHOTO/new/jardin-terrace-1.jpg", "/PHOTO/new/jardin-tent-doors.jpg"] },
    { id: "tente-triple-vue-jardin", min: 1, max: 4, price: 280, currency: "€", perNight: true, extra: 3, photos: ["/PHOTO/new/triple-tent-1.jpg", "/PHOTO/new/triple-tent-2.jpg", "/PHOTO/new/triple-family-2.jpg"] },
    { id: "suite-deluxe-baignoire", min: 1, max: 2, price: 300, currency: "€", perNight: true, extra: 3, photos: ["/PHOTO/new/suite-bathtub.jpg", "/PHOTO/new/suite-sink.jpg", "/PHOTO/new/suite-bath-vanity.jpg"] },
    { id: "chambre-royale-familiale", min: 1, max: 3, price: 500, currency: "€", perNight: true, extra: 3, photos: ["/PHOTO/new/royale-night-pool.jpg", "/PHOTO/new/royale-lounge-bed.jpg", "/PHOTO/new/royale-dusk-table.jpg"] },
    { id: "pass-journee", min: 1, max: 4, price: 45, currency: "€", perNight: false, extra: 2, photos: ["/PHOTO/new/pass-journee-rugs.jpg", "/PHOTO/new/pass-journee-loungers.jpg", "/PHOTO/new/pass-journee-coffee.jpg"] },
    { id: "pass-soiree", min: 1, max: 4, price: 55, currency: "€", perNight: false, extra: 2, photos: ["/PHOTO/new/pass-soiree-pool-night.jpg", "/PHOTO/new/pass-soiree-firepit.jpg", "/PHOTO/new/pass-soiree-reflection.jpg"] },
  ];

  const rooms = baseRooms.map((r) => ({ ...r, ...(T.rooms[r.id] || LOCALE.fr.rooms[r.id]) }));
  const months = T.months;
  const weekdays = T.weekdays;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const state = {
    rooms: [{ adults: 2 }],
    children: 0,
    view: new Date(today.getFullYear(), today.getMonth(), 1),
    arrival: null,
    departure: null,
    selectedRoom: null,
    checked: false,
    guestOpen: false,
    summaryOpen: false,
    done: false,
    doneConfirmed: false,
    refCode: "",
    guestData: {},
    liveAvail: {},
    availLoading: false,
    availSeq: 0,
    soldOutDates: {},
    calSeq: 0,
    calLoadedKey: "",
  };

  let prefilledFromQuery = false;
  try {
    const qp = new URLSearchParams(window.location.search);
    const qpIn = qp.get("checkin");
    const qpOut = qp.get("checkout");
    const qpRoom = qp.get("room") || qp.get("lodge");
    const qpRooms = Math.min(3, Math.max(1, parseInt(qp.get("rooms") || "1", 10) || 1));
    const qpAdults = Math.min(12, Math.max(1, parseInt(qp.get("adults") || "2", 10) || 2));
    const qpChildren = Math.min(8, Math.max(0, parseInt(qp.get("children") || "0", 10) || 0));

    if (qpRoom && baseRooms.some((r) => r.id === qpRoom)) {
      state.selectedRoom = qpRoom;
    }

    if (qp.has("adults") || qp.has("rooms") || qp.has("children")) {
      const nextRooms = [];
      let remaining = qpAdults;
      for (let i = 0; i < qpRooms; i++) {
        const share = i === qpRooms - 1
          ? Math.min(4, Math.max(1, remaining))
          : Math.min(4, Math.max(1, Math.ceil(remaining / (qpRooms - i))));
        nextRooms.push({ adults: share });
        remaining = Math.max(0, remaining - share);
      }
      state.rooms = nextRooms;
      state.children = qpChildren;
    }

    const isoRe = /^\d{4}-\d{2}-\d{2}$/;
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    if (qpIn && isoRe.test(qpIn) && qpIn >= todayStr) {
      state.arrival = qpIn;
      const [yy, mm] = qpIn.split("-").map(Number);
      state.view = new Date(yy, mm - 1, 1);
      if (qpOut && isoRe.test(qpOut) && qpOut > qpIn) {
        state.departure = qpOut;
        state.checked = true;
        prefilledFromQuery = true;
      }
    }
  } catch {}

  function iso(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  function parse(value) {
    const [y, m, d] = value.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function nightsBetween(a, b) {
    return Math.max(1, Math.round((parse(b) - parse(a)) / 86400000));
  }
  function monthLabel(date) {
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
  }
  function monthOptions() {
    const list = [];
    for (let i = 0; i < 24; i++) {
      list.push(new Date(today.getFullYear(), today.getMonth() + i, 1));
    }
    return list;
  }
  function isPast(value) {
    return parse(value) < today;
  }
  function inRange(value) {
    if (!state.arrival || !state.departure) return false;
    return value > state.arrival && value < state.departure;
  }
  function totalGuests() {
    return state.rooms.reduce((sum, r) => sum + r.adults, 0);
  }
  function guestsLabel() {
    const t = totalGuests();
    return `${t} ${t > 1 ? T.adultMany : T.adultOne}`;
  }
  function formatNightlyRate(rate) {
    if (LANG === "en") return `€${rate} / ${T.nightOne}`;
    return `${rate} € / ${T.nightOne}`;
  }
  function liveInfoFor(room) {
    return room && room.perNight && state.liveAvail ? state.liveAvail[room.id] || null : null;
  }
  function effectiveRateLabel(room) {
    if (!room.perNight) return room.priceLabel;
    const live = liveInfoFor(room);
    if (live && live.nightlyRateEur) return formatNightlyRate(live.nightlyRateEur);
    return room.priceLabel;
  }
  function stayTotal(room) {
    if (!state.arrival) return null;
    if (!room.perNight) {
      return `${room.price * totalGuests()} ${room.currency}`;
    }
    if (!state.departure) return null;
    const live = liveInfoFor(room);
    if (live && typeof live.totalPriceEur === "number") {
      return `${live.totalPriceEur} ${room.currency}`;
    }
    const nights = nightsBetween(state.arrival, state.departure);
    const rate = live && live.nightlyRateEur ? live.nightlyRateEur : room.price;
    return `${rate * nights * state.rooms.length} ${room.currency}`;
  }
  function unavailTextFor(live) {
    if (!live || live.available) return "";
    if (live.reason === "min_stay") return T.minStayLabel(live.minStay || 2);
    if (live.reason === "max_guests") return T.maxGuestsLabel(live.maxPeople || 2);
    return T.soldOut;
  }
  async function refreshLiveAvailability() {
    const seq = ++state.availSeq;
    state.availLoading = true;
    try {
      const qs = new URLSearchParams();
      if (state.arrival && state.departure && state.departure > state.arrival) {
        qs.set("checkin", state.arrival);
        qs.set("checkout", state.departure);
      }
      qs.set("rooms", String(state.rooms.length));
      qs.set("adults", String(totalGuests()));
      qs.set("children", String(state.children || 0));
      const resp = await fetch(`/api/availability/?${qs.toString()}`, { cache: "no-store" });
      const data = await resp.json();
      if (seq !== state.availSeq) return;
      if (data && data.rooms) {
        state.liveAvail = data.rooms;
        if (state.selectedRoom) {
          const pickedLive = state.liveAvail[state.selectedRoom];
          if (pickedLive && !pickedLive.available && state.checked && state.arrival && state.departure) {
            state.selectedRoom = null;
          }
        }
      }
    } catch {}
    if (seq === state.availSeq) {
      state.availLoading = false;
      renderWidget();
    }
  }
  function visibleRange() {
    const startDt = new Date(state.view.getFullYear(), state.view.getMonth(), 1);
    const nextEnd = new Date(state.view.getFullYear(), state.view.getMonth() + 2, 0);
    const todayStr = iso(today);
    const startIso = iso(startDt);
    return {
      startDate: startIso < todayStr ? todayStr : startIso,
      endDate: iso(nextEnd),
    };
  }
  function hasSoldOutNightBetween(arrivalIso, depIso) {
    if (!arrivalIso || !depIso || depIso <= arrivalIso) return false;
    const keys = Object.keys(state.soldOutDates || {});
    for (let i = 0; i < keys.length; i++) {
      const d = keys[i];
      if (state.soldOutDates[d] && d >= arrivalIso && d < depIso) {
        return true;
      }
    }
    return false;
  }
  async function refreshCalendarSoldOut(force) {
    const range = visibleRange();
    const roomsCount = state.rooms.length || 1;
    const key = `${range.startDate}|${range.endDate}|${roomsCount}`;
    if (!force && state.calLoadedKey === key) return;
    const seq = ++state.calSeq;
    try {
      const qs = new URLSearchParams({
        mode: "calendar",
        startDate: range.startDate,
        endDate: range.endDate,
        rooms: String(roomsCount),
      });
      const resp = await fetch(`/api/availability/?${qs.toString()}`, { cache: "no-store" });
      const data = await resp.json();
      if (seq !== state.calSeq) return;
      if (data && Array.isArray(data.soldOutDates)) {
        const nextMap = {};
        data.soldOutDates.forEach((d) => { nextMap[d] = true; });
        state.soldOutDates = nextMap;
        state.calLoadedKey = key;
        renderWidget();
      }
    } catch {}
  }
  function updateQuickBar() {
    const qaDay = document.getElementById("qaDay");
    const qaMonth = document.getElementById("qaMonth");
    const qdDay = document.getElementById("qdDay");
    const qdMonth = document.getElementById("qdMonth");
    if (!qaDay) return;
    const d1 = state.arrival ? parse(state.arrival) : new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const d2 = state.departure ? parse(state.departure) : new Date(d1.getFullYear(), d1.getMonth(), d1.getDate() + 2);
    qaDay.textContent = String(d1.getDate()).padStart(2, "0");
    qaMonth.textContent = months[d1.getMonth()];
    qdDay.textContent = String(d2.getDate()).padStart(2, "0");
    qdMonth.textContent = months[d2.getMonth()];
  }

  function renderCalendarMonth(date) {
    const y = date.getFullYear();
    const m = date.getMonth();
    const first = new Date(y, m, 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(y, m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < offset; i++) cells.push(`<button class="day empty" type="button" tabindex="-1"></button>`);
    for (let d = 1; d <= count; d++) {
      const value = iso(new Date(y, m, d));
      const past = isPast(value);
      const isSoldOut = Boolean(state.soldOutDates && state.soldOutDates[value]);
      const isEndpoint = state.arrival === value || state.departure === value;
      const isMid = inRange(value);
      const classes = ["day"];
      let disabled = past;
      if (past) {
        classes.push("disabled");
      } else if (isSoldOut) {
        classes.push("soldout");
        const canCheckoutHere =
          Boolean(state.arrival && !state.departure) &&
          value > state.arrival &&
          !hasSoldOutNightBetween(state.arrival, value);
        if (canCheckoutHere) {
          classes.push("bookable");
        } else {
          disabled = true;
        }
      } else {
        classes.push("bookable");
      }
      if (isMid) classes.push("in-range");
      if (isEndpoint) classes.push("selected");
      cells.push(`<button class="${classes.join(" ")}" type="button" data-date="${value}" ${disabled ? "disabled" : ""}><span>${d}</span></button>`);
    }
    const options = monthOptions().map((item) => {
      const value = iso(item);
      return `<option value="${value}" ${item.getMonth() === m && item.getFullYear() === y ? "selected" : ""}>${monthLabel(item)}</option>`;
    }).join("");
    return `
      <div class="month">
        <select aria-label="${T.monthSelectAria}" data-month>${options}</select>
        <div class="weekdays">${weekdays.map((d) => `<span>${d}</span>`).join("")}</div>
        <div class="days">${cells.join("")}</div>
      </div>
    `;
  }

  function statusText() {
    if (state.arrival && state.departure) {
      const nights = nightsBetween(state.arrival, state.departure);
      return T.statusRange(state.arrival, state.departure, nights, nights > 1 ? T.nightMany : T.nightOne);
    }
    if (state.arrival) return T.statusPickDep;
    return T.statusPickArr;
  }

  function renderWidget() {
    const root = document.getElementById("widget");
    if (!root) return;
    const next = new Date(state.view.getFullYear(), state.view.getMonth() + 1, 1);
    const ready = !!(state.arrival && state.departure);
    const pickedRoom = state.selectedRoom ? rooms.find((r) => r.id === state.selectedRoom) : null;
    updateQuickBar();

    let doneHtml = "";
    if (state.done && pickedRoom) {
      const g = state.guestData;
      const tot = stayTotal(pickedRoom) || effectiveRateLabel(pickedRoom);
      const summaryTxt =
        `${T.waSummaryHead}\n` +
        `${T.waRef} : ${state.refCode}\n` +
        `${T.waService} : ${pickedRoom.title}\n` +
        `${T.waDates} : ${state.arrival} -> ${state.departure}\n` +
        `${T.waGuests} : ${guestsLabel()}\n` +
        `${T.waEstimate} : ${tot}\n` +
        `${T.waClient} : ${g.first || ""} ${g.last || ""}\n` +
        `${T.waEmail} : ${g.email || ""}\n` +
        `${T.waPhone} : ${g.phone || ""}\n` +
        `${T.waMsg} : ${g.note || "-"}`;
      const waUrl = "https://wa.me/212661616836?text=" + encodeURIComponent(summaryTxt);
      const mailUrl = "mailto:contact@agafayecolodge.com?cc=agafayecolodge@gmail.com&subject=" +
        encodeURIComponent(`[${state.refCode}] ${pickedRoom.title}`) +
        "&body=" + encodeURIComponent(summaryTxt);
      doneHtml = `
        <div class="done">
          <h3>${state.doneConfirmed ? T.doneTitleConfirmed(state.refCode) : T.doneTitle(state.refCode)}</h3>
          <p>${state.doneConfirmed ? T.doneBodyConfirmed(g.first || "") : T.doneBody(g.first || "")}</p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="primary" style="display:inline-block;padding:12px 22px;text-decoration:none;background:#2d5a3d !important;">${T.waConfirm}</a>
            <a href="${mailUrl}" class="primary" style="display:inline-block;padding:12px 22px;text-decoration:none;">${T.mailSend}</a>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="collapse open" data-section="travel">
        <button class="collapse-head" type="button"><span>▣</span><span>${T.step1Title}</span><span class="chev">⌄</span></button>
        <div class="collapse-body">
          <div id="occupancy">
            ${state.rooms.map((room, index) => `
              <div class="occ">
                <div class="occ-label">
                  <h3>${T.roomLabel(index)}</h3>
                  <p>${room.adults} ${room.adults > 1 ? T.adultMany : T.adultOne}</p>
                </div>
                <div class="occ-main">
                  <div class="adults">
                    <span>${T.guestsLabelShort}</span>
                    <div class="adult-btns">
                      ${[1, 2, 3, 4].map((n) => `<button type="button" data-adults="${n}" data-room="${index}" class="${room.adults === n ? "active" : ""}">${n}</button>`).join("")}
                    </div>
                  </div>
                  <div class="note">${T.familyNote}</div>
                  ${index === 0 ? `<button class="add-room" type="button" id="addRoom">${T.addRoom}</button>` : `<button class="remove-room" type="button" data-remove="${index}">${T.removeRoom}</button>`}
                </div>
              </div>
            `).join("")}
          </div>
          <div class="calendar">
            <button class="nav prev" type="button" id="prevMonth" aria-label="${T.prevMonth}">‹</button>
            <div class="months">
              ${renderCalendarMonth(state.view)}
              ${renderCalendarMonth(next)}
            </div>
            <button class="nav next" type="button" id="nextMonth" aria-label="${T.nextMonth}">›</button>
            <div class="legend">
              <span><i class="g"></i>${T.available}</span>
              <span><i class="r"></i>${T.soldOutLegend}</span>
              <span><i class="b"></i>${T.yourSelection}</span>
            </div>
          </div>
          <div class="status"><span>${statusText()}</span>${state.arrival ? `<button type="button" class="status-clear" id="clearDates">${T.clearDates}</button>` : ""}<button type="button" id="goRoom" ${ready ? "" : "disabled"}>${T.chooseAccommodation}</button></div>
        </div>
      </section>

      <section class="collapse open" id="rooms" data-section="rooms">
        <button class="collapse-head" type="button"><span>⌂</span><span>${T.step2Title}</span><span>${guestsLabel()}</span><span class="chev">⌄</span></button>
        <div class="collapse-body">
          <div class="offer-info"><span>${guestsLabel()} · ${T.offersCount}</span></div>
          ${rooms.map((room) => {
            const live = liveInfoFor(room);
            const rateLabel = effectiveRateLabel(room);
            const tot = stayTotal(room);
            const hasLiveStatus = Boolean(room.perNight && ready && state.checked && live);
            const isUnavailable = Boolean(hasLiveStatus && !live.available);
            const unavailMsg = isUnavailable ? unavailTextFor(live) : "";
            const btnLabel = isUnavailable
              ? unavailMsg
              : state.availLoading && room.perNight && ready && state.checked
                ? T.checkingAvail
                : state.checked && ready
                  ? T.pickSelect
                  : T.pickVerify;
            return `
              <article class="room${isUnavailable ? " is-unavailable" : ""}" data-room-id="${room.id}">
                <div class="room-photo" data-gallery="${room.id}">
                  <img src="${room.photos[0]}" alt="${room.title}">
                  <em>+${room.extra}</em>
                </div>
                <div class="room-copy">
                  <h3>${room.title}</h3>
                  <div class="meta"><span>${T.capacity} : ${room.occ}</span><span>${T.rate} : ${rateLabel}</span>${unavailMsg ? `<span style="color:#9e2a2b;font-weight:600">${unavailMsg}</span>` : ""}</div>
                  <p>${room.text}</p>
                  <button class="details" type="button" data-details="${room.id}">${T.featuresBtn}</button>
                  <ul class="features" id="feat-${room.id}">${room.features.map((f) => `<li>${f}</li>`).join("")}</ul>
                </div>
                <div class="room-side">
                  <div class="price">${tot && state.checked ? `${T.totalWord} <strong>${tot}</strong>` : `<strong>${rateLabel}</strong>`}</div>
                  <button type="button" data-pick="${room.id}" ${isUnavailable ? "disabled" : ""}>${btnLabel}</button>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>

      <section class="collapse ${state.guestOpen ? "open" : "disabled"}" id="guest" data-section="guest">
        <button class="collapse-head" type="button" ${state.guestOpen ? "" : "disabled"}><span>▤</span><span>${T.step3Title}</span><span class="chev">⌄</span></button>
        <div class="collapse-body">
          <form class="guest-form" id="guestForm">
            <div class="fields">
              <label>${T.civility}
                <select name="gender">${T.civilityOptions.map((c, idx) => `<option${idx === 0 ? ' value=""' : ''}>${c}</option>`).join("")}</select>
              </label>
              <label>${T.firstName}<input name="first" required value="${state.guestData.first || ""}"></label>
              <label>${T.lastName}<input name="last" required value="${state.guestData.last || ""}"></label>
              <label>${T.email}<input name="email" type="email" required value="${state.guestData.email || ""}"></label>
              <label>${T.phone}<input name="phone" type="tel" required value="${state.guestData.phone || ""}"></label>
              <label>${T.country}
                <select name="country">${T.countryOptions.map((c) => `<option>${c}</option>`).join("")}</select>
              </label>
              <label class="wide">${T.noteLabel}<textarea name="note" rows="3">${state.guestData.note || ""}</textarea></label>
              <label class="wide"><span><input name="terms" type="checkbox" required> ${T.acceptPrefix} <a href="${PREFIX}/politique-de-confidentialite/" style="text-decoration:underline;">${T.privacyText}</a> *</span></label>
            </div>
            <p class="error" id="guestError" hidden>${T.formError}</p>
            <p style="text-align:right;margin-top:16px"><button class="primary" type="submit">${T.seeSummary}</button></p>
          </form>
        </div>
      </section>

      <section class="collapse ${state.summaryOpen ? "open" : "disabled"}" id="summary" data-section="summary">
        <button class="collapse-head" type="button" ${state.summaryOpen ? "" : "disabled"}><span>☰</span><span>${T.step4Title}</span><span class="chev">⌄</span></button>
        <div class="collapse-body">
          ${state.done ? doneHtml : `
            <div class="summary">
              <table>
                <tr><th>${T.arrival}</th><td>${state.arrival || "–"}</td></tr>
                <tr><th>${T.departure}</th><td>${state.departure || "–"}</td></tr>
                <tr><th>${T.guests}</th><td>${guestsLabel()}</td></tr>
                <tr><th>${T.service}</th><td>${pickedRoom ? pickedRoom.title : "–"}</td></tr>
                <tr><th>${T.estimate}</th><td>${pickedRoom ? (stayTotal(pickedRoom) || effectiveRateLabel(pickedRoom)) : "–"}</td></tr>
              </table>
              <p style="text-align:right"><button class="primary" type="button" id="bookNow">${T.confirmBtn}</button></p>
            </div>
          `}
        </div>
      </section>
    `;
    bindWidget();
  }

  function bindWidget() {
    document.querySelectorAll(".collapse-head").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        btn.parentElement.classList.toggle("open");
      });
    });
    document.querySelectorAll("[data-adults]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.rooms[Number(btn.dataset.room)].adults = Number(btn.dataset.adults);
        renderWidget();
        refreshLiveAvailability();
      });
    });
    document.getElementById("addRoom")?.addEventListener("click", () => {
      if (state.rooms.length < 3) state.rooms.push({ adults: 2 });
      renderWidget();
      refreshLiveAvailability();
      refreshCalendarSoldOut();
    });
    document.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rooms.splice(Number(btn.dataset.remove), 1);
        renderWidget();
        refreshLiveAvailability();
        refreshCalendarSoldOut();
      });
    });
    document.getElementById("prevMonth")?.addEventListener("click", () => {
      const prev = new Date(state.view.getFullYear(), state.view.getMonth() - 1, 1);
      const min = new Date(today.getFullYear(), today.getMonth(), 1);
      state.view = prev < min ? min : prev;
      renderWidget();
      refreshCalendarSoldOut();
    });
    document.getElementById("nextMonth")?.addEventListener("click", () => {
      state.view = new Date(state.view.getFullYear(), state.view.getMonth() + 1, 1);
      renderWidget();
      refreshCalendarSoldOut();
    });
    document.querySelectorAll("[data-month]").forEach((sel) => {
      sel.addEventListener("change", () => {
        state.view = parse(sel.value);
        renderWidget();
        refreshCalendarSoldOut();
      });
    });
    document.querySelectorAll(".day[data-date]").forEach((btn) => {
      btn.addEventListener("click", () => chooseDate(btn.dataset.date));
    });
    document.getElementById("clearDates")?.addEventListener("click", () => {
      state.arrival = null;
      state.departure = null;
      state.checked = false;
      state.selectedRoom = null;
      renderWidget();
      refreshLiveAvailability();
    });
    document.getElementById("goRoom")?.addEventListener("click", () => {
      state.checked = true;
      renderWidget();
      refreshLiveAvailability();
      document.getElementById("rooms").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.querySelectorAll("[data-details]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(`feat-${btn.dataset.details}`)?.classList.toggle("open");
      });
    });
    document.querySelectorAll("[data-gallery]").forEach((el) => {
      el.addEventListener("click", () => openGallery(el.dataset.gallery));
    });
    document.querySelectorAll("[data-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.arrival || !state.departure) {
          document.querySelector(".calendar")?.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        state.checked = true;
        state.selectedRoom = btn.dataset.pick;
        state.guestOpen = true;
        state.summaryOpen = false;
        state.done = false;
        renderWidget();
        document.getElementById("guest")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    document.getElementById("guestForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      if (!f.checkValidity()) {
        document.getElementById("guestError").hidden = false;
        return;
      }
      state.guestData = {
        gender: f.gender.value,
        first: f.first.value.trim(),
        last: f.last.value.trim(),
        email: f.email.value.trim(),
        phone: f.phone.value.trim(),
        country: f.country.value,
        note: f.note.value.trim(),
      };
      state.summaryOpen = true;
      renderWidget();
      document.getElementById("summary")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("bookNow")?.addEventListener("click", async () => {
      const btn = document.getElementById("bookNow");
      if (btn) { btn.disabled = true; btn.textContent = T.savingBtn; }
      try {
        const room = rooms.find((r) => r.id === state.selectedRoom) || rooms[0];
        const guest = state.guestData || {};
        const resp = await fetch("/api/reservations/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lang: LANG,
            roomId: room ? room.id : "",
            roomsCount: state.rooms.length || 1,
            serviceType: room ? room.title : T.defaultService,
            checkIn: state.arrival || "",
            checkOut: state.departure || "",
            adults: totalGuests(),
            children: state.children || 0,
            guestName: `${guest.first || ""} ${guest.last || ""}`.trim(),
            guestEmail: guest.email || "",
            guestPhone: guest.phone || "",
            country: guest.country || "",
            message: guest.note || "",
            estimatedTotal: room ? (stayTotal(room) || effectiveRateLabel(room)) : ""
          })
        });
        const data = await resp.json();
        if (!resp.ok) {
          if (resp.status === 409) {
            state.selectedRoom = null;
            state.summaryOpen = false;
            refreshLiveAvailability();
          }
          throw new Error(data.error || T.serverError);
        }
        state.refCode = data.reference;
        state.doneConfirmed = Boolean(data.beds24Confirmed || data.status === "confirmee");
        state.trackingUrl = (data.trackingUrl || `/suivi/?ref=${encodeURIComponent(data.reference)}&token=${encodeURIComponent(data.trackingToken || "")}`) + `&lang=${LANG}`;
        state.done = true;
        renderWidget();
        if (state.trackingUrl) {
          const doneBox = document.querySelector("#summary .summary-done, #summary .done-box, #summary");
          if (doneBox && !document.getElementById("agf-track-btn")) {
            const a = document.createElement("a");
            a.id = "agf-track-btn";
            a.href = state.trackingUrl;
            a.textContent = T.trackBtn(state.refCode);
            a.style.cssText = "display:inline-block;margin-top:14px;padding:12px 22px;background:#1f2421;color:#fff;border-radius:999px;text-decoration:none;font-size:14px;";
            doneBox.appendChild(a);
          }
        }
      } catch (err) {
        alert(err.message || T.submitError);
        if (btn) { btn.disabled = false; btn.textContent = T.retryBtn; }
      }
    });
  }

  function chooseDate(value) {
    if (isPast(value)) return;
    const isSoldOut = Boolean(state.soldOutDates && state.soldOutDates[value]);
    if (!state.arrival || state.departure) {
      if (isSoldOut) return;
      state.arrival = value;
      state.departure = null;
      state.checked = false;
    } else if (value === state.arrival) {
      state.arrival = null;
      state.departure = null;
      state.checked = false;
    } else if (value > state.arrival && !hasSoldOutNightBetween(state.arrival, value)) {
      state.departure = value;
      state.checked = true;
    } else {
      if (isSoldOut) return;
      state.arrival = value;
      state.departure = null;
      state.checked = false;
    }
    renderWidget();
    refreshLiveAvailability();
  }

  let gallery = { photos: [], index: 0 };
  function openGallery(id) {
    const room = rooms.find((r) => r.id === id);
    if (!room) return;
    gallery = { photos: room.photos, index: 0 };
    const box = document.getElementById("lightbox");
    box.hidden = false;
    document.getElementById("lbImg").src = gallery.photos[0];
  }
  function showGallery() {
    document.getElementById("lbImg").src = gallery.photos[gallery.index];
  }

  document.getElementById("lbClose")?.addEventListener("click", () => { document.getElementById("lightbox").hidden = true; });
  document.getElementById("lbPrev")?.addEventListener("click", () => {
    gallery.index = (gallery.index + gallery.photos.length - 1) % gallery.photos.length;
    showGallery();
  });
  document.getElementById("lbNext")?.addEventListener("click", () => {
    gallery.index = (gallery.index + 1) % gallery.photos.length;
    showGallery();
  });
  document.getElementById("quickArrival")?.addEventListener("click", () => {
    document.getElementById("agf-booking")?.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("quickDeparture")?.addEventListener("click", () => {
    document.getElementById("agf-booking")?.scrollIntoView({ behavior: "smooth" });
  });

  renderWidget();
  refreshLiveAvailability();
  refreshCalendarSoldOut();
  if (prefilledFromQuery) {
    setTimeout(() => {
      const targetId = state.selectedRoom
        ? `[data-room-id="${state.selectedRoom}"]`
        : "#rooms";
      document.querySelector(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);
  }
})();
