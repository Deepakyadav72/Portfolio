const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function(){
navLinks.classList.toggle("active");
});

const btn = document.getElementById("btn");

btn.addEventListener("click", function(){
alert("Thank you for visiting my portfolio!");
});