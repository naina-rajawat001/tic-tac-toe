





let box = ["1", "2", "3", "4", "5", "6", "7", "8", "9"]
let winner;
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

document.getElementById("game").addEventListener("click",userClick) 




function userClick(e) {
    let clicked = false; 
    if (!clicked && document.getElementById(e.target.id).innerText == "") {
        document.getElementById(e.target.id).innerText = "x"
        box.splice(box.indexOf(e.target.id.slice(3)), 1)
        clicked = true
        if (box.length > 1) {
            setTimeout(()=> {
                let randomNum = Math.floor(Math.random()*box.length)
                console.log(e.target.id)
                document.getElementById(`box${box[randomNum]}`).innerText = "o"
                box.splice(randomNum, 1)
        
                console.log(box)
                render()

            }, 500)
            
        }
        else {
            render()
        }
        if (box.length == 0) {
            render()
        }
    }
    
   
}


function verify() {

    for (let combination of winCombination) {

        let userCount = 0;
        let compCount = 0;
        for (element of combination) {
            
            if (document.getElementById(`box${element}`).innerText == "x") {

                userCount++

                if (userCount == 3) {
                    winner = "you win"

                } 

            }

            if (document.getElementById(`box${element}`).innerText == "o") {
                compCount++
                
                if (compCount == 3) {
                    winner = "comp win"
                    
                }
            }

            if ((box.length == 0)) {
                console.log(element)
                if(!(document.getElementById(`box${element}`).innerText == "x")){
                    console.log(element)
                    if(!(document.getElementById(`box${element}`).innerText == "o")){
                        console.log(element)
                        winner= "draw"
                    }
                }
            }
        }


    }


    
    return winner

}

function render() {
    let whoWon = verify()
    if (whoWon) {
        document.getElementById("instruction").innerText = whoWon
    }
    
}















