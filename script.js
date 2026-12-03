const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-end');
const restartButton = document.querySelector('.btn-restart');
const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector('#time');

const blockHeight = 30;
const blockWidth = 30;

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = '00-00';

highScoreElement.innerText = highScore;
const col = Math.floor(board.clientWidth / blockWidth);
const row = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timeintervalId = null;

let food = {x: Math.floor(Math.random() * row) , y: Math.floor(Math.random() * col)};

// for(let i = 0; i < row * col ; i++){
//     const block = document.createElement("div");
//     block.classList.add("block");
//     board.appendChild(block);
// }
const blocks = [];
let snakes = [
    {x: 1 , y: 3} 
];

let direction = 'right';

for(let rows = 0; rows < row; rows++){
    for(let cols = 0; cols < col; cols++){
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[ `${rows}-${cols}`] = block;
    }
}

function render(){

    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction === "left"){
        head = {x: snakes[0].x , y: snakes[0].y - 1};
    }

    if(direction === "right"){
        head = {x: snakes[0].x , y: snakes[0].y + 1};
    }

    
    if(direction === "down"){
        head = {x: snakes[0].x + 1, y: snakes[0].y };
    }

    if(direction === "up"){
        head = {x: snakes[0].x - 1, y: snakes[0].y };
    }

    //wall collision logic
    if(head.x < 0 || head.x >= row || head.y < 0 || head.y >= col){
        clearInterval(intervalId);

        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        return;
    }
    
    //food consuming logic
    if(head.x == food.x && head.y == food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = {x: Math.floor(Math.random() * row) , y: Math.floor(Math.random() * col)};
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        snakes.unshift(head);

        score = score + 10;
        scoreElement.innerText = score;

        if(score > highScore){
            highScore = score;
            localStorage.setItem("highScore" , highScore.toString());
        }
    }

    snakes.forEach((block) => {
      blocks[`${block.x}-${block.y}`].classList.remove("fill");

    })

    snakes.unshift(head);
    snakes.pop();

    snakes.forEach(block => {
      blocks[`${block.x}-${block.y}`].classList.add("fill");
    })
}

function restart(){
     blocks[`${food.x}-${food.y}`].classList.remove("food");

    snakes.forEach((block) => {
      blocks[`${block.x}-${block.y}`].classList.remove("fill");

    })

    score = 0;
    time = '00-00';

    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

    modal.style.display = "none";
    direction = "down";
    snakes = [
    {x: 1 , y: 3} ];
    food = {x: Math.floor(Math.random() * row) , y: Math.floor(Math.random() * col)};
    intervalId = setInterval(() => {
    render();
} , 300);
}

// intervalId = setInterval(() => {
//    render();
// } , 300);

startButton.addEventListener("click" , () => {
    modal.style.display = "none";
intervalId = setInterval(() => {
render();
} , 300);
timeintervalId = setInterval(()=>{
    let[min , sec] = time.split("-").map(Number);

    if(sec == 59){
        min += 1;
        sec = 0;
    }else{
        sec+=1;
    }

    time = `${min}-${sec}`;
    timeElement.innerText = time;
} , 1000);

})

restartButton.addEventListener("click" , restart);

addEventListener("keydown" , (e) => {
    if(e.key == "ArrowUp"){
        direction = "up";
    }else if(e.key == "ArrowDown"){
        direction = "down";
    }else if(e.key == "ArrowLeft"){
        direction = "left";
    }else if(e.key == "ArrowRight"){
        direction = "right";
    }
})

