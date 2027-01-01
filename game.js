const game = document.querySelector('#game')
const plant = document.querySelector("#plant")
const things = document.querySelectorAll(".thing")

let size = 1

function fitScreen(){
    size = Math.min(innerWidth / 1280, innerHeight / 720)
    game.style.transform = `translate(-50%, -50%) scale(${size})`
}

fitScreen()
addEventListener("resize", fitScreen)

function hop(){
    plant.animate([
        {transform: "translateY(0)"},
        {transform: "translateY(-100px)"},
        {transform: "translateY(0)"}
    ], 400)
}

plant.addEventListener("click", hop)

const bubble = document.querySelector("#bubble")

const wishPicture = document.querySelector("#wish")
const everything = ["water", "snack", "moon", "song"]
let wish = ""

function askForSomething(){
    wish = everything[Math.floor(Math.random()*4)]
    wishPicture.src = `images/${wish}.png`
    bubble.style.display="block"
}
setTimeout(askForSomething, 2000)

let holding = null

function grab(mouse){
    holding = mouse.target
}

function carry(mouse){
    if (!holding) return
    const screen = game.getBoundingClientRect()
    holding.style.left = (mouse.clientX - screen.left)/size-45+"px"
    holding.style.top = (mouse.clientY - screen.top)/size-45+"px"
}

function putBack(){
    holding.style.left = ""
    holding.style.top = ""
    holding = null
}

function letGo(){
    if (!holding) return
    if (holding.id === wish && isOnPlant()) yay()
    putBack()
}

for (const thing of things) thing.addEventListener("pointerdown", grab)
addEventListener("pointermove", carry)
addEventListener("pointerup", letGo)

function isOnPlant(){
    const thing=holding.getBoundingClientRect()
    const pot=plant.getBoundingClientRect()
    return thing.right > pot.left && thing.left < pot.right && thing.bottom > pot.top && thing.top < pot.bottom
}

function yay(){
    wish = ""
    waiting = 0
    plant.src = "images/radish-happy.png"
    bubble.style.display="none"
    hop()
    setTimeout(askForSomething, 5000)
}


let waiting = 0

function getGrumpy(){
    plant.src = "images/radish-grumpy.png"
}

function turnIntoMonster(){
    plant.src = "images/radish-monster.png"
    wish = "song"
    wishPicture.src = "images/song.png"
    shake()
}

function everySecond(){
    if (wish === "") return
    waiting++
    if (waiting === 10) getGrumpy()
    if (waiting === 20) turnIntoMonster()
}

setInterval(everySecond, 1000)

function shake(){
    plant.animate([
        {transform: "rotate(-4deg)"},
        {transform: "rotate(4deg)"},
        {transform: "rotate(-4deg)"}
    ], {duration: 200, iterations:5})
}