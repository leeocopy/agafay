const rooms = [
  {
    id: "room-balcony",
    title: "Room with balcony",
    occ: "2 people",
    min: 2,
    max: 2,
    area: 25,
    price: 104,
    extra: 6,
    text: "Double room with approx. 25m² on the second floor. South-east facing, real wood floor, underfloor heating and air conditioning. Balcony with a view of the mountain panorama and the vineyards. Fully equipped with coffee machine, fridge-freezer, glasses and crockery. Minibar with Linger's best wines (extra charge). Dressing table with mirror, bathroom (handicapped accessible) with rain shower, hairdryer, care products and much more! Non-smoking room. Price per person including breakfast in the breakfast area, as well as the cleaning of your room every day. Check-in from 14.00 hrs.",
    features: ["Double bed", "Balcony", "Coffee machine", "Shower/bath", "Hairdryer", "Bath towel", "TV", "Wi-Fi", "Main house"],
    photos: ["assets/rooms/room-balcony.jpg", "assets/rooms/room-balcony-2.jpg", "assets/rooms/room-balcony-3.jpg"],
  },
  {
    id: "junior-balcony",
    title: "Juniorsuite with balcony",
    occ: "1 to 2 people",
    min: 1,
    max: 2,
    area: 30,
    price: 110,
    extra: 17,
    text: "Luxurious room with approx. 29-32m² for free spirits and design connoisseurs on the first and second floor. Real wood flooring, underfloor heating and air conditioning, balcony with a view of the mountain panorama and vineyards. Fully equipped with Nespresso machine, fridge-freezer, glasses and crockery. Minibar with Linger's best wines (extra charge). Comfortable designer armchairs to relax in, dressing table with mirror, bathroom with rain shower, partly separate toilet and bidet, hairdryer, toiletries and much more! Non-smoking room. Dogs allowed on request (not every room is suitable for dogs). Price per person including breakfast in the breakfast area, as well as the cleaning of your suite every day. Check-in from 14.00 hrs.",
    features: ["Balcony", "Air condition", "Safe", "Coffee machine", "Minibar", "Shower/bath", "Hairdryer", "TV", "Wi-Fi", "Main house"],
    photos: ["assets/rooms/junior-balcony.jpg", "assets/rooms/junior-balcony-2.jpg", "assets/rooms/junior-balcony-3.jpg"],
  },
  {
    id: "junior-plain",
    title: "Juniorsuite without balcony",
    occ: "1 to 2 people",
    min: 1,
    max: 2,
    area: 31,
    price: 115,
    extra: 7,
    text: "Luxurious room with approx. 32m² for free spirits and design connoisseurs on the second floor - without balcony. Real wood floor, underfloor heating and air conditioning. Fully equipped with Nespresso machine, fridge-freezer, glasses and crockery. Minibar with Linger's best wines (extra charge), cozy designer armchairs, dressing table with mirror, daylight bathroom with rain shower, double washbasin, hairdryer, care products and much more! Non-smoking room. Dogs allowed on request. Price per person including breakfast in the breakfast area, as well as the cleaning of your suite every day. Check-in from 14.00 hrs.",
    features: ["Double bed", "Air condition", "Safe", "Coffee machine", "Minibar", "Shower/bath", "TV", "Wi-Fi", "Main house"],
    photos: ["assets/rooms/junior-plain.jpg", "assets/rooms/junior-plain-2.jpg", "assets/rooms/junior-plain-3.jpg"],
  },
  {
    id: "apartment",
    title: "Apartment",
    occ: "2 people",
    min: 2,
    max: 2,
    area: 49,
    price: 130,
    extra: 10,
    text: "Luxurious apartment with approx. 49m² for free spirits and design connoisseurs on the second floor with air conditioning. 9m² green balcony with a view of the roof and the mountain panorama. Casual open space living area with kitchen island. Fully equipped with coffee machine, kettle, Bora hob, dishwasher and oven, fridge-freezer. Filled wine cabinet with Linger's best wines (for an extra charge). Living area with comfortable couch and designer armchair to relax in. Cozy sleeping area with walk-in closet, dressing table with mirror, daylight bathroom with rain shower, hairdryer, care products and much more! Non-smoking apartment. Dogs allowed on request. Price per person including breakfast in the breakfast area, as well as the cleaning of your apartment every other day (except kitchen). Check-In from 15:00 hrs.",
    features: ["Double bed", "Balcony", "Eat-in kitchen", "Dishwasher", "Coffee machine", "Shower/bath", "TV", "Wi-Fi", "Main house"],
    photos: ["assets/rooms/apartment.jpg", "assets/rooms/apartment-2.jpg", "assets/rooms/apartment-3.jpg"],
  },
  {
    id: "apartment-balcony",
    title: "Apartment with balcony",
    occ: "2 people",
    min: 2,
    max: 2,
    area: 49,
    price: 150,
    extra: 10,
    text: "Luxurious apartment with approx. 49m² for free spirits and design lovers on the second floor. South-west facing, real wood floors, underfloor heating and air conditioning. Green balcony with views of greenery. Casual, open-plan living area with kitchen island. Fully equipped with Nespresso machine, kettle, Bora hob, dishwasher and oven, fridge-freezer. Filled wine cabinet with the best wines from Linger (extra charge). Living area with comfortable couch and designer armchair for relaxing. Cozy sleeping area with walk-in closet, dressing table with mirror. Bathroom with rain shower, hairdryer, care products and much more! Non-smoking apartment. Dogs are allowed on request. Price per person including breakfast in the breakfast room and cleaning of the apartment every other day (except kitchen). Check-in from 15.00 hrs.",
    features: ["Double bed", "Balcony", "Eat-in kitchen", "Dishwasher", "Minibar", "Shower/bath", "TV", "Wi-Fi", "Main house"],
    photos: ["assets/rooms/apartment-balcony.jpg", "assets/rooms/apartment-balcony-2.jpg", "assets/rooms/apartment-balcony-3.jpg"],
  },
  {
    id: "luxury-apartment",
    title: "Luxury apartment with balcony",
    occ: "2 people",
    min: 2,
    max: 2,
    area: 60,
    price: 150,
    extra: 11,
    text: "Luxurious apartment with approx. 58m² for free spirits and design connoisseurs on the second floor. South-east facing, real wood flooring, underfloor heating and air conditioning, balcony with a view of the vineyards and the mountain panorama. Spacious open space living area with kitchenette, fully equipped with Nespresso machine, kettle, Bora hob, dishwasher and oven, fridge-freezer. Round dining table with space for 4 people, wine cabinet filled with Linger's best wines (for an extra charge). Living area with cozy couch and designer armchair to relax in. Cozy sleeping area with free-standing bathtub, dressing table with mirror, bathroom with rain shower, double washbasin, separate toilet with bidet, hairdryer, care products and much more! Non-smoking apartment. Dogs allowed on request. Price per person including breakfast in the breakfast area, as well as the cleaning of your apartment every other day (except kitchen). Check-in from 15.00 hrs.",
    features: ["Double bed", "Balcony", "Eat-in kitchen", "Separate WC", "Bidet", "Shower/bath", "TV", "Wi-Fi", "Main house"],
    photos: ["assets/rooms/luxury-apartment.jpg", "assets/rooms/luxury-apartment-2.jpg", "assets/rooms/luxury-apartment-3.jpg"],
  },
];

