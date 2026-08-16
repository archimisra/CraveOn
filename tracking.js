/*==================================
    LOAD ORDER DATA
==================================*/

let order = JSON.parse(localStorage.getItem("currentOrder"));


const orderId = document.getElementById("orderId");

const timer = document.getElementById("timer");

const status = document.querySelector(".status");

const steps = document.querySelectorAll(".step");



if(order){


    orderId.innerText = "Order #" + order.orderId;


    status.innerText = order.status;


}


/*==================================
    COUNTDOWN TIMER
==================================*/


let minutes = order?.prepTime || 10;

let seconds = minutes * 60;



function updateTimer(){


    let min = Math.floor(seconds/60);

    let sec = seconds % 60;


    timer.innerText =

    `${min}:${sec < 10 ? "0" : ""}${sec}`;



    if(seconds <= 0){

        updateStatus();

        clearInterval(countdown);

        return;

    }


    seconds--;


}



let countdown = setInterval(updateTimer,1000);



updateTimer();



/*==================================
    STATUS FLOW
==================================*/


function updateStatus(){


    status.innerText="Ready For Pickup";


    steps[2].classList.add("active");


    setTimeout(()=>{


        status.innerText="Completed";


        steps[3].classList.add("active");


        document
        .querySelector(".order-card")
        .classList.add("completed");


    },5000);


}