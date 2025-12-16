// display.js
const root = document.getElementById('product-details');

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// get id from URL (display.html?id=5)
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

if (!id) {
  root.innerHTML = '<div class="col-12"><p class="text-danger">No product id provided.</p></div>';
} else {
  root.innerHTML = '<div class="col-12"><p>Loading product...</p></div>';

  (async () => {
    const res = await fetch(`https://fakestoreapi.com/products/${encodeURIComponent(id)}`);
    const p = await res.json();

    root.innerHTML = `
      <div class="col-12 col-md-5 mb-4">
        <img src="${escapeHtml(p.image)}" class="img-fluid" alt="${escapeHtml(p.title)}" />
      </div>

      <div class="col-12 col-md-7">
        <h2>${escapeHtml(p.title)}</h2>
        <p class="text-muted">Category: ${escapeHtml(p.category)}</p>
        <h3 class="text-success">$${Number(p.price).toFixed(2)}</h3>
        <p>${escapeHtml(p.description)}</p>

        <div class="d-flex gap-2 mt-3">
          <button id="add-cart" class="btn btn-primary">Add to cart</button>
          <a class="btn btn-outline-secondary" href="products.html">Back to products</a>
        </div>
      </div>
    `;

    document.getElementById('add-cart').addEventListener('click', () => {
      window.cart = window.cart || [];
      window.cart.push(p);
      console.log("Cart:", window.cart);
      alert("Added to cart!");
    });
  })();
}
