const CART_STORAGE_KEY = "ecommerce-cart-v1";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = readCart();
  const existing = cart.find((item) => item.productId === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ productId, quantity: 1 });
  writeCart(cart);
  renderCart();
}

function renderCart() {
  const items = document.getElementById("cart-items");
  if (!items || !window.storefrontProducts) return;

  const productsById = Object.fromEntries(window.storefrontProducts.map((product) => [product.id, product]));
  const cart = readCart();
  const empty = document.getElementById("cart-empty");
  items.innerHTML = "";

  cart.forEach(({ productId, quantity }) => {
    const product = productsById[productId];
    if (!product) return;
    const row = document.createElement("tr");
    const subtotal = product.price * quantity;
    row.innerHTML = `
      <td><button type="button" class="remove-item" data-remove-from-cart="${product.id}" aria-label="Remove ${product.name}">×</button></td>
      <td><img src="${product.image}" alt="${product.name}"></td>
      <td>${product.name}</td>
      <td>${formatPrice(product.price)}</td>
      <td><input type="number" min="1" value="${quantity}" data-quantity-for="${product.id}" aria-label="Quantity for ${product.name}"></td>
      <td>${formatPrice(subtotal)}</td>
    `;
    items.appendChild(row);
  });

  if (empty) empty.hidden = cart.length > 0;
  const total = cart.reduce((sum, item) => {
    const product = productsById[item.productId];
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  const subtotal = document.getElementById("cart-subtotal");
  const totalElement = document.getElementById("cart-total");
  if (subtotal) subtotal.textContent = formatPrice(total);
  if (totalElement) totalElement.textContent = formatPrice(total);
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    event.preventDefault();
    addToCart(addButton.dataset.addToCart);
  }

  const removeButton = event.target.closest("[data-remove-from-cart]");
  if (removeButton) {
    const cart = readCart().filter((item) => item.productId !== removeButton.dataset.removeFromCart);
    writeCart(cart);
    renderCart();
  }
});

document.addEventListener("change", (event) => {
  const input = event.target.closest("[data-quantity-for]");
  if (!input) return;
  const quantity = Math.max(1, Number.parseInt(input.value, 10) || 1);
  const cart = readCart().map((item) => item.productId === input.dataset.quantityFor ? { ...item, quantity } : item);
  writeCart(cart);
  renderCart();
});

renderCart();
