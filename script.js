const newsletterForm = document.getElementById("newsletterForm");
const themeToggle = document.getElementById("themeToggle");
const cartToggle = document.getElementById("cartToggle");
const cartClose = document.getElementById("cartClose");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const testimonialPrev = document.getElementById("testimonialPrev");
const testimonialNext = document.getElementById("testimonialNext");

const testimonialText = document.getElementById("testimonialText");
const testimonialDate = document.getElementById("testimonialDate");
const testimonialAvatar = document.getElementById("testimonialAvatar");
const testimonialName = document.getElementById("testimonialName");
const testimonialRole = document.getElementById("testimonialRole");

const testimonials = [
  {
    text: "They are the best watches that one acquires, also they are always with the latest news and trends, with a very comfortable price and especially with the attention you receive, they are always attentive to your questions.",
    date: "March 27. 2021",
    name: "Lee Doe",
    role: "Director of a company",
    avatar: "https://i.pravatar.cc/120?img=12"
  },
  {
    text: "The craftsmanship feels premium from the first touch, and the collections always arrive with elegant details that make every piece feel collectible.",
    date: "April 14. 2021",
    name: "Samantha Mey",
    role: "Creative consultant",
    avatar: "https://i.pravatar.cc/120?img=32"
  },
  {
    text: "I keep recommending this shop because the designs are timeless, the prices feel fair for the finish, and the experience stays polished from browsing to delivery.",
    date: "May 08. 2021",
    name: "Raul Zaman",
    role: "Product manager",
    avatar: "https://i.pravatar.cc/120?img=68"
  }
];

let currentTestimonial = 0;
let cart = [];
let toastTimer;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

function renderCart() {
  if (!cartItems || !cartCount || !cartTotal) return;

  cartCount.textContent = String(cart.length);
  cartTotal.textContent = String(cart.length);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map(function (item, index) {
      return `
        <div class="cart-item">
          <div>
            <strong>${item}</strong>
            <span>Added to your bag</span>
          </div>
          <button type="button" data-remove-index="${index}" aria-label="Remove ${item}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
    })
    .join("");

  const removeButtons = cartItems.querySelectorAll("[data-remove-index]");
  removeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const index = Number(button.getAttribute("data-remove-index"));
      const removed = cart[index];
      cart.splice(index, 1);
      renderCart();
      showToast(removed + " removed from cart.");
    });
  });
}

function openCart() {
  if (!cartDrawer) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function updateTestimonial(index) {
  const item = testimonials[index];
  if (!item || !testimonialText) return;

  testimonialText.textContent = item.text;
  testimonialDate.textContent = item.date;
  testimonialName.textContent = item.name;
  testimonialRole.textContent = item.role;
  testimonialAvatar.src = item.avatar;
  testimonialAvatar.alt = item.name;
}

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const emailInput = newsletterForm.querySelector("input[type='email']");
    showToast("Thanks for subscribing to the newsletter.");
    newsletterForm.reset();
    if (emailInput) {
      emailInput.blur();
    }
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    const icon = themeToggle.querySelector("i");
    const isLight = document.body.classList.contains("light-theme");
    if (icon) {
      icon.className = isLight ? "fa-regular fa-moon" : "fa-regular fa-sun";
    }
    showToast(isLight ? "Light theme enabled." : "Dark theme enabled.");
  });
}

if (cartToggle) {
  cartToggle.addEventListener("click", function () {
    if (cartDrawer && cartDrawer.classList.contains("is-open")) {
      closeCart();
    } else {
      openCart();
    }
  });
}

if (cartClose) {
  cartClose.addEventListener("click", closeCart);
}

addToCartButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const product = button.getAttribute("data-product") || "Watch";
    cart.push(product);
    renderCart();
    openCart();
    showToast(product + " added to cart.");
  });
});

if (testimonialPrev) {
  testimonialPrev.addEventListener("click", function () {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    updateTestimonial(currentTestimonial);
  });
}

if (testimonialNext) {
  testimonialNext.addEventListener("click", function () {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonial(currentTestimonial);
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeCart();
  }
});

renderCart();
updateTestimonial(currentTestimonial);
