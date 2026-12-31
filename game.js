const plant = document.querySelector("#plant")
let size = 1

function fitScreen(){
    size.Math.min(innerWidth / 1280, innerHeight / 720)
    Gamepad.style.transform = `translate(-50%, -50%) scale(${size})`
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