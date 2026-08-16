/*==================================
    CRAVEON SMART RECOMMENDATIONS
==================================*/


const recommendationBox =
document.getElementById("recommendationBox");



const foodDatabase=[


{
name:"Loaded Cheese Fries",
category:"Fast Food",
price:"₹160",
prepTime:8,
image:"assets/images/fries.jpg"
},


{
name:"Chocolate Brownie",
category:"Dessert",
price:"₹120",
prepTime:5,
image:"assets/images/brownie.jpg"
},


{
name:"Cold Coffee",
category:"Beverage",
price:"₹90",
prepTime:3,
image:"assets/images/coffee.jpg"
},


{
name:"Paneer Wrap",
category:"Fast Food",
price:"₹180",
prepTime:10,
image:"assets/images/wrap.jpg"
},


{
name:"Chicken Burger",
category:"Fast Food",
price:"₹220",
prepTime:12,
image:"assets/images/burger.jpg"
}


];




/*==================================
    ANALYSE USER ORDERS
==================================*/


let history =
JSON.parse(
localStorage.getItem("orderHistory")
) || [];



let preferredCategory="Fast Food";



if(history.length>0){


let lastOrder =
history[history.length-1];


let item =
lastOrder.items[0];


if(item.category){

preferredCategory=item.category;

}


}




/*==================================
    GENERATE RECOMMENDATIONS
==================================*/


let recommendations =
foodDatabase.filter(food=>

food.category===preferredCategory

);



if(recommendations.length===0){

recommendations=foodDatabase;

}





/*==================================
    DISPLAY
==================================*/


recommendations.forEach(food=>{


recommendationBox.innerHTML += `


<div class="food-card">


<img src="${food.image}">


<h3>

${food.name}

</h3>


<p>

${food.category}

</p>


<h4>

${food.price}

</h4>



<button onclick="addRecommended('${food.name}')">

Add To Cart 🛒

</button>


</div>


`;


});




/*==================================
    ADD TO CART
==================================*/


function addRecommended(name){


let food =
foodDatabase.find(
item=>item.name===name
);



let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];



cart.push({

name:food.name,

price:food.price,

prepTime:food.prepTime,

category:food.category,

quantity:1


});



localStorage.setItem(
"cart",
JSON.stringify(cart)
);



alert(
food.name+" added to cart!"
);


}