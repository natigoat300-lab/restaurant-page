import "./about.css"

export const about = function() {
    const content = document.getElementById("content");
    content.classList.add("aboutContent")
    
    const container = document.querySelector(".container")
    container.classList.add("about-container")
    const h1 = document.createElement("h1");
    h1.textContent = "About us" 
    h1.classList.add("aboutUs")
    content.append(h1);
    const div = document.createElement("div");
    div.classList.add("box")
    content.append(div);

    const text = document.createElement("p")
    text.textContent = "Gursha is more than just feeding someone; it is an act of love, friendship, and community. At Totot Ethiopian Food Cultural Hotel, that philosophy is at the center of everything we do. We source the finest, freshest ingredients to craft traditional Ethiopian dishes that warm the soul. Step inside, enjoy the rich aroma of our traditional coffee ceremony, and let us share our culture with you, one plate at a time.";
    text.classList.add("text");
    div.append(text)
    
    }
