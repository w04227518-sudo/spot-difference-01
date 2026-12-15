// Twin Tales III — 24 chapters, story guides, trophies, challenge modes.
import { LEVELS, ACHIEVEMENTS, buildField, buildDifferences } from "./scenes.js";
import { drawPicture } from "./draw.js";
import { sfx, setMuted, isMuted } from "./audio.js";
const $=(id)=>document.getElementById(id);
const left=$("left"),right=$("right"),lctx=left.getContext("2d"),rctx=right.getContext("2d");
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}};
const state={screen:"menu",mode:"campaign",levelIndex:0,seed:1,field:null,diffs:[],found:0,
  score:0,streak:0,bestStreak:0,misses:0,clicks:0,hints:3,hintsUsed:0,timeLeft:0,paused:false,
  hintPulse:null,marks:[],endlessRound:0,log:[],guide:"🦊",startedAt:0,
  stars:load("twin-tales3-stars",load("twin-tales-stars",{})),
  trophies:load("twin-tales3-trophies",{}),
  stats:load("twin-tales3-stats",{found:0,wins:0,endless:0,best:0})};
const MODES={campaign:{label:"Story",time:1,hints:3,penalty:5,mult:1},
  daily:{label:"Daily",time:1,hints:3,penalty:5,mult:1},
  endless:{label:"Endless",time:1,hints:3,penalty:5,mult:1},
  blitz:{label:"⚡ Blitz",time:0,hints:2,penalty:3,mult:2,fixed:60},
  zen:{label:"🍃 Zen",time:0,hints:9,penalty:0,mult:1,fixed:0},
  hardcore:{label:"💀 Hardcore",time:0.8,hints:1,penalty:10,mult:3}};
const level=()=>LEVELS[state.levelIndex%LEVELS.length];
const remaining=()=>state.diffs.length-state.found;
function save(){localStorage.setItem("twin-tales3-stars",JSON.stringify(state.stars));
  localStorage.setItem("twin-tales3-trophies",JSON.stringify(state.trophies));
  localStorage.setItem("twin-tales3-stats",JSON.stringify(state.stats));}
