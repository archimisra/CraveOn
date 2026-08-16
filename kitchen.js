/*==================================
    LOAD ORDER
==================================*/


let orders = JSON.parse(localStorage.getItem("orders")) || [];

let currentOrder = JSON.parse(
    localStorage.getItem("currentOrder")
);



const orderQueue =
document.getElementById("orderQueue");


const newOrders =
document.getElementById("newOrders");


const preparingOrders =
document.getElementById("preparingOrders");


const completedOrders =
document.getElementById("completedOrders");



/*
 If customer completes payment,
 push order into kitchen queue
*/

if(currentOrder){

    const exists = orders.some(
        order=>order.orderId===currentOrder.orderId
    );


    if(!exists){

        orders.push(currentOrder);

        localStorage.setItem(
            "orders",
            JSON.stringify(orders)
        );

    }

}



/*==================================
    DISPLAY ORDERS
==================================*/


function displayOrders(){


    orderQueue.innerHTML="";


    let preparing=0;

    let completed=0;



    orders.forEach((order,index)=>{


        if(order.status==="Preparing"){

            preparing++;

        }


        if(order.status==="Completed"){

            completed++;

        }



        orderQueue.innerHTML += `


        <div class="order-card">


        <div class="order-header">


        <span class="order-id">

        #${order.orderId}

        </span>


        <span class="badge">

        ${order.status}

        </span>


        </div>



        <div class="order-items">


        ${order.items.map(item=>`

        <p>

        🍔 ${item.name}

        x${item.quantity || 1}

        </p>

        `).join("")}


        </div>



        <p>

        💰 Total: ₹${order.total}

        </p>



        ${
            order.status==="Paid"
            ?

            `<button 
            class="kitchen-btn"
            onclick="startCooking(${index})">

            Start Cooking 🍳

            </button>`

            :

            order.status==="Preparing"

            ?

            `<button 
            class="kitchen-btn ready-btn"
            onclick="markReady(${index})">

            Mark Ready ✅

            </button>`

            :

            ""

        }


        </div>


        `;


    });



    newOrders.innerText =
    orders.length - preparing - completed;


    preparingOrders.innerText =
    preparing;


    completedOrders.innerText =
    completed;



}



displayOrders();



/*==================================
    START COOKING
==================================*/


function startCooking(index){


    orders[index].status="Preparing";


    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );


    localStorage.setItem(
        "currentOrder",
        JSON.stringify(orders[index])
    );


    displayOrders();


}



/*==================================
    READY
==================================*/


function markReady(index){


    orders[index].status="Ready";


    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );


    localStorage.setItem(
        "currentOrder",
        JSON.stringify(orders[index])
    );


    displayOrders();


}