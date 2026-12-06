/**
 * Interatividade personalizada — rodriguesfas.github.io
 * - Cursor personalizado (dot + outline)
 * - Reveal ao scroll (IntersectionObserver)
 * - Hover states com propósito
 */

/* ——— Cursor personalizado ——— */
const cursorDot = document.createElement("div");
const cursorOutline = document.createElement("div");

cursorDot.className = "cursor-dot";
cursorOutline.className = "cursor-outline";

document.body.appendChild(cursorDot);
document.body.appendChild(cursorOutline);

document.body.classList.add("cursor-active");

let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

const animateCursor = () => {
  // Dot segue o mouse imediatamente
  cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;

  // Outline segue com leve atraso (lerp)
  outlineX += (mouseX - outlineX) / 0.15;
  outlineY += (mouseY - outlineY) / 0.15;
  cursorOutline.style.transform = `translate(${outlineX - 20}px, ${outlineY - 20}px)`;

  requestAnimationFrame(animateCursor);
};

animateCursor();

// Expande outline ao passar sobre elementos clicáveis
const clickable = document.querySelectorAll("a, button, .fasr-card, .button, input, textarea, select");
clickable.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorOutline.style.width = "60px";
    cursorOutline.style.height = "60px";
    cursorOutline.style.background = "rgba(124, 58, 237, 0.2)";
    cursorOutline.style.borderColor = "transparent";
  });
  el.addEventListener("mouseleave", () => {
    cursorOutline.style.width = "40px";
    cursorOutline.style.height = "40px";
    cursorOutline.style.background = "transparent";
    cursorOutline.style.borderColor = "var(--fasr-accent)";
  });
});

/* ——— Reveal ao scroll ——— */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
);

document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => {
  revealObserver.observe(el);
});

/* ——— Aplica reveal em seções da página inicial ——— */
document.addEventListener("DOMContentLoaded", () => {
  // Adiciona classes de reveal a elementos da home automaticamente
  const heroCopy = document.querySelector(".heroCopy");
  const heroVisual = document.querySelector(".heroVisual");
  const sectionEyebrows = document.querySelectorAll(".sectionEyebrow");
  const sectionTitles = document.querySelectorAll(".sectionTitle");
  const pathCards = document.querySelectorAll(".pathCard");
  const socialItems = document.querySelectorAll(".socialItem");

  if (heroCopy) heroCopy.classList.add("reveal", "reveal-left", "reveal-delay-1");
  if (heroVisual) heroVisual.classList.add("reveal", "reveal-right", "reveal-delay-2");

  sectionEyebrows.forEach((el, i) => {
    el.classList.add("reveal", "reveal-delay-1");
  });
  sectionTitles.forEach((el, i) => {
    el.classList.add("reveal", "reveal-delay-2");
  });
  pathCards.forEach((el, i) => {
    el.classList.add("reveal", `reveal-delay-${(i % 4) + 1}`);
  });
  socialItems.forEach((el, i) => {
    el.classList.add("reveal", `reveal-delay-${(i % 4) + 1}`);
  });
});

/* ——— Timeline interativa ——— */
document.addEventListener("DOMContentLoaded", () => {
  const timelineItems = document.querySelectorAll(".fasr-timeline-content");

  timelineItems.forEach((item) => {
    item.addEventListener("click", () => {
      // Remove active de todos
      timelineItems.forEach((i) => i.classList.remove("expanded"));
      // Ativa o clicado
      item.classList.toggle("expanded");
    });
  });
});

/* ——— Efeito de digitação no título (opcional, sutil) ——— */
document.addEventListener("DOMContentLoaded", () => {
  const brand = document.querySelector(".brand");
  if (brand) {
    const text = brand.textContent;
    brand.textContent = "";
    brand.style.borderRight = "2px solid #fff";
    brand.style.paddingRight = "0.5rem";

    let i = 0;
    const type = () => {
      if (i < text.length) {
        brand.textContent += text.charAt(i);
        i++;
        setTimeout(type, 60);
      } else {
        brand.style.borderRight = "none";
      }
    };
    // Inicia após pequena pausa para a animação de entrada
    setTimeout(type, 800);
  }
});
