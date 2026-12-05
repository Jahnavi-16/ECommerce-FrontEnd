const products = [
  { id: "tee-824", brand: "Adidas", name: "Cartoon Astronaut T-Shirt", price: 78, image: "Pictures/Screenshot (824).png" },
  { id: "tee-823", brand: "Adidas", name: "Graphic Cotton T-Shirt", price: 78, image: "Pictures/Screenshot (823).png" },
  { id: "tee-822", brand: "Adidas", name: "Classic Logo T-Shirt", price: 78, image: "Pictures/Screenshot (822).png" },
  { id: "tee-827", brand: "Adidas", name: "Everyday Fit T-Shirt", price: 78, image: "Pictures/Screenshot (827).png" },
  { id: "tee-828", brand: "Adidas", name: "Summer Print T-Shirt", price: 78, image: "Pictures/Screenshot (828).png" },
  { id: "tee-826", brand: "Adidas", name: "Minimal Street T-Shirt", price: 78, image: "Pictures/Screenshot (826).png" },
];

const formatPrice = (price) => `$${price.toFixed(2)}`;

function productCard(product) {
  return `
    <article class="pro" data-product-id="${product.id}">
      <a class="product-link" href="sproduct.html?product=${product.id}" aria-label="View ${product.name}">
        <img src="${product.image}" alt="${product.name}">
        <div class="des">
          <span>${product.brand}</span>
          <h5>${product.name}</h5>
          <div class="star" aria-label="5 out of 5 stars">${"★".repeat(5)}</div>
          <h4>${formatPrice(product.price)}</h4>
        </div>
      </a>
      <button type="button" class="cart" data-add-to-cart="${product.id}" aria-label="Add ${product.name} to cart">
        <i class="fa fa-shopping-cart" aria-hidden="true"></i>
      </button>
    </article>
  `;
}

function renderProductGrids() {
  document.querySelectorAll("[data-product-grid]").forEach((grid) => {
    grid.innerHTML = products.map(productCard).join("");
  });
}

window.storefrontProducts = products;
window.formatPrice = formatPrice;
renderProductGrids();
