/*==================================
    LOAD CART
==================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cartContainer");

const itemCount = document.getElementById("itemCount");

const subtotal = document.getElementById("subtotal");

const gst = document.getElementById("gst");

const grandTotal = document.getElementById("grandTotal");

/*==================================
    RENDER CART
==================================*/

function renderCart() {

    cartContainer.innerHTML = "";

    if(cart.length === 0){

        cartContainer.innerHTML = `

        <div class="empty-cart">

            <i class="fa-solid fa-cart-shopping"></i>

            <h2>Your Cart is Empty</h2>

            <p>Add delicious food from our stores.</p>

            <button onclick="window.location.href='stores.html'">

                Browse Stores

            </button>

        </div>

        `;

        updateSummary();

        return;

    }

    cart.forEach((item,index)=>{

        cartContainer.innerHTML += `

        <div class="cart-item">

            <div class="item-left">

                <img src="assets/images/burger.jpg">

                <div class="item-details">

                    <h3>${item.name}</h3>

                    <p class="store">${item.store}</p>

                    <p class="price">${item.price}</p>

                </div>

            </div>

            <div class="quantity">

                <button onclick="decrease(${index})">−</button>

                <span>${item.quantity || 1}</span>

                <button onclick="increase(${index})">+</button>

            </div>

            <button class="remove"

            onclick="removeItem(${index})">

            Remove

            </button>

        </div>

        `;

    });

    updateSummary();

}

renderCart();
/*==================================
    QUANTITY
==================================*/

function increase(index){

    if(!cart[index].quantity){

        cart[index].quantity = 1;

    }

    cart[index].quantity++;

    saveCart();

}

function decrease(index){

    if(!cart[index].quantity){

        cart[index].quantity = 1;

    }

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }

    saveCart();

}

/*==================================
    REMOVE
==================================*/

function removeItem(index){

    cart.splice(index,1);

    saveCart();

}

/*==================================
    SAVE
==================================*/

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

    renderCart();

}
/*==================================
    SUMMARY
==================================*/

function updateSummary(){

    let items = 0;
    let total = 0;

    cart.forEach(item=>{

        const quantity = item.quantity || 1;

        const price = Number(item.price.replace("₹",""));

        items += quantity;

        total += price * quantity;

    });

    const gstAmount = Math.round(total * 0.05);

    const platformFee = cart.length > 0 ? 10 : 0;

    const grand = total + gstAmount + platformFee;

    itemCount.innerText = items;

    subtotal.innerText = "₹" + total;

    gst.innerText = "₹" + gstAmount;

    grandTotal.innerText = "₹" + grand;

}

/*==================================
    COUPON
==================================*/

const couponButton = document.getElementById("applyCoupon");

couponButton.addEventListener("click",()=>{

    const coupon =
    document.getElementById("coupon")
    .value
    .trim()
    .toUpperCase();

    let total = 0;

    cart.forEach(item=>{

        const price = Number(item.price.replace("₹",""));

        total += price * (item.quantity || 1);

    });

    if(coupon==="FIRST50"){

        total -= 50;

        if(total<0){

            total=0;

        }

        alert("🎉 FIRST50 Applied!");

    }

    else if(coupon==="COMBO20"){

        total = total * 0.8;

        alert("🎉 COMBO20 Applied!");

    }

    else{

        alert("❌ Invalid Coupon");

        updateSummary();

        return;

    }

    const gstAmount = Math.round(total*0.05);

    const grand = total + gstAmount + 10;

    subtotal.innerText="₹"+Math.round(total);

    gst.innerText="₹"+gstAmount;

    grandTotal.innerText="₹"+Math.round(grand);

});

/*==================================
    ESTIMATED PREP TIME
==================================*/

function estimatedPrepTime(){

    let maxTime = 0;

    cart.forEach(item=>{

        if(item.prepTime){

            if(item.prepTime > maxTime){

                maxTime = item.prepTime;

            }

        }

    });

    return maxTime;

}

/*==================================
    CHECKOUT
==================================*/

const checkoutBtn =
document.getElementById("checkoutBtn");

checkoutBtn.addEventListener("click",()=>{

    if(cart.length===0){

        alert("Your cart is empty!");

        return;

    }

    localStorage.setItem(
        "estimatedPrepTime",
        estimatedPrepTime()
    );

    window.location.href="payment.html";

});