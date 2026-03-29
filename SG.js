console.log("JS file connected");

let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;

let btns = document.querySelectorAll(".btn");
let btn = ["yellow", "pink", "green", "blue"];
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("Game is Started");
    started = true;

    levelUp();
  }
});

function checkAns(idx){
   
    if(userSeq[idx] === gameSeq[idx]) {
        if(userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
        // h2.innerText =`level ${level = level+1}`;
    }else{
           h2.innerHTML = `Game Over! <b> Your Score was ${level} </b> <br> Press any key to start again!`;
           document.querySelector("body").style.backgroundColor = "red";
           setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
           }, 1000);
           reset();
    }
}

function btnPress(){
let btn = this;
// console.log(this);
userFlash(btn);

let userColor = btn.getAttribute("id");
userSeq.push(userColor);
// console.log(userSeq);

checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(let btn of allbtns){
  btn.addEventListener("click", btnPress);
}

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash")
    }, 250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash")
    }, 250);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btn[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    btnFlash(randBtn); 
    gameSeq.push(randColor);
    console.log(gameSeq);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq =[];
    level = 0;
}

// same variable can be used in different function as local scope, but same variable cannot be used for different prpose ie array and loop we should use const or let.