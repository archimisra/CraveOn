// Load Navbar

fetch("components/navbar.html")

.then(response => response.text())

.then(data => {

    document.getElementById("navbar").innerHTML = data;

    updateCartCount();

});




// Cart Counter

function updateCartCount(){


let cart = JSON.parse(
localStorage.getItem("cart")
) || [];



let count = 0;



cart.forEach(item => {

    count += item.quantity || 1;

});



let cartCount =
document.getElementById("cartCount");



if(cartCount){

    cartCount.innerText = count;

}


}
function showCartToast(foodName){


let toast =
document.getElementById("cartToast");



let message =
document.getElementById("cartMessage");



if(toast){


message.innerText =
foodName + " added to cart!";



toast.classList.add("show");



setTimeout(()=>{


toast.classList.remove("show");


},3000);


}


}