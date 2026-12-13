(function () {
  'use strict';

  const rooms = [
    {
      id: "tente-vue-piscine",
      title: "Tente vue piscine – Salle de bain privée",
      occ: "2 personnes",
      min: 1,
      max: 2,
      priceLabel: "200 € / nuit",
      price: 200,
      currency: "€",
      perNight: true,
      extra: 3,
      text: "Évadez-vous dans notre Tente vue piscine alliant authenticité nomade et confort raffiné : salle de bain privée, terrasse aménagée et vue directe sur la piscine face au désert d’Agafay.",
      features: ["Salle de bain privée", "Terrasse vue piscine", "Climatisation", "Wi-Fi gratuit", "Accès piscine principale", "Blanchisserie", "Site sécurisé"],
      photos: ["/PHOTO/799870323.jpg", "/PHOTO/799870468.jpg", "/PHOTO/799870476.jpg"],
    },
    {
      id: "tente-vue-jardin",
      title: "Tente vue jardin – Salle de bain privée",
      occ: "2 personnes",
      min: 1,
      max: 2,
      priceLabel: "220 € / nuit",
      price: 220,
      currency: "€",
      perNight: true,
      extra: 3,
      text: "Niché dans un écrin de verdure au calme absolu, ce lodge-tente offre une terrasse ombragée vue jardin, une salle de bain privée et tout le confort éco-luxe de l’oasis.",
      features: ["Salle de bain privée", "Terrasse ombragée vue jardin", "Climatisation", "Wi-Fi gratuit", "Accès piscine principale", "Blanchisserie"],
      photos: ["/PHOTO/799870401.jpg", "/PHOTO/799870425.jpg", "/PHOTO/799870479.jpg"],
    },
    {
      id: "tente-triple-vue-jardin",
      title: "Tente triple – Vue jardin & salle de bain privée",
      occ: "2 à 3 personnes",
      min: 1,
      max: 3,
      priceLabel: "220 € / nuit",
      price: 220,
      currency: "€",
      perNight: true,
      extra: 3,
      text: "Spacieuse tente triple idéale entre amis ou en petite famille, avec vue apaisante sur nos jardins écologiques, salle de bain privée et accès complet à la piscine.",
      features: ["Capacité 3 personnes", "Salle de bain privée", "Terrasse vue jardin", "Climatisation", "Wi-Fi gratuit", "Accès piscine principale"],
      photos: ["/PHOTO/799870451.jpg", "/PHOTO/799870467.jpg", "/PHOTO/799870488.jpg"],
    },
    {
      id: "suite-deluxe-baignoire",
      title: "Suite Deluxe avec baignoire (option communicante)",
      occ: "2 à 4 personnes",
      min: 1,
      max: 4,
      priceLabel: "300 € / nuit",
      price: 300,
      currency: "€",
      perNight: true,
      extra: 3,
      text: "Suite élégante avec baignoire privative, option chambres communicantes et vue panoramique sur les dunes rocailleuses du désert d’Agafay.",
      features: ["Baignoire privative", "Option communicante", "Vue panoramique désert", "Climatisation", "Smart TV", "Wi-Fi gratuit", "Accès piscine principale"],
      photos: ["/PHOTO/799870508.jpg", "/PHOTO/799870511.jpg", "/PHOTO/799870520.jpg"],
    },
    {
      id: "chambre-royale-familiale",
      title: "Chambre Royale Familiale – Piscine privée",
      occ: "2 à 4 personnes",
      min: 1,
      max: 4,
      priceLabel: "420 € / nuit",
      price: 420,
      currency: "€",
      perNight: true,
      extra: 3,
      text: "Notre hébergement signature : suite familiale spacieuse dotée de sa propre piscine privée, terrasse intime face aux sommets de l’Atlas et service attentionné.",
      features: ["Piscine privée", "Suite familiale spacieuse", "Terrasse face à l’Atlas", "Salle de bain privée", "Climatisation", "Smart TV", "Wi-Fi gratuit"],
      photos: ["/PHOTO/799870530.jpg", "/PHOTO/799870527.jpg", "/PHOTO/799870537.jpg"],
    },
    {
      id: "pass-journee",
      title: "Pass Journée – Piscine & Déjeuner au Culinarium",
      occ: "1 à 4 personnes",
      min: 1,
      max: 4,
      priceLabel: "400 MAD / pers.",
      price: 400,
      currency: "MAD",
      perNight: false,
      extra: 2,
      text: "Profitez d’une journée d’évasion à 20 minutes de Marrakech : accès piscine avec transat, serviette et déjeuner au restaurant Culinarium (12h00–15h30).",
      features: ["Accès piscine", "Transat & serviette", "Déjeuner au Culinarium (12h–15h30)", "Wi-Fi gratuit"],
      photos: ["/PHOTO/799870495.jpg", "/PHOTO/799870546.jpg", "/PHOTO/799870556.jpg"],
    },
    {
      id: "pass-soiree",
      title: "Pass Soirée – Dîner sous les étoiles (à partir de 19h)",
      occ: "1 à 4 personnes",
      min: 1,
      max: 4,
      priceLabel: "550 MAD / pers.",
      price: 550,
      currency: "MAD",
      perNight: false,
      extra: 2,
      text: "Vivez la magie du désert d’Agafay dès 19h00 : ambiance féerique aux bougies, feu de camp et dîner gastronomique au Culinarium (19h00–22h30).",
      features: ["À partir de 19h00", "Dîner sous les étoiles (19h–22h30)", "Feu de camp & ambiance musicale", "Vue désert nocturne"],
      photos: ["/PHOTO/799870558.jpg", "/PHOTO/799870559.jpg", "/PHOTO/799885023.jpg"],
    },
  ];

  const months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  const weekdays = ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"];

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
    refCode: "",
    guestData: {},
  };

  let prefilledFromQuery = false;
  try {
    const qp = new URLSearchParams(window.location.search);
    const qpIn = qp.get("checkin");
    const qpOut = qp.get("checkout");
    const qpRooms = Math.min(3, Math.max(1, parseInt(qp.get("rooms") || "1", 10) || 1));
    const qpAdults = Math.min(12, Math.max(1, parseInt(qp.get("adults") || "2", 10) || 2));
    const qpChildren = Math.min(8, Math.max(0, parseInt(qp.get("children") || "0", 10) || 0));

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
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    for (let i = 0; i < 18; i++) {
      list.push(new Date(start.getFullYear(), start.getMonth() + i, 1));
    }
    return list;
  }
  function isPast(value) {
    return parse(value) < today;
  }
  function inRange(date) {
    return state.arrival && state.departure && date > state.arrival && date < state.departure;
  }
  function totalGuests() {
    return state.rooms.reduce((sum, r) => sum + r.adults, 0);
  }
  function guestsLabel() {
    const t = totalGuests();
    return `${t} adulte${t > 1 ? "s" : ""}`;
  }
  function stayTotal(room) {
    if (!state.arrival) return null;
    if (!room.perNight) {
      return `${room.price * totalGuests()} ${room.currency}`;
    }
    if (!state.departure) return null;
    const nights = nightsBetween(state.arrival, state.departure);
    return `${room.price * nights * state.rooms.length} ${room.currency}`;
  }
  function generateRef() {
    const d = new Date();
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `AGF-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${rand}`;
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
      const classes = ["day"];
      let disabled = past;
      if (past) {
        classes.push("disabled");
      } else if (state.arrival && !state.departure) {
        if (value === state.arrival) classes.push("selected");
        else if (value > state.arrival) classes.push("bookable");
        else { classes.push("disabled"); disabled = true; }
      } else {
        classes.push("bookable");
      }
      if (state.arrival === value || state.departure === value || inRange(value)) classes.push("selected");
      cells.push(`<button class="${classes.join(" ")}" type="button" data-date="${value}" ${disabled ? "disabled" : ""}><span>${d}</span></button>`);
    }
    const options = monthOptions().map((item) => {
      const value = iso(item);
      return `<option value="${value}" ${item.getMonth() === m && item.getFullYear() === y ? "selected" : ""}>${monthLabel(item)}</option>`;
    }).join("");
    return `
      <div class="month">
        <select aria-label="Mois et année" data-month>${options}</select>
        <div class="weekdays">${weekdays.map((d) => `<span>${d}</span>`).join("")}</div>
        <div class="days">${cells.join("")}</div>
      </div>
    `;
  }

  function statusText() {
    if (state.arrival && state.departure) {
      const nights = nightsBetween(state.arrival, state.departure);
      return `Du ${state.arrival} au ${state.departure} · ${nights} nuit${nights > 1 ? "s" : ""}`;
    }
    if (state.arrival) return "Sélectionnez votre date de départ";
    return "Sélectionnez votre date d’arrivée";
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
      const tot = stayTotal(pickedRoom) || pickedRoom.priceLabel;
      const summaryTxt =
        `Demande de réservation Agafay Ecolodge\n` +
        `Référence : ${state.refCode}\n` +
        `Prestation : ${pickedRoom.title}\n` +
        `Dates : ${state.arrival} -> ${state.departure}\n` +
        `Voyageurs : ${guestsLabel()}\n` +
        `Total estimé : ${tot}\n` +
        `Client : ${g.first || ""} ${g.last || ""}\n` +
        `E-mail : ${g.email || ""}\n` +
        `Téléphone : ${g.phone || ""}\n` +
        `Message : ${g.note || "-"}`;
      const waUrl = "https://wa.me/212661616836?text=" + encodeURIComponent(summaryTxt);
      const mailUrl = "mailto:contact@agafayecolodge.com?cc=agafayecolodge@gmail.com&subject=" +
        encodeURIComponent(`[${state.refCode}] Réservation ${pickedRoom.title}`) +
        "&body=" + encodeURIComponent(summaryTxt);
      doneHtml = `
        <div class="done">
          <h3>Demande enregistrée · Réf. ${state.refCode}</h3>
          <p>Merci ${g.first || ""} ! Notre équipe d’Agafay Ecolodge vous répondra sous 24h pour confirmer votre disponibilité. Vous pouvez envoyer directement votre récapitulatif :</p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="primary" style="display:inline-block;padding:12px 22px;text-decoration:none;background:#2d5a3d !important;">Confirmer sur WhatsApp</a>
            <a href="${mailUrl}" class="primary" style="display:inline-block;padding:12px 22px;text-decoration:none;">Envoyer par e-mail</a>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="collapse open" data-section="travel">
        <button class="collapse-head" type="button"><span>▣</span><span>1. Dates &amp; Voyageurs</span><span class="chev">⌄</span></button>
        <div class="collapse-body">
          <div id="occupancy">
            ${state.rooms.map((room, index) => `
              <div class="occ">
                <div class="occ-label">
                  <h3>Chambre ${index + 1}</h3>
                  <p>${room.adults} adulte${room.adults > 1 ? "s" : ""}</p>
                </div>
                <div class="occ-main">
                  <div class="adults">
                    <span>Voyageurs</span>
                    <div class="adult-btns">
                      ${[1, 2, 3, 4].map((n) => `<button type="button" data-adults="${n}" data-room="${index}" class="${room.adults === n ? "active" : ""}">${n}</button>`).join("")}
                    </div>
                  </div>
                  <div class="note">Les familles et enfants sont les bienvenus à l’Agafay Ecolodge.</div>
                  ${index === 0 ? `<button class="add-room" type="button" id="addRoom">+ Ajouter un hébergement</button>` : `<button class="remove-room" type="button" data-remove="${index}">Retirer</button>`}
                </div>
              </div>
            `).join("")}
          </div>
          <div class="calendar">
            <button class="nav prev" type="button" id="prevMonth" aria-label="Mois précédent">‹</button>
            <div class="months">
              ${renderCalendarMonth(state.view)}
              ${renderCalendarMonth(next)}
            </div>
            <button class="nav next" type="button" id="nextMonth" aria-label="Mois suivant">›</button>
            <div class="legend">
              <span><i class="g"></i>Disponible</span>
              <span><i class="b"></i>Votre sélection</span>
            </div>
          </div>
          <div class="status">${statusText()}<button type="button" id="goRoom" ${ready ? "" : "disabled"}>Choisir l’hébergement</button></div>
        </div>
      </section>

      <section class="collapse open" id="rooms" data-section="rooms">
        <button class="collapse-head" type="button"><span>⌂</span><span>2. Hébergements &amp; Pass Agafay</span><span>${guestsLabel()}</span><span class="chev">⌄</span></button>
        <div class="collapse-body">
          <div class="offer-info"><span>${guestsLabel()} · 5 lodges &amp; 2 Pass</span></div>
          ${rooms.map((room) => {
            const tot = stayTotal(room);
            return `
              <article class="room" data-room-id="${room.id}">
                <div class="room-photo" data-gallery="${room.id}">
                  <img src="${room.photos[0]}" alt="${room.title}">
                  <em>+${room.extra}</em>
                </div>
                <div class="room-copy">
                  <h3>${room.title}</h3>
                  <div class="meta"><span>Capacité : ${room.occ}</span><span>Tarif : ${room.priceLabel}</span></div>
                  <p>${room.text}</p>
                  <button class="details" type="button" data-details="${room.id}">Équipements &amp; détails</button>
                  <ul class="features" id="feat-${room.id}">${room.features.map((f) => `<li>${f}</li>`).join("")}</ul>
                </div>
                <div class="room-side">
                  <div class="price">${tot && state.checked ? `Total <strong>${tot}</strong>` : `<strong>${room.priceLabel}</strong>`}</div>
                  <button type="button" data-pick="${room.id}">${state.checked && ready ? "Sélectionner" : "Vérifier / Choisir"}</button>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>

      <section class="collapse ${state.guestOpen ? "open" : "disabled"}" id="guest" data-section="guest">
        <button class="collapse-head" type="button" ${state.guestOpen ? "" : "disabled"}><span>▤</span><span>3. Vos coordonnées</span><span class="chev">⌄</span></button>
        <div class="collapse-body">
          <form class="guest-form" id="guestForm">
            <div class="fields">
              <label>Civilité
                <select name="gender"><option value="">–</option><option>M.</option><option>Mme</option><option>Famille</option></select>
              </label>
              <label>Prénom *<input name="first" required value="${state.guestData.first || ""}"></label>
              <label>Nom *<input name="last" required value="${state.guestData.last || ""}"></label>
              <label>E-mail *<input name="email" type="email" required value="${state.guestData.email || ""}"></label>
              <label>Téléphone / WhatsApp *<input name="phone" type="tel" required value="${state.guestData.phone || ""}"></label>
              <label>Pays
                <select name="country"><option>Maroc</option><option>France</option><option>Espagne</option><option>Allemagne</option><option>Royaume-Uni</option><option>Autre</option></select>
              </label>
              <label class="wide">Message ou demandes particulières (transfert Marrakech, activités, allergies...)<textarea name="note" rows="3">${state.guestData.note || ""}</textarea></label>
              <label class="wide"><span><input name="terms" type="checkbox" required> J’accepte la <a href="/politique-de-confidentialite/" style="text-decoration:underline;">politique de confidentialité</a> *</span></label>
            </div>
            <p class="error" id="guestError" hidden>Veuillez remplir tous les champs obligatoires.</p>
            <p style="text-align:right;margin-top:16px"><button class="primary" type="submit">Voir le récapitulatif</button></p>
          </form>
        </div>
      </section>

      <section class="collapse ${state.summaryOpen ? "open" : "disabled"}" id="summary" data-section="summary">
        <button class="collapse-head" type="button" ${state.summaryOpen ? "" : "disabled"}><span>☰</span><span>4. Récapitulatif &amp; Confirmation</span><span class="chev">⌄</span></button>
        <div class="collapse-body">
          ${state.done ? doneHtml : `
            <div class="summary">
              <table>
                <tr><th>Arrivée</th><td>${state.arrival || "–"}</td></tr>
                <tr><th>Départ</th><td>${state.departure || "–"}</td></tr>
                <tr><th>Voyageurs</th><td>${guestsLabel()}</td></tr>
                <tr><th>Prestation</th><td>${pickedRoom ? pickedRoom.title : "–"}</td></tr>
                <tr><th>Estimation</th><td>${pickedRoom ? (stayTotal(pickedRoom) || pickedRoom.priceLabel) : "–"}</td></tr>
              </table>
              <p style="text-align:right"><button class="primary" type="button" id="bookNow">Confirmer ma demande</button></p>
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
      });
    });
    document.getElementById("addRoom")?.addEventListener("click", () => {
      if (state.rooms.length < 3) state.rooms.push({ adults: 2 });
      renderWidget();
    });
    document.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rooms.splice(Number(btn.dataset.remove), 1);
        renderWidget();
      });
    });
    document.getElementById("prevMonth")?.addEventListener("click", () => {
      const prev = new Date(state.view.getFullYear(), state.view.getMonth() - 1, 1);
      const min = new Date(today.getFullYear(), today.getMonth(), 1);
      state.view = prev < min ? min : prev;
      renderWidget();
    });
    document.getElementById("nextMonth")?.addEventListener("click", () => {
      state.view = new Date(state.view.getFullYear(), state.view.getMonth() + 1, 1);
      renderWidget();
    });
    document.querySelectorAll("[data-month]").forEach((sel) => {
      sel.addEventListener("change", () => {
        state.view = parse(sel.value);
        renderWidget();
      });
    });
    document.querySelectorAll(".day[data-date]").forEach((btn) => {
      btn.addEventListener("click", () => chooseDate(btn.dataset.date));
    });
    document.getElementById("goRoom")?.addEventListener("click", () => {
      state.checked = true;
      renderWidget();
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
      if (btn) { btn.disabled = true; btn.textContent = "Enregistrement en cours..."; }
      try {
        const room = rooms.find((r) => r.id === state.selectedRoom) || rooms[0];
        const guest = state.guestData || {};
        const resp = await fetch("/api/reservations/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lang: (document.documentElement.lang || "fr").slice(0, 2).toLowerCase(),
            serviceType: room ? room.title : "Séjour Agafay Ecolodge",
            checkIn: state.arrival || "",
            checkOut: state.departure || "",
            adults: state.adults || 2,
            children: state.children || 0,
            guestName: `${guest.first || ""} ${guest.last || ""}`.trim(),
            guestEmail: guest.email || "",
            guestPhone: guest.phone || "",
            country: guest.country || "",
            message: guest.note || "",
            estimatedTotal: room ? room.priceLabel : ""
          })
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data.error || "Erreur serveur");
        state.refCode = data.reference;
        state.trackingUrl = data.trackingUrl || `/suivi/?ref=${encodeURIComponent(data.reference)}&token=${encodeURIComponent(data.trackingToken || "")}`;
        state.done = true;
        renderWidget();
        if (state.trackingUrl) {
          const doneBox = document.querySelector("#summary .summary-done, #summary .done-box, #summary");
          if (doneBox && !document.getElementById("agf-track-btn")) {
            const a = document.createElement("a");
            a.id = "agf-track-btn";
            a.href = state.trackingUrl;
            a.textContent = "Suivre ma demande en ligne (" + state.refCode + ") →";
            a.style.cssText = "display:inline-block;margin-top:14px;padding:12px 22px;background:#1f2421;color:#fff;border-radius:999px;text-decoration:none;font-size:14px;";
            doneBox.appendChild(a);
          }
        }
      } catch (err) {
        alert(err.message || "Erreur lors de l’envoi de votre demande.");
        if (btn) { btn.disabled = false; btn.textContent = "Confirmer la demande"; }
      }
    });
  }

  function chooseDate(value) {
    if (isPast(value)) return;
    if (!state.arrival || state.departure) {
      state.arrival = value;
      state.departure = null;
      state.checked = false;
    } else if (value > state.arrival) {
      state.departure = value;
      state.checked = true;
    } else {
      state.arrival = value;
      state.departure = null;
    }
    renderWidget();
  }

  // Lightbox gallery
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
  if (prefilledFromQuery) {
    setTimeout(() => {
      document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  }
})();
