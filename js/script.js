const searchInput = document.getElementById("searchFood");
if (searchInput) {
    searchInput.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let foods = document.querySelectorAll(".food-item");

        foods.forEach(food => {

            let name = food.innerText.toLowerCase();

            if (name.includes(value)) {
                food.style.display = "block";
            } else {
                food.style.display = "none";
            }

        });

    });
}
const categoryButtons = document.querySelectorAll(".category-btn");
categoryButtons.forEach(button => {

    button.addEventListener("click", function () {
        let category = this.dataset.category;
        let foods = document.querySelectorAll(".food-item");
        foods.forEach(food => {
            if (
                category === "all" ||
                food.dataset.category === category
            ) {
                food.style.display = "block";
            } else {
                food.style.display = "none";
            }

        });
    });
});
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(button => {

    button.addEventListener("click", function () {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        let item = cart.find(food => food.name === name);

        if (item) {

            item.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        alert(name + " added to cart!");
    });
});

function updateCartCount() {
    let count = 0;
    cart.forEach(item => {
        count += item.quantity;
    });
    const badge = document.getElementById("cart-count");
    if (badge) {
        badge.innerHTML = count;
    }
}
updateCartCount();
const cards = document.querySelectorAll(".food-card");
cards.forEach(card => {
    card.addEventListener("mouseenter", function () {
        card.style.transform = "translateY(-10px)";
    });
    card.addEventListener("mouseleave", function () {
        card.style.transform = "translateY(0px)";
    });
});
window.addEventListener("scroll", function () {
    let button = document.getElementById("topBtn");
    if (!button) return;
    if (window.scrollY > 300) {
        button.style.display = "block";
    } else {
        button.style.display = "none";
    }
});
function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });
        this.classList.add("active");
    });
});
window.onload = function () {
    console.log("Rukku Hotel Loaded Successfully");
};
const year = document.getElementById("year");
if (year) {
    year.innerHTML = new Date().getFullYear();
}
