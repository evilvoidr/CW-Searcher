const Title = document.getElementById("title")
const body = document.getElementById("body")
const bodyT = body.textContent.trim()
function BnClk_SFX(){
    let audio = new Audio("../ui_imagine_select.ogg")
    audio.play()
}
if(!bodyT.endsWith("!") && !bodyT.endsWith(".") && !bodyT.endsWith("?")){
    body.textContent = bodyT + "."
}
if(bodyT.length >= 200 && screen.width <= 768){
    body.style.fontSize = "25"
    console.log("h")
}

Title.textContent = window.location.href.slice(window.location.href.lastIndexOf("/") + 1)
Title.onclick = function(){
    window.open("info.html")
    BnClk_SFX()
}
document.title = Title.textContent