function startLevel(index,mode,seed){
  Object.assign(state,{mode,levelIndex:index,seed,found:0,score:0,streak:0,bestStreak:0,
    misses:0,clicks:0,hintsUsed:0,paused:false,hintPulse:null,marks:[],screen:"play",startedAt:Date.now()});
  const lv=level(),m=MODES[mode];
  state.field=buildField(index%LEVELS.length,seed);
  state.diffs=buildDifferences(lv,state.field,seed);
  state.hints=m.hints;
  state.timeLeft=m.fixed!==undefined?m.fixed:Math.round(lv.time*m.time)+(mode==="endless"?Math.max(0,40-state.endlessRound*5):0);
  state.guide=index%2?"🦉":"🦊";
  state.log=[`${lv.name} — find ${lv.diffs} differences.`];
  renderChrome();
}
function dailySeed(){const d=new Date();return d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();}
const fmt=(s)=>{s=Math.max(0,Math.ceil(s));return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;};
function story(html,tip){$("storyText").innerHTML=html;if(tip!==undefined)$("tipText").textContent=tip;$("guideFace").textContent=state.guide;}
function renderChrome(){
  const lv=level(),m=MODES[state.mode];
  $("levelName").textContent=state.mode==="daily"?`Daily Picture · ${lv.name}`
    :state.mode==="endless"?`Endless Trail · Round ${state.endlessRound+1} · ${lv.name}`
    :`${lv.place} — ${lv.name}`;
  $("remaining").textContent=`${remaining()} to find`;
  $("foundCount").textContent=`${state.found} / ${state.diffs.length} found`;
  $("score").textContent=`Score ${state.score}`;
  $("streak").textContent=state.streak>1?`Streak ×${state.streak}`:"Streak —";
  $("accuracy").textContent=state.clicks?`Accuracy ${Math.round(state.found/state.clicks*100)}%`:"Accuracy —";
  $("modePill").textContent=m.label;
  $("hints").textContent=`Hint (${state.hints})`;
  $("timer").textContent=state.mode==="zen"?"∞ Zen":fmt(state.timeLeft);
  $("timer").classList.toggle("danger",state.mode!=="zen"&&state.timeLeft<=20&&state.screen==="play");
  $("progressFill").style.width=`${state.diffs.length?state.found/state.diffs.length*100:0}%`;
  $("log").innerHTML=state.log.slice(-5).map(l=>`<div>${l}</div>`).join("");
  $("menu").style.display=state.screen==="menu"?"flex":"none";
  $("overlay").style.display=(state.screen==="win"||state.screen==="lose")?"flex":"none";
  if(state.screen==="play"&&state.found===0)story(`<b>${state.guide==="🦊"?"Pip":"Oona"}:</b> ${lv.story}`,`Tip: ${lv.tip}`);
  buildLevelGrid();
}
function buildLevelGrid(){
  const grid=$("levelGrid");
  if(grid.childElementCount!==LEVELS.length){
    grid.innerHTML="";
    LEVELS.forEach((lv,i)=>{
      const b=document.createElement("button");b.className="level-card";
      b.innerHTML=`<span class="num">${i<12?"BOOK I":i<18?"BOOK II":"BOOK III"} · ${i+1}</span><span class="lname">${lv.name}</span><span class="lmeta">${lv.diffs} diffs · ${fmt(lv.time)}</span><span class="stars"></span>`;
      b.onclick=()=>{sfx.click();startLevel(i,"campaign",1000+i*37);};
      grid.appendChild(b);
    });
  }
  [...grid.children].forEach((b,i)=>b.querySelector(".stars").textContent=
    "★".repeat(state.stars[i]||0)+"☆".repeat(3-(state.stars[i]||0)));
}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3200);}
function award(id){
  if(state.trophies[id])return;state.trophies[id]=Date.now();save();
  const a=ACHIEVEMENTS.find(x=>x.id===id);if(a){toast(`🏆 Trophy unlocked: ${a.icon} ${a.name}`);sfx.trophy();}
}
function checkTrophies(won){
  if(state.stats.found>=1)award("first");
  if(state.bestStreak>=5)award("streak5");
  if(state.bestStreak>=10)award("streak10");
  const done=Object.keys(state.stars).filter(k=>state.stars[k]>0).length;
  if(LEVELS.slice(0,12).every((_,i)=>state.stars[i]>0))award("book1");
  if(LEVELS.slice(12,18).every((_,j)=>state.stars[12+j]>0))award("book2");
  if(done>=24)award("book3");
  const starTotal=Object.values(state.stars).reduce((a,b)=>a+b,0);
  if(starTotal>=36)award("stars36");
  if(starTotal>=60)award("stars60");
  if(state.stats.found>=100)award("found100");
  if(!won)return;
  if(state.misses===0)award("sharp");
  if(state.mode!=="zen"&&state.timeLeft>=60)award("swift");
  if(state.hintsUsed===0&&state.mode!=="zen")award("nohint");
  if(state.mode==="daily")award("daily");
  if(state.mode==="blitz")award("blitz");
  if(state.stats.endless>=5)award("endless5");
  if(state.stats.endless>=10)award("endless10");
  if(state.mode==="hardcore")award("hardcore");
}
function onClick(ev,canvas){
  if(state.screen!=="play"||state.paused)return;
  const rect=canvas.getBoundingClientRect();
  const x=(ev.clientX-rect.left)/rect.width,y=(ev.clientY-rect.top)/rect.height;
  state.clicks++;
  const hit=state.diffs.find(d=>!d.found&&Math.hypot(d.x-x,(d.y-y)*560/640)<d.r*1.25);
  if(hit){
    hit.found=true;state.found++;state.streak++;state.bestStreak=Math.max(state.bestStreak,state.streak);
    state.stats.found++;
    const pts=Math.round((100+(state.streak-1)*25)*MODES[state.mode].mult);
    state.score+=pts;state.marks.push(hit);state.hintPulse=null;
    state.log.push(`✓ ${hit.label} (+${pts})`);
    sfx.found(state.streak);checkTrophies(false);
    const leftN=remaining();
    story(leftN===0?`<b>${state.guide}:</b> That's every last one — the story is straight again!`
      :leftN===1?`<b>${state.guide}:</b> One sneaky difference left. Sweep the edges!`
      :`<b>${state.guide}:</b> ${["Nice ring!","Sharp eyes!","The twin is nervous…","Keep sweeping!"][state.found%4]} ${leftN} to go.`);
    if(leftN===0)return win();
  }else{
    state.misses++;state.streak=0;const pen=MODES[state.mode].penalty;
    if(state.mode!=="zen")state.timeLeft=Math.max(0,state.timeLeft-pen);
    state.log.push(pen?`✗ Not there (−${pen}s)`:"✗ Not there — take your time");
    sfx.miss();story(`<b>${state.guide}:</b> ${pen?"Ouch, the clock felt that. Compare that spot on both sides.":"No rush. Compare that spot on both sides."}`);
    if(state.mode!=="zen"&&state.timeLeft<=0)return lose();
  }
  renderChrome();
}
function win(){
  state.screen="win";state.stats.wins++;
  if(state.mode==="endless")state.stats.endless++;
  const timeBonus=state.mode==="zen"?0:Math.round(state.timeLeft)*2;
  state.score+=timeBonus;state.stats.best=Math.max(state.stats.best,state.score);
  const stars=state.misses===0&&state.hintsUsed===0?3:(state.misses<=3?2:1);
  if(state.mode==="campaign")state.stars[state.levelIndex]=Math.max(state.stars[state.levelIndex]||0,stars);
  save();checkTrophies(true);sfx.win();
  $("overlayTitle").textContent="Picture complete! 🎉";
  $("overlayStars").textContent="★".repeat(stars)+"☆".repeat(3-stars);
  const acc=state.clicks?Math.round(state.found/state.clicks*100):100;
  $("overlayText").innerHTML=`${level().name} solved — score <b>${state.score}</b>${timeBonus?` (incl. ${timeBonus} time bonus)`:""}<br>`+
    `Accuracy ${acc}% · best streak ×${state.bestStreak} · hints used ${state.hintsUsed}`+
    (state.mode==="campaign"&&state.levelIndex===11?"<br><b>Book One complete!</b> Book Two awaits in the storybook.":"")+
    (state.mode==="campaign"&&state.levelIndex===17?"<br><b>Book Two complete!</b> Book Three awaits.":state.levelIndex===23?"<br><b>The whole storybook is straight. Pip &amp; Oona bow.</b>":"");
  $("nextBtn").textContent=state.mode==="endless"?"Next round →":"Next chapter →";
  renderChrome();
}
function lose(){
  state.screen="lose";sfx.lose();save();
  $("overlayTitle").textContent="Time's up!";
  $("overlayStars").textContent="☆☆☆";
  $("overlayText").innerHTML=`${remaining()} difference${remaining()===1?"":"s"} stayed hidden in ${level().name}.<br>Score ${state.score} · accuracy ${state.clicks?Math.round(state.found/state.clicks*100):0}% — the twin wins this page.`;
  $("nextBtn").textContent="Try again";
  renderChrome();
}
function useHint(){
  if(state.screen!=="play"||state.paused||state.hints<=0)return;
  const open=state.diffs.filter(d=>!d.found);if(!open.length)return;
  state.hints--;state.hintsUsed++;state.hintPulse=open[Math.floor(Math.random()*open.length)];
  state.score=Math.max(0,state.score-30);sfx.hint();
  story(`<b>${state.guide}:</b> Follow the golden glimmer… (−30 pts)`);
  renderChrome();
}
function showTrophies(){
  const got=ACHIEVEMENTS.filter(a=>state.trophies[a.id]).length;
  $("achSummary").textContent=`${got} of ${ACHIEVEMENTS.length} trophies earned · ${Object.values(state.stars).reduce((a,b)=>a+b,0)} stars · best score ${state.stats.best}`;
  $("achGrid").innerHTML=ACHIEVEMENTS.map(a=>
    `<div class="ach ${state.trophies[a.id]?"got":""}"><div class="ai">${a.icon}</div><div class="an">${a.name}</div><div class="ad">${a.desc}</div></div>`).join("");
  $("achSheet").style.display="flex";
}
// wiring
left.onclick=(e)=>onClick(e,left);right.onclick=(e)=>onClick(e,right);
$("hints").onclick=useHint;
$("pauseBtn").onclick=()=>{if(state.screen!=="play")return;state.paused=!state.paused;
  $("pauseBtn").textContent=state.paused?"Resume":"Pause";sfx.click();
  if(state.paused)story(`<b>${state.guide}:</b> Paused. The twin holds its breath…`);};
