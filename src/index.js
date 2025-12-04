console.log("Webpack is working!");

import "./styles.css";
import loadHome from "./home";
import loadMenu from "./menu";
import loadContact from "./contact";


console.log("Restaurant page loaded");

loadHome();

document.getElementById("home").addEventListener("click", loadHome);
document.getElementById("menu").addEventListener("click", loadMenu);
document.getElementById("contact").addEventListener("click", loadContact);
