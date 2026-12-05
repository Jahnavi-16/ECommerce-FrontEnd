import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const pages = ["index.html", "shop.html", "sproduct.html", "blog.html", "about.html", "contact.html", "cart.html"];
const read = (path) => readFileSync(path, "utf8");

test("all storefront pages expose the shared navigation", () => {
  for (const page of pages) {
    assert.ok(existsSync(page), `${page} should exist`);
    const html = read(page);
    assert.match(html, /id="nav_bar"/i);
    assert.match(html, /index\.html/);
    assert.match(html, /shop\.html/);
    assert.match(html, /cart\.html/);
    assert.match(html, /products\.js/);
    assert.match(html, /cart\.js/);
  }
});

test("catalog-driven pages use product grids instead of repeated cards", () => {
  assert.match(read("index.html"), /data-product-grid="featured"/);
  assert.match(read("shop.html"), /data-product-grid="shop"/);
  const products = read("products.js");
  assert.match(products, /window\.storefrontProducts/);
  assert.match(products, /data-add-to-cart/);
  assert.match(products, /tee-824/);
});

test("cart behavior is wired to persisted state and product actions", () => {
  const cart = read("cart.js");
  assert.match(cart, /localStorage/);
  assert.match(cart, /ecommerce-cart-v1/);
  assert.match(cart, /data-remove-from-cart/);
  assert.match(cart, /data-quantity-for/);
  assert.match(read("cart.html"), /id="cart-items"/);
  assert.match(read("sproduct.html"), /data-add-to-cart="tee-824"/);
});
