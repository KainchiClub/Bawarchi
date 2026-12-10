
const products = {
  coldbrew: { name: "Velvet Cold Brew", price: 189 },
  cappuccino: { name: "Cloud Nine Cappuccino", price: 169 },
  burger: { name: "The Bawarchi Smash", price: 299 },
  sandwich: { name: "Garden Club Sandwich", price: 229 },
  cake: { name: "Midnight Chocolate", price: 179 },
  fries: { name: "Truffle Dust Fries", price: 149 }
};

let cart = {};

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function add(id) {
  if (!cart[id]) {
    cart[id] = { ...products[id], qty: 0 };
  }

  cart[id].qty++;
  render();

  const toast = document.getElementById("toast");

  if (toast) {
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1500);
  }
}

function render() {
  const count = Object.values(cart).reduce(
    (total, item) => total + item.qty, 0
  );

  const countElement = document.getElementById("count");
  const itemsElement = document.getElementById("items");
  const totalElement = document.getElementById("total");

  if (countElement) countElement.textContent = count;

  const rows = Object.entries(cart);

  if (itemsElement) {
    itemsElement.innerHTML = rows.length
      ? rows.map(([id, item]) => `
          <div class="cart-item">
            <span>${item.name} × ${item.qty}</span>
            <span>
              ${money(item.price * item.qty)}
              <button onclick="removeItem('${id}')">×</button>
            </span>
          </div>
        `).join("")
      : "Your bag is empty. Add something delicious.";
  }

  if (totalElement) {
    const total = rows.reduce(
      (sum, [id, item]) => sum + item.price * item.qty, 0
    );
    totalElement.textContent = money(total);
  }
}

function removeItem(id) {
  delete cart[id];
  render();
}

function openCart() {
  document.getElementById("panel")?.classList.add("open");
  document.getElementById("backdrop")?.classList.add("open");
}

function closeCart() {
  document.getElementById("panel")?.classList.remove("open");
  document.getElementById("backdrop")?.classList.remove("open");
}

// Menu category filters
document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    document.querySelectorAll(".product").forEach(product => {
      product.style.display =
        filter === "all" || product.dataset.category === filter
          ? "block"
          : "none";
    });
  });
});

// Scroll animations
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-copy", {
    y: 40,
    opacity: 0,
    duration: 1.2
  });

  gsap.from(".hero-image", {
    y: 50,
    opacity: 0,
    duration: 1.4,
    delay: 0.2
  });

  gsap.from(".manifesto p", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".manifesto",
      start: "top 70%"
    }
  });

  gsap.to("#stream", {
    height: "43%",
    ease: "none",
    scrollTrigger: {
      trigger: ".pour",
      start: "top top",
      end: "bottom bottom",
      scrub: 1
    }
  });

  gsap.to("#coffee", {
    height: "72%",
    ease: "none",
    scrollTrigger: {
      trigger: ".pour",
      start: "top top",
      end: "bottom bottom",
      scrub: 1
    }
  });

  gsap.from(".ingredient", {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    scrollTrigger: {
      trigger: ".ingredient-grid",
      start: "top 80%"
    }
  });

  gsap.from(".product", {
    y: 35,
    opacity: 0,
    stagger: 0.12,
    scrollTrigger: {
      trigger: ".products",
      start: "top 80%"
    }
  });

  gsap.to(".cafe img", {
    scale: 1.12,
    scrollTrigger: {
      trigger: ".cafe",
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    }
  });
}

render();
