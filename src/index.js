import "./style.css"

import { about } from "./about.js";
import { home } from "./home.js";
import { menu } from "./menu.js";

home();
const content = document.getElementById("content");
const container = document.querySelector(".container")
const btns = document.querySelectorAll("button");
btns.forEach((button) => {
    button.addEventListener("click", () => {
        content.innerHTML = "";
        content.className = "";
        if (button.id === "home") {
            home();
        }else if (button.id === "menu") {
            menu();
        }else if (button.id === "about") {
            about();
        }
    })
})





