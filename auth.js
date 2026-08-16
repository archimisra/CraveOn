// Show / Hide Password

const toggle = document.getElementById("togglePassword");

if(toggle){

toggle.onclick = ()=>{

const pass = document.getElementById("password");

if(pass.type==="password"){

pass.type="text";
toggle.innerHTML="🙈";

}else{

pass.type="password";
toggle.innerHTML="👁";

}

};

}

// Signup

function signup(){

const users = JSON.parse(localStorage.getItem("users")) || [];

const user={

name:document.getElementById("name").value,

email:document.getElementById("signupEmail").value,

password:document.getElementById("signupPassword").value,

role:document.getElementById("signupRole").value

};

users.push(user);

localStorage.setItem("users",JSON.stringify(users));

alert("Account Created Successfully!");

window.location="login.html";

}

// Login

function login(){

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

const role=document.getElementById("role").value;

const users=JSON.parse(localStorage.getItem("users")) || [];

const found=users.find(user=>user.email===email && user.password===password && user.role===role);

if(found){

localStorage.setItem("currentUser",JSON.stringify(found));

if(role==="student"){

window.location="dashboard.html";

}

else if(role==="admin"){

window.location="admin/dashboard.html";

}

else{

window.location="kitchen/dashboard.html";

}

}else{

alert("Invalid Credentials");

}

}