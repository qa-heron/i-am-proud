const envelope = document.getElementById("envelope");
const seal = document.getElementById("seal");
const letter = document.getElementById("letter");
const music = document.getElementById("music");

function createTulips(){

const container = document.getElementById("tulips");

for(let i=0;i<30;i++){

const tulip = document.createElement("div");
tulip.className = "tulip";
tulip.innerHTML = "🌷";

tulip.style.left = Math.random()*100 + "vw";
tulip.style.animationDuration = (4 + Math.random()*4) + "s";

container.appendChild(tulip);

setTimeout(()=>{
tulip.remove();
},8000);

}

}

seal.addEventListener("click", () => {

envelope.classList.add("open");

setTimeout(() => {
letter.classList.add("show");
createTulips();
},700);

music.volume = 0;
music.play();

let fade = setInterval(() => {
if (music.volume < 0.9) {
music.volume += 0.05;
} else {
clearInterval(fade);
}
},200);

});
