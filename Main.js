import { CW_List, BnClk_SFX } from "./Vars.js"

const BaseUrl = "https://evilvoidr.github.io/CW-Searcher/Pages/"
const Etxt = document.getElementById("Error")
const srch = document.getElementById("Text")
const sug = document.getElementById("sug")
Etxt.style.opacity = 0

// Holy bad code
if(window.location.href != "https://evilvoidr.github.io/CW-Searcher/" && window.location.href != "http://127.0.0.1:5500/index.html"){
    document.getElementById("Bodyy").remove()
}

const buttons = CW_List.map(name => {
    const Newbut = document.createElement("button")
    Newbut.textContent = name
    Newbut.hidden = true;
    Newbut.classList = "NewBut"
    Newbut.id = "DiscoveryBut"
    Newbut.addEventListener("click", () => {
        srch.value = name;
        BnClk_SFX()
        HA()
        window.open(BaseUrl + srch.value.toUpperCase().trim())
    })
    sug.appendChild(Newbut)
    return Newbut
})
// hide all
function HA() {
    buttons.forEach(b => b.hidden = true)
}
srch.addEventListener("input", (e) => { 
    const TextEdit = srch.value.toUpperCase().trim()
    if(TextEdit === "") return HA()
    Etxt.style.opacity = 0;
    let Show = 0
    
    if(TextEdit == "EASTEREGG"){
        srch.textContent == ""
        window.open(BaseUrl + "EASTEREGG1" )
    }
    for(const b of buttons){
        const matches = b.textContent.toUpperCase().includes(TextEdit);
        if(b.textContent.includes(TextEdit) && Show < 5){
            b.hidden = false
            Show++
        }
        else{
            b.hidden = true
        }
        if (CW_List.includes(TextEdit))
            HA()
    }
})
document.addEventListener("keydown", (e) =>{
    if (e.key !== "Enter") return
        if(CW_List.includes(srch.value.toUpperCase().trim())){
            window.open(BaseUrl + srch.value.toUpperCase().trim())
        }
        else{
            Etxt.textContent = "Community World not found"
            Etxt.style.opacity = 1
    }
})