$("soundBtn").onclick=()=>{setMuted(!isMuted());$("soundBtn").textContent=isMuted()?"Sound off":"Sound on";};
$("menuBtn").onclick=()=>{state.screen="menu";sfx.click();renderChrome();};
$("achBtn").onclick=()=>{sfx.click();showTrophies();};
$("menuAchBtn").onclick=()=>{sfx.click();showTrophies();};
$("achClose").onclick=()=>{$("achSheet").style.display="none";sfx.click();};
$("dailyBtn").onclick=()=>{const s=dailySeed();startLevel(s%LEVELS.length,"daily",s);};
$("endlessBtn").onclick=()=>{state.endlessRound=0;startLevel(Math.floor(Math.random()*LEVELS.length),"endless",Date.now()%100000);};
const challenge=(mode)=>()=>startLevel(Math.floor(Math.random()*LEVELS.length),mode,Date.now()%100000);
$("blitzBtn").onclick=challenge("blitz");$("zenBtn").onclick=challenge("zen");$("hardBtn").onclick=challenge("hardcore");
$("againBtn").onclick=()=>startLevel(state.levelIndex,state.mode,state.seed+1);
$("overlayMenuBtn").onclick=()=>{state.screen="menu";renderChrome();};
$("nextBtn").onclick=()=>{
  if(state.screen==="lose")return startLevel(state.levelIndex,state.mode,state.seed+1);
  if(state.mode==="endless"){state.endlessRound++;return startLevel(Math.floor(Math.random()*LEVELS.length),"endless",Date.now()%100000);}
  startLevel((state.levelIndex+1)%LEVELS.length,"campaign",1000+((state.levelIndex+1)%LEVELS.length)*37);
};
document.addEventListener("keydown",(e)=>{
  if(e.key==="h"||e.key==="H")useHint();
  else if(e.key==="p"||e.key==="P"||e.key===" "){e.preventDefault();$("pauseBtn").click();}
  else if(e.key==="Escape"){$("achSheet").style.display="none";state.screen="menu";renderChrome();}
  else if(e.key==="a"||e.key==="A")showTrophies();
});
// clock + paint loop
let last=performance.now();
function frame(now){
  const dt=(now-last)/1000;last=now;
  if(state.screen==="play"&&!state.paused&&state.mode!=="zen"){
    state.timeLeft-=dt;
    if(state.timeLeft<=0){state.timeLeft=0;lose();}
    else if(Math.ceil(state.timeLeft)!==frame._s){frame._s=Math.ceil(state.timeLeft);renderChrome();}
  }
  if(state.field){
    const lv=level(),idx=state.levelIndex%LEVELS.length;
    drawPicture(lctx,lv,idx,state.field,state.diffs,0,state.marks,state.hintPulse,now);
    drawPicture(rctx,lv,idx,state.field,state.diffs,1,state.marks,state.hintPulse,now);
    if(state.paused){[lctx,rctx].forEach(c=>{c.fillStyle="rgba(24,16,54,.72)";c.fillRect(0,0,640,560);
      c.fillStyle="#fdf6e3";c.font="bold 44px Georgia";c.textAlign="center";c.fillText("⏸ Paused",320,290);});}
  }
  requestAnimationFrame(frame);
}
// boot: menu over chapter 1 backdrop
state.field=buildField(0,1000);state.diffs=buildDifferences(LEVELS[0],state.field,1000);state.timeLeft=LEVELS[0].time;
story(`<b>Pip:</b> ${LEVELS[0].story}`,`Tip: ${LEVELS[0].tip}`);
renderChrome();requestAnimationFrame(frame);
// screenshot hooks (harmless in play): ?shot=play|menu|deep|win|ach
const shot=new URLSearchParams(location.search).get("shot");
if(shot==="menu"){state.screen="menu";renderChrome();}
else if(shot==="ach"){state.screen="menu";renderChrome();showTrophies();}
else if(shot==="play"||shot==="deep"||shot==="win"){
  startLevel(shot==="deep"?23:18,"campaign",shot==="deep"?4242:777);
  const n=shot==="win"?state.diffs.length:2;
  state.diffs.slice(0,n).forEach((d,i)=>{d.found=true;state.marks.push(d);
    state.log.push(`✓ ${d.label} (+${100+i*25})`);});
  state.found=n;state.clicks=n;state.streak=n;state.bestStreak=n;state.score=225;
  if(shot==="win"){state.screen="win";$("overlayTitle").textContent="Picture complete! 🎉";
    $("overlayStars").textContent="★★★";
    $("overlayText").innerHTML=`Balloon Regatta solved — score <b>1,240</b> (incl. time bonus)<br>Accuracy 100% · best streak ×7 · hints used 0`;}
  renderChrome();
}
