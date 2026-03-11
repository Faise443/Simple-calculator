let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");

let clickSound = document.getElementById("clickSound");
let winSound = document.getElementById("winSound");

let player1 = prompt("Enter Player 1 name (X):");
let player2 = prompt("Enter Player 2 name (O):");

let currentPlayer = "X";
let gameActive = true;

let board = ["","","","","","","","",""];

statusText.textContent = player1 + " (X) Turn";

const winPatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell=>{
cell.addEventListener("click", handleClick);
});

function handleClick(e){

let index = e.target.dataset.index;

if(board[index] !== "" || !gameActive) return;

board[index] = currentPlayer;

e.target.textContent = currentPlayer;

clickSound.play();

checkWinner();

currentPlayer = currentPlayer === "X" ? "O" : "X";

if(currentPlayer==="X")
statusText.textContent = player1 + " (X) Turn";
else
statusText.textContent = player2 + " (O) Turn";

}

function checkWinner(){

for(let pattern of winPatterns){

let a = board[pattern[0]];
let b = board[pattern[1]];
let c = board[pattern[2]];

if(a && a === b && b === c){

gameActive=false;

winSound.play();

if(a==="X")
statusText.textContent = player1 + " Wins!";
else
statusText.textContent = player2 + " Wins!";

return;

}
}

if(!board.includes("")){

statusText.textContent = "Match Draw!";
gameActive=false;

}

}

function restartGame(){

board = ["","","","","","","","",""];

cells.forEach(cell=>cell.textContent="");

gameActive=true;

currentPlayer="X";

statusText.textContent = player1 + " (X) Turn";

}