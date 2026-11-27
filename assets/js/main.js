// Cornisa Capital — interacciones básicas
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
  const parallax = document.querySelectorAll(".hero-bg, .team-bg");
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

  // 5. Año del copyright
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
