/*==================================
    LOAD HISTORY
==================================*/


let orderHistory = JSON.parse(
    localStorage.getItem("orderHistory")
) || [];


let historyList =
document.getElementById("historyList");



/*==================================
    SAVE CURRENT ORDER
==================================*/


let currentOrder = JSON.parse(
    localStorage.getItem("currentOrder")
);



if(currentOrder && currentOrder.status==="Completed"){


    const exists = orderHistory.some(
        order=>order.orderId===currentOrder.orderId
    );


    if(!exists){

        orderHistory.push(currentOrder);


        localStorage.setItem(
            "orderHistory",
            JSON.stringify(orderHistory)
        );

    }

}




/*==================================
    DISPLAY HISTORY
==================================*/


function displayHistory(){


    historyList.innerHTML="";


    if(orderHistory.length===0){


        historyList.innerHTML=`

        <div class="empty-history">


        <i class="fa-solid fa-box-open"></i>


        <h2>No Orders Yet</h2>


        <p>

        Your completed orders will appear here.

        </p>


        </div>

        `;


        return;

    }




    orderHistory.reverse().forEach(order=>{


        historyList.innerHTML +=`


        <div class="history-card">


        <div class="history-top">


        <div class="order-number">

        #${order.orderId}

        </div>


        <div class="completed-badge">

        Completed

        </div>


        </div>



        <div class="history-items">


        ${order.items.map(item=>`

        <p>

        🍔 ${item.name}

        x${item.quantity || 1}

        </p>


        `).join("")}


        </div>



        <div class="order-details">


        <span>

        ${order.orderTime || "Recent Order"}

        </span>


        <span class="total-price">

        ₹${order.total}

        </span>


        </div>



        <button class="order-again"
        onclick="reorder('${order.orderId}')">


        🔁 Order Again


        </button>


        </div>


        `;


    });


}



displayHistory();




/*==================================
    REORDER
==================================*/


function reorder(id){


    const order = orderHistory.find(
        item=>item.orderId===id
    );


    if(order){


        localStorage.setItem(
            "cart",
            JSON.stringify(order.items)
        );


        window.location.href="cart.html";


    }


}