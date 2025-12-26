/* =========================
   PRODUCTS DATA
========================= */

const products = [
  { name: "Graffiti Oversized Tee", price: 999 },
  { name: "Lazy Hoodie", price: 1999 },
  { name: "Street Sloth Tee", price: 1199 }
];

const container = document.querySelector(".products");

/* =========================
   CREATE PRODUCT CARDS
========================= */

products.forEach(product => {
  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <span class="tag">NEW</span>
    <h2>${product.name}</h2>
    <p>₹${product.price}</p>
    <button class="buy-btn">Buy</button>
  `;

  container.appendChild(div);

  /* BUY BUTTON CLICK */
  const button = div.querySelector(".buy-btn");
  button.onclick = () => {
    fetch("http://localhost:3000/pay", {
      method: "POST"
    })
    .then(res => res.json())
    .then(data => {
      window.location = data.url;
    });
  };
});

/* =========================
   SCROLL ANIMATIONS
========================= */

window.addEventListener("scroll", () => {
  const scroll = window.scrollY;

  /* HERO TITLE (SAFE – NO LAYOUT SHIFT) */
  const title = document.querySelector(".hero-title");
  if (title) {
    title.style.setProperty(
      "--scroll-offset",
      `${scroll * 0.15}px`
    );
  }

  /* HERO IMAGE */
  const heroImg = document.querySelector(".hero-image img");
  if (heroImg) {
    heroImg.style.transform =
      `translateY(${scroll * 0.2}px) rotate(-2deg)`;
  }

  /* NAVBAR SHADOW */
  const nav = document.querySelector(".navbar");
  if (nav) {
    if (scroll > 50) {
      nav.style.boxShadow = "4px 4px 0 #ff0055";
    } else {
      nav.style.boxShadow = "6px 6px 0 #00ff6a";
    }
  }
});
