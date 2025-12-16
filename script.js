





let box = ["1", "2", "3", "4", "5", "6", "7", "8", "9"]

document.getElementById("game").addEventListener("click",userClick) 


function userClick(e) {
    document.getElementById(e.target.id).innerText = "x"
    box.splice(box.indexOf(e.target.id.slice(3)), 1)
    console.log(box)
    return box
}


let leftboxes = userClick()
let randomPlace = leftboxes[Math.floor(Math.random()*leftboxes)]
console.log(randomPlace)







