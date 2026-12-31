/* Cherry Coffeeshop — Main JavaScript */
"use strict";

/* Language switch: in-place translation, no page reload or tracking calls. */
const english = {
  "Ωράριο λειτουργίας": "Opening hours",
  "Δευτέρα – Παρασκευή": "Monday – Friday",
  "Σάββατο": "Saturday",
  "Κυριακή": "Sunday",
  "Μια γωνιά της γειτονιάς": "A little neighbourhood spot",
  "Στο Cherry, στη Φορμίωνος, ο καφές είναι η αφορμή για να συναντηθούμε. Specialty coffee, γλυκές και αλμυρές γεύσεις, τέχνη και παρέες — μια μικρή στάση στο Παγκράτι που γίνεται μέρος της καθημερινότητάς μας.": "At Cherry, on Formionos Street, coffee brings us together. Specialty coffee, sweet and savoury bites, art and friendly faces — a little stop in Pangrati that becomes part of our everyday lives.",
  "Φωτογραφίες του Cherry": "Photos of Cherry",
  "Προηγούμενη φωτογραφία": "Previous photo",
  "Επόμενη φωτογραφία": "Next photo",
  "Αυτόματη εναλλαγή": "Auto-play",
  "Καφές με latte art": "Coffee with latte art",

  "Πλήρης οθόνη": "Full screen",
  "Προβολή βίντεο": "Video viewer",
  "Μικρές στιγμές στο Cherry": "Little moments at Cherry",
  "Πίσω από τον πάγκο": "Behind the counter",
  "Στιγμές στη γειτονιά": "Around the neighbourhood",
  "Μια δροσερή στιγμή": "A refreshing moment",
  "Βίντεο: Πίσω από τον πάγκο": "Video: Behind the counter",
  "Βίντεο: Στιγμές στη γειτονιά": "Video: Around the neighbourhood",
  "Βίντεο: Μια δροσερή στιγμή": "Video: A refreshing moment",

  "Specialty coffee, νόστιμες μπουκιές και μια μικρή γωνιά της γειτονιάς στη Φορμίωνος.": "Specialty coffee, tasty bites and a little neighbourhood spot on Formionos Street.",
  "Καφές & γεύσεις →": "Coffee & bites →",
  "Κύλιση στον καφέ και τις γεύσεις": "Scroll to coffee and bites",
  "Παγωμένος καφές με πάγο σε ποτήρι": "Iced coffee in a glass",
  "Specialty coffee": "Specialty coffee",
  "Espresso, freddo, cappuccino, hand brew και matcha — για κάθε στιγμή της ημέρας.": "Espresso, freddo, cappuccino, hand brew and matcha — for every moment of the day.",
  "Focaccia και καφές στο χέρι": "Focaccia and a takeaway coffee",
  "Αλμυρές μπουκιές": "Savoury bites",
  "Focaccia και άλλες αλμυρές επιλογές για το πρωινό ή ένα μικρό διάλειμμα.": "Focaccia and other savoury bites for breakfast or a little break.",
  "Cookies σε ταψιά": "Cookies on baking trays",
  "Κάτι γλυκό": "Something sweet",
  "Cookies, banana bread και carrot cake — αγαπημένες γεύσεις μαζί με τον καφέ σου.": "Cookies, banana bread and carrot cake — favourites to go with your coffee.",
  "Ο καφές και οι γεύσεις μας": "Our coffee and bites",
  "Για τον πρώτο καφέ, μια στάση στη γειτονιά ή κάτι νόστιμο στο χέρι.": "For your first coffee, a neighbourhood stop or something delicious to go.",
  "Συναντήσεις, bazaar, συνεργασίες και μικρές αφορμές να βρεθούμε μαζί.": "Gatherings, bazaars, collaborations and little reasons to get together.",
  "Ένα μικρό μαγαζί με φυτά, τέχνη, καφέ και ανθρώπους που δίνουν ζωή στη γειτονιά.": "A small shop with plants, art, coffee and people who bring the neighbourhood to life.",
  "Φίλοι σε μια ηλιόλουστη στιγμή έξω από το Cherry": "Friends enjoying a sunny moment outside Cherry",
  "Οι άνθρωποι του Cherry": "The people of Cherry",
  "Ο πάγκος, η βιτρίνα με γλυκά και το φωτεινό σήμα του Cherry": "The counter, pastry case and glowing Cherry sign",
  "Μια ματιά στο εσωτερικό": "Inside Cherry",
  "Η φωτισμένη πρόσοψη του Cherry στη Φορμίωνος": "Cherry’s illuminated storefront on Formionos Street",
  "Βράδυ στη Φορμίωνος": "Evening on Formionos",
  "Στιγμές έξω από το μαγαζί κάτω από τα δέντρα": "Moments outside the shop under the trees",
  "Η γειτονιά μας": "Our neighbourhood",
  "Από το αρχείο μας": "From our archive",
  "Μικρές στιγμές, μεγάλη παρέα": "Little moments, great company",
  "Μια φωτογραφική ματιά στη ζωή του Cherry, πέρα από τον καθημερινό καφέ.": "A photographic look at life at Cherry beyond the daily coffee.",
  "Παρέα έξω από το Cherry": "A group of friends outside Cherry",
  "Παρέα στη γειτονιά": "Together in the neighbourhood",
  "Έργα τέχνης στον τοίχο του Cherry": "Art on the walls of Cherry",
  "Τέχνη και καθημερινότητα": "Art and everyday life",
  "Αρχειακή αφίσα Aperol Spritz Hour": "Archival Aperol Spritz Hour poster",
  "Aperol Spritz Hour — αρχειακή αφίσα, όχι ενημερωμένη προσφορά.": "Aperol Spritz Hour — archival poster, not a current offer.",
  "Περισσότερες στιγμές στο Instagram": "More moments on Instagram",

  "Cherry Coffeeshop — καλός καφές, ζεστή ατμόσφαιρα και εκδηλώσεις στο Παγκράτι.": "Cherry Coffeeshop — great coffee, warm vibes and community events in Pangrati.",
  "Κύρια πλοήγηση": "Main navigation",
  "Cherry — Επιστροφή στην αρχή": "Cherry — Back to top",
  "Cherry — Αρχική σελίδα": "Cherry — Home",
  "Λογότυπο Cherry": "Cherry logo",
  "Εκδηλώσεις": "Events",
  "Επικοινωνία": "Contact",
  "Specialty coffee · Παγκράτι": "Specialty coffee · Pangrati",
  "Καλός καφές, ζεστή ατμόσφαιρα και ένας χώρος που νιώθεις δικό σου.": "Great coffee, warm vibes, and a place to call your own.",
  "Επισκεφθείτε μας": "Visit us",
  "Δείτε τι συμβαίνει →": "See what's on →",
  "Κύλιση στις εκδηλώσεις": "Scroll to events",
  "Ελληνικός καφές": "Greek Coffee",
  "Βρώμη & Αμύγδαλο": "Oat & Almond",
  "Τσάι": "Tea",
  "Πάντα κάτι ετοιμάζουμε": "Something's always brewing",
  "Open mic, δημιουργικά εργαστήρια και χαλαρά πρωινά — δείτε τι συμβαίνει στο Cherry.": "Open mics, workshops, and slow mornings — see what's happening at Cherry.",
  "Όλες οι εκδηλώσεις": "View all events",
  "Ο χώρος μας": "Our space",
  "Κάθε γωνιά έχει τη δική της ιστορία": "Every corner tells a story",
  "Μωσαϊκό, κρεμαστά φυτά και τα δικά μας προϊόντα — μια ματιά στο τσέρι.": "Terrazzo, hanging plants and our merch — a peek inside Cherry.",
  "Freddo, matcha και ένα κομμάτι κέικ στο παγκάκι έξω από το Cherry": "Freddo, matcha and a slice of cake on the bench outside Cherry",
  "Freddo και κέικ στο παγκάκι": "Freddo & a slice on the bench",
  "Ποτήρι τσέρι μπροστά από κάδρα": "A Cherry takeaway cup in front of framed prints",
  "τσέρι, στο χέρι": "Cherry, to go",
  "Η βιτρίνα με banana bread, carrot cake και τα γλυκά της ημέρας": "The glass case of banana bread, carrot cake and daily bakes",
  "Banana bread και τα γλυκά της ημέρας": "Banana bread & the daily bakes",
  "Γωνιά με μωσαϊκό, φυτά, έντυπα και προϊόντα": "Terrazzo corner with plants, zines and merch",
  "Φυτά, έντυπα και τα προϊόντα μας": "Plants, zines & our merch",
  "Ο κατάλογος του Cherry: από freddo μέχρι καφέ φίλτρου, βρώμη και ελληνικό": "Cherry's menu — from freddo to filter, oat to Greek coffee",
  "Ο κατάλογός μας": "Our menu",
  "Η βιτρίνα του Cherry στη Φορμίωνος": "The Cherry storefront on Formionos Street",
  "Βρείτε μας στη Φορμίωνος": "Find us on Formionos",
  "Περάστε να μας πείτε ένα γεια": "Come say hello",
  "© 2026 Cherry Coffeeshop. Με επιφύλαξη παντός δικαιώματος.": "© 2026 Cherry Coffeeshop. All rights reserved.",
  "Κατασκευή από": "Built by",
  "Προβολή εικόνας": "Image viewer",
  "Κλείσιμο": "Close",
  "Προηγούμενη εικόνα": "Previous image",
  "Επόμενη εικόνα": "Next image",
  "Βρείτε το Cherry Coffeeshop στο Παγκράτι — τοποθεσία και τρόποι επικοινωνίας.": "Find Cherry Coffeeshop in Pangrati — location and contact details.",
  "Επικοινωνία — Cherry Coffeeshop": "Contact — Cherry Coffeeshop",
  "Θα χαρούμε να σας δούμε — περάστε από το Cherry ή στείλτε μας ένα μήνυμα.": "We'd love to see you — drop by Cherry or send us a message.",
  "Πού θα μας βρείτε": "Find us",
  "Φορμίωνος 76, Παγκράτι 116 33": "76 Formionos Street, Pangrati 116 33",
  "Ακολουθήστε μας": "Follow us",
  "Τοποθεσία του Cherry Coffeeshop": "Cherry Coffeeshop location",
  "Προηγούμενες εκδηλώσεις στο Cherry Coffeeshop — στιγμές από τις συναντήσεις μας.": "Past events at Cherry Coffeeshop — moments from our gatherings.",
  "Προηγούμενες εκδηλώσεις — Cherry Coffeeshop": "Past events — Cherry Coffeeshop",
  "Προηγούμενες εκδηλώσεις": "Past events",
  "Μια ματιά στις αναμνήσεις που δημιουργήσαμε μαζί.": "A look back at the memories we've made together.",
  "Κάθε εβδομάδα": "Every week",
  "Δεν υπάρχουν εκδηλώσεις αυτή τη στιγμή — επιστρέψτε σύντομα!": "No events right now — check back soon!",
  "Φόρτωση εκδηλώσεων…": "Loading events…",
  "Δεν ήταν δυνατή η φόρτωση των εκδηλώσεων. Δοκιμάστε ξανά αργότερα.": "Could not load events. Please try again later.",
  "Δεν υπάρχουν προγραμματισμένες εκδηλώσεις ακόμη — αλλά πάντα κάτι ετοιμάζουμε. Επιστρέψτε σύντομα!": "No upcoming events yet — but something's always brewing. Check back soon!",
  "Δεν υπάρχουν προηγούμενες εκδηλώσεις ακόμη — η ιστορία μας μόλις ξεκινά.": "No past events yet — our story is just beginning."
};
const ownsTranslation = (value) => Object.prototype.hasOwnProperty.call(english, value);
const languageKey = "cherry.language";
let currentLanguage = "el";
try {
  if (localStorage.getItem(languageKey) === "en") currentLanguage = "en";
} catch (_) { /* The switch still works when storage is unavailable. */ }
const tr = (value) => currentLanguage === "en" && ownsTranslation(value) ? english[value] : value;

function initLanguageSwitch() {
  const links = document.querySelector(".navbar__links");
  if (!links) return;
  const textNodes = [];
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (node.parentElement.closest("script, style, noscript, svg")) return NodeFilter.FILTER_REJECT;
      return ownsTranslation(node.nodeValue.trim()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  while (walker.nextNode()) {
    const node = walker.currentNode;
    textNodes.push({ node, original: node.nodeValue });
  }
  const attributes = [];
  for (const element of document.querySelectorAll("[aria-label], [alt], [title], meta[name=description]")) {
    for (const attr of ["aria-label", "alt", "title", "content"]) {
      const original = element.getAttribute(attr);
      if (original !== null && ownsTranslation(original)) attributes.push({ element, attr, original });
    }
  }

  const toggle = document.createElement("div");
  toggle.className = "language-switch";
  toggle.setAttribute("role", "group");
  const buttons = ["el", "en"].map((lang) => {
    const button = document.createElement("button");
    button.type = "button";
    button.lang = lang;
    button.textContent = lang.toUpperCase();
    button.setAttribute("aria-label", lang === "el" ? "Ελληνικά" : "English");
    button.addEventListener("click", () => {
      if (currentLanguage !== lang) applyLanguage(lang, true);
    });
    toggle.appendChild(button);
    return button;
  });
  links.appendChild(toggle);

  function applyLanguage(lang, refreshEvents) {
    currentLanguage = lang;
    document.documentElement.lang = lang;
    toggle.setAttribute("aria-label", lang === "el" ? "Γλώσσα" : "Language");
    for (const { node, original } of textNodes) {
      node.nodeValue = original.replace(original.trim(), tr(original.trim()));
    }
    for (const { element, attr, original } of attributes) element.setAttribute(attr, tr(original));
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.lang === lang)));
    try { localStorage.setItem(languageKey, lang); } catch (_) {}
    // Update an open gallery without closing it.
    const activePhoto = document.querySelector(".lightbox.is-open .lightbox__img");
    if (activePhoto) {
      const source = Array.from(document.querySelectorAll(".gallery-grid__item img")).find(img => img.src === activePhoto.src);
      if (source) {
        activePhoto.alt = source.alt;
        document.querySelector(".lightbox__caption").textContent = source.alt;
      }
    }
    if (refreshEvents) renderEventLists();
  }
  applyLanguage(currentLanguage, false);
}


