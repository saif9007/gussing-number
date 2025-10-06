const max = prompt("Enter max number");

const random = Math.floor(Math.random() * max) + 1;

let guess = prompt("Guess the number");
while(true){
    if(guess == "quit"){
        console.log("you quit the game",random);
        break;
    }
    if(guess == random){
        console.log("you guess the right number",random);
        break;
    }
    else if(guess < random){
        guess = prompt("guessing number is small. Plese try again");
    }
    else{
        guess = prompt("guessing number is large. Plese try again");
    }
}