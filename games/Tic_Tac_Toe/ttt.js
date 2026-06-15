const board = document.getElementById("gameBoard");
const statusText = document.getElementById("status");
const timerText = document.getElementById("timer");

const xScoreDisplay = document.getElementById("xScore");
const oScoreDisplay = document.getElementById("oScore");
const drawScoreDisplay = document.getElementById("drawScore");

const xLabel = document.getElementById("xLabel");
const oLabel = document.getElementById("oLabel");

const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");

let aiLevel = "easy"; // default level
let currentPlayer = "X";
let playerSymbol = "X";
let aiSymbol = "O";
let gameActive = true;
let gameState = ["","","","","","","","",""];
const winConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

let xScore = 0, oScore = 0, drawScore = 0;
let timeLeft = 10;
let timerInterval;
let vsAI = true;
let winningCells = [];
let moveHistory = [];
let redoHistory = [];
let gameMode = "normal";
let scoreTarget = 5;

// Create board
for(let i=0;i<9;i++){
    const cell=document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index=i;
    cell.addEventListener("click",handleClick);
    board.appendChild(cell);
}

// Choose X or O
function choosePlayer(symbol){
    playerSymbol = symbol;
    aiSymbol = symbol==="X" ? "O":"X";
    document.getElementById("startModal").style.display="none";
    currentPlayer="X";
    updateTurnIndicator();
}
function setLevel(level){
    aiLevel = level;
    alert(`AI Level set to ${level.toUpperCase()}`);
    resetGame();
}

// Handle cell click
function handleClick(e){
    const index=e.target.dataset.index;
    if(gameState[index]!="" || !gameActive) return;

    moveHistory.push({index:index, player:currentPlayer});
    redoHistory=[];

    gameState[index]=currentPlayer;
    e.target.textContent=currentPlayer;
    e.target.classList.add(currentPlayer);
    clickSound.play();
    resetTimer();

    checkResult();

    if(vsAI && currentPlayer===aiSymbol && gameActive){
        setTimeout(aiMove,500);
    }
}

// AI move
function aiMove(){
    let move;

    if(aiLevel === "easy"){
        // random move
        move = getRandomMove();
    } else if(aiLevel === "medium"){
        // 50% chance optimal, 50% random
        if(Math.random() < 0.5){
            move = getOptimalMove();
        } else {
            move = getRandomMove();
        }
    } else if(aiLevel === "hard"){
        // always optimal
        move = getOptimalMove();
    }

    document.querySelector(`[data-index='${move}']`).click();
}


// Check winner
function checkResult(){
    let roundWon=false;
    winningCells=[];

    for(let condition of winConditions){
        const [a,b,c]=condition;
        if(gameState[a] && gameState[a]===gameState[b] && gameState[a]===gameState[c]){
            roundWon=true;
            winningCells=[a,b,c];
            break;
        }
    }

    if(roundWon){
        winSound.play();
        currentPlayer==="X"?xScore++:oScore++;
        updateScore();
        highlightWinningLine();
        statusText.textContent=`🎉 Player ${currentPlayer} Wins!`;
        gameActive=false;
        clearInterval(timerInterval);

        if(gameMode==="score"){
            if(xScore>=scoreTarget){alert("❌ Player X Wins the Match!"); resetMatch();}
            else if(oScore>=scoreTarget){alert("⭕ Player O Wins the Match!"); resetMatch();}
        }
        return;
    }

    if(!gameState.includes("")){
        drawSound.play();
        drawScore++;
        updateScore();
        statusText.textContent="😐 It's a Draw!";
        gameActive=false;
        clearInterval(timerInterval);
        return;
    }

    currentPlayer=currentPlayer==="X"?"O":"X";
    updateTurnIndicator();
}

// Highlight winning line
function highlightWinningLine(){
    winningCells.forEach(index=>{
        const cell=document.querySelector(`[data-index='${index}']`);
        cell.classList.add("win");
    });
}

// Update scoreboard
function updateScore(){
    xScoreDisplay.textContent=xScore;
    oScoreDisplay.textContent=oScore;
    drawScoreDisplay.textContent=drawScore;

    [xScoreDisplay,oScoreDisplay,drawScoreDisplay].forEach(el=>{
        el.style.animation="scorePop 0.5s";
        setTimeout(()=>el.style.animation="",500);
    });
}

