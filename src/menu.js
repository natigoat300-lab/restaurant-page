import "./menu.css"
import aynetImage from "./images/arrangement-exotic-fruit-wooden-background.jpg"
import pizaa from "./images/pizza.jpg"
import bread from "./images/burget.jpg"
import kitfod from "./images/kitfo.jpg"
import ruz from "./images/shorba.jpg"
import fish from "./images/fish.jpg"


export const menu = function() {
    const content = document.getElementById("content")
    const title = document.createElement("h1")
    title.textContent = "U can't miss any foods";
    content.append(title);
    const items = document.createElement("div");
    items.id = "items";
    content.append(items);

    const doroWot = document.createElement("div");
    items.append(doroWot);
    const piza = document.createElement("img");
    piza.src = pizaa;
    piza.classList.add("foodImage")
    doroWot.append(piza)


    const aynet = document.createElement("div");
    items.append(aynet);
    const image = document.createElement("img");
    image.src = aynetImage;
    image.classList.add("foodImage")
    aynet.append(image)


    const shiro = document.createElement("div");
    items.append(shiro);
    const burger = document.createElement("img");
    burger.src = bread;
    burger.classList.add("foodImage")
    shiro.append(burger)


    const kitfo = document.createElement("div");
    items.append(kitfo);

    const data = document.createElement("img");
    data.src = kitfod;
    data.classList.add("foodImage");
    kitfo.append(data)

    const gomen = document.createElement("div");
    items.append(gomen);

    const shorba = document.createElement("img");
    shorba.src = ruz;
    shorba.classList.add("foodImage");
    gomen.append(shorba)


    const tibs = document.createElement("div");
    items.append(tibs);

    const merek = document.createElement("img");
    merek.src = fish;
    merek.classList.add("foodImage");
    tibs.append(merek)
}