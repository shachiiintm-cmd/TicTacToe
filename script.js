let board=["","","","","","","","",""];
let currentPlayer="X";
let gameOver=false;

function play(index){
    if(board[index]=="" && !gameOver){
        board[index]=currentPlayer;
        document.getElementsByClassName("cell")[index].innerText=currentPlayer;

        if(checkWinner()){
            document.getElementById("winnerText").innerText=
            "?? Player "+currentPlayer+" Wins!";
            document.getElementById("winnerBox").style.display="flex";
            gameOver=true;
        }
        else if(!board.includes("")){
            document.getElementById("winnerText").innerText="?? It's a Draw!";
            document.getElementById("winnerBox").style.display="flex";
            gameOver=true;
        }
        else{
            currentPlayer=currentPlayer=="X"?"O":"X";
            document.getElementById("status").innerText=
            "Player "+currentPlayer+"'s Turn";
        }
    }
}

function checkWinner(){
    let win=[
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for(let w of win){
        let[a,b,c]=w;
        if(board[a] && board[a]==board[b] && board[a]==board[c])
            return true;
    }
    return false;
}

function resetGame(){
    board=["","","","","","","","",""];
    gameOver=false;
    currentPlayer="X";
    document.getElementById("status").innerText="Player X's Turn";
    let cells=document.getElementsByClassName("cell");
    for(let c of cells){ c.innerText=""; }
}

function newGame(){
    resetGame();
    document.getElementById("winnerBox").style.display="none";
}
