let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItems = document.getElementById("cartItems");
const subtotal = document.getElementById("subtotal");
const total = document.getElementById("total");
const emptyCart = document.getElementById("emptyCart");
const DELIVERY_CHARGE = 40;
function displayCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.style.display = "none";

        if (emptyCart) {
            emptyCart.style.display = "block";
        }

        if (subtotal) subtotal.innerHTML = "₹0";
        if (total) total.innerHTML = "₹0";

        return;
    }
    cartItems.style.display = "block";
    if (emptyCart) {
        emptyCart.style.display = "none";
    }
    let sub = 0;
    cart.forEach((item, index) => {

        sub += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="card shadow-sm mb-3 border-0">

            <div class="card-body">

                <div class="row align-items-center">

                    <div class="col-md-4">

                        <h4>${item.name}</h4>

                        <p class="text-danger fw-bold">
                            ₹${item.price}
                        </p>

                    </div>

                    <div class="col-md-4">

                        <div class="d-flex align-items-center">

                            <button
                            class="btn btn-outline-secondary btn-sm"
                            onclick="decreaseQty(${index})">

                            -

                            </button>

                            <span class="mx-3 fw-bold">

                            ${item.quantity}

                            </span>

                            <button
                            class="btn btn-outline-secondary btn-sm"
                            onclick="increaseQty(${index})">

                            +

                            </button>

                        </div>

                    </div>

                    <div class="col-md-2">

                        <h5>

                        ₹${item.price * item.quantity}

                        </h5>

                    </div>

                    <div class="col-md-2 text-end">

                        <button
                        class="btn btn-danger btn-sm"
                        onclick="removeItem(${index})">

                        <i class="fa fa-trash"></i>

                        </button>

                    </div>

                </div>

            </div>

        </div>

        `;

    });

    if (subtotal) {
        subtotal.innerHTML = "₹" + sub;
    }

    if (total) {
        total.innerHTML = "₹" + (sub + DELIVERY_CHARGE);
    }

}
function increaseQty(index) {

    cart[index].quantity++;

    saveCart();

}
function decreaseQty(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    saveCart();

}
function removeItem(index) {

    if (confirm("Remove this item from cart?")) {

        cart.splice(index, 1);

        saveCart();

    }

}
function clearCart() {

    if (confirm("Clear all items?")) {

        cart = [];

        saveCart();

    }

}
function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}
displayCart();
