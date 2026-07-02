const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  const navLinks = Array.from(siteNav.querySelectorAll("a"));

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveLink(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

const revealItems = document.querySelectorAll(
  ".hero > h1, .hero-media, .hero-print-proof, .hero-copy, .hero-benefit, .intro-hero-copy, .quality-copy, .benefit-card, .proof-grid article, .function-copy, .process-list article, .function-panel, .collage > div:first-child, .experience-card, .section-heading, .model-card, .product-copy, .product-diagram"
);

revealItems.forEach((item) => item.setAttribute("data-reveal", ""));

document.querySelectorAll(".hero-photo, .printer-card, .hero-board-title").forEach((item) => {
  item.setAttribute("data-parallax", "");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.classList.contains("function-panel") || entry.target.classList.contains("hero-print-proof")) {
            entry.target.classList.add("is-printing");
          }
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.18 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const themeMap = new Map([
    ["inicio", "hero"],
    ["beneficios", "benefits"],
    ["funcionamiento", "function"],
    ["experiencias", "experiences"],
    ["modelos", "models"],
    ["caracteristicas", "product"],
  ]);

  const themeObserver = new IntersectionObserver(
    (entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (current) {
        document.body.dataset.sectionTheme = themeMap.get(current.target.id) || "hero";
      }
    },
    { rootMargin: "-38% 0px -42% 0px", threshold: [0.12, 0.32, 0.58] }
  );

  document.querySelectorAll("main > section[id]").forEach((section) => themeObserver.observe(section));
}

const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));
let ticking = false;

const updateParallax = () => {
  const viewportMiddle = window.innerHeight / 2;
  parallaxItems.forEach((item, index) => {
    const rect = item.getBoundingClientRect();
    const distance = rect.top + rect.height / 2 - viewportMiddle;
    const strength = index % 2 === 0 ? -0.035 : 0.028;
    item.style.setProperty("--parallax-y", `${distance * strength}px`);
    item.style.translate = `0 ${distance * strength}px`;
  });
  ticking = false;
};

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateParallax);
    ticking = true;
  }
}, { passive: true });

updateParallax();

const modelCarousel = document.querySelector("[data-model-carousel]");

if (modelCarousel) {
  const cards = Array.from(modelCarousel.querySelectorAll(".model-card"));
  const dots = Array.from(modelCarousel.querySelectorAll("[data-model-dot]"));
  const modelsSection = modelCarousel.closest(".models");
  const modelNames = ["white", "black", "pink"];

  const showModel = (index) => {
    const activeName = modelNames[index] || "white";

    cards.forEach((card, cardIndex) => {
      card.classList.toggle("is-active", cardIndex === index);
      card.classList.toggle("is-visible", cardIndex === index);
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
      dot.setAttribute("aria-pressed", String(dotIndex === index));
    });

    if (modelsSection) {
      modelsSection.dataset.activeModel = activeName;
    }
  };

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showModel(index));
  });

  showModel(0);
}
