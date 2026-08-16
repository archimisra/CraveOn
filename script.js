// Animated timer demo

let seconds = 512;


const timer = document.querySelector(".timer");


setInterval(()=>{


    if(seconds>0){

        seconds--;

    }


    let min = Math.floor(seconds/60);

    let sec = seconds%60;


    timer.innerHTML =
    `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;


},1000);




// Button animation

const buttons = document.querySelectorAll("button");


buttons.forEach(button=>{


    button.addEventListener("click",()=>{


        button.style.transform="scale(.95)";


        setTimeout(()=>{

            button.style.transform="scale(1)";

        },100);


    });


});