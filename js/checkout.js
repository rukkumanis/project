let cart = JSON.parse(localStorage.getItem("cart")) || [];
const orderSummary = document.getElementById("orderSummary");
const subtotal = document.getElementById("subtotal");
const grandTotal = document.getElementById("grandTotal");
let DELIVERY_CHARGE = 40;
function loadOrderSummary() {

    let html = "";
    let sub = 0;
    if (cart.length === 0) {

        orderSummary.innerHTML = `
            <div class="alert alert-warning">
                Your Cart is Empty
            </div>
        `;

        subtotal.innerHTML = "₹0";

        document.getElementById("deliveryCharge").innerHTML = "₹0";

        grandTotal.innerHTML = "₹0";

        return;
    }
    cart.forEach(item => {

        let price = Number(item.price);
        let qty = Number(item.quantity);

        let total = price * qty;

        sub += total;


        html += `
        <div class="d-flex justify-content-between mb-2">

            <div>
                <strong>${item.name}</strong><br>
                <small>${qty} × ₹${price}</small>
            </div>

            <div>
                ₹${total}
            </div>

        </div>
        `;

    });
    orderSummary.innerHTML = html;
    subtotal.innerHTML = "₹" + sub;
    let deliveryCharge = 40;
    if (sub >= 299) {
        deliveryCharge = 0;
    }
    document.getElementById("deliveryCharge").innerHTML =
    deliveryCharge === 0 ? "Free" : "₹" + deliveryCharge;
    let grand = sub + deliveryCharge;
    grandTotal.innerHTML = "₹" + grand;
}
loadOrderSummary();
const checkoutForm = document.getElementById("checkoutForm");
checkoutForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;
    if (
        name === "" ||
        phone === "" ||
        address === ""
    ) {
        alert("Please fill all required fields.");
        return;
    }
    const order = {
        customerName: name,
        phone: phone,
        email: email,
        address: address,
        payment: payment,
        items: cart,
        orderDate: new Date().toLocaleString()
    };
    localStorage.setItem("lastOrder", JSON.stringify(order));
    localStorage.removeItem("cart");
    alert("Order Placed Successfully!");
    window.location.href = "success.html";
});
const paymentSelect = document.getElementById("payment");
paymentSelect.addEventListener("change", function () {
    if (this.value === "UPI") {
        alert("Demo UPI Payment Selected");
    }
    if (this.value === "Credit Card") {
        alert("Demo Credit Card Payment");
    }

    if (this.value === "Debit Card") {
        alert("Demo Debit Card Payment");
    }

});
document.getElementById("phone").addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "");
    if (this.value.length > 10) {
        this.value = this.value.slice(0, 10);
    }
});

window.onload = function () {
    document.getElementById("name").focus();
};
