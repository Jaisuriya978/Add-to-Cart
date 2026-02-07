let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCart();

function addToCart(name, price) {
  const item = cart.find(p => p.name === name);

  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  saveCart();
}


function increase(index) {
  cart[index].qty++;
  saveCart();
}


function decrease(index) {
  cart[index].qty--;
  if (cart[index].qty === 0) cart.splice(index, 1);
  saveCart();
}


function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
}


function clearCart() {
  cart = [];
  saveCart();
}


function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}


function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  const emptyMsg = document.getElementById("empty-cart");

  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    emptyMsg.style.display = "block";
    totalEl.textContent = "0";
    return;
  }

  emptyMsg.style.display = "none";

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartItems.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <strong>${item.name}</strong><br>
          ₹${item.price} × ${item.qty}
        </div>

        <div>
          <button class="btn btn-sm btn-secondary"
                  onclick="decrease(${index})">−</button>
          <button class="btn btn-sm btn-secondary"
                  onclick="increase(${index})">+</button>
          <button class="btn btn-sm btn-danger"
                  onclick="removeItem(${index})">✕</button>
        </div>
      </li>
    `;
  });

  totalEl.textContent = total;
  document.getElementById("checkout-total").textContent = total;

}


function searchProducts(value) {
  value = value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(p => {
    const name = p.querySelector("h5").innerText.toLowerCase();
    p.style.display = name.includes(value) ? "block" : "none";
  });
}


function placeOrder() {
  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const payment = document.getElementById("payment").value;

  if (!name || !address || !payment) {
    alert("Please fill all checkout details");
    return;
  }

  alert(
    "🎉 Order Placed Successfully!\n\n" +
    "Name: " + name +
    "\nPayment: " + payment +
    "\nTotal: ₹" + document.getElementById("total").textContent
  );

  cart = [];
  saveCart();


  const modal = bootstrap.Modal.getInstance(
    document.getElementById("checkoutModal")
  );
  modal.hide();
}
