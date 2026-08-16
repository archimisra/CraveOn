/*==================================
    LOAD TOTAL
==================================*/

const paymentTotal = document.getElementById("paymentTotal");
const prepTime = document.getElementById("prepTime");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;
let maxPrep = 0;

cart.forEach(item => {

    const price = Number(item.price.replace("₹",""));
    const quantity = item.quantity || 1;

    total += price * quantity;

    if(item.prepTime && item.prepTime > maxPrep){

        maxPrep = item.prepTime;

    }

});

const gst = Math.round(total * 0.05);
const platformFee = cart.length > 0 ? 10 : 0;

const grandTotal = total + gst + platformFee;

paymentTotal.innerText = "₹" + grandTotal;

prepTime.innerText = (maxPrep || 10) + " mins";


/*==================================
    PAYMENT METHOD
==================================*/

const methods = document.querySelectorAll(".method");

methods.forEach(method=>{

    method.addEventListener("click",()=>{

        methods.forEach(btn=>{

            btn.classList.remove("active");

        });

        method.classList.add("active");

    });

});


/*==================================
    PAYMENT
==================================*/

const paymentForm = document.getElementById("paymentForm");

paymentForm.addEventListener("submit",function(e){

    e.preventDefault();

    const order={

        orderId:"CRV"+Date.now(),

        items:cart,

        total:grandTotal,

        prepTime:maxPrep || 10,

        status:"Preparing",

        paymentStatus:"Paid",

        orderTime:new Date().toLocaleString()

    };

    localStorage.setItem("currentOrder",JSON.stringify(order));
    let history =
JSON.parse(localStorage.getItem("orderHistory")) || [];

history.push(order);

localStorage.setItem(
"orderHistory",
JSON.stringify(history)
);

    localStorage.removeItem("cart");

    showSuccess();

});


/*==================================
    SUCCESS
==================================*/

function showSuccess(){

    const popup=document.createElement("div");

    popup.className="success-popup show";

    popup.innerHTML=`

    <div class="success-box">

        <i class="fa-solid fa-circle-check"></i>

        <h2>Payment Successful!</h2>

        <p>

        Your payment has been received.

        </p>

        <p>

        Kitchen has started preparing your order.

        </p>

    </div>

    `;

    document.body.appendChild(popup);

    setTimeout(()=>{

        window.location.href="tracking.html";

    },3000);

}