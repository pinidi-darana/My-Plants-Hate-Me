const game = document.querySelector('#game')
const plant = document.querySelector("#plant")
const things = document.querySelectorAll(".thing")
const clock = document.querySelector("#clock")
const theEnd = document.querySelector("#the-end")
const message = document.querySelector("#message")
const again = document.querySelector("#again")
const joke = document.querySelector("#joke")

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
    if(!playing) return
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

const hours = ["10 PM", "11 PM", "12 AM", "1 AM", "2 AM", "3 AM", "4 AM", "5 AM", "6 AM"]
let seconds = 0
let playing = true

function everySecond(){
    if (!playing) return
    seconds++
    clock.textContent = hours[Math.floor(seconds/15)]
    if (seconds === 120) return morningCame()
    if (wish === "") return
    waiting++
    if (waiting === 10) getGrumpy()
    if (waiting === 20) turnIntoMonster()
    if (waiting === 35) runAway()
}

setInterval(everySecond, 1000)

function shake(){
    plant.animate([
        {transform: "rotate(-4deg)"},
        {transform: "rotate(4deg)"},
        {transform: "rotate(-4deg)"}
    ], {duration: 200, iterations:5})
}

const niceWords = ["Fine. You can stay.","They hate you a little less today", "Nobody ran away. Weird."]
const meanWords = ["They left you", "They hate you", "Even the plants said no"]

function pickOne(words){
    return words[Math.floor(Math.random()*words.length)]
}

function writeMessy(place, words){
    place.textContent=""
    for (const letter of words){
        const bit = document.createElement("span")
        const tilt = Math.random()*24-12
        const up = Math.random()*0.16-0.08
        const big=0.85+Math.random()*0.35
        bit.textContent=letter
        bit.style.display="inline-block"
        bit.style.whiteSpace="pre"
        bit.style.transform=`rotate(${tilt}deg) translateY(${up}em) scale(${big})`
        place.append(bit)
    }
}

function morningCame(){
    playing = false
    writeMessy(message, "You made it to 6 AM!")
    message.style.color="#f0cf74"
    writeMessy(joke, pickOne(niceWords))
    theEnd.style.display = "flex"
}

function theyAllLeft(){
    writeMessy(message, "They ran away!")
    message.style.color="#e88a80"
    writeMessy(joke, pickOne(meanWords))
    theEnd.style.display = "flex"
}

function playAgain(){
    location.reload()
}

again.addEventListener("click", playAgain)

function runAway(){
    playing = false
    wish=""
    bubble.style.display="none"
    plant.animate([
        {transform: "translateX(0) rotate(0deg)"},
        {transform: "translateX(200px) rotate(-12deg)"},
        {transform: "translateX(400px) rotate(12deg)"},
        {transform: "translateX(600px) rotate(-12deg)"},
        {transform: "translateX(850px) rotate(12deg)"}
    ], {duration: 1500, fill: "forwards"})
    setTimeout(theyAllLeft, 1500)
}

writeMessy(again, "Play again")