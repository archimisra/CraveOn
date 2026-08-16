/*==================================
    CRAVEON NOTIFICATION SYSTEM
==================================*/


function showNotification(title,message){


const toast =
document.getElementById("toast");


document.getElementById("toastTitle")
.innerText=title;


document.getElementById("toastMessage")
.innerText=message;



toast.classList.add("show");



setTimeout(()=>{


toast.classList.remove("show");


},4000);



}




/*==================================
    ORDER EVENTS
==================================*/


function kitchenStarted(){


showNotification(

"🍳 Kitchen Started",

"Your order is being prepared now!"

);


}



function orderReady(){


showNotification(

"🔔 Order Ready",

"Your food is ready for pickup!"

);


}




function paymentDone(){


showNotification(

"💳 Payment Successful",

"Kitchen has received your order"

);


}