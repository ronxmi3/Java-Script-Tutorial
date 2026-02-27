const moveImages = {
    rock : 'rock-emoji.png',
    paper: 'paper-emoji.png',
    scissors : 'scissors-emoji.png'
}




// Object to store the score
let score =JSON.parse(localStorage.getItem('rpsScore')) || {
    wins: 0,
    losses: 0,
    ties: 0
};

// Select the score paragraph
const scoreDisplay = document.querySelector('.js-score');

// Function to randomly pick computer's move
function computerPicker() {
    const randomNumber = Math.random();
    if (randomNumber < 1/3) return 'rock';
    if (randomNumber < 2/3) return 'paper';
    return 'scissors';
}

// Main game function
function playGame(playerMove) {
    const computerMove = computerPicker();
    let result = '';

    // Determine result
    if (playerMove === computerMove) {
        result = "It's a tie!";
        score.ties++;
    } else if (
        (playerMove === 'rock' && computerMove === 'scissors') ||
        (playerMove === 'scissors' && computerMove === 'paper') ||
        (playerMove === 'paper' && computerMove === 'rock')
    ) {
        result = 'You win!';
        score.wins++;
    } else {
        result = 'The computer won!';
        score.losses++;
    }

    // Show the result
    showResult(computerMove, playerMove, result);

    // Update the score on the page
    DisplayScore(computerMove,playerMove)
}

// Function to log the result in console
function showResult(computerM, yourMove, resultText) {
    console.log(`${resultText.toUpperCase()} The Computer picked ${computerM} and you picked ${yourMove}.
    You have ${score.wins} wins, ${score.losses} losses, and ${score.ties} ties.`);
    localStorage.setItem('rpsScore',JSON.stringify(score)); 
}
function ResetScore() {
    score.wins = 0, 
    score.losses = 0, 
    score.ties = 0,
    localStorage.removeItem('rpsScore')
    document.querySelector('.js-score').innerHTML=` Scores Have been Reset ! <br>
    Wins ${score.wins}|| Losses ${score.losses} || Ties ${score.ties}` 
}
// Function to display score on the page
function DisplayScore(computerM, yourMove){
    document.querySelector('.js-score').innerHTML=`
    
    <div class = "MaDiv">
        <p> The Computer: </p>
        <img src = "${moveImages[computerM]}" class = "TheImageOfTheComputersMove">
        
        <p>VS</p>
        
        <img src = "${moveImages[yourMove]}" class = "TheImageOfTheComputersMove">
        <p>: You </p>
    </div>
    <br>  
    Wins ${score.wins}|| Losses ${score.losses} || Ties ${score.ties}` 
}
function MoveImage(Move1,Move2){
    if (Move1 === 'rock') {
        
    }
}






let AutoPlayInterval = null;
function AutoPlay() {
    AutoPlayInterval= setInterval(() => {
        const randomNumber = Math.random();
    if (randomNumber < 1/3) {
        playGame('rock');
    } else if (randomNumber < 2/3) {
        playGame('paper');
    } else {
        playGame('scissors');
    }
},3000)}


//an arrow version of function autoplay
// AutoPlay = () => {
//     AutoPlayInterval = setInterval(() => {
//         const randomNumber = Math.random();
//     if (randomNumber < 1/3) {
//         playGame('rock');
//     } else if (randomNumber < 2/3) {
//         playGame('paper');
//     } else {
//         playGame('scissors');
//     }
//     },3000)
// }


function ToggleAutoPlay(){
    if (AutoPlayInterval === null){
        AutoPlay()
    }else {
        clearInterval(AutoPlayInterval)
        AutoPlayInterval = null 

    }
}



// let IntevralId ;
// IsPlaying = false ; 
// function AutoPlay(){
//     IntervalID = setInterval(()=>{
//         if (IsPlaying === false){
//             playerMove = Math.random()
//             if (playerMove < 1/3) {
//                 playGame('rock');
//             } else if (playerMove < 2/3) {
//                 playGame('paper');
//             } else {
//                 playGame('scissors');
//             }
//             IsPlaying = true
//         }else{  
//             clearInterval(IntervalId);
//             IsPlaying = false;
//         }
//     }, 3000)
// }
