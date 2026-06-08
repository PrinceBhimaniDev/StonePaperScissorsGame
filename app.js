let userScore=0;
let compScore=0;
let Draw=0;
const draw=document.querySelector('#draw');
const msg = document.querySelector('.msg-container')
const user_score = document.querySelector('#user-score')
const comp_score = document.querySelector('#computer-score');
const choices = document.querySelectorAll(".choice")

const showWinner = (userWin) => {
    if (userWin) {
        console.log("Win");
        userScore++;
        user_score.innerHTML=userScore;
        msg.innerHTML=('you win');
    }
    else{
        console.log("No Win");
        compScore++;
        comp_score.innerHTML=compScore;
        msg.innerHTML=('tu to har gaya 😎');
        msg.style.backgroundColor="black";
        msg.style.color='white';
    }
}
const drawGame = () => {
    console.log("drawing game");
    Draw++;
    draw.innerHTML = Draw;
    msg.innerHTML = "IT's  a 👔"
}
const genChoice = () => {
    let options = ["rock", "paper", "scissors"];
    const randIndex=Math.floor(Math.random()*3);
    return options[randIndex]

};
const playGame = (userChoice) => {
    console.log(`userchoice = ${userChoice}`);

    const compChoice = genChoice();
    console.log(`Computerrchoice = ${compChoice}`);

    if (compChoice===userChoice){
        drawGame();
    }
    else{
    let userWin = true;

    if (userChoice === "rock")
    {
        userWin = compChoice === "scissors" ? true : false;
    }
    else if (userChoice === "paper")
    {
        userWin = compChoice === "rock" ? true : false;
    }
    else{
        userWin=compChoice==="paper"?true:false;
    }
    showWinner(userWin);
    };
};
choices.forEach((choice) => {
    choice.addEventListener("click", ()=> {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

