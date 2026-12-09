import { getLocalStorage } from "./utils.mjs";
function cartItemTemplate(item) {
  console.log("cart item", item);
  const newItem = `<li class="cart-card divider">
  <a href="#" class="cart-card__image">
    <img
      src="${item.Images?.PrimarySmall}"
      alt="${item.Name}"
    />
  </a>
  <a href="#">
    <h2 class="card__name">${item.Name}</h2>
  </a>
  <p class="cart-card__color">${item.Colors?.[0]?.ColorName}</p>
  <p class="cart-card__quantity">qty: 1</p>
  <p class="cart-card__price">$${item.FinalPrice}</p>
</li>`;

  return newItem;
}

export function renderCartContents() {
  const cartItems = getLocalStorage("so-cart") || [];
  if (cartItems.length > 0) {
    document.querySelector(".cart-footer").classList.add("visible");
  } else {
    document.querySelector(".cart-footer").classList.remove("visible");
  }
  const htmlItems = cartItems.map(cartItemTemplate);
  document.querySelector(".cart-empty").textContent =
    cartItems.length === 0 ? "Your cart is empty." : "";
  document.querySelector(".cart-total").textContent =
    `Total: $${cartItems.reduce((total, item) => total + item.FinalPrice, 0).toFixed(2)}`;
  document.querySelector(".product-list").innerHTML = htmlItems.join("");
}
