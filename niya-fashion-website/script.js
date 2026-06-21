const WHATSAPP_NUMBER = "919999999999"; // Replace with your real number, including country code.
const SAMPLE_NUMBER = "919999999999";

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".main-nav");
const toast = document.querySelector(".toast");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  nav.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
}));

function openWhatsApp(message) {
  if (WHATSAPP_NUMBER === SAMPLE_NUMBER) {
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 3200);
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp("Hello Niya Fashion! I would like to know more about your collection.");
  });
});

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    openWhatsApp(`Hello Niya Fashion! I am interested in the ${button.dataset.product}. Please share size and availability details.`);
  });
});

const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");

filters.forEach((filter) => filter.addEventListener("click", () => {
  filters.forEach((item) => item.classList.remove("active"));
  filter.classList.add("active");
  products.forEach((product) => {
    const matches = filter.dataset.filter === "All" || product.dataset.category === filter.dataset.filter;
    product.classList.toggle("hidden", !matches);
  });
}));

document.querySelectorAll(".collection-card").forEach((card) => {
  card.addEventListener("click", () => {
    const matchingFilter = document.querySelector(`.filter[data-filter="${card.dataset.filter}"]`);
    if (matchingFilter) matchingFilter.click();
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
document.querySelector("#year").textContent = new Date().getFullYear();
