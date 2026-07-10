const noBtn=document.getElementById("noBtn");

function nextPage(){

let name=document.getElementById("name").value;

if(name==""){
alert("Enter your name.");
return;
}

document.getElementById("page1").classList.add("hidden");

document.getElementById("page2").classList.remove("hidden");

document.getElementById("text").innerHTML="Kilala ko crush mo, <br><b>"+name+"</b> 😏";

}

function question(){

document.getElementById("page2").classList.add("hidden");

document.getElementById("page3").classList.remove("hidden");

}

function yes(){

document.body.innerHTML="<h1 style='color:white;font-size:45px;text-align:center;'>❤️ YIEEE!! ❤️<br>thank you! 🥰</h1>";

}

noBtn.addEventListener("mouseover",()=>{

let x=Math.random()*300-150;

let y=Math.random()*200-100;

noBtn.style.transform=`translate(${x}px,${y}px)`;

});

setInterval(()=>{

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(Math.random()*20+20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},5000);

},300);
