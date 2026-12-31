const game = document.querySelector('#game')
const plant = document.querySelector("#plant")
const water = document.querySelector("#water")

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
        {transform: "translateY(-40px)"},
        {transform: "translateY(0)"}
    ], 400)
}

plant.addEventListener("click", hop)

const bubble = document.querySelector("#bubble")

function askForWater(){
    bubble.style.display = "block"
}

setTimeout(askForWater, 2000)

let holding = false

function grabWater(){
    holding = true
}

function moveWater(mouse){
    if (!holding) return
    const screen = game.getBoundingClientRect()
    water.style.left = (mouse.clientX - screen.left)/size-45+"px"
    water.style.top = (mouse.clientY - screen.top)/size-45+"px"
}

function putWaterBack(){
    water.style.left = "595px"
    water.style.top = "615px"
}

function letGo(){
    if (!holding) return
    holding = false
    putWaterBack()
}

water.addEventListener("pointerdown", grabWater)
addEventListener("pointermove", moveWater)
addEventListener("pointerup", letGo)