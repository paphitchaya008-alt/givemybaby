const introBox = document.getElementById("introBox");
const startBtn = document.getElementById("startBtn");
const questionBox = document.getElementById("questionBox");
const answersBox = document.getElementById("answersBox");
const scoreBox = document.getElementById("scoreBox");
const restartContainer = document.getElementById("restartContainer");
const giftBox = document.getElementById("giftBox");
const canvas = document.getElementById("pixelCanvas");
const ctx = canvas.getContext("2d");

const questions = [
  { q:"คุณรู้มั้ยว่าผมคิดถึงคุณแค่ไหน?", a:["แค่เท่านี้","คิดถึงหรอก","คิดถึงม้ากกก"], correct:2 },
  { q:"ผมอยู่กับคุณมานานแค่ไหน?", a:["10 เดือน","11 เดือน","12 เดือน"], correct:1 },
  { q:"สีโปรดของผมคือ?", a:["ขาว","น้ำเงิน","ดำ"], correct:2 },
  { q:"ถ้าเราไปเที่ยว คุณว่าผมอยากพาไปที่ไหน?", a:["น้ำตก","ทะเล","สวนสาธารณะ"], correct:2 },
  { q:"คุณว่าผมรักใคร?", a:["คุณ","กิ๊ก","เกิ้ก"], correct:0 },
  { q:"ผมอยากเลี้ยงอะไรกับคุณ?", a:["หมู","หมา","ไก่"], correct:0 },
  { q:"คุณว่าตอนนี้ผมรู้สึกอะไร?", a:["หิว","หิวจัง","หิวน่ะ"], correct:1 },
  { q:"เพลงโปรดของผมคือ?", a:["เวลาเธอยื้ม","ใจรัก","แค่บอกว่ารักเธอ"], correct:2 },
  { q:"ผมชอบดูหนังแนวไหน?", a:["โรแมนติก","สยองขวัญ","แอคชั่น"], correct:1 },
  { q:"ผมชอบกินน้ำอะไรที่สุด?", a:["อิชิตัน","เป๊ปซี่","น้ำเปล่า"], correct:1 }
];

const gifts = ["📦","📦","📦","📦","📦"];
const giftHints = {1:"คำใบ้: 1",2:"คำใบ้: 2",3:"คำใบ้: 3",4:"คำใบ้: 4",5:"คำใบ้: 5"};

let currentQ = 0;
let score = 0;

function shuffle(array){for(let i=array.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[array[i],array[j]]=[array[j],array[i]];} return array;}

// เริ่มเกม
startBtn.onclick = startBtn.ontouchstart = () => {
  introBox.style.display = "none";
  document.getElementById("gameContainer").style.display = "block";
  showQuestion();
};

// แสดงคำถาม
function showQuestion(){
  const q = questions[currentQ];
  questionBox.textContent = q.q;
  answersBox.innerHTML = "";
  q.a.forEach((ans,index)=>{
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.onclick = btn.ontouchstart = () => checkAnswer(index);
    answersBox.appendChild(btn);
  });
}

// ตรวจคำตอบ
function checkAnswer(choice){
  if(choice === questions[currentQ].correct) score++;
  Array.from(answersBox.children).forEach(b=>b.disabled=true);
  setTimeout(()=>{
    currentQ++;
    if(currentQ < questions.length) showQuestion();
    else endGame();
  },500);
}

// จบเกม
function endGame(){
  questionBox.textContent = "จบเกมแล้ว!";
  answersBox.innerHTML = "";
  scoreBox.textContent = `คุณได้คะแนน ${score}/${questions.length}`;

  let giftCount = gifts.length;
  if(score < questions.length){
    giftCount -= (questions.length - score);
    if(giftCount < 1) giftCount = 1;
  }

  showGifts(giftCount);

  restartContainer.innerHTML = "";
  const restartBtn = document.createElement("button");
  restartBtn.textContent = "เล่นอีกครั้ง";
  restartBtn.onclick = restartBtn.ontouchstart = resetGame;
  restartContainer.appendChild(restartBtn);
}

// แสดงของขวัญ
function showGifts(giftCount){
  giftBox.style.display="block";
  giftBox.innerHTML = `<p>เลือกกล่องของขวัญ 1-${giftCount}</p>`;

  const nums = [];
  for(let i=1;i<=giftCount;i++) nums.push(i);
  shuffle(nums);

  nums.forEach(n=>{
    const btn = document.createElement("button");
    btn.innerHTML = gifts[n-1];
    btn.onclick = btn.ontouchstart = () => chooseGift(n);
    giftBox.appendChild(btn);
  });
}

// เลือกของขวัญ
function chooseGift(n){
  giftBox.innerHTML = `<p>คุณเลือกกล่องหมายเลข ${n} 📦</p>`;
  setTimeout(()=>{
    giftBox.innerHTML += `<p>${giftHints[n]}</p>`;
    deliveryAnimation(()=>{});
  },500);
}

// Animation รถส่งของ
function deliveryAnimation(callback){
  let x=-80;
  const y = canvas.height/2 - 20;
  const interval = setInterval(()=>{
    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="#555";
    ctx.fillRect(x,y,60,30);
    ctx.fillStyle="#333";
    ctx.fillRect(x+5,y+5,15,15);
    ctx.fillRect(x+40,y+5,15,15);

    ctx.fillStyle="#222";
    ctx.font="16px monospace";
    ctx.textAlign="center";
    ctx.fillText("แคปหน้าจอกล่องที่เลือกให้ผมในแชทนะครับ", canvas.width/2, 30);

    x+=4;
    if(x>canvas.width){
      clearInterval(interval);
      if(callback) callback();
    }
  },16);
}

function resetGame(){
  // รีเซ็ตตัวแปรเกม
  currentQ = 0;
  score = 0;

  // ซ่อนเกมและของขวัญ
  document.getElementById("gameContainer").style.display = "none";
  giftBox.style.display = "none";
  giftBox.innerHTML = "";
  scoreBox.textContent = "";
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // เคลียร์ปุ่มเล่นอีกครั้ง
  const restartContainer = document.getElementById("restartContainer");
  restartContainer.innerHTML = "";

  // แสดงหน้าแรก
  introBox.style.display = "flex";
}