const menuData = [
  {
    title: "Lingers",
    open: false,
    links: [
      ["Morning & afternoon delights", "https://www.lingers.it/en/lingers/morning-afternoon-delights"],
      ["Pool & garden", "https://www.lingers.it/en/lingers/pool-garden"],
      ["Massages & sport", "https://www.lingers.it/en/lingers/massages-sport"],
      ["The taste of Lingers", "https://www.lingers.it/en/lingers/the-taste-of-lingers"],
      ["Location & arrival", "https://www.lingers.it/en/lingers/location-arrival"],
      ["Picture gallery", "https://www.lingers.it/en/lingers/picture-gallery"],
    ],
  },
  {
    title: "Stay",
    open: true,
    links: [
      ["Suites & apartments", "https://www.lingers.it/en/stay/suites-apartments"],
      ["Offers", "https://www.lingers.it/en/stay/offers"],
      ["Inclusive services", "https://www.lingers.it/en/stay/inclusive-services"],
      ["Enquiries", "https://www.lingers.it/en/stay/enquiries"],
      ["Book", "#booking", true],
      ["Holiday information", "https://www.lingers.it/en/stay/holiday-information"],
    ],
  },
  {
    title: "Active",
    open: false,
    links: [
      ["Southern South Tyrol", "https://www.lingers.it/en/active/southern-south-tyrol"],
      ["Dine around & enjoy", "https://www.lingers.it/en/active/dine-around-enjoy"],
      ["Sightseeing", "https://www.lingers.it/en/active/sightseeing"],
      ["Events", "https://www.lingers.it/en/active/events"],
    ],
  },
];

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const state = {
  rooms: [{ adults: 2 }],
  view: new Date(2026, 11, 1),
  arrival: null,
  departure: null,
  selectedRoom: null,
  checked: false,
  guestOpen: false,
  summaryOpen: false,
  done: false,
  availability: {},
};

