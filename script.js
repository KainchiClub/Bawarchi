const products = {
  coldbrew: { name: "Velvet Cold Brew", price: 189 },
  cappuccino: { name: "Cloud Nine Cappuccino", price: 169 },
  coke: { name: "Chilled Coke Classic", price: 79 },
  latte: { name: "Caramel Cold Latte", price: 199 },
  burger: { name: "The Bawarchi Smash", price: 299 },
  sandwich: { name: "Garden Club Sandwich", price: 229 },
  fries: { name: "Truffle Dust Fries", price: 149 },
  nachos: { name: "Loaded Cheesy Bites", price: 159 },
  panini: { name: "Paneer Tikka Panini", price: 219 },
  cake: { name: "Midnight Chocolate", price: 179 }
};

const pourStages = [
  {
    title: "01 • CHILLED COKE & FIZZ",
    price: "₹79",
    desc: "Ice-cold fizz poured over crystal ice for an instant, crisp refreshment.",
    img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=1400&q=90",
    alt: "Chilled Coke with ice"
  },
  {
    title: "02 • BAWARCHI SMASH BURGER",
    price: "₹299",
    desc: "Seared patty, melted cheddar, crisp lettuce and house sauce on a toasted bun.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=90",
    alt: "The Bawarchi Smash burger"
  },
  {
    title: "03 • GARDEN CLUB SANDWICH",
    price: "₹229",
    desc: "Golden toasted bread layered with fresh greens, fillings and crisp bite.",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1400&q=90",
    alt: "Garden Club Sandwich"
  },
  {
    title: "04 • TRUFFLE DUST FRIES",
    price: "₹149",
    desc: "Golden cut potatoes seasoned with herbs and savoury finish, served hot.",
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1400&q=90",
    alt: "Truffle Dust Fries"
  }
];

let cart = {};
let activePourIndex = 0;

function dismissPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader || preloader.dataset.done === "1") return;
  preloader.dataset.done = "1";
  preloader.classList.add("done");
  setTimeout(() => {
    preloader.style.display = "none";
  }, 650);
}

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(dismissPreloader, 350);
});

window.addEventListener("load", () => {
  setTimeout(dismissPreloader, 250);
});

setTimeout(dismissPreloader, 1800);

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function showToast(message = "Added to your bag") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1500);
}

function add(id) {
  if (!products[id]) return;
  if (!cart[id]) {
    cart[id] = { ...products[id], qty: 0 };
  }

  cart[id].qty += 1;
  render();
  showToast(`${products[id].name} added to bag`);
}

function removeItem(id) {
  delete cart[id];
  render();
}

function render() {
  const rows = Object.entries(cart);
  const totalQty = rows.reduce((total, [, item]) => total + item.qty, 0);

  const countElement = document.getElementById("cartCount");
  const itemsElement = document.getElementById("cartItems");
  const totalElement = document.getElementById("cartTotal");

  if (countElement) countElement.textContent = totalQty;

  if (itemsElement) {
    itemsElement.innerHTML = rows.length
      ? rows
          .map(
            ([id, item]) => `
          <div class="cart-row">
            <div>
              <h4>${item.name}</h4>
              <p>Qty: ${item.qty} · ${money(item.price)} each</p>
            </div>
            <div>
              <strong>${money(item.price * item.qty)}</strong>
              <button type="button" onclick="removeItem('${id}')" aria-label="Remove ${item.name}">Remove</button>
            </div>
          </div>
        `
          )
          .join("")
      : `<p class="empty-cart">Your bag is taking a little breather.<br>Add something delicious.</p>`;
  }

  if (totalElement) {
    const total = rows.reduce((sum, [, item]) => sum + item.price * item.qty, 0);
    totalElement.textContent = money(total);
  }
}

function openCart() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  if (drawer) {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }
  if (backdrop) backdrop.classList.add("open");
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  if (drawer) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }
  if (backdrop) backdrop.classList.remove("open");
}

// Auto-rotating showcase across Coke, Burger, Sandwich & Fries
const moments = document.querySelectorAll(".pour-moment");
const pourPhoto = document.getElementById("pourPhoto");
const pourPhotoTitle = document.getElementById("pourPhotoTitle");
const pourPhotoPrice = document.getElementById("pourPhotoPrice");
const pourStageDesc = document.getElementById("pourStageDesc");

function setPourMoment(index) {
  const stage = pourStages[index];
  if (!stage) return;
  activePourIndex = index;

  moments.forEach((m, i) => m.classList.toggle("active", i === index));
  if (pourPhoto) {
    pourPhoto.style.opacity = "0.65";
    pourPhoto.src = stage.img;
    pourPhoto.alt = stage.alt;
    setTimeout(() => {
      pourPhoto.style.opacity = "1";
    }, 120);
  }
  if (pourPhotoTitle) pourPhotoTitle.textContent = stage.title;
  if (pourPhotoPrice) pourPhotoPrice.textContent = stage.price;
  if (pourStageDesc) pourStageDesc.textContent = stage.desc;
}

moments.forEach((moment, idx) => {
  moment.addEventListener("click", () => setPourMoment(idx));
});

setInterval(() => {
  setPourMoment((activePourIndex + 1) % pourStages.length);
}, 3500);

// Wire quick-add buttons
document.querySelectorAll(".quick-add[data-id]").forEach((btn) => {
  btn.addEventListener("click", () => add(btn.dataset.id));
});

document.getElementById("openCart")?.addEventListener("click", openCart);
document.getElementById("closeCart")?.addEventListener("click", closeCart);
document.getElementById("cartBackdrop")?.addEventListener("click", closeCart);

document.getElementById("checkoutButton")?.addEventListener("click", () => {
  const rows = Object.entries(cart);
  if (!rows.length) {
    showToast("Your bag is empty");
    return;
  }
  showToast("Demo cart ready — connect payment/WhatsApp next");
});

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    menuToggle.classList.toggle("open");
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.classList.remove("open");
    });
  });
}

document.querySelectorAll(".menu-filters button").forEach((button) => {
  button.addEventListener("click", () => {
    const parent = button.parentElement;
    parent?.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((product) => {
      const show = filter === "all" || product.dataset.category === filter;
      product.style.display = show ? "" : "none";
    });
  });
});

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-copy .reveal", {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    clearProps: "transform"
  });

  gsap.from(".hero-luxury-frame", {
    y: 30,
    opacity: 0,
    duration: 1.05,
    delay: 0.15,
    clearProps: "transform"
  });

  gsap.to(".sizzle-image img", {
    scale: 1.08,
    scrollTrigger: {
      trigger: ".sizzle-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    }
  });
}

render();
