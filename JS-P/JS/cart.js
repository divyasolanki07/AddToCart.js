let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartItems = document.getElementById("cartItems");
let totalPrice = document.getElementById("totalPrice");

function renderCart() {
  if(cart.length == 0){
    cartItems.innerHTML = "<p class='text-danger'>Cart is Empty</p>";
    totalPrice.innerHTML = "";
    return;
  }

  let html = "";
cart.forEach(item => {
    let subtotal = item.price * item.quantity;
    total += subtotal;
    
    html += `<div class="card mb-3 w-100 shadow-sm">
        <div class="row g-0 align-items-center">
          <div class="col-md-3">
            <img src="${item.thumbnail}" class="img-fluid rounded-start" alt="product">
          </div>
          <div class="col-md-6">
            <div class="card-body">
              <h5 class="card-title">${item.name}</h5>
              <p class="card-text">${item.description}</p>
              <p class="card-text"><small class="text-success"><i class="bi bi-star-fill" style="color: gold;"></i> ${item.rating}</small></p>
              <h6>Price: ₹${item.price}</h6>
              <h6>Quantity: ${item.quantity}</h6>
              <h6><strong>Subtotal:</strong> ₹${subtotal.toFixed(2)}</h6>
            </div>
          </div>
          <div class="col-md-3 d-flex flex-column align-items-center justify-content-center gap-2">
            <div>
              <button class="btn btn-warning btn-sm" onclick="deQuantity(${item.id})"> - </button>
              <button class="btn btn-success btn-sm" onclick="inQuantity(${item.id})"> + </button>
            </div>
            <button class="btn btn-danger btn-sm mt-2" onclick="removeProduct(${item.id})">Remove</button>
          </div>
        </div>
      </div>`;
});

  cartItems.innerHTML = html;
  total.innerHTML = `<h2 style="text-align: right; margin: 20px">Total: ₹${total}</h2>`;
}

let myCart = JSON.parse(localStorage.getItem("cart")) || [];
let totalDisplay = document.getElementById('total');
let discountDisplay = document.getElementById('dis10%');
let finalDisplay = document.getElementById('output');

//calculate total, discount, final amount
function calculateCartAmounts() {
    let totalSum = myCart.reduce((sum, product) => sum + product.price * product.quantity, 0);

    let discountValue = totalSum >= 500 ? totalSum * 0.1 : 0;

    let finalPayable = totalSum - discountValue;

    totalDisplay.innerText = `Total Amount: ₹${totalSum.toFixed(2)}`;
    discountDisplay.innerText = discountValue > 0 
        ? `Discount: -₹${discountValue.toFixed(2)}`
        : `No Discount Available`;
    finalDisplay.innerText = `Final Amount: ₹${finalPayable.toFixed(2)}`;
}
calculateCartAmounts();

function inQuantity(id){
  let product = cart.find(pr => pr.id == id);
  if(product) product.quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function deQuantity(id){
  let product = cart.find(pr => pr.id == id);
  if(product && product.quantity > 1) product.quantity -= 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeProduct(id){
  cart = cart.filter(pr => pr.id != id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
renderCart();