function iso(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function parse(value) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function addDays(value, n) {
  const d = parse(value);
  d.setDate(d.getDate() + n);
  return iso(d);
}
function nightsBetween(a, b) {
  return Math.round((parse(b) - parse(a)) / 86400000);
}
function monthLabel(date) {
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}
function monthOptions(from) {
  const list = [];
  const start = new Date(2026, 11, 1);
  for (let i = 0; i < 25; i++) {
    const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
    list.push(d);
  }
  return list;
}

function indexAvailability(raw) {
  const map = {};
  Object.values(raw).forEach((rows) => {
    (rows || []).forEach((row) => {
      map[row.date] = row.departures || [];
    });
  });
  return map;
}

function arrivalInfo(date) {
  return state.availability[date] || null;
}
function canArrive(date) {
  return !!arrivalInfo(date);
}
function departureRule(arrival, departure) {
  const rows = arrivalInfo(arrival);
  if (!rows) return null;
  return rows.find((row) => row.departure === departure) || null;
}
function inRange(date) {
  return state.arrival && state.departure && date > state.arrival && date < state.departure;
}

function guestsLabel() {
  const total = state.rooms.reduce((sum, room) => sum + room.adults, 0);
  return `${total} adult${total === 1 ? "" : "s"}`;
}

function stayPrice(room) {
  if (!state.arrival || !state.departure) return null;
  const nights = nightsBetween(state.arrival, state.departure);
  const guests = state.rooms.reduce((sum, item) => sum + item.adults, 0);
  return room.price * nights * guests;
}

function renderMenu() {
  const nav = document.getElementById("menuNav");
  nav.innerHTML = menuData.map((group, i) => `
    <div class="menu-group ${group.open ? "open" : ""}" data-group="${i}">
      <button type="button">${group.title}</button>
      <ul>
        ${group.links.map(([label, href, current]) => `<li><a class="${current ? "current" : ""}" href="${href}">${label}</a></li>`).join("")}
      </ul>
    </div>
  `).join("");
  nav.querySelectorAll(".menu-group > button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.parentElement;
      const open = group.classList.contains("open");
      nav.querySelectorAll(".menu-group").forEach((el) => el.classList.remove("open"));
      if (!open) group.classList.add("open");
    });
  });
  nav.querySelectorAll("a[href='#booking']").forEach((a) => {
    a.addEventListener("click", () => closeMenu());
  });
}

