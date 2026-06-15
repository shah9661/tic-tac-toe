let boxes=document.querySelectorAll('.box');
let msg=document.querySelector("#msg");
let mesgcontainer=document.querySelector('.msg-container');
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector('#new-btn');

let turn0=true;
let count=0;
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame=()=>{
    turn0=true;
    count=0;
    enableBoxes();
    mesgcontainer.classList.add("hide");
    }

const enableBoxes=()=>{
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const disablebox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
newgamebtn.addEventListener('click',resetGame);
resetbtn.addEventListener('click',resetGame);
boxes.forEach((box)=>{
    box.addEventListener('click',()=>{
        if(turn0){
            box.innerText='O';
            turn0=false;
        }
        else{
            box.innerText='X';
            turn0=true;
        }
        box.disabled=true;

        count++;
        let iswinner=checkWin();
        if(count ==9 && !iswinner){
            checkDraw();
        }

})})
const checkDraw=()=>{
        msg.innerText="Match Draw";
        mesgcontainer.classList.remove("hide");
        disablebox();
    }

const showWinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    mesgcontainer.classList.remove("hide")
    disablebox();
    
}
const checkWin=()=>{
    for(let pattern of winPatterns){
        let post1val=boxes[pattern[0]].innerText;
        let post2val=boxes[pattern[1]].innerText;
        let post3val=boxes[pattern[2]].innerText;
        if(post1val !="" && post2val !="" && post3val !=""){
            if(post1val ==post2val && post1val==post3val){
                showWinner(post1val);
                return true;
            }
        }
    }
}

