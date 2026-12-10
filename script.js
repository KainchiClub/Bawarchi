const products = {
  coldbrew: { name: "Velvet Cold Brew", price: 189 },
  cappuccino: { name: "Cloud Nine Cappuccino", price: 169 },
  burger: { name: "The Bawarchi Smash", price: 299 },
  sandwich: { name: "Garden Club Sandwich", price: 229 },
  cake: { name: "Midnight Chocolate", price: 179 },
  fries: { name: "Truffle Dust Fries", price: 149 }
};

let cart = {};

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

  gsap.from(".hero-art", {
    y: 35,
    opacity: 0,
    duration: 1.1,
    delay: 0.15,
    clearProps: "transform"
  });

  gsap.to("#pourStream", {
    height: "43%",
    ease: "none",
    scrollTrigger: {
      trigger: ".pour-section",
      start: "top top",
      end: "bottom bottom",
      scrub: 1
    }
  });

  gsap.to("#cupCoffee", {
    height: "72%",
    ease: "none",
    scrollTrigger: {
      trigger: ".pour-section",
      start: "top top",
      end: "bottom bottom",
      scrub: 1
    }
  });

  gsap.to(".sizzle-image img", {
    scale: 1.1,
    scrollTrigger: {
      trigger: ".sizzle-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    }
  });
}

render();