// Update turn indicator
function updateTurnIndicator(){
    if(currentPlayer==="X"){
        xLabel.style.textShadow="0 0 10px #00eaff";
        oLabel.style.textShadow="";
        xLabel.style.animation="turnHighlight 0.5s";
        setTimeout(()=>xLabel.style.animation="",500);
    } else {
        oLabel.style.textShadow="0 0 10px #ff5fa2";
        xLabel.style.textShadow="";
        oLabel.style.animation="turnHighlight 0.5s";
        setTimeout(()=>oLabel.style.animation="",500);
    }
}

// Reset game
function resetGame(){
    currentPlayer="X";
    gameActive=true;
    gameState=["","","","","","","","",""];
    statusText.textContent="Player X's Turn";
    moveHistory=[];
    redoHistory=[];
    document.querySelectorAll(".cell").forEach(cell=>{
        cell.textContent="";
        cell.classList.remove("X","O","win");
    });
    resetTimer();
    updateTurnIndicator();
}

// Undo / Redo
function undoMove(){
    if(moveHistory.length===0 || !gameActive) return;
    const lastMove=moveHistory.pop();
    gameState[lastMove.index]="";
    const cell=document.querySelector(`[data-index='${lastMove.index}']`);
    cell.textContent="";
    cell.classList.remove("X","O","win");
    redoHistory.push(lastMove);
    currentPlayer=lastMove.player;
    updateTurnIndicator();
}

function redoMove(){
    if(redoHistory.length===0 || !gameActive) return;
    const move=redoHistory.pop();
    gameState[move.index]=move.player;
    const cell=document.querySelector(`[data-index='${move.index}']`);
    cell.textContent=move.player;
    cell.classList.add(move.player);
    moveHistory.push(move);
    currentPlayer=move.player==="X"?"O":"X";
    updateTurnIndicator();
}

// Timer
function startTimer(){
    if(gameMode==="timed") timeLeft=10;
    else timeLeft=0;
    timerText.textContent="⏱️ Time: "+timeLeft;
    clearInterval(timerInterval);
    timerInterval=setInterval(()=>{
        if(gameMode!=="timed") return;
        timeLeft--;
        timerText.textContent="⏱️ Time: "+timeLeft;
        if(timeLeft===0){
            currentPlayer=currentPlayer==="X"?"O":"X";
            resetTimer();
            updateTurnIndicator();
            if(vsAI && currentPlayer===aiSymbol && gameActive){
                setTimeout(aiMove,500);
            }
        }
    },1000);
}

function resetTimer(){clearInterval(timerInterval); startTimer();}

// Theme toggle
function toggleTheme(){document.body.classList.toggle("day"); document.body.classList.toggle("night");}

// Game mode selection
function setGameMode(mode){gameMode=mode; resetGame(); if(mode==="timed") alert("Timed Match: 10s per turn!"); if(mode==="score") alert(`Score Challenge: First to reach ${scoreTarget} wins!`);}

// Reset Match
function resetMatch(){xScore=0; oScore=0; drawScore=0; updateScore(); resetGame();}

// Start timer
startTimer();
function getRandomMove(){
    let emptyCells = gameState.map((v,i)=>v===""?i:null).filter(v=>v!==null);
    return emptyCells[Math.floor(Math.random()*emptyCells.length)];
}

// Simple "optimal" logic for Medium/Hard
function getOptimalMove(){
    // Try to win
    for(let condition of winConditions){
        const [a,b,c] = condition;
        const line = [gameState[a], gameState[b], gameState[c]];
        if(line.filter(v=>v===aiSymbol).length === 2 && line.includes("")) {
            return [a,b,c][line.indexOf("")];
        }
    }

    // Block player from winning
    for(let condition of winConditions){
        const [a,b,c] = condition;
        const line = [gameState[a], gameState[b], gameState[c]];
        if(line.filter(v=>v===playerSymbol).length === 2 && line.includes("")) {
            return [a,b,c][line.indexOf("")];
        }
    }

    // Take center if free
    if(gameState[4]==="") return 4;

    // Take random corner
    let corners = [0,2,6,8].filter(i=>gameState[i]==="");
    if(corners.length>0) return corners[Math.floor(Math.random()*corners.length)];

    // Take any random cell
    return getRandomMove();
}
