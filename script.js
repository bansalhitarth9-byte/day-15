let butterflies = 0;

const memories = [

"🥹 Bachaa... tumhari smile sabse pyari hai. 💜",

"🌸 Tum haste ho to sab kuch aur beautiful lagta hai.",

"🦋 Tum meri favourite memory ho. 🤍",

"🌈 Tumhare saath har din special lagta hai.",

"💖 Tum deserve karte ho duniya ki saari khushiyan."

];

function startGarden(){

document.querySelector(".card").innerHTML=`

<h2>🦋 Butterflies Catch Karo</h2>

<p>

Bachaa... 🤭

5 butterflies pakdo...

Har butterfly ek cute surprise kholegi.

</p>

<div id="gardenGame"></div>

<p id="score">🦋 0 / 5</p>

`;

createButterflies();

}

function createButterflies(){

const game=document.getElementById("gardenGame");

for(let i=0;i<5;i++){

const b=document.createElement("div");

b.className="butterfly";

b.innerHTML="🦋";

b.style.left=Math.random()*250+"px";
b.style.top=Math.random()*180+"px";

b.onclick=function(){

alert(memories[butterflies]);

b.style.visibility="hidden";

butterflies++;

document.getElementById("score").innerHTML="🦋 "+butterflies+" / 5";

if(butterflies===5){

setTimeout(showGardenEnding,800);

}

};

game.appendChild(b);

}

}

function showGardenEnding(){

document.querySelector(".card").innerHTML=`

<h1>🌸 Yayyy Bachaa!!</h1>

<p>

Tumne saari butterflies dhoondh li. 🥹💜

Ab Magic Garden tumhare liye

ek special surprise kholne wala hai...

🌈✨

</p>

<button onclick="showBirthdayGarden()">

💖 Open Surprise

</button>

`;

}

function showBirthdayGarden(){
  
rainbowMagic();

document.querySelector(".card").innerHTML=`

<h1>🎂 Happy Birthday Bachaa 💜</h1>

<p>

Har butterfly ek wish lekar aayi thi...

Aur sabki ek hi dua hai...

Tum hamesha haste raho. 🥹🌸

</p>

<button onclick="location.reload()">

🦋 Visit Garden Again

</button>

`;

}
// =========================
// DAY 15 PART 4
// Magic Garden Effects
// =========================

// 🌸 Falling Petals

setInterval(()=>{

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"vw";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},6000);

},500);


// 🦋 Flying Butterflies

setInterval(()=>{

const fly=document.createElement("div");

fly.className="flyButterfly";

fly.innerHTML="🦋";

fly.style.top=Math.random()*80+"vh";

document.body.appendChild(fly);

setTimeout(()=>{

fly.remove();

},8000);

},2500);


// 🌈 Rainbow Celebration

function rainbowMagic(){

const rainbow=document.createElement("div");

rainbow.className="rainbow";

document.body.appendChild(rainbow);

setTimeout(()=>{

rainbow.remove();

},5000);

}
// =========================
// DAY 15 GRAND FINALE
// =========================

function gardenEnding(){

document.querySelector(".card").innerHTML=`

<h1>🦋🌸</h1>

<h2>For My Sweet Bachaa 💜</h2>

<p>

Bachaa... 🥹❤️

Aaj is garden ki har butterfly...

Har flower...

Har rainbow...

Sirf ek hi baat kehna chahta hai...

💜

Thank you...

Meri life me aane ke liye.

Meri smile ki wajah banne ke liye.

Aur itne special hone ke liye.

🌸

Happy Birthday Bachaa...

May God always protect your smile,

your dreams,

and your beautiful heart.

🦋✨🌈

</p>

<div class="birthdaySky">

🦋 🦋 🦋

<h2>HAPPY BIRTHDAY BACHAA</h2>

🦋 🦋 🦋

</div>

<button onclick="location.reload()">

🌸 one last surprise🌷

</button>

`;

}