/* Navbar scroll shadow */
const navbar = document.querySelector(".navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
  });
}

/* Date formatter */
function formatDate(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString(currentLanguage === "en" ? "en-GB" : "el-GR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* Recurring events */
function isRecurring(event) {
  return Boolean(event.recurring);
}
function recurrenceLabel(recurring) {
  const label = currentLanguage === "en" ? recurring.label_en || recurring.label : recurring.label;
  return recurring.time ? `${label}, ${recurring.time}` : label;
}

/* Build event card */
function createEventCard(event) {
  const title = currentLanguage === "en" ? event.title_en || event.title : event.title;
  const description = currentLanguage === "en" ? event.description_en || event.description : event.description;
  const card = document.createElement("article");
  card.className = "event-card";
  const posterClass = event.poster ? " event-card__image--poster" : "";
  const badge = isRecurring(event)
    ? `<span class="event-card__badge">${tr('Κάθε εβδομάδα')}</span>`
    : "";
  const dateLabel = isRecurring(event)
    ? recurrenceLabel(event.recurring)
    : formatDate(event.date);

  card.innerHTML = `
    ${badge}
    <div class="event-card__image-placeholder${posterClass}">
      <span>${title}</span>
    </div>
    <div class="event-card__body">
      <p class="event-card__date">${dateLabel}</p>
      <h3 class="event-card__title">${title}</h3>
      <p class="event-card__desc">${description}</p>
    </div>
  `;

  const img = new Image();
  img.src = event.image;
  img.alt = title;
  img.className = "event-card__image" + posterClass;
  img.onload = () => {
    const placeholder = card.querySelector(".event-card__image-placeholder");
    if (placeholder) placeholder.replaceWith(img);
  };
  return card;
}

/* Date-based event filtering */
function startOfToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}
function isPast(event) {
  if (isRecurring(event)) {
    const end = event.recurring.end;
    return end ? new Date(end + "T00:00:00") < startOfToday() : false;
  }
  return new Date(event.date + "T00:00:00") < startOfToday();
}
function sortDate(event) {
  return isRecurring(event)
    ? event.recurring.end || event.recurring.start || ""
    : event.date;
}
function upcomingEvents(all) {
  return all.filter((event) => !isPast(event)).sort((a, b) => {
    const aRec = isRecurring(a);
    const bRec = isRecurring(b);
    if (aRec !== bRec) return aRec ? -1 : 1;
    const aKey = aRec ? a.recurring.start || "" : a.date;
    const bKey = bRec ? b.recurring.start || "" : b.date;
    return aKey.localeCompare(bKey);
  });
}
function pastEvents(all) {
  return all
    .filter(isPast)
    .sort((a, b) => sortDate(b).localeCompare(sortDate(a)));
}

/* Fetch and render events */
async function loadEvents(
  jsonPath,
  containerSelector,
  selectFn,
  emptyMessage = "Δεν υπάρχουν εκδηλώσεις αυτή τη στιγμή — επιστρέψτε σύντομα!"
) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const request = (Number(container.dataset.request) || 0) + 1;
  container.dataset.request = String(request);
  container.innerHTML = `<div class="loading">${tr("Φόρτωση εκδηλώσεων…")}</div>`;
  try {
    const response = await fetch(jsonPath);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const all = await response.json();
    if (container.dataset.request !== String(request)) return;
    const events = selectFn(all);
    container.innerHTML = "";
    if (events.length === 0) {
      container.innerHTML = `<p class="events-empty">${tr(emptyMessage)}</p>`;
      return;
    }
    events.forEach((event) => {
      container.appendChild(createEventCard(event));
    });
  } catch (err) {
    if (container.dataset.request !== String(request)) return;
    console.error("Failed to load events:", err);
    container.innerHTML =
      `<p class="error-message">${tr("Δεν ήταν δυνατή η φόρτωση των εκδηλώσεων. Δοκιμάστε ξανά αργότερα.")}</p>`;
  }
}

