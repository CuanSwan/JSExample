const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");


let playerX = 50;
let playerY = canvas.height / 2;
const playerWidth = 20;
const playerHeight = 20;
const playerSpeed = 5;

let obstacleX = canvas.width;
let obstacleY = canvas.height / 2;
const obstacleWidth = 20;
const obstacleHeight = 20;
const obstacleSpeed = 20;



function drawPlayer(){
  ctx.clearRect(0,0, canvas.width, canvas.height)
  ctx.fillRect(playerX,playerY,playerWidth,playerHeight);
};

buttons = document.getElementsByClassName("directionalButtons")

for (let i = 0; i<buttons.length; i++){
  buttons[i].addEventListener("click", (e) =>{
    console.log(e.target.name)
    movePlayer(e.target.name)
  })
}

function movePlayer(direction){

    if (direction === "left"){
      playerX = playerX - playerSpeed
    }else if (direction === "right"){
      playerX = playerX + playerSpeed
    }else if(direction === "up"){
      playerY = playerY - playerSpeed
    }else if(direction === "down"){
      playerY = playerY + playerSpeed
    }
    drawPlayer()
}


drawPlayer();
