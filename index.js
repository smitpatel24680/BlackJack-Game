

let cards = []
let sum = 0

let hasBlackjack = false

let isAlive = false

let message = ""
let player = {
    name: "Smit",
    chips: 145
}
let playerElParagraph = document.getElementById("player-el");
playerElParagraph.textContent = player.name + ": $" + player.chips

messageElParagraph = document.getElementById("message-el");
//sumElParagraph = document.getElementById("sum-el");
sumElParagraph = document.querySelector("#sum-el");
cardsElParagraph = document.querySelector("#cards-el");

function getRandomCard() {
    let randomNumber = Math.floor( Math.random() * 13 ) + 1 
    if (randomNumber > 10) {
        return 10
    } else if (randomNumber === 1) {
        return 11
    } else {
        return randomNumber
    }
}

function startGame() {
    isAlive = true
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard
    renderGame()
}

function renderGame() {

    cardsElParagraph.textContent = "Cards: "
    for (let i = 0; i < cards.length; i++) {
        cardsElParagraph.textContent += cards[i] + " "
    }
    sumElParagraph.textContent = "Sum: " + sum
    if (sum < 21) {
        message =   "Do you want to draw a new card?"
        
    } else if (sum === 21) {
        message = "Wohoo! You've got Blackjack!"
        hasBlackjack = true
    } else {
        message = "You're out of the game!"
        isAlive = false
    }

    console.log(hasBlackjack)
    console.log(isAlive)
    messageElParagraph.textContent = message
}

function newCard() {
    console.log("Drawing a new card from the deck!")
    if (isAlive === true && hasBlackjack === false) {

        let newCard = getRandomCard()
        sum += newCard
        cards.push(newCard)
        console.log(sum)
        renderGame()
    }
    
}