/* Smooth scroll-to-top */
const navLogo = document.querySelector('.navbar__logo[href="#hero"]');
if (navLogo) {
  navLogo.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Gallery lightbox */
(function initGalleryLightbox() {
  const images = Array.from(
    document.querySelectorAll(".gallery-grid__item img")
  );
  const lightbox = document.getElementById("lightbox");
  if (!images.length || !lightbox) return;
  const lbImg = lightbox.querySelector(".lightbox__img");
  const lbCaption = lightbox.querySelector(".lightbox__caption");
  const lbCounter = lightbox.querySelector(".lightbox__counter");
  const btnPrev = lightbox.querySelector(".lightbox__nav--prev");
  const btnNext = lightbox.querySelector(".lightbox__nav--next");
  const btnClose = lightbox.querySelector(".lightbox__close");
  let currentIndex = 0;
  let lastFocused = null;
  function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    const source = images[currentIndex];
    lbImg.src = source.src;
    lbImg.alt = source.alt;
    lbCaption.textContent = source.alt;
    lbCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    lbImg.style.animation = "none";
    void lbImg.offsetWidth;
    lbImg.style.animation = "";
  }
  function openLightbox(index) {
    lastFocused = document.activeElement;
    showImage(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    btnClose.focus();
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }
  const isOpen = () => lightbox.classList.contains("is-open");
  images.forEach((img, i) => {
    img.addEventListener("click", () => openLightbox(i));
  });
  btnPrev.addEventListener("click", () => showImage(currentIndex - 1));
  btnNext.addEventListener("click", () => showImage(currentIndex + 1));
  btnClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!isOpen()) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    else if (e.key === "ArrowRight") showImage(currentIndex + 1);
  });
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const delta = e.changedTouches[0].screenX - touchStartX;
      if (delta > 50) showImage(currentIndex - 1);
      else if (delta < -50) showImage(currentIndex + 1);
    },
    { passive: true }
  );
})();

