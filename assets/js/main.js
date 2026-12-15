// Insula — interacciones (sin librerías)
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".site-header");
  const drawer = document.getElementById("drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  const burger = document.querySelector(".burger");
  const closeBtn = document.querySelector(".drawer-close");

  // 1. Cabecera clara al hacer scroll
  const lightTop = document.body.classList.contains("light-top"); // páginas que empiezan sobre fondo claro
  const onScroll = () => header.classList.toggle("scrolled", lightTop || window.scrollY > 60);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // 2. Menú lateral
  const setDrawer = (open) => {
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.focus();
  };
  burger.addEventListener("click", () => setDrawer(true));
  closeBtn.addEventListener("click", () => setDrawer(false));
  backdrop.addEventListener("click", () => setDrawer(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setDrawer(false));

  // 3. Aparición suave de bloques al entrar en pantalla
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // 4. Parallax ligero en las fotos de fondo de las bandas
  const parallax = document.querySelectorAll(".band .bg");
  if (parallax.length && !reduce) {
    const tick = () => parallax.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) el.style.transform = `translateY(${(r.top * -0.08).toFixed(1)}px)`;
    });
    tick();
    window.addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true });
  }

  // 5. Contadores de cifras
  const counters = document.querySelectorAll(".count");
  if (counters.length && "IntersectionObserver" in window && !reduce) {
    const run = (el) => {
      const to = parseFloat(el.dataset.to), t0 = performance.now(), dur = 1800;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const co = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { run(en.target); co.unobserve(en.target); }
    }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  } else {
    counters.forEach((c) => (c.textContent = c.dataset.to));
  }

  // 6. Filtro de proyectos (Todos / Residencial / ...)
  document.querySelectorAll(".filters").forEach((bar) => {
    const cards = document.querySelectorAll(bar.dataset.target + " .project");
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      bar.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      const f = btn.dataset.filter;
      cards.forEach((c) => { c.hidden = f !== "all" && c.dataset.type !== f; });
    });
  });

  // 7. Formularios: sin servidor, preparan un correo con los datos rellenados.
  //    Para recibirlos directamente, cambia el atributo action del formulario por tu servicio de formularios.
  document.querySelectorAll("form[data-mailto]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      if (form.getAttribute("action")) return; // hay servicio externo: envío normal
      e.preventDefault();
      if (!form.reportValidity()) return;
      const lines = [];
      form.querySelectorAll("input, select, textarea").forEach((f) => {
        if (f.type === "checkbox" || !f.name || !f.value) return;
        lines.push(`${f.dataset.label || f.name}: ${f.value}`);
      });
      const subject = encodeURIComponent(form.dataset.subject || "Contacto desde la web");
      window.location.href = `mailto:${form.dataset.mailto}?subject=${subject}&body=${encodeURIComponent(lines.join("\n"))}`;
      const msg = form.querySelector(".form-msg");
      if (msg) msg.textContent = form.dataset.sent || "Se abrirá tu correo con el mensaje preparado. Solo tienes que enviarlo.";
    });
  });

  // 8. Carrusel de proyectos de la página de inicio (flechas)
  document.querySelectorAll(".carousel").forEach((c) => {
    const track = c.querySelector(".carousel__track");
    const step = () => (track.querySelector(".carousel__item")?.offsetWidth || 300) + 22;
    c.querySelector(".carousel__btn--prev")?.addEventListener("click", () => track.scrollBy({ left: -step() }));
    c.querySelector(".carousel__btn--next")?.addEventListener("click", () => {
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
      track.scrollTo({ left: end ? 0 : track.scrollLeft + step() });
    });
  });

  // 9. Año del copyright
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

// PRUEBA DE ESTILO: selector visible solo fuera de la web publicada (versión de prueba o archivo local).
(function () {
  const STYLES = { original: "", a: "grano tinte", b: "estructura", c: "grano tinte estructura monolito" };
  const LABELS = [["original", "Actual"], ["a", "A · Atmósfera"], ["b", "B · Estructura"], ["c", "C · Todo"]];
  if (location.hostname === "insulacapital.pages.dev") return;
  if (document.documentElement.dataset.estilo) return; // la página ya trae su estilo fijo
  let pick = new URLSearchParams(location.search).get("estilo");
  try { pick = pick || localStorage.getItem("estilo"); } catch (e) {}
  if (!(pick in STYLES)) pick = "c";
  const apply = (k) => {
    pick = k;
    if (STYLES[k]) document.documentElement.dataset.estilo = STYLES[k];
    else delete document.documentElement.dataset.estilo;
    try { localStorage.setItem("estilo", k); } catch (e) {}
    box.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.k === k));
  };
  const box = document.createElement("div");
  box.className = "estilo-switch";
  box.innerHTML = "<span>Estilo</span>" + LABELS.map(([k, l]) => `<button type="button" data-k="${k}">${l}</button>`).join("");
  box.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) apply(b.dataset.k); });
  document.body.appendChild(box);
  apply(pick);
})();
