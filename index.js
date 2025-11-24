const messageEl = document.getElementById("message-el")
const cardEl = document.getElementById("card-el")
const sumEl = document.getElementById("sum-el")
const startBtn = document.getElementById("start-btn")
const newCardBtn = document.getElementById("new-btn")
const playerEl = document.getElementById("player-el")

let sum = 0
let message = ""
let isAlive = false
let isBlackjack = false
let player = {
    name: "Jigme",
    chips: 130
}

playerEl.textContent = player.name + ": $" + player.chips

function randomCard(){
    let randomCard = Math.floor(Math.random() * 13) + 1
    console.log(randomCard)
    if(randomCard > 10) {
    randomCard = 10 
    } else if(randomCard === 1) {
        randomCard = 11
    }
    return randomCard
}

function renderMessage() {
    if(sum === 21) {
        message = "You have got Blackjack, you won!"
        isBlackjack = true
    } else if(sum > 21) {
        message = "You are out of the game!"
        isAlive = false
    } else {
        message = "Do you want to draw a new card?  "
    }
    messageEl.textContent = message
}

startBtn.addEventListener("click", function(){
    isAlive = true
    let firstCard = randomCard()
    let secondCard = randomCard()
    sum = firstCard + secondCard
    cardEl.textContent = firstCard + " " + secondCard
    sumEl.textContent = sum
    renderMessage()
})

newCardBtn.addEventListener("click", function(){
    if(isAlive && isBlackjack === false) { 
        let newCard = randomCard()
        sum += newCard
        cardEl.textContent += " " + newCard
        sumEl.textContent = sum
        renderMessage()
    }
})
