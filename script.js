// ===== PERSONALIZE HERE =====
const SECRET_PIN = "2808"; // Change this to her birthday, e.g. "2508"

const memories = [
  {img:"photos/photo1.jpg", text:"A beautiful memory ✨"},
  {img:"photos/photo2.jpg", text:"One of those moments I'll always remember 💗"},
  {img:"photos/photo3.jpg", text:"Smiles, madness & good memories 🫶"},
  {img:"photos/photo4.jpg", text:"More memories waiting to be made 🌷"}
];

const wishes = [
  "You make ordinary moments feel special. ✨",
  "I hope you always have a reason to smile. 💗",
  "May this year bring you everything your heart wishes for. 🌸",
  "Thank you for being such an amazing friend. 🫶",
  "Never stop being the wonderful person you are. 🌷",
  "Here's to many more crazy memories together! 🎉"
];

let pin="", memoryIndex=0, popped=0, musicPlaying=false;

function show(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0,0);
}

function openGift(){
  startMusic();
  show("pinScreen");
}

function key(n){
  if(pin.length>=4)return;
  pin += n;
  updatePin();
  if(pin.length===4){
    setTimeout(()=>{
      if(pin===SECRET_PIN) show("messageScreen");
      else {
        alert("Oops! Wrong code 💗 Try again.");
        pin=""; updatePin();
      }
    },220);
  }
}

function backspace(){
  pin=pin.slice(0,-1); updatePin();
}

function updatePin(){
  document.getElementById("pinDots").textContent =
    [...Array(4)].map((_,i)=>i<pin.length?"●":"○").join(" ");
}

function loadMemories(){
  const img=document.getElementById("memoryImage");
  const cap=document.getElementById("memoryCaption");
  img.src=memories[memoryIndex].img;
  cap.textContent=memories[memoryIndex].text;
  document.getElementById("memoryDots").innerHTML=memories.map((_,i)=>
    `<span class="dot ${i===memoryIndex?"on":""}"></span>`).join("");
}

function nextMemory(){
  memoryIndex++;
  if(memoryIndex<memories.length){ loadMemories(); }
  else { setupBalloons(); show("wishScreen"); }
}

function setupBalloons(){
  const box=document.getElementById("balloons");
  box.innerHTML="";
  popped=0;
  wishes.forEach((_,i)=>{
    const b=document.createElement("button");
    b.className="balloon";
    b.style.animationDelay=(i*.12)+"s";
    b.onclick=()=>popBalloon(b,i);
    box.appendChild(b);
  });
  document.getElementById("wishNext").classList.add("hidden");
  document.getElementById("wishBox").textContent="Tap a balloon ✨";
}

function popBalloon(b,i){
  if(b.classList.contains("popped"))return;
  b.classList.add("popped");
  popped++;
  document.getElementById("wishBox").textContent=wishes[i];
  if(popped===wishes.length){
    document.getElementById("wishNext").classList.remove("hidden");
  }
}

function replay(){
  pin=""; memoryIndex=0; loadMemories(); show("giftScreen");
}

function startMusic(){
  const m=document.getElementById("music");
  m.play().then(()=>{musicPlaying=true}).catch(()=>{});
}
function toggleMusic(){
  const m=document.getElementById("music");
  if(musicPlaying){m.pause();musicPlaying=false}
  else {m.play();musicPlaying=true}
}

// Floating hearts
for(let i=0;i<28;i++){
  const h=document.createElement("div");
  h.className="heart";
  h.textContent=["♥","♡","✦","✨"][Math.floor(Math.random()*4)];
  h.style.left=Math.random()*100+"%";
  h.style.animationDelay=(Math.random()*7)+"s";
  h.style.animationDuration=(5+Math.random()*6)+"s";
  document.getElementById("hearts").appendChild(h);
}

loadMemories();