/* Render the appropriate event list */
function renderEventLists() {
  if (document.querySelector("#upcoming-events-grid")) {
    loadEvents(
      "data/events.json",
      "#upcoming-events-grid",
      upcomingEvents,
      "Δεν υπάρχουν προγραμματισμένες εκδηλώσεις ακόμη — αλλά πάντα κάτι ετοιμάζουμε. Επιστρέψτε σύντομα!"
    );
  }
  if (document.querySelector("#archive-events-grid")) {
    loadEvents(
      "data/events.json",
      "#archive-events-grid",
      pastEvents,
      "Δεν υπάρχουν προηγούμενες εκδηλώσεις ακόμη — η ιστορία μας μόλις ξεκινά."
    );
  }
}

initLanguageSwitch();
renderEventLists();

/* A photo carousel with optional auto-play, arrows and touch gestures. */
function initHeroCarousel() {
  const panel = document.querySelector(".hero__panel--photo");
  if (!panel) return;
  const photos = Array.from(panel.querySelectorAll(".hero__slides img"));
  const controls = panel.querySelector(".hero__controls");
  if (!controls || photos.length < 2) return;
  const play = controls.querySelector(".hero__play");
  const count = controls.querySelector(".hero__count");
  let active = 0;
  let timer = null;
  let playing = false;
  let startX = null;
  let startY = null;
  function show(index) {
    active = (index + photos.length) % photos.length;
    photos.forEach((photo, i) => {
      photo.classList.toggle("is-active", i === active);
      if (i === active) photo.removeAttribute("aria-hidden");
      else photo.setAttribute("aria-hidden", "true");
    });
    count.textContent = (active + 1) + " / " + photos.length;
  }
  function setPlaying(next) {
    playing = next;
    clearInterval(timer);
    timer = null;
    play.setAttribute("aria-pressed", String(playing));
    play.querySelector("span").textContent = playing ? "Ⅱ" : "▶";
    if (playing) timer = setInterval(() => {
      if (!document.hidden) show(active + 1);
    }, 6500);
  }
  function move(delta) {
    setPlaying(false);
    show(active + delta);
  }
  controls.querySelector(".hero__prev").addEventListener("click", () => move(-1));
  controls.querySelector(".hero__next").addEventListener("click", () => move(1));
  play.addEventListener("click", () => setPlaying(!playing));
  controls.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  panel.addEventListener("touchstart", (event) => {
    if (event.target.closest("button")) return;
    startX = event.changedTouches[0].clientX;
    startY = event.changedTouches[0].clientY;
  }, { passive: true });
  panel.addEventListener("touchend", (event) => {
    if (startX === null) return;
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
    startX = startY = null;
  }, { passive: true });
  panel.addEventListener("touchcancel", () => { startX = startY = null; });
  controls.hidden = false;
  setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
initHeroCarousel();


/* A viewport-sized, accessible player even when browser fullscreen is unavailable. */
const motionVideos = Array.from(document.querySelectorAll(".motion-card video"));
const motionViewer = document.querySelector("#motion-viewer");
let activeMotion = null;
let motionPlaceholder = null;
let motionTrigger = null;
motionVideos.forEach((video) => {
  video.addEventListener("play", () => {
    motionVideos.forEach((other) => { if (other !== video) other.pause(); });
  });
  const link = video.closest(".motion-card").querySelector(".motion-fullscreen");
  if (!link || !motionViewer || typeof motionViewer.showModal !== "function") return;
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || motionViewer.open) return;
    event.preventDefault();
    motionPlaceholder = document.createElement("div");
    motionPlaceholder.className = "motion-placeholder";
    video.before(motionPlaceholder);
    activeMotion = video;
    motionTrigger = link;
    motionViewer.querySelector(".motion-viewer__player").appendChild(video);
    motionViewer.showModal();
    document.documentElement.classList.add("motion-expanded");
    video.play().catch(() => {});
    if (document.fullscreenEnabled && typeof motionViewer.requestFullscreen === "function") {
      motionViewer.requestFullscreen().catch(() => {});
    }
  });
});
if (motionViewer) {
  function closeMotion() {
    if (document.fullscreenElement === motionViewer) document.exitFullscreen().catch(() => {});
    motionViewer.close();
  }
  motionViewer.querySelector(".motion-viewer__close").addEventListener("click", closeMotion);
  motionViewer.addEventListener("cancel", (event) => { event.preventDefault(); closeMotion(); });
  motionViewer.addEventListener("close", () => {
    if (activeMotion && motionPlaceholder) {
      activeMotion.pause();
      motionPlaceholder.replaceWith(activeMotion);
    }
    activeMotion = null;
    motionPlaceholder = null;
    document.documentElement.classList.remove("motion-expanded");
    motionTrigger?.focus({ preventScroll: true });
    motionTrigger = null;
  });
}
