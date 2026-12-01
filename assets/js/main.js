// Insula Real Estate — interacciones básicas
(function () {
  const header = document.querySelector(".site-header");
  const drawer = document.getElementById("drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  const burger = document.querySelector(".burger");
  const closeBtn = document.querySelector(".drawer-close");

  // 1. Cabecera blanca al hacer scroll
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // 2. Menú lateral
  const setDrawer = (open) => {
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setDrawer(true));
  closeBtn.addEventListener("click", () => setDrawer(false));
  backdrop.addEventListener("click", () => setDrawer(false));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setDrawer(false));

  // 3. Aparición suave de bloques al entrar en pantalla
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { threshold: 0.15 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // 4. Parallax ligero en las imágenes de fondo
  const parallax = document.querySelectorAll(".hero-bg, .team-bg, .full-band__bg");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const tick = () => {
      parallax.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          el.style.transform = `translateY(${(r.top * -0.12).toFixed(1)}px)`;
        }
      });
    };
    tick();
    window.addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true });
  }

  // 5. Vídeo de portada: elige calidad según pantalla, reproduce solo el tramo
  //    0 → data-loop-end segundos, a cámara lenta, con fundido en cada vuelta.
  const video = document.querySelector(".video-hero__media");
  if (video) {
    const big = window.innerWidth > 1280 || window.devicePixelRatio > 1.5;
    video.src = big ? video.dataset.srcHd : video.dataset.srcSd;
    const end = parseFloat(video.dataset.loopEnd) || Infinity;
    const rate = parseFloat(video.dataset.rate) || 1;
    const fade = 0.9; // segundos de fundido (igual que la transición CSS)
    let restarting = false;

    video.addEventListener("loadedmetadata", () => { video.playbackRate = rate; });
    video.addEventListener("timeupdate", () => {
      if (restarting) return;
      if (video.currentTime >= end - fade * rate) {
        restarting = true;
        video.classList.add("is-fading");
        setTimeout(() => {
          video.currentTime = 0;
          video.playbackRate = rate;
          video.play().catch(() => {});
          video.classList.remove("is-fading");
          restarting = false;
        }, fade * 1000);
      }
    });
    // Si el vídeo se acaba antes (o no hay loop-end), vuelve a empezar
    video.addEventListener("ended", () => { video.currentTime = 0; video.play().catch(() => {}); });
    if (reduce) { video.removeAttribute("autoplay"); video.pause(); }
  }

  // 6. Contadores de cifras
  const counters = document.querySelectorAll(".count");
  if (counters.length && "IntersectionObserver" in window) {
    const run = (el) => {
      const to = parseFloat(el.dataset.to);
      if (reduce) { el.textContent = to; return; }
      const t0 = performance.now(), dur = 1800;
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

  // 7. Carrusel de proyectos (flechas + teclado)
  document.querySelectorAll(".carousel").forEach((car) => {
    const track = car.querySelector(".carousel__track");
    const prev = car.querySelector(".prev");
    const next = car.querySelector(".next");
    const card = () => track.querySelector(".project").getBoundingClientRect().width + 20;
    const update = () => {
      prev.disabled = track.scrollLeft < 10;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 10;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -card(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: card(), behavior: "smooth" }));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); next.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev.click(); }
    });
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  // 8. Año del copyright
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
