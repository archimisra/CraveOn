/*==================================
    CRAVEON SEARCH SYSTEM
==================================*/


const searchInput =
document.getElementById("searchFood");


const categoryFilter =
document.getElementById("categoryFilter");


const priceFilter =
document.getElementById("priceFilter");


const timeFilter =
document.getElementById("timeFilter");


const foodContainer =
document.getElementById("foodContainer");




let foods=[


{
name:"Cheese Burger",
category:"Fast Food",
price:220,
time:12,
type:"Non Veg",
store:"Campus Cafe"
},


{
name:"Cold Coffee",
category:"Beverage",
price:90,
time:3,
type:"Veg",
store:"Coffee Hub"
},


{
name:"Chocolate Brownie",
category:"Dessert",
price:120,
time:5,
type:"Veg",
store:"Sweet Spot"
},


{
name:"Paneer Wrap",
category:"Fast Food",
price:180,
time:8,
type:"Veg",
store:"Food Corner"
}


];





function displayFoods(data){


foodContainer.innerHTML="";


data.forEach(food=>{


foodContainer.innerHTML +=`


<div class="food-card">


<h3>

${food.name}

</h3>


<p>

🏪 ${food.store}

</p>


<p>

${food.category}

</p>


<p>

⏱ ${food.time} mins

</p>


<h3>

₹${food.price}

</h3>



<button>

Add To Cart

</button>


</div>


`;


});


}







function filterFoods(){



let result=[...foods];



let search =
searchInput.value.toLowerCase();



result=result.filter(food=>

food.name
.toLowerCase()
.includes(search)

);




if(categoryFilter.value!="all"){


result=result.filter(food=>

food.category===categoryFilter.value

);


}




if(priceFilter.value==="low"){


result.sort(
(a,b)=>a.price-b.price
);


}



if(priceFilter.value==="high"){


result.sort(
(a,b)=>b.price-a.price
);


}




if(timeFilter.value==="fast"){


result=result.filter(food=>

food.time<=5

);


}



if(timeFilter.value==="medium"){


result=result.filter(food=>

food.time<=10

);


}




displayFoods(result);


}




searchInput.addEventListener(
"input",
filterFoods
);


categoryFilter.addEventListener(
"change",
filterFoods
);


priceFilter.addEventListener(
"change",
filterFoods
);


timeFilter.addEventListener(
"change",
filterFoods
);



displayFoods(foods);