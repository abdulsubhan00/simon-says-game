let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","purple","green"];
let hs=-1;
let start=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(start==false){
        start=true;
        console.log("game satrted");
        leveUp();
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function (){
        btn.classList.remove("flash");
    },500);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function (){
        btn.classList.remove("userflash");
    },500);
}
function leveUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let rn=Math.floor(Math.random()*4);
    let rc=btns[rn];
    gameSeq.push(rc);
    console.log(gameSeq);
    let rb=document.querySelector(`.${rc}`);
    gameFlash(rb);
}
function btnpress(){
    let btn=this;
    userFlash(btn);
    let uc=btn.getAttribute("id");
    console.log(uc);
    userSeq.push(uc);
    checkAns(userSeq.length-1);
}
function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(leveUp,1000);
        }
    }else{
        if(hs==-1)hs=level-1;
        h2.innerHTML=`Game Over!!<br>Your Score &colon; <u>${level-1}</u>&nbsp;&VerticalSeparator;&nbsp;High Score &colon; <u>${hs}</u><br>Press any key to start`;
        reset();
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function (){
            document.querySelector("body").style.backgroundColor="white"
        },250);
    }
}
function reset(){
    start=false;
    userSeq=[];
    gameSeq=[];
    if(level-1 >hs){
        hs=level;
    }
    level=0;
}
let allbtns=document.querySelectorAll(".box");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}
