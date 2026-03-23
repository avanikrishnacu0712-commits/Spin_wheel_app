let items=[];

let canvas=document.getElementById("wheel");
let ctx=canvas.getContext("2d");

let startAngle=0;
let spinning=false;

let colors=[
"#ff595e","#ffca3a","#8ac926","#1982c4",
"#6a4c93","#ff924c","#00b4d8","#f72585"
];

let spinSound=new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");

function addItem(){

let input=document.getElementById("itemInput");

if(input.value.trim()!=""){

items.push(input.value);
input.value="";
drawWheel();

}

}

function resetWheel(){

items=[];
document.getElementById("result").innerText="";
document.getElementById("celebration").classList.add("hidden");
drawWheel();

}

function drawWheel(){

ctx.clearRect(0,0,350,350);

if(items.length===0) return;

let arc=2*Math.PI/items.length;

for(let i=0;i<items.length;i++){

let angle=startAngle+i*arc;

ctx.beginPath();
ctx.fillStyle=colors[i%colors.length];

ctx.moveTo(175,175);
ctx.arc(175,175,175,angle,angle+arc);
ctx.fill();

ctx.save();

ctx.translate(175,175);
ctx.rotate(angle+arc/2);

ctx.fillStyle="black";
ctx.font="16px Arial";
ctx.fillText(items[i],70,5);

ctx.restore();

}

}

function spinWheel(){

if(items.length===0){

document.getElementById("result").innerText="No items left!";
return;

}

if(spinning) return;

spinning=true;

spinSound.loop=true;
spinSound.play();

let spinTime=Math.random()*3000+3000;
let spinSpeed=Math.random()*20+20;

let start=Date.now();

function rotate(){

let now=Date.now();
let elapsed=now-start;

startAngle+=spinSpeed*Math.PI/180;

drawWheel();

if(elapsed<spinTime){

requestAnimationFrame(rotate);

}else{

spinSound.pause();
spinSound.currentTime=0;

let arc=2*Math.PI/items.length;

let index=Math.floor((2*Math.PI-startAngle%(2*Math.PI))/arc);

let winner=items[index];

document.getElementById("result").innerText=
"Selected: "+winner+" — No excuses now!";

document.getElementById("celebration").classList.remove("hidden");

items.splice(index,1);

spinning=false;

drawWheel();

}

}

rotate();

}

drawWheel();