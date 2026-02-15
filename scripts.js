let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#resetBtn");
let newBtn=document.querySelector("#newBtn");
let msgContainer=document.querySelector(".msgContainer");
let msg=document.querySelector("#msgWinner");


turn1=true;

let winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [3,4,5],
    [2,4,6],
    [6,7,8],
    [2,5,8],
];

let  count = 0;


const markbox=(box)=>{
    // const box=boxEvt.target; // browser check where clicked using dom target properties.
    if(turn1){
    box.innerText="X";
    box.style.color="red";
    box.style.backgroundColor="#f8c6c6";
    turn1=false;
} else{
    box.innerText="O";
    box.style.color="green";
    box.style.backgroundColor="#00ff77";
    turn1=true;
    }
    box.disabled=true;
    checkwin();
    count++;
    console.log(count);

};



boxes.forEach((box)=>{
    box.addEventListener("click",()=>markbox(box))
})

const checkwin=()=>{
    if (count>=8){
        msg.innerText="Match Draw"
        msgContainer.classList.remove("hide");
    }
    for(pattern of winPattern){
        let posval1=boxes[pattern[0]].innerText;
        let posval2=boxes[pattern[1]].innerText;
        let posval3=boxes[pattern[2]].innerText;
        if (posval1 !="" && posval2 != "" && posval3 != ""){
            if(posval1===posval2 && posval2===posval3){
                console.log(`Winner ${posval1}`);
                showWinner(posval1);
            }
        }
    }
};

let showWinner=(winner)=>{
    disableBoxes();
    msg.innerText=`Congratulation Winner is ${winner}`;
    msgContainer.classList.remove("hide");
}

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enableBoxes=()=>{
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
        box.style.color="";
        box.style.backgroundColor="";
    }
}
const resetGame= ()=>{
    turn1=true;
    count=0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

resetBtn.addEventListener("click",resetGame);
newBtn.addEventListener("click",resetGame);