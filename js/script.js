/* =========================================================
   EventHub front-end logic — Live search + rich card render
   ========================================================= */

(function () {
  "use strict";

  // ---------- Event data (expanded) ----------
  const EVENTS = [
    {
      id: "ev1", name: "Midnight Frequencies — Live", category: "music", icon: "🎧",
      art: "art-music", city: "Hyderabad", venue: "Skyline Arena",
      date: "2026-10-04", time: "8:00 PM", seatsLeft: 42,
      types: [
        { label: "General admission", price: 799 },
        { label: "Front row", price: 1899 },
      ],
    },
    {
      id: "ev2", name: "BuildStack Dev Summit", category: "tech", icon: "💻",
      art: "art-tech", city: "Bengaluru", venue: "Innovate Convention Center",
      date: "2026-10-11", time: "9:30 AM", seatsLeft: 118,
      types: [
        { label: "Day pass", price: 1499 },
        { label: "Full summit + workshops", price: 3499 },
      ],
    },
    {
      id: "ev3", name: "Street Food Carnival", category: "food", icon: "🍜",
      art: "art-food", city: "Vijayawada", venue: "Riverfront Grounds",
      date: "2026-09-27", time: "5:00 PM", seatsLeft: 6,
      types: [
        { label: "Entry pass", price: 249 },
        { label: "Entry + tasting coupons", price: 599 },
      ],
    },
    {
      id: "ev4", name: "Brushstrokes: A Modern Art Walk", category: "art", icon: "🎨",
      art: "art-art", city: "Mumbai", venue: "Harbour Gallery",
      date: "2026-10-18", time: "11:00 AM", seatsLeft: 27,
      types: [
        { label: "General entry", price: 349 },
        { label: "Guided tour", price: 699 },
      ],
    },
    {
      id: "ev5", name: "City League Finals", category: "sports", icon: "🏸",
      art: "art-sports", city: "Chennai", venue: "Marina Sports Complex",
      date: "2026-10-09", time: "6:30 PM", seatsLeft: 3,
      types: [
        { label: "Stand seating", price: 399 },
        { label: "Courtside", price: 1299 },
      ],
    },
    {
      id: "ev6", name: "Open Mic & Roast Night", category: "comedy", icon: "🎤",
      art: "art-comedy", city: "Hyderabad", venue: "The Laugh Cellar",
      date: "2026-09-30", time: "9:00 PM", seatsLeft: 15,
      types: [
        { label: "Standard seat", price: 349 },
        { label: "Reserved table (2 seats)", price: 899 },
      ],
    },
    {
      id: "ev7", name: "Analog Synth Jam", category: "music", icon: "🎹",
      art: "art-music", city: "Bengaluru", venue: "The Warehouse",
      date: "2026-10-16", time: "7:30 PM", seatsLeft: 54,
      types: [
        { label: "General admission", price: 599 },
      ],
    },
    {
      id: "ev8", name: "AI x Design Workshop", category: "tech", icon: "🧠",
      art: "art-tech", city: "Mumbai", venue: "Studio 9 Coworks",
      date: "2026-10-22", time: "10:00 AM", seatsLeft: 21,
      types: [
        { label: "Workshop seat", price: 1199 },
      ],
    },
    {
      id: "ev9", name: "Spice Route Food Festival", category: "food", icon: "🌶",
      art: "art-food", city: "Chennai", venue: "Marina Beach Expo",
      date: "2026-10-05", time: "12:00 PM", seatsLeft: 200,
      types: [
        { label: "Day entry", price: 199 },
        { label: "VIP + Chef's Table", price: 1499 },
      ],
    },
    {
      id: "ev10", name: "Rock the Stage — Battle of Bands", category: "music", icon: "🎸",
      art: "art-music", city: "Mumbai", venue: "Phoenix Arena",
      date: "2026-10-25", time: "7:00 PM", seatsLeft: 9,
      types: [
        { label: "Standing", price: 649 },
        { label: "VIP Lounge", price: 2499 },
      ],
    },
    {
      id: "ev11", name: "Startup Pitch Night", category: "tech", icon: "🚀",
      art: "art-tech", city: "Hyderabad", venue: "THub Auditorium",
      date: "2026-10-14", time: "6:00 PM", seatsLeft: 80,
      types: [
        { label: "Attendee pass", price: 499 },
        { label: "Investor pass", price: 2999 },
      ],
    },
    {
      id: "ev12", name: "Laugh Out Loud Comedy Special", category: "comedy", icon: "😂",
      art: "art-comedy", city: "Bengaluru", venue: "Comedy Factory",
      date: "2026-10-20", time: "8:30 PM", seatsLeft: 33,
      types: [
        { label: "Regular seat", price: 499 },
        { label: "Premium seat", price: 999 },
      ],
    },
  ];

  // ---------- Unsplash image map per event ----------
  const EVENT_IMAGES = {
    ev1:  "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=700&q=80",  // concert
    ev2:  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80",  // tech conference
    ev3:  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80",  // food
    ev4:  "https://images.unsplash.com/photo-1531913764164-f85c52e6e654?w=700&q=80",  // art gallery
    ev5:  "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=700&q=80",  // sports
    ev6:  "https://images.unsplash.com/photo-1585974738771-84483dd9f89f?w=700&q=80",  // comedy stage
    ev7:  "https://images.unsplash.com/photo-1598387846295-5e58b4bc7e56?w=700&q=80",  // synth/music
    ev8:  "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=700&q=80",  // AI/design
    ev9:  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=700&q=80",     // spice food
    ev10: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700&q=80",  // rock concert
    ev11: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=700&q=80",  // startup pitch
    ev12: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=700&q=80",  // comedy show
  };

  const CATEGORY_LABEL = {
    music: "Music", tech: "Tech", food: "Food & drink",
    art: "Art & culture", sports: "Sports", comedy: "Comedy",
  };

  // ---------- State ----------
  let activeCategory = "all";
  let activeSearch   = "";
  let activeCity     = "";
  let activeDate     = "";
  let currentEvent   = null;
  let currentTypeIndex = 0;
  let debounceTimer  = null;

  // ---------- Helpers ----------
  const formatDate = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  };
  const formatPrice = (n) => "₹" + n.toLocaleString("en-IN");

  function matchesFilters(ev) {
    const inCategory = activeCategory === "all" || ev.category === activeCategory;
    const inCity     = !activeCity || ev.city === activeCity;
    const q          = activeSearch.trim().toLowerCase();
    const inSearch   = !q ||
      ev.name.toLowerCase().includes(q)   ||
      ev.venue.toLowerCase().includes(q)  ||
      ev.city.toLowerCase().includes(q)   ||
      CATEGORY_LABEL[ev.category].toLowerCase().includes(q);
    const inDate     = !activeDate || ev.date === activeDate;
    return inCategory && inCity && inSearch && inDate;
  }

  function renderEvents() {
    const grid    = document.getElementById("eventGrid");
    const empty   = document.getElementById("emptyState");
    const countEl = document.getElementById("resultCount");
    const filtered = EVENTS.filter(matchesFilters);

    grid.innerHTML = "";

    if (filtered.length === 0) {
      empty.classList.remove("d-none");
    } else {
      empty.classList.add("d-none");
    }

    countEl.textContent = filtered.length
      ? `${filtered.length} event${filtered.length > 1 ? "s" : ""} found`
      : "";

    filtered.forEach((ev, idx) => {
      const lowestPrice = Math.min(...ev.types.map((t) => t.price));
      const imgUrl = EVENT_IMAGES[ev.id] || "";
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";
      col.style.animation = "slide-up 0.5s ease both";
      col.style.animationDelay = `${idx * 0.06}s`;

      col.innerHTML = `
        <article class="ticket ${ev.art}">
          ${imgUrl ? `<img class="ticket-bg-img" src="${imgUrl}" alt="${ev.name}" loading="lazy" onerror="this.style.display='none'">` : ""}
          <div class="ticket-overlay"></div>
          <div class="ticket-content">
            <div class="ticket-top">
              <span class="cat-tag">${CATEGORY_LABEL[ev.category]}</span>
              <span class="art-icon">${ev.icon}</span>
            </div>
            ${ev.seatsLeft <= 10 ? `<div class="seats-badge">🔥 Only ${ev.seatsLeft} left!</div>` : ""}
            <div class="ticket-bottom">
              <h3>${ev.name}</h3>
              <div class="ticket-meta">
                <span>📅 ${formatDate(ev.date)} · ${ev.time}</span>
                <span>📍 ${ev.venue}, ${ev.city}</span>
              </div>
              <div class="ticket-footer-row">
                <div class="ticket-price-block">
                  <span class="ticket-price-label">From</span>
                  <span class="ticket-price-value">${formatPrice(lowestPrice)}</span>
                </div>
                <button class="btn-book-card" data-book="${ev.id}" data-tooltip="Pick seats & confirm">
                  🎟 Book
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
      grid.appendChild(col);
    });
  }

  // ---------- Live search (debounced) ----------
  function triggerLiveSearch() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      activeSearch = document.getElementById("searchInput").value;
      activeCity   = document.getElementById("cityInput").value;
      activeDate   = document.getElementById("dateInput").value;
      renderEvents();
    }, 250);
  }

  document.getElementById("searchInput").addEventListener("input",  triggerLiveSearch);
  document.getElementById("cityInput").addEventListener("change",   triggerLiveSearch);
  document.getElementById("dateInput").addEventListener("change",   triggerLiveSearch);

  // ---------- Search form submit (scroll to results) ----------
  document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    activeSearch = document.getElementById("searchInput").value;
    activeCity   = document.getElementById("cityInput").value;
    activeDate   = document.getElementById("dateInput").value;
    renderEvents();
    document.getElementById("browse").scrollIntoView({ behavior: "smooth" });
  });

  // ---------- Category chips ----------
  document.getElementById("categoryChips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.cat;
    renderEvents();
  });

  // ---------- Reset filters ----------
  document.getElementById("resetFilters").addEventListener("click", () => {
    activeCategory = "all";
    activeSearch   = "";
    activeCity     = "";
    activeDate     = "";
    document.getElementById("searchInput").value = "";
    document.getElementById("cityInput").value   = "";
    document.getElementById("dateInput").value   = "";
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    document.querySelector('.chip[data-cat="all"]').classList.add("active");
    renderEvents();
  });

  // ---------- Booking modal ----------
  const bookingModalEl = document.getElementById("bookingModal");
  const bookingModal   = new bootstrap.Modal(bookingModalEl);

  document.getElementById("eventGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-book]");
    if (!btn) return;
    const ev = EVENTS.find((x) => x.id === btn.dataset.book);
    if (!ev) return;
    openBookingModal(ev);
  });

  function openBookingModal(ev) {
    currentEvent     = ev;
    currentTypeIndex = 0;
    document.getElementById("qtyValue").value = "1";

    document.getElementById("modalEventName").textContent = ev.name;
    document.getElementById("modalEventMeta").textContent =
      `${formatDate(ev.date)} · ${ev.time} · ${ev.venue}, ${ev.city}`;

    const typeContainer = document.getElementById("ticketTypeOptions");
    typeContainer.innerHTML = "";
    ev.types.forEach((t, i) => {
      const opt = document.createElement("div");
      opt.className = "ticket-type-option d-flex justify-content-between align-items-center" + (i === 0 ? " selected" : "");
      opt.dataset.index = i;
      opt.innerHTML = `
        <span class="fw-semibold">${t.label}</span>
        <span class="type-price">${formatPrice(t.price)}</span>
      `;
      opt.addEventListener("click", () => {
        currentTypeIndex = i;
        document.querySelectorAll(".ticket-type-option").forEach((el) => el.classList.remove("selected"));
        opt.classList.add("selected");
        updateTotal();
      });
      typeContainer.appendChild(opt);
    });

    updateTotal();
    bookingModal.show();
  }

  function updateTotal() {
    if (!currentEvent) return;
    const qty   = parseInt(document.getElementById("qtyValue").value, 10) || 1;
    const price = currentEvent.types[currentTypeIndex].price;
    document.getElementById("modalTotal").textContent = formatPrice(price * qty);
  }

  document.getElementById("qtyMinus").addEventListener("click", () => {
    const input = document.getElementById("qtyValue");
    input.value = Math.max(1, (parseInt(input.value, 10) || 1) - 1);
    updateTotal();
  });
  document.getElementById("qtyPlus").addEventListener("click", () => {
    const input = document.getElementById("qtyValue");
    input.value = Math.min(10, (parseInt(input.value, 10) || 1) + 1);
    updateTotal();
  });

  document.getElementById("confirmBooking").addEventListener("click", () => {
    if (!currentEvent) return;
    const qty   = document.getElementById("qtyValue").value;
    const total = document.getElementById("modalTotal").textContent;
    bookingModal.hide();
    showToast(`🎟 Booked ${qty} ticket${qty > 1 ? "s" : ""} for "${currentEvent.name}" — ${total}. Check your email for the QR code.`);
  });

  // ---------- Toast ----------
  function showToast(message) {
    document.getElementById("toastBody").textContent = message;
    const toastEl = document.getElementById("bookingToast");
    const toast   = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 5500 });
    toast.show();
  }

  // ---------- Newsletter ----------
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = e.target.querySelector("input[type=email]").value;
    e.target.reset();
    showToast(`📧 You're subscribed with ${email}. Look out for Friday's newsletter.`);
  });

  // ---------- Active nav link on scroll ----------
  const sections = ["top", "browse", "how", "reviews"].map((id) => document.getElementById(id));
  const navLinks = document.querySelectorAll(".nav-links a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((s) => s && observer.observe(s));

  // ---------- Navbar scroll effect ----------
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar-box");
    if (window.scrollY > 60) {
      navbar.style.background = "rgba(253,248,239,0.97)";
      navbar.style.boxShadow  = "0 4px 28px rgba(15,12,20,0.12)";
    } else {
      navbar.style.background = "";
      navbar.style.boxShadow  = "";
    }
  });


  // ---------- Hero Slideshow ----------
  (function() {
    const slides = document.querySelectorAll(".hero-slide");
    const dots   = document.querySelectorAll(".hero-dot");
    let current  = 0;
    let timer    = null;

    function goTo(n) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (n + slides.length) % slides.length;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    }

    function next() { goTo(current + 1); }

    function startAuto() {
      clearInterval(timer);
      timer = setInterval(next, 4500);
    }

    // Dot click
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(parseInt(dot.dataset.slide));
        startAuto();
      });
    });

    startAuto();
  })();

  // ---------- Init ----------
  renderEvents();
})();
