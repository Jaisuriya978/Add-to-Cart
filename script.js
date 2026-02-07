let cart = [];

function addToCart(name, price) {
  let item = cart.find(p => p.name === name);

  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  displayCart();
}

function displayCart() {
  let cartItems = document.getElementById("cart-items");
  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartItems.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        ${item.name} (x${item.qty})
        <div>
          <button class="btn btn-sm btn-success" onclick="changeQty(${index}, 1)">+</button>
          <button class="btn btn-sm btn-danger" onclick="changeQty(${index}, -1)">-</button>
        </div>
      </li>
    `;
  });

  document.getElementById("total").innerText = total;
}

function changeQty(index, change) {
  cart[index].qty += change;

  if (cart[index].qty === 0) {
    cart.splice(index, 1);
  }

  displayCart();
}