function closeMenu() {
  document.getElementById("menu").hidden = true;
  document.getElementById("menuBtn").classList.remove("open");
  document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
  document.body.classList.remove("locked");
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
    const classes = ["day"];
    let disabled = false;
    if (state.arrival && !state.departure) {
      const rule = departureRule(state.arrival, value);
      if (value === state.arrival) classes.push("selected");
      else if (rule?.rule === "departure_possible") classes.push("bookable");
      else if (rule?.rule === "minimum_stay_not_fulfilled") classes.push("warning");
      else {
        classes.push("disabled");
        disabled = true;
      }
    } else if (canArrive(value)) {
      classes.push("bookable");
    } else {
      classes.push("disabled");
      disabled = true;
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
      <select aria-label="Month/year" data-month>${options}</select>
      <div class="weekdays">${weekdays.map((d) => `<span>${d}</span>`).join("")}</div>
      <div class="days">${cells.join("")}</div>
    </div>
  `;
}

function statusText() {
  if (state.arrival && state.departure) {
    const nights = nightsBetween(state.arrival, state.departure);
    return `${state.arrival} – ${state.departure} · ${nights} night${nights === 1 ? "" : "s"}`;
  }
  if (state.arrival) return "Please select your departure date";
  return "Please select your arrival date";
}

function renderWidget() {
  const root = document.getElementById("widget");
  const next = new Date(state.view.getFullYear(), state.view.getMonth() + 1, 1);
  const ready = !!(state.arrival && state.departure);
  root.innerHTML = `
    <section class="collapse open" data-section="travel">
      <button class="collapse-head" type="button"><span>▣</span><span>Travel details</span><span class="chev">⌄</span></button>
      <div class="collapse-body">
        <div id="occupancy">
          ${state.rooms.map((room, index) => `
            <div class="occ">
              <div class="occ-label">
                <h3>Occupancy</h3>
                <p>${room.adults} adult${room.adults === 1 ? "" : "s"}</p>
              </div>
              <div class="occ-main">
                <div class="adults">
                  <span>Adults</span>
                  <div class="adult-btns">
                    ${[1, 2, 3, 4].map((n) => `<button type="button" data-adults="${n}" data-room="${index}" class="${room.adults === n ? "active" : ""}">${n}</button>`).join("")}
                  </div>
                </div>
                <div class="note">Unfortunately, no children are allowed.</div>
                ${index === 0 ? `<button class="add-room" type="button" id="addRoom">+ Add room</button>` : `<button class="remove-room" type="button" data-remove="${index}">Remove</button>`}
              </div>
            </div>
          `).join("")}
        </div>
        <div class="calendar">
          <button class="nav prev" type="button" id="prevMonth" aria-label="Previous month">‹</button>
          <div class="months">
            ${renderCalendarMonth(state.view)}
            ${renderCalendarMonth(next)}
          </div>
          <button class="nav next" type="button" id="nextMonth" aria-label="Next month">›</button>
          <div class="legend">
            <span><i class="g"></i>Arrival possible</span>
            <span><i class="o"></i>Departure not possible</span>
            <span><i class="b"></i>Selection</span>
          </div>
        </div>
        <div class="status">${statusText()}<button type="button" id="goRoom" ${ready ? "" : "disabled"}>Go to “Room”</button></div>
      </div>
    </section>

    <section class="collapse open" id="rooms" data-section="rooms">
      <button class="collapse-head" type="button"><span>⌂</span><span>Select room</span><span>${guestsLabel()}</span><span class="chev">⌄</span></button>
      <div class="collapse-body">
        <div class="offer-info"><span>${guestsLabel()}</span></div>
        ${rooms.map((room) => {
          const fits = state.rooms.every((item) => item.adults >= room.min && item.adults <= room.max) || state.rooms.some((item) => item.adults >= room.min && item.adults <= room.max);
          const price = stayPrice(room);
          return `
            <article class="room ${fits ? "" : "unavailable"}" data-room-id="${room.id}">
              <div class="room-photo" data-gallery="${room.id}">
                <img src="${room.photos[0]}" alt="${room.title}">
                <em>+${room.extra}</em>
              </div>
              <div class="room-copy">
                <h3>${room.title}</h3>
                <div class="meta"><span>Occupancy: ${room.occ}</span><span>Area: ${room.area} m²</span></div>
                <p>${room.text}</p>
                <button class="details" type="button" data-details="${room.id}">Details</button>
                <ul class="features" id="feat-${room.id}">${room.features.map((f) => `<li>${f}</li>`).join("")}</ul>
              </div>
              <div class="room-side">
                ${price && state.checked ? `<div class="price">from <strong>€${price}</strong></div>` : ""}
                <button type="button" data-pick="${room.id}" ${fits ? "" : "disabled"}>${state.checked && ready ? "Select" : "Check availability"}</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>

    <section class="collapse ${state.guestOpen ? "open" : "disabled"}" id="guest" data-section="guest">
      <button class="collapse-head" type="button" ${state.guestOpen ? "" : "disabled"}><span>▤</span><span>Personal data</span><span class="chev">⌄</span></button>
      <div class="collapse-body">
        <form class="guest-form" id="guestForm">
          <div class="fields">
            <label>Title
              <select name="gender"><option value="">–</option><option>Mr</option><option>Ms</option></select>
            </label>
            <label>First name *<input name="first" required></label>
            <label>Last name *<input name="last" required></label>
            <label>E-mail *<input name="email" type="email" required></label>
            <label>Phone *<input name="phone" type="tel" required></label>
            <label>Country
              <select name="country"><option>Italy</option><option>Germany</option><option>Austria</option><option>France</option><option>Other</option></select>
            </label>
            <label class="wide">Note<textarea name="note" rows="3"></textarea></label>
            <label class="wide"><span><input name="terms" type="checkbox" required> I accept the terms and the privacy policy *</span></label>
          </div>
          <p class="error" id="guestError" hidden>Please complete the required fields.</p>
          <p style="text-align:right;margin-top:16px"><button class="primary" type="submit">Continue</button></p>
        </form>
      </div>
    </section>

    <section class="collapse ${state.summaryOpen ? "open" : "disabled"}" id="summary" data-section="summary">
      <button class="collapse-head" type="button" ${state.summaryOpen ? "" : "disabled"}><span>☰</span><span>Summary</span><span class="chev">⌄</span></button>
      <div class="collapse-body">
        ${state.done ? `<div class="done"><h3>Thank you</h3><p>Your request is saved on this page only. Lingers will confirm a real stay through the hotel.</p></div>` : `
          <div class="summary">
            <table>
              <tr><th>Arrival</th><td>${state.arrival || "–"}</td></tr>
              <tr><th>Departure</th><td>${state.departure || "–"}</td></tr>
              <tr><th>Guests</th><td>${guestsLabel()}</td></tr>
              <tr><th>Room</th><td>${state.selectedRoom ? rooms.find((r) => r.id === state.selectedRoom).title : "–"}</td></tr>
              <tr><th>Total</th><td>${state.selectedRoom && ready ? "€" + stayPrice(rooms.find((r) => r.id === state.selectedRoom)) : "–"}</td></tr>
            </table>
            <p style="text-align:right"><button class="primary" type="button" id="bookNow">Book</button></p>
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
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      state.rooms[Number(btn.dataset.room)].adults = Number(btn.dataset.adults);
      state.checked = false;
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
  document.getElementById("prevMonth").addEventListener("click", () => {
    state.view = new Date(state.view.getFullYear(), state.view.getMonth() - 1, 1);
    if (state.view < new Date(2026, 11, 1)) state.view = new Date(2026, 11, 1);
    renderWidget();
  });
  document.getElementById("nextMonth").addEventListener("click", () => {
    state.view = new Date(state.view.getFullYear(), state.view.getMonth() + 1, 1);
    renderWidget();
  });
  document.querySelectorAll("[data-month]").forEach((select) => {
    select.addEventListener("change", () => {
      state.view = parse(select.value);
      renderWidget();
    });
  });
  document.querySelectorAll(".day[data-date]").forEach((btn) => {
    btn.addEventListener("click", () => chooseDate(btn.dataset.date));
  });
  document.getElementById("goRoom").addEventListener("click", () => {
    document.getElementById("rooms").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.querySelectorAll("[data-details]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(`feat-${btn.dataset.details}`).classList.toggle("open");
    });
  });
  document.querySelectorAll("[data-gallery]").forEach((el) => {
    el.addEventListener("click", () => openGallery(el.dataset.gallery));
  });
  document.querySelectorAll("[data-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!state.arrival || !state.departure) {
        document.querySelector(".calendar").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (!state.checked) {
        state.checked = true;
        renderWidget();
        return;
      }
      state.selectedRoom = btn.dataset.pick;
      state.guestOpen = true;
      state.summaryOpen = false;
      renderWidget();
      document.getElementById("guest").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  document.getElementById("guestForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      document.getElementById("guestError").hidden = false;
      return;
    }
    state.summaryOpen = true;
    renderWidget();
    document.getElementById("summary").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("bookNow")?.addEventListener("click", () => {
    state.done = true;
    renderWidget();
  });
}

function chooseDate(value) {
  if (!state.arrival || state.departure) {
    if (!canArrive(value)) return;
    state.arrival = value;
    state.departure = null;
    state.checked = false;
    state.selectedRoom = null;
  } else {
    const rule = departureRule(state.arrival, value);
    if (rule?.rule !== "departure_possible") return;
    state.departure = value;
    state.checked = false;
  }
  renderWidget();
}

let gallery = { photos: [], index: 0 };
function openGallery(id) {
  const room = rooms.find((item) => item.id === id);
  gallery = { photos: room.photos, index: 0 };
  const box = document.getElementById("lightbox");
  box.hidden = false;
  document.getElementById("lbImg").src = gallery.photos[0];
}
function showGallery() {
  document.getElementById("lbImg").src = gallery.photos[gallery.index];
}

function setupChrome() {
  const menu = document.getElementById("menu");
  const menuBtn = document.getElementById("menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("locked", open);
  });

  const langBtn = document.getElementById("langBtn");
  const langMenu = document.getElementById("langMenu");
  langBtn.addEventListener("click", () => {
    langMenu.hidden = !langMenu.hidden;
    langBtn.setAttribute("aria-expanded", String(!langMenu.hidden));
  });
  langMenu.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      langMenu.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      langBtn.textContent = btn.textContent;
      langMenu.hidden = true;
    });
  });

  window.addEventListener("scroll", () => {
    document.querySelector(".bar").classList.toggle("scrolled", window.scrollY > 12);
  });

  const privacy = document.getElementById("privacy");
  const closePrivacy = () => { privacy.hidden = true; };
  document.getElementById("privacyAccept").addEventListener("click", closePrivacy);
  document.getElementById("privacySave").addEventListener("click", closePrivacy);
  document.getElementById("privacyOpen").addEventListener("click", () => { privacy.hidden = false; });
  document.getElementById("privacyMore").addEventListener("click", () => {
    document.getElementById("privacyOpts").hidden = false;
  });

  document.getElementById("partnersBtn").addEventListener("click", () => {
    const box = document.getElementById("partners");
    box.hidden = !box.hidden;
    document.getElementById("partnersBtn").setAttribute("aria-expanded", String(!box.hidden));
  });

  document.getElementById("newsForm").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("newsMsg").hidden = false;
  });

  document.getElementById("quickArrival").addEventListener("click", () => {
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("quickDeparture").addEventListener("click", () => {
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("accessBtn").addEventListener("click", () => {
    document.body.style.filter = document.body.style.filter ? "" : "contrast(1.08)";
  });

  document.getElementById("lbClose").addEventListener("click", () => { document.getElementById("lightbox").hidden = true; });
  document.getElementById("lbPrev").addEventListener("click", () => {
    gallery.index = (gallery.index + gallery.photos.length - 1) % gallery.photos.length;
    showGallery();
  });
  document.getElementById("lbNext").addEventListener("click", () => {
    gallery.index = (gallery.index + 1) % gallery.photos.length;
    showGallery();
  });
}

async function start() {
  renderMenu();
  setupChrome();
  try {
    const raw = await fetch("assets/availability.json").then((r) => r.json());
    state.availability = indexAvailability(raw);
  } catch {
    state.availability = {};
  }
  renderWidget();
}

start();
