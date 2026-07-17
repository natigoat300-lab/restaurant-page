

export const home = function() {
    const homecontainer = document.querySelector(".container")
    homecontainer.classList.add("hContainer")
    const container = document.getElementById("content")
    const content = document.createElement("div")
    content.classList.add("ucontent")
    container.append(content)
    const nameOfHotel = document.createElement("h1")
    nameOfHotel.textContent = "Totot";
    content.append(nameOfHotel)
    const text = document.createElement("p")
    text.textContent = "We provide authentic Ethiopian cultural food."
    content.append(text)
}
