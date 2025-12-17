let winner;
let box = ["1", "2", "3", "4", "5", "6", "7", "8", "9"]
let gameStarted = false;
let winCombination = [
                    ["1","2","3"],
                    ["4","5","6"],
                    ["7","8","9"],
                    ["1","4","7"],
                    ["2","5","8"],
                    ["3","6","9"],
                    ["1","5","9"],
                    ["3","5","7"]
                ]


document.getElementById("start-btn").addEventListener("click", detectClick)

function detectClick() {
    document.getElementById("start-btn").setAttribute("disabled", "")
    document.getElementById("start-btn").style.opacity = "0.5"
    document.getElementById("game").addEventListener("click", (e) => {
        userClick(e.target.id)
    })  
}



function userClick(click) {
    let clicked = false;
    if (!clicked && document.getElementById(click).innerText == "") {
        document.getElementById(click).innerText = "x"
        box.splice(box.indexOf(click.slice(3)), 1)
        clicked = true
        if (box.length > 1) {
            compClick()
        }
        else {
            verify()
        }

        
    }
}


function randomNum() {
    return Math.floor(Math.random()* box.length)
}


function compClick() { 
     
    setTimeout(()=> {
        let random = randomNum()
        document.getElementById(`box${box[random]}`).innerText = "o"
        box.splice(random, 1)
        verify()
    }, 300)
   
    
}

function verify() {
    for(let combination of winCombination) {

        let xPlayer = combination.every((el)=> {
            return document.getElementById(`box${el}`).innerText == "x"
        })

        let oPlayer = combination.every((el)=> {
            return document.getElementById(`box${el}`).innerText == "o"
        })
        
        if (xPlayer) {
            winner = "you win"
            document.getElementById("instruction").innerText = winner 
            break;
        }

        else if (oPlayer) {
            winner = "comp win"
            document.getElementById("instruction").innerText = winner 
            break;
        }

        else {
            if (box.length == 0) {
                winner = "draw"
                document.getElementById("instruction").innerText = winner 
            }
        }

}

}




