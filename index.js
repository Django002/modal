const inputText = document.querySelector(".inputText")
const buttonSabgect = document.querySelector(".buttonSabgect")
const spisoc = document.querySelector(".spisoc")

buttonSabgect.addEventListener("click",function () {
    const spisocDel = document.createElement("li");
    spisocDel.textContent = inputText.value;
    spisoc.appendChild(spisocDel)

    
    inputText.value = ""
})