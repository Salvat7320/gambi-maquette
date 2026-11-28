(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Navigation ---------- */
  const nav = $("#nav"), burger = $("#burger");
  const onScroll = () => nav.classList.toggle("is-solid", scrollY > 40);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });
  const closeMenu = () => { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
  burger.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", closeMenu));
  addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  /* ---------- Parallaxe douce du hero ---------- */
  const heroMedia = $("#heroMedia");
  if (!reduce && heroMedia) {
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(scrollY, innerHeight);
        heroMedia.style.transform = `translateY(${y * 0.25}px)`;
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Toast ---------- */
  const toast = $("#toast"); let toastTimer;
  const showToast = msg => { toast.textContent = msg; toast.classList.add("is-on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("is-on"), 3200); };

  /* ---------- Agenda ---------- */
  const fmtDay = new Intl.DateTimeFormat("fr-BE", { weekday: "short" });
  const fmtMonth = new Intl.DateTimeFormat("fr-BE", { month: "short" });
  const fmtLong = new Intl.DateTimeFormat("fr-BE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const fmtShort = new Intl.DateTimeFormat("fr-BE", { weekday: "short", day: "numeric", month: "short" });
  const fmtTime = new Intl.DateTimeFormat("fr-BE", { hour: "2-digit", minute: "2-digit" });
  const STATUT = { dispo: "Places disponibles", dernieres: "Dernières places", complet: "Complet" };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const now = new Date();
  const events = (window.EVENEMENTS || [])
    .map((e, i) => ({ ...e, id: i, d: new Date(e.date) }))
    .filter(e => !isNaN(e.d) && e.d > now)
    .sort((a, b) => a.d - b.d);

  const calIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg>';

  const bookBtn = (e, cls) => e.statut === "complet"
    ? `<button class="btn ${cls}" disabled>Complet</button>`
    : `<button class="btn ${cls}" data-book="${e.id}">Réserver</button>`;

  const list = $("#events"), empty = $("#eventsEmpty");
  const render = filter => {
    const items = events.filter(e => filter === "all" || e.type === filter);
    list.innerHTML = items.map(e => `
      <li class="event">
        <div class="event__date">
          <small>${esc(fmtDay.format(e.d).replace(".", ""))}</small>
          <strong>${e.d.getDate()}</strong>
          <small>${esc(fmtMonth.format(e.d).replace(".", ""))}</small>
        </div>
        <div>
          <h3 class="event__title">${esc(e.titre)}</h3>
          <p class="event__meta"><span>${esc(e.lieu)}, ${esc(e.ville)}</span><span>${fmtTime.format(e.d)}</span><span>${esc(e.prix)}</span></p>
          <div class="event__tags"><span class="tag">${esc(e.type)}</span><span class="tag tag--${esc(e.statut)}">${STATUT[e.statut] || ""}</span></div>
        </div>
        <div class="event__actions">
          <button class="icon-btn" data-ics="${e.id}" aria-label="Ajouter « ${esc(e.titre)} » à mon agenda" title="Ajouter à mon agenda">${calIcon}</button>
          ${bookBtn(e, "btn--dark btn--sm")}
        </div>
      </li>`).join("");
    empty.hidden = items.length > 0;
  };
  render("all");

  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".chip").forEach(c => { c.classList.toggle("is-active", c === chip); c.setAttribute("aria-selected", String(c === chip)); });
    render(chip.dataset.filter);
  }));

  /* Prochaine date : carte vedette + pastille du hero */
  const next = events[0];
  if (next) {
    $("#feature").hidden = false;
    $("#featureTitle").textContent = next.titre;
    $("#featureMeta").textContent = `${fmtLong.format(next.d)} · ${fmtTime.format(next.d)} — ${next.lieu}, ${next.ville}`;
    $("#featureActions").innerHTML = `${bookBtn(next, "btn--primary")}<button class="btn btn--line" data-ics="${next.id}">Ajouter à mon agenda</button>`;
    const pill = $("#nextPill");
    pill.hidden = false;
    $("#nextPillText").textContent = `Prochaine date : ${fmtShort.format(next.d).replace(/\./g, "")} · ${next.ville}`;

    const tick = () => {
      let ms = Math.max(0, next.d - new Date());
      const d = Math.floor(ms / 864e5); ms -= d * 864e5;
      const h = Math.floor(ms / 36e5); ms -= h * 36e5;
      const m = Math.floor(ms / 6e4);
      $("#cdD").textContent = d; $("#cdH").textContent = h; $("#cdM").textContent = m;
    };
    tick(); setInterval(tick, 30000);
  }

  /* Réserver / ajouter à l'agenda */
  const pad = n => String(n).padStart(2, "0");
  const icsDate = d => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
  document.addEventListener("click", ev => {
    const book = ev.target.closest("[data-book]");
    if (book) {
      const e = events.find(x => x.id === +book.dataset.book);
      if (e && e.billets) open(e.billets, "_blank", "noopener");
      else showToast("Billetterie bientôt en ligne — démonstration de la maquette");
      return;
    }
    const ics = ev.target.closest("[data-ics]");
    if (ics) {
      const e = events.find(x => x.id === +ics.dataset.ics);
      if (!e) return;
      const end = new Date(e.d.getTime() + 90 * 6e4);
      const body = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gambi//Agenda//FR", "BEGIN:VEVENT",
        `UID:gambi-${e.id}-${icsDate(e.d)}@gambi`, `DTSTAMP:${icsDate(new Date())}`,
        `DTSTART:${icsDate(e.d)}`, `DTEND:${icsDate(end)}`,
        `SUMMARY:${e.titre.replace(/[,;]/g, "\\$&")}`, `LOCATION:${(e.lieu + ", " + e.ville).replace(/[,;]/g, "\\$&")}`,
        "END:VEVENT", "END:VCALENDAR"
      ].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
      a.download = "gambi-" + e.ville.toLowerCase().replace(/\s+/g, "-") + ".ics";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      showToast("Date ajoutée à votre agenda");
    }
  });

  /* ---------- Formulaire « Inviter Gambi » ---------- */
  const form = $("#inviteForm"), status = $("#formStatus");
  form.addEventListener("submit", ev => {
    ev.preventDefault();
    let ok = true;
    $$("input[required]:not([type=radio])", form).forEach(i => {
      const bad = !i.value.trim() || (i.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value));
      i.setAttribute("aria-invalid", String(bad)); if (bad) ok = false;
    });
    if (!form.querySelector("input[name=type]:checked")) ok = false;
    if (!ok) { status.className = "form__status err"; status.textContent = "Merci de remplir les champs obligatoires (*)."; return; }
    status.className = "form__status ok";
    status.textContent = `Merci ${form.prenom.value.trim()} ! Votre invitation est bien partie (démonstration).`;
    form.reset();
  });
  $$("input", form).forEach(i => i.addEventListener("input", () => i.removeAttribute("aria-invalid")));

  /* ---------- Apparitions au défilement ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => {
    const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains("reveal")) : [];
    el.style.transitionDelay = `${Math.min(sib.indexOf(el), 4) * 80}ms`;
    io.observe(el);
  });

  $("#year").textContent = new Date().getFullYear();
})();
