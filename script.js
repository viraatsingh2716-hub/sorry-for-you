let step = 0;

const pages = [

{
text:`Please don't do this 🥺
<br>
Give me one last chance to
<br>
fix everything...`,
gif:"cat2.gif"
},

{
text:`Naraz na hua kr 🥺
<br>
Pleaseeeee 😭`,
gif:"cat3.gif"
},

{
text:`Mera Phool Sa Balak 🌸🤍
<br>
I am truly sorry for everything... 🥺💔
<br>
My intention is not to hurt you... 🥺
<br>
I know I make mistakes, and I truly regret them... 😞🙏
<br>
You mean a lot to me...
more than I show sometimes ❤️
<br>
And I hate seeing you upset
because of me... 🥺💭`,
gif:"cat4.gif"
},

{
text:`Jab tum baat nhi karti... 💔
<br>
toh yaha dard hota h... ❤️‍🩹`,
gif:"cat5.gif"
},

{
text:`I'm not happy without you... 🥺
<br>
I miss you a lot 💖`,
gif:"cat6.gif"
},

{
text:"",
gif:"cat7.gif"
},

{
text:"",
gif:""
},

{
text:"",
gif:""
}

];
function nextStep(){

if(step >= pages.length){

document.body.innerHTML = `
<div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#ffd9e6;">
<h1>I Love You ❤️</h1>
</div>
`;
return;

}

// ---------- RESET ----------
document.getElementById("topText").style.display="none";
document.getElementById("bottomText").style.display="none";
document.getElementById("text").style.display="block";
document.getElementById("nickname").style.display="none";
document.getElementById("question").style.display="none";

document.getElementById("gif").style.display="block";
document.getElementById("promisePage").style.display="none";
document.querySelector(".buttons").style.display="block";

// ---------- PAGE CONTENT ----------

document.getElementById("text").innerHTML=pages[step].text;

if(pages[step].gif!=""){
document.getElementById("gif").src=pages[step].gif;
}else{
document.getElementById("gif").style.display="none";
}

// ---------- SPECIAL PAGE 3 ----------

if(step==2){
document.getElementById("nickname").style.display="block";
}

// ---------- AKELA PAGE ----------

if(step==5){

document.getElementById("gif").src="cat7.gif";

document.getElementById("text").style.display="none";

document.getElementById("topText").innerHTML="I am AKELA 😭";
document.getElementById("bottomText").innerHTML="without you... 💔";

document.getElementById("topText").style.display="block";
document.getElementById("bottomText").style.display="block";

}

// ---------- PROMISE PAGE ----------

if(step==6){

document.querySelector(".buttons").style.display="none";

document.getElementById("promisePage").style.display="block";

document.getElementById("gif").style.display="none";

document.getElementById("text").style.display="none";

const covers = document.querySelectorAll(".cover");

covers.forEach(cover=>{
    cover.style.display = "flex";
    cover.style.opacity = "1";
});
document.getElementById("promiseMoreBtn").style.display="none";

}

// ---------- BUTTON LOGIC ----------

// Page 1
if(step==0){

document.querySelector(".yes").style.display="inline-block";
document.getElementById("noBtn").style.display="inline-block";
document.getElementById("nextBtn").style.display="none";
document.getElementById("listenBtn").style.display="none";
document.getElementById("moreBtn").style.display="none";

}

// Page 2 & 3
else if(step==1 || step==2){

document.querySelector(".yes").style.display="none";
document.getElementById("noBtn").style.display="none";
document.getElementById("nextBtn").style.display="inline-block";
document.getElementById("listenBtn").style.display="none";
document.getElementById("moreBtn").style.display="none";

}

// Page 4,5,6
else if(step==3 || step==4 || step==5){

document.querySelector(".yes").style.display="none";
document.getElementById("noBtn").style.display="none";
document.getElementById("nextBtn").style.display="none";
document.getElementById("listenBtn").style.display="inline-block";
document.getElementById("moreBtn").style.display="none";

}

// Promise Page
else if(step==6){

document.querySelector(".yes").style.display="none";
document.getElementById("noBtn").style.display="none";
document.getElementById("nextBtn").style.display="none";
document.getElementById("listenBtn").style.display="none";
document.getElementById("moreBtn").style.display="none";

}

// Last Surprise
else if(step==7){

document.querySelector(".yes").style.display="none";
document.getElementById("noBtn").style.display="none";
document.getElementById("nextBtn").style.display="none";
document.getElementById("listenBtn").style.display="none";
document.getElementById("moreBtn").style.display="inline-block";

}

step++;

}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

noBtn.style.position="absolute";
noBtn.style.left=Math.random()*300+"px";
noBtn.style.top=Math.random()*500+"px";

});

function revealPromise(element){

    element.style.opacity = "0";

    setTimeout(()=>{

        element.style.display = "none";

        const hidden =
        document.querySelectorAll(".cover[style*='display: none']").length;

        if(hidden === 4){
            document.getElementById("promiseMoreBtn").style.display = "inline-block";
        }

    },300);

}
function showDateQuestion(){

    document.querySelector(".card").innerHTML = `

        <div class="dateBox">

            <div class="dateIcons">🤍 🌹 🤍</div>

            <h1 class="dateTitle">
                Date Pe <br> Chalein?
            </h1>

            
            <div class="buttons">
                <button class="yes" onclick="yesDate()">Haan ❤️</button>
                <button class="no" id="dateNo">Nahi 😭</button>
            </div>

        </div>

    `;

    const no=document.getElementById("dateNo");

    no.addEventListener("mouseover",()=>{

        no.style.position="absolute";
        no.style.left=Math.random()*350+"px";
        no.style.top=Math.random()*500+"px";

    });

    no.addEventListener("click",(e)=>{

    e.preventDefault();

    alert("Soch lo 🥺❤️");

});

}

function yesDate(){

    document.querySelector(".card").innerHTML = `

        <div class="dateBox">

            <div style="font-size:60px;">😘💖😘</div>

            <h1 class="loveTitle">
                Yaaayyyy!! ❤️
            </h1>

            <div class="loveText">
                I Love You So Much
            </div>

            <div style="font-size:50px;">😘💋😘</div>

            <div class="loveName">
                🌸 Mera Phool Sa Balak 🌸
            </div>

        </div>

    `;

}

function noDate(){
    alert("Soch lo 🥺❤️");
}