/* ============================
   CRAVEON STORES
============================ */

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

/* ============================
   CART COUNT
============================ */

function updateCartCount() {

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }

}

updateCartCount();

/* ============================
   ADD TO CART
============================ */

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach((button) => {

    button.addEventListener("click", function () {

        const card = this.closest(".food-card");

        const name = card.querySelector("h3").innerText;

        const price = card.querySelector(".price").innerText;

        const store = card.querySelector(".store-name").innerText;

        const item = {

            name,
            price,
            store

        };

        cart.push(item);

        cart.push(food);

localStorage.setItem(
    "cart",
    JSON.stringify(cart)
);

showCartToast(food.name);

updateCartCount();

        

        showToast(name + " added to cart");

    });

});

/* ============================
   TOAST
============================ */

function showToast(message) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 2500);

}
/* ============================
   FAVORITES
============================ */

const favouriteButtons = document.querySelectorAll(".favorite");

favouriteButtons.forEach((heart) => {

    heart.addEventListener("click", function () {

        this.classList.toggle("liked");

        const icon = this.querySelector("i");

        if(this.classList.contains("liked")){

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        }

        else{

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

        }

    });

});


/* ============================
   SEARCH
============================ */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    const cards = document.querySelectorAll(".food-card");

    cards.forEach(card=>{

        const food = card.querySelector("h3").innerText.toLowerCase();

        const store = card.querySelector(".store-name").innerText.toLowerCase();

        if(food.includes(value) || store.includes(value)){

            card.style.display="block";

        }

        else{

            card.style.display="none";

        }

    });

});


/* ============================
   CATEGORY FILTER
============================ */

const categoryButtons=document.querySelectorAll(".categories button");

categoryButtons.forEach(button=>{

button.addEventListener("click",()=>{

categoryButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

});

});


/* ============================
   FLOATING CART
============================ */

const floatingCart=document.querySelector(".floating-cart");

floatingCart.addEventListener("click",()=>{

window.location.href="cart.html";

});