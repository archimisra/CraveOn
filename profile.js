/*==================================
    LOAD USER DATA
==================================*/


let user = JSON.parse(
    localStorage.getItem("user")
) || {

    name:"Lamar",

    email:"lamar@example.com"

};



document.getElementById("username").innerText =
user.name;


document.getElementById("email").innerText =
user.email;



/*==================================
    ORDER STATS
==================================*/


let history = JSON.parse(
    localStorage.getItem("orderHistory")
) || [];



let favourites = JSON.parse(
    localStorage.getItem("favourites")
) || [];



let totalOrders =
history.length;



let totalSpent = 0;



history.forEach(order=>{


    totalSpent += Number(order.total) || 0;


});



document.getElementById("totalOrders")
.innerText = totalOrders;



document.getElementById("favouriteCount")
.innerText = favourites.length;



document.getElementById("spent")
.innerText = "₹" + totalSpent;



/*==================================
    LOGOUT
==================================*/


function logout(){


    localStorage.removeItem("user");


    alert("Logged out successfully");


    window.location.href="index.html";


}