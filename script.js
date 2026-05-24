const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d", { alpha: true });
const cursorGlow = document.getElementById("cursorGlow");
const cursorDot = document.getElementById("cursorDot");

const particles = [];
const state = {
  mouseX: window.innerWidth / 2,
  mouseY: window.innerHeight / 2,
  dotX: window.innerWidth / 2,
  dotY: window.innerHeight / 2,
  glowX: window.innerWidth / 2,
  glowY: window.innerHeight / 2
};

const lenis = new Lenis({
  duration: 1.25,
  smoothWheel: true,
  wheelMultiplier: 0.92,
  touchMultiplier: 1.2
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle() {
  const depth = Math.random() * 1 + 0.2;
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.5,
    vx: (Math.random() - 0.5) * 0.1 * depth,
    vy: -(Math.random() * 0.18 + 0.02) * depth,
    a: Math.random() * 0.35 + 0.08,
    depth
  };
}

function seedParticles() {
  const total = Math.min(140, Math.floor((window.innerWidth * window.innerHeight) / 14500));
  particles.length = 0;
  for (let i = 0; i < total; i += 1) particles.push(createParticle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;

    if (p.y < -10) {
      p.y = canvas.height + 10;
      p.x = Math.random() * canvas.width;
    }
    if (p.x < -10) p.x = canvas.width + 10;
    if (p.x > canvas.width + 10) p.x = -10;

    ctx.beginPath();
    ctx.fillStyle = `rgba(92, 192, 255, ${p.a})`;
    ctx.arc(p.x, p.y, p.r * p.depth, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animateParticles);
}

function initCursor() {
  window.addEventListener("mousemove", (e) => {
    state.mouseX = e.clientX;
    state.mouseY = e.clientY;
  });

  function loop() {
    state.dotX += (state.mouseX - state.dotX) * 0.34;
    state.dotY += (state.mouseY - state.dotY) * 0.34;
    state.glowX += (state.mouseX - state.glowX) * 0.12;
    state.glowY += (state.mouseY - state.glowY) * 0.12;

    cursorDot.style.left = `${state.dotX}px`;
    cursorDot.style.top = `${state.dotY}px`;
    cursorGlow.style.left = `${state.glowX}px`;
    cursorGlow.style.top = `${state.glowY}px`;

    requestAnimationFrame(loop);
  }

  loop();
}

function initParallax() {
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    document.querySelectorAll(".layer, .parallax").forEach((el) => {
      const depth = Number(el.dataset.depth || 0.04);
      gsap.to(el, {
        x: x * 26 * depth,
        y: y * 20 * depth,
        duration: 1.4,
        ease: "power3.out",
        overwrite: true
      });
    });
  });
}

function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      gsap.fromTo(entry.target, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" });

      if (entry.target.querySelector(".type-target")) {
        entry.target.querySelectorAll(".type-target").forEach((node) => typeText(node));
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

function typeText(node) {
  if (node.dataset.typed === "1") return;
  const text = node.dataset.text || "";
  node.dataset.typed = "1";
  node.textContent = "";

  let i = 0;
  const tick = () => {
    i += 1;
    node.textContent = text.slice(0, i);
    if (i < text.length) setTimeout(tick, 18);
  };
  tick();
}

function initAmbientMotion() {
  gsap.to(".fog-one", { xPercent: 3, yPercent: -2, duration: 18, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(".fog-two", { xPercent: -3, yPercent: 2, duration: 24, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(".ambient", { opacity: 0.92, duration: 4.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to("#heroName", {
    textShadow: "0 0 28px rgba(102, 203, 255, 0.95), 0 0 52px rgba(44, 160, 255, 0.6)",
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
  gsap.to(".hero-card", { y: -8, duration: 4.2, repeat: -1, yoyo: true, ease: "sine.inOut" });

  gsap.utils.toArray(".card").forEach((card, index) => {
    gsap.to(card, {
      y: -6,
      duration: 3.8 + index * 0.35,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    gsap.to(card, {
      boxShadow: "0 0 24px rgba(53,181,255,0.22), inset 0 0 16px rgba(53,181,255,0.12)",
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  gsap.to(".about-lines path", {
    strokeDashoffset: -120,
    duration: 8,
    repeat: -1,
    ease: "none"
  });
}

function initSocialMagnet() {
  document.querySelectorAll(".socials a").forEach((icon) => {
    icon.addEventListener("mousemove", (e) => {
      const rect = icon.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(icon, {
        x: x * 0.22,
        y: y * 0.22 - 4,
        rotate: x * 0.08,
        boxShadow: "0 0 24px rgba(67, 191, 255, 0.7)",
        duration: 0.35,
        ease: "power3.out"
      });
    });

    icon.addEventListener("mouseleave", () => {
      gsap.to(icon, {
        x: 0,
        y: 0,
        rotate: 0,
        boxShadow: "0 0 0 rgba(0,0,0,0)",
        duration: 0.5,
        ease: "power3.out"
      });
    });
  });
}

function initScrollDepth() {
  lenis.on("scroll", ({ progress, animatedScroll }) => {
    const p = Math.min(1, Math.max(0, progress));
    gsap.to(".ambient", { opacity: 0.72 + p * 0.22, duration: 0.5, overwrite: true });
    gsap.to(".vignette", { opacity: 0.7 + p * 0.25, duration: 0.5, overwrite: true });
    gsap.to(".fog-one", { y: -animatedScroll * 0.02, duration: 0.5, overwrite: true });
    gsap.to(".fog-two", { y: animatedScroll * 0.03, duration: 0.5, overwrite: true });
  });
}

window.addEventListener("resize", () => {
  resize();
  seedParticles();
});

resize();
seedParticles();
animateParticles();
initCursor();
initParallax();
initReveal();
initAmbientMotion();
initSocialMagnet();
initScrollDepth();

gsap.fromTo(".hero-card", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" });
