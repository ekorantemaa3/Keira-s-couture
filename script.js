// Welcome message
alert("welcome to Fashsion Store!")
// Interactive navigation menu

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

    navigation.classList.toggle("active");

});