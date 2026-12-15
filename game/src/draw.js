// Twin Tales III painter: layered skies, landmarks, dense dressing,
// detailed objects, mascots, rings and hint glimmers. variant 1 = twin.
import { PALETTES } from "./scenes.js";
const W=640,H=560;
const TAU=Math.PI*2;
function circ(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill();}
function ell(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();}
function rr(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();}
function tri(c,x1,y1,x2,y2,x3,y3,fill){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.closePath();c.fillStyle=fill;c.fill();}
function line(c,x1,y1,x2,y2,w,col){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=w;c.strokeStyle=col;c.lineCap="round";c.stroke();}
function star(c,x,y,r,fill,rot=0){c.beginPath();for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,rad=i%2?r*0.45:r;const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.fillStyle=fill;c.fill();}

export function drawPicture(c,level,levelIndex,field,diffs,variant,marks,hint,time){
  const pal=PALETTES[levelIndex%PALETTES.length];
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,level.sky[0]);sky.addColorStop(0.55,level.sky[1]);sky.addColorStop(1,level.ground2);
  c.fillStyle=sky;c.fillRect(0,0,W,H);
  celestial(c,level,time);
  field.clouds.forEach((cl,i)=>cloud(c,cl.x*W,cl.y*H,cl.s,level.night?"rgba(200,205,255,.35)":"rgba(255,255,255,.88)",i));
  field.sky.forEach((s,i)=>skySpeck(c,s,pal,level,i,time));
  farLayer(c,level);
  hero(c,level,time);
  garland(c,field,pal,time);
  ground(c,level,field,pal);
  // items back-to-front
  const diffBy=new Map(diffs.map(d=>[d.index,d]));
  field.items.forEach((it,i)=>{
    let{...o}=it;const d=diffBy.get(i);
    if(d&&variant===1){
      if(d.type==="gone")return;
      if(d.type==="color")o.c=(o.c+2)%6;
      if(d.type==="grow")o.s*=1.55;
      if(d.type==="shrink")o.s*=0.55;
      if(d.type==="swap")o.flip=!o.flip;
    }
    if(d&&d.type==="extra"&&variant===0)return;
    item(c,level.kind,o.x*W,o.y*H,o.s,pal[o.c],pal[(o.c+3)%6],o.flip,time+i);
  });
  mascots(c,time);
  vignette(c);
  if(hint)hintRing(c,hint,time);
  marks.forEach(m=>ring(c,m.x*W,m.y*H,m.r*W,time));
}
function garland(c,field,pal,time){
  if(!field.garland)return;
  c.strokeStyle="rgba(90,60,40,.55)";c.lineWidth=2.5;c.beginPath();
  field.garland.forEach((g,i)=>{const x=g.x*W,y=g.y*H;i?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();
  field.garland.forEach((g,i)=>{const x=g.x*W,y=g.y*H+Math.sin(time/600+i)*1.5;
    tri(c,x-9,y,x+9,y,x,y+16,pal[g.c]);circ(c,x,y,2.6,"#fff3b0");});
}
function celestial(c,level,time){
  const x=520,y=92;
  if(level.night){circ(c,x,y,44,"rgba(240,240,255,.25)");circ(c,x,y,34,"#f4f1de");circ(c,x-12,y-8,7,"#ddd8c4");circ(c,x+10,y+12,5,"#ddd8c4");circ(c,x+16,y-14,4,"#e6e1cd");}
  else{const g=c.createRadialGradient(x,y,10,x,y,110);g.addColorStop(0,"rgba(255,240,180,.95)");g.addColorStop(0.35,"rgba(255,220,120,.55)");g.addColorStop(1,"rgba(255,220,120,0)");c.fillStyle=g;c.fillRect(x-120,y-120,240,240);circ(c,x,y,38,"#fff3b0");circ(c,x,y,30,"#ffe873");}
}
function cloud(c,x,y,s,fill,i){
  c.fillStyle=fill;[[0,0,34],[30,4,26],[-32,6,24],[8,-12,26]].forEach(([dx,dy,r])=>{c.beginPath();c.arc(x+dx*s,y+dy*s,r*s,0,TAU);c.fill();});
  if(i%2)ell(c,x,y+14*s,52*s,10*s,"rgba(0,0,0,.06)");
}
function skySpeck(c,s,pal,level,i,time){
  const x=s.x*W,y=s.y*H+Math.sin(time/900+i)*3;
  if(level.night){star(c,x,y,5*s.s+2,pal[s.c],i);if(i%3===0)circ(c,x,y,10*s.s,"rgba(255,255,200,.14)");}
  else if(i%3===0){c.strokeStyle="rgba(60,50,80,.65)";c.lineWidth=2.4;c.beginPath();c.arc(x-7*s.s,y,7*s.s,Math.PI*1.15,Math.PI*1.85);c.stroke();c.beginPath();c.arc(x+7*s.s,y,7*s.s,Math.PI*1.15,Math.PI*1.85);c.stroke();}
  else circ(c,x,y,2.5*s.s,"rgba(255,255,255,.7)");
}
function farLayer(c,level){
  c.fillStyle=level.far;c.globalAlpha=.75;
  c.beginPath();c.moveTo(0,300);
  [[90,205],[190,268],[300,190],[420,262],[520,200],[640,272]].forEach(([x,y])=>c.lineTo(x,y));
  c.lineTo(W,330);c.lineTo(0,330);c.closePath();c.fill();c.globalAlpha=1;
  // distant tree/building silhouettes
  for(let i=0;i<14;i++){const x=18+i*46,y=292+((i*37)%18);
    if(i%3===0){rr(c,x,y-34,24,38,3,level.far);tri(c,x-3,y-34,x+12,y-52,x+27,y-34,level.ground2);rr(c,x+8,y-24,7,9,1,"rgba(255,240,180,.85)");}
    else{line(c,x+8,y,x+8,y-22,5,level.ground2);circ(c,x+8,y-32,17,level.far);circ(c,x-4,y-22,12,level.far);circ(c,x+20,y-22,12,level.far);}
  }
}
function ground(c,level,field,pal){
  const g=c.createLinearGradient(0,290,0,H);g.addColorStop(0,level.ground);g.addColorStop(1,level.ground2);
  c.fillStyle=g;c.beginPath();c.moveTo(0,308);c.quadraticCurveTo(W/2,282,W,308);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
  for(let i=0;i<6;i++){c.fillStyle=i%2?"rgba(255,255,255,.07)":"rgba(0,0,0,.07)";c.fillRect(0,330+i*40,W,20);}
  // winding path
  c.strokeStyle="rgba(255,240,200,.35)";c.lineWidth=26;c.beginPath();c.moveTo(320,300);c.bezierCurveTo(250,390,400,450,310,565);c.stroke();
  c.strokeStyle="rgba(255,255,255,.18)";c.lineWidth=3;c.setLineDash([2,16]);c.beginPath();c.moveTo(320,300);c.bezierCurveTo(250,390,400,450,310,565);c.stroke();c.setLineDash([]);
  field.props.forEach(p=>{
    const x=p.x*W,y=p.y*H,s=p.s;
    if(p.k===0){for(let b=-1;b<2;b++)line(c,x,y,x+b*5*s,y-11*s,2,"rgba(255,255,255,.35)");}
    else if(p.k===1)ell(c,x,y,6*s,3*s,"rgba(0,0,0,.16)");
    else if(p.k===2){circ(c,x,y,2.6*s,pal[p.c]);circ(c,x+7*s,y+2,2*s,pal[(p.c+2)%6]);}
    else star(c,x,y,3.4*s,"rgba(255,255,220,.55)");
  });
}
function hero(c,level,time){
  const x=320,y=300;
  c.save();c.translate(x,y);
  ell(c,0,8,105,16,"rgba(0,0,0,.18)");
  const h=level.hero;
  if(h==="tree"||h==="hill"){
    rr(c,-9,-105,18,112,7,"#7a4a2b");line(c,-4,-78,-48,-112,10,"#7a4a2b");line(c,5,-86,52,-118,10,"#7a4a2b");
    [[0,-150,58],[-48,-118,40],[48,-118,42],[-22,-172,42],[26,-170,40]].forEach(([dx,dy,r],i)=>circ(c,dx,dy,r,i%2?"#2e8b57":"#37a866"));
    [[-34,-150],[18,-178],[44,-128],[-8,-128],[30,-150]].forEach(([dx,dy])=>{circ(c,dx,dy,8,"#e74c3c");circ(c,dx-2,dy-2,2.5,"#ffb3a7");});
    // swing
    line(c,-48,-112,-58,-52,3,"#8a6a45");line(c,-38,-118,-34,-52,3,"#8a6a45");rr(c,-66,-54,40,7,3,"#a9744f");
  }else if(h==="lighthouse"||h==="tower"||h==="gantry"){
    for(let i=0;i<5;i++)rr(c,-30+i*3,-170+i*34,60-i*6,36,4,i%2?"#f4f1de":"#e74c3c");
    rr(c,-24,-198,48,30,5,"#34495e");circ(c,0,-183,13,"#ffe873");tri(c,-34,-198,0,-228,34,-198,"#c0392b");
    const beam=c.createLinearGradient(0,-183,190,-150);beam.addColorStop(0,"rgba(255,240,160,.5)");beam.addColorStop(1,"rgba(255,240,160,0)");
    c.fillStyle=beam;c.beginPath();c.moveTo(10,-190);c.lineTo(200,-215+Math.sin(time/700)*12);c.lineTo(200,-140+Math.sin(time/700)*12);c.lineTo(10,-176);c.closePath();c.fill();
    rr(c,-11,-46,22,48,8,"#5d4037");circ(c,6,-22,3,"#f1c40f");
  }else if(h==="shop"||h==="house"||h==="barn"){
    rr(c,-78,-108,156,112,6,h==="barn"?"#b03a2e":"#fdf0d5");tri(c,-92,-106,0,-168,92,-106,h==="barn"?"#7b241c":"#c0392b");
    for(let i=0;i<6;i++)rr(c,-78+i*26,-96,24,20,3,i%2?"#e84393":"#ffffff");
    rr(c,-58,-66,42,42,4,"#aee6ff");rr(c,18,-66,42,42,4,"#aee6ff");line(c,-37,-66,-37,-24,3,"#ffffff");line(c,39,-66,39,-24,3,"#ffffff");
    rr(c,-14,-58,28,62,10,"#7a4a2b");circ(c,8,-28,3.5,"#f1c40f");circ(c,0,-132,17,"#ffffff");circ(c,0,-132,13,"#ffe9a8");
    rr(c,-62,-8,124,10,5,"#8a5a3b");[-48,-24,0,24,48].forEach((dx,i)=>circ(c,dx,-14,7,["#e84393","#f1c40f","#e74c3c","#9b59b6","#f39c12"][i]));
  }else if(h==="tent"||h==="igloo"){
    if(h==="igloo"){c.beginPath();c.arc(0,4,88,Math.PI,0);c.fillStyle="#ffffff";c.fill();c.strokeStyle="#bcd9ea";c.lineWidth=3;[-60,-30,0,30,60].forEach(dx=>{c.beginPath();c.arc(dx,4,Math.abs(dx)+24,Math.PI*1.15,Math.PI*1.85);c.stroke();});rr(c,-20,-42,40,46,16,"#7fb8d9");}
    else{tri(c,-95,4,0,-128,95,4,"#e67e22");tri(c,-38,4,0,-86,38,4,"#7a3b16");tri(c,-95,4,0,-128,-20,4,"rgba(255,255,255,.22)");line(c,0,-128,0,-152,4,"#7a4a2b");tri(c,0,-152,34,-142,0,-132,"#e84393");}
    // campfire / lanterns
    [[-105,-6],[105,-6]].forEach(([dx,dy])=>{circ(c,dx,dy-16,12,"rgba(255,200,90,.4)");circ(c,dx,dy-16,6,"#ffd166");});
  }else if(h==="wheel"){
    c.strokeStyle="#fdcb6e";c.lineWidth=7;c.beginPath();c.arc(0,-118,86,0,TAU);c.stroke();
    c.lineWidth=3;for(let i=0;i<8;i++){const a=time/6000+i*Math.PI/4;line(c,0,-118,Math.cos(a)*86,-118+Math.sin(a)*86,3,"#ffe9a8");
      const gx=Math.cos(a)*86,gy=-118+Math.sin(a)*86;rr(c,gx-13,gy-2,26,20,6,["#e84393","#00cec9","#f1c40f","#a29bfe"][i%4]);}
    line(c,0,-118,-58,4,8,"#8e7cc3");line(c,0,-118,58,4,8,"#8e7cc3");circ(c,0,-118,13,"#fff3b0");
  }else if(h==="palm"){
    c.strokeStyle="#8a5a3b";c.lineWidth=17;c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(16,-80,44,-138);c.stroke();
    for(let i=0;i<7;i++){const a=-2.7+i*0.48;c.strokeStyle=i%2?"#27ae60":"#2ecc71";c.lineWidth=9;c.beginPath();c.moveTo(44,-138);c.quadraticCurveTo(44+Math.cos(a)*62,-138+Math.sin(a)*44-18,44+Math.cos(a)*104,-138+Math.sin(a)*70+22);c.stroke();}
    circ(c,34,-126,10,"#7a4a2b");circ(c,54,-122,9,"#8a5a3b");
    ell(c,-70,-2,58,13,"rgba(255,255,255,.35)");ell(c,84,-4,66,14,"rgba(255,255,255,.3)");
  }else if(h==="telescope"||h==="crystal"){
    if(h==="crystal"){[[0,-150,42,"#00cec9"],[-52,-104,30,"#a29bfe"],[54,-112,34,"#fd79a8"],[-24,-76,22,"#74b9ff"],[28,-70,20,"#fdcb6e"]].forEach(([dx,dy,r,col])=>{tri(c,dx-r*0.55,4,dx,dy,dx+r*0.55,4,col);tri(c,dx,dy,dx+r*0.55,4,dx,4,"rgba(255,255,255,.35)");});}
    else{rr(c,-86,-74,172,78,8,"#dfe6e9");c.beginPath();c.arc(0,-74,88,Math.PI,0);c.fillStyle="#95a5a6";c.fill();rr(c,-8,-168,16,58,6,"#34495e");
      c.save();c.translate(26,-128);c.rotate(-0.62);rr(c,-16,-78,32,92,12,"#b7950b");rr(c,-20,-92,40,22,8,"#f1c40f");c.restore();
      rr(c,-18,-46,36,50,8,"#5d4037");[-58,58].forEach(dx=>rr(c,dx-13,-52,26,26,4,"#ffe9a8"));}
  }else if(h==="castle"){
    rr(c,-86,-118,172,122,6,"#cfc4e8");rr(c,-112,-152,44,156,6,"#b8a8d9");rr(c,68,-152,44,156,6,"#b8a8d9");
    tri(c,-118,-152,-90,-196,-62,-152,"#e84393");tri(c,62,-152,90,-196,118,-152,"#e84393");tri(c,-30,-118,0,-172,30,-118,"#9b59b6");
    line(c,0,-172,0,-198,4,"#5d4037");tri(c,0,-198,30,-188,0,-178,"#f1c40f");
    [-90,90].forEach(dx=>{rr(c,dx-11,-128,22,30,9,"#ffe9a8");rr(c,dx-11,-82,22,30,9,"#aee6ff");});
    rr(c,-24,-66,48,70,20,"#5d4037");circ(c,12,-34,4,"#f1c40f");circ(c,0,-92,17,"#ffffff");circ(c,0,-92,12,"#ffe9a8");
    for(let i=0;i<7;i++)rr(c,-84+i*25,-128,15,14,2,"#b8a8d9");
    [-64,-32,32,64].forEach((dx,i)=>circ(c,dx,-18,8,["#e84393","#f1c40f","#00cec9","#e74c3c"][i]));
  }else if(h==="windmill"){
    tri(c,-52,4,-26,-150,26,-150,52,4,"#fdf0d5");tri(c,-30,-148,0,-186,30,-148,"#c0392b");
    rr(c,-16,-58,32,62,12,"#7a4a2b");rr(c,-12,-118,24,26,5,"#aee6ff");
    c.save();c.translate(0,-152);c.rotate(time/2600);
    for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);rr(c,-7,-104,30,96,8,"rgba(255,248,230,.92)");rr(c,-7,-104,30,16,6,"#e84393");c.restore();}
    circ(c,0,0,12,"#b7950b");c.restore();
    [-78,78].forEach(dx=>{circ(c,dx,-24,20,"#f6c453");circ(c,dx,-24,9,"#8a5a2b");line(c,dx,4,dx,-14,5,"#3f7d46");});
  }else if(h==="falls"){
    ["#e74c3c","#f39c12","#f1c40f","#2ecc71","#3498db","#9b59b6"].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=13;c.globalAlpha=.8;c.beginPath();c.arc(0,-36,150-i*14,Math.PI*1.08,Math.PI*1.92);c.stroke();c.globalAlpha=1;});
    rr(c,-34,-128,68,132,10,"rgba(174,230,255,.9)");for(let i=0;i<6;i++)line(c,-24+i*10,-124,-24+i*10,0,4,"rgba(255,255,255,.75)");
    ell(c,0,6,86,17,"rgba(174,230,255,.85)");[-52,-18,22,54].forEach(dx=>circ(c,dx,-4,9,"rgba(255,255,255,.8)"));
    rr(c,-118,-92,52,96,8,"#6db3c9");rr(c,66,-92,52,96,8,"#6db3c9");
  }
  c.restore();
}
function mascots(c,time){
  // Pip the fox (left) and Oona the owl (right), identical on both twins.
  const bob=Math.sin(time/500)*2;
  c.save();c.translate(46,512+bob);
  ell(c,0,26,26,10,"rgba(0,0,0,.2)");ell(c,0,6,24,22,"#e67e22");circ(c,0,-20,20,"#f39c4a");
  tri(c,-19,-32,-14,-54,-2,-36,"#e67e22");tri(c,19,-32,14,-54,2,-36,"#e67e22");
  tri(c,-15,-36,-13,-48,-6,-37,"#5d4037");tri(c,15,-36,13,-48,6,-37,"#5d4037");
  ell(c,0,-12,13,10,"#fff3e0");circ(c,-7,-23,3,"#2d2d2d");circ(c,7,-23,3,"#2d2d2d");ell(c,0,-15,4,3,"#2d2d2d");
  c.strokeStyle="#e67e22";c.lineWidth=13;c.beginPath();c.moveTo(20,14);c.quadraticCurveTo(46,8,42,-14);c.stroke();
  c.strokeStyle="#fff3e0";c.lineWidth=9;c.beginPath();c.moveTo(42,-8);c.quadraticCurveTo(43,-14,42,-16);c.stroke();
  c.restore();
  c.save();c.translate(596,508-bob);
  ell(c,0,30,24,9,"rgba(0,0,0,.2)");ell(c,0,4,23,28,"#8e6cc8");ell(c,0,12,15,19,"#e8defc");
  circ(c,-9,-18,10,"#ffffff");circ(c,9,-18,10,"#ffffff");circ(c,-9,-18,4.5,"#2d2d2d");circ(c,9,-18,4.5,"#2d2d2d");
  tri(c,-4,-9,4,-9,0,-2,"#f39c12");tri(c,-20,-30,-12,-44,-4,-31,"#8e6cc8");tri(c,20,-30,12,-44,4,-31,"#8e6cc8");
  ell(c,-24,6,8,17,"#7756b3");ell(c,24,6,8,17,"#7756b3");
  c.restore();
}
function vignette(c){
  const g=c.createRadialGradient(W/2,H/2,H*0.42,W/2,H/2,H*0.85);
  g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(20,10,40,.28)");
  c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle="rgba(255,246,220,.5)";c.lineWidth=3;c.strokeRect(4,4,W-8,H-8);
}
function ring(c,x,y,r,time){
  c.beginPath();c.arc(x,y,r,0,TAU);c.strokeStyle="#2ecc71";c.lineWidth=6;c.stroke();
  c.beginPath();c.arc(x,y,r+5,0,TAU);c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=2.5;c.stroke();
  for(let i=0;i<6;i++){const a=time/420+i*Math.PI/3;star(c,x+Math.cos(a)*(r+9),y+Math.sin(a)*(r+9),5,"#ffe873",a);}
}
function hintRing(c,hint,time){
  const r=hint.r*W*(1+Math.sin(time/160)*0.14);
  c.beginPath();c.arc(hint.x*W,hint.y*H,r,0,TAU);c.strokeStyle="#f1c40f";c.lineWidth=5;c.setLineDash([10,8]);c.stroke();c.setLineDash([]);
  circ(c,hint.x*W,hint.y*H,r,"rgba(241,196,15,.13)");
}

// ---- detailed objects (unit ≈ 30px at s=1) ----
function item(c,kind,x,y,s,col,alt,flip,time){
  c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.scale(s,s);
  ell(c,0,17,20,5,"rgba(0,0,0,.20)");
  const bob=Math.sin(time/650)*1.2;
  switch(kind){
    case "flower":
      line(c,0,16,0,-4,4,"#2e7d46");ell(c,-8,7,8,4,"#37a866");ell(c,8,10,8,4,"#2e8b57");
      for(let i=0;i<6;i++){const a=i*Math.PI/3;ell(c,Math.cos(a)*11,-12+Math.sin(a)*11,8,6,col);}
      circ(c,0,-12,7,"#fff3b0");circ(c,-2,-14,2,"#f39c12");break;
    case "boat":
      c.translate(0,bob);tri(c,-22,8,22,8,14,20,col);rr(c,-22,4,44,7,3,"#7a4a2b");
      line(c,0,4,0,-30,3.5,"#5d4037");tri(c,2,-30,2,-6,20,-6,"#ffffff");tri(c,-2,-26,-2,-6,-15,-6,alt);
      tri(c,0,-30,13,-26,0,-21,col);ell(c,0,24,24,4,"rgba(255,255,255,.45)");break;
    case "cake":
      rr(c,-19,-2,38,18,4,"#fdf0d5");rr(c,-19,-2,38,8,4,col);rr(c,-14,-18,28,17,4,"#fff8ec");rr(c,-14,-18,28,7,3,alt);
      circ(c,0,-23,6,"#e74c3c");line(c,0,-28,4,-34,2.5,"#2e7d46");ell(c,0,19,24,4,"#dfe6e9");
      [-11,0,11].forEach(dx=>circ(c,dx,9,2.6,col));break;
    case "mushroom":
      rr(c,-7,-4,14,20,6,"#fdf0d5");c.beginPath();c.arc(0,-3,21,Math.PI,0);c.fillStyle=col;c.fill();
      circ(c,-10,-13,4,"#ffffff");circ(c,4,-19,5,"#ffffff");circ(c,12,-9,3.4,"#ffffff");
      circ(c,-4,5,2,"#2d2d2d");circ(c,4,5,2,"#2d2d2d");break;
    case "lantern":
      c.translate(0,bob);circ(c,0,-6,25,"rgba(255,220,130,.28)");
      ell(c,0,-6,17,21,col);c.strokeStyle="rgba(0,0,0,.22)";c.lineWidth=2;
      [-10,0,10].forEach(dx=>{c.beginPath();c.ellipse(dx*0.4,-6,Math.abs(dx)+4,21,0,0,TAU);c.stroke();});
      rr(c,-9,-30,18,6,3,"#5d4037");rr(c,-9,13,18,6,3,"#5d4037");line(c,0,19,0,28,3,alt);circ(c,0,30,3.5,alt);
      circ(c,-5,-13,4,"rgba(255,255,255,.75)");break;
    case "shell":
      c.beginPath();c.arc(0,10,20,Math.PI,0);c.fillStyle=col;c.fill();
      c.strokeStyle="rgba(0,0,0,.18)";c.lineWidth=2.4;
      for(let i=-2;i<3;i++){c.beginPath();c.moveTo(0,12);c.lineTo(i*9,-6-Math.abs(i)*-2);c.stroke();}
      ell(c,0,12,21,6,alt);circ(c,10,-8,4.5,"#ffffff");break;
    case "book":
      rr(c,-15,-24,30,42,3,col);rr(c,-15,-24,7,42,3,"rgba(0,0,0,.25)");rr(c,-4,-18,15,12,2,"#fdf6e3");
      star(c,3,-12,5,alt);line(c,-4,0,11,0,2.5,"rgba(255,255,255,.8)");line(c,-4,7,11,7,2.5,"rgba(255,255,255,.6)");break;
    case "snowman":
      circ(c,0,8,17,"#ffffff");circ(c,0,-14,12.5,"#ffffff");
      rr(c,-12,-25,24,7,3,col);rr(c,-8,-36,16,13,3,col);
      circ(c,-4,-16,2,"#2d2d2d");circ(c,4,-16,2,"#2d2d2d");tri(c,0,-13,11,-11,0,-9,"#e67e22");
      line(c,-15,2,-27,-8,3.5,"#7a4a2b");line(c,15,2,27,-10,3.5,"#7a4a2b");
      circ(c,0,3,2.6,alt);circ(c,0,11,2.6,alt);break;
    case "cactus":
      rr(c,-8,-30,16,48,8,"#27ae60");rr(c,-20,-16,10,22,5,"#2ecc71");rr(c,11,-22,10,26,5,"#2ecc71");
      line(c,-15,-16,-8,-16,7,"#2ecc71");line(c,16,-12,8,-12,7,"#2ecc71");
      circ(c,0,-34,7,col);circ(c,0,-34,3,"#fff3b0");
      [-3,3].forEach(dx=>{circ(c,dx,-18,1.8,"#14532d");circ(c,dx,-2,1.8,"#14532d");});break;
    case "gear":
      c.save();c.rotate(time/2400);c.fillStyle=col;
      for(let i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4);rr(c,-5,-24,10,13,2,col);c.restore();}
      circ(c,0,-4,17,col);circ(c,0,-4,9,"#fdf6e3");circ(c,0,-4,4.5,alt);c.restore();break;
    case "star":
      c.translate(0,bob);circ(c,0,-8,24,"rgba(255,240,170,.25)");star(c,0,-8,20,col,0.2);
      circ(c,-4,-11,2.2,"#2d2d2d");circ(c,4,-11,2.2,"#2d2d2d");
      c.strokeStyle="#b7950b";c.lineWidth=2;c.beginPath();c.arc(0,-6,5,0.15*Math.PI,0.85*Math.PI);c.stroke();break;
    case "butterfly":{
      const flap=0.65+Math.abs(Math.sin(time/180))*0.5;c.translate(0,bob-6);
      ell(c,-13*flap,-8,13,9,col);ell(c,13*flap,-8,13,9,col);
      ell(c,-11*flap,5,10,7,alt);ell(c,11*flap,5,10,7,alt);
      circ(c,-13*flap,-9,3.4,"#ffffff");circ(c,13*flap,-9,3.4,"#ffffff");
      ell(c,0,-2,4,14,"#34495e");line(c,0,-14,-8,-24,2,"#34495e");line(c,0,-14,8,-24,2,"#34495e");
      circ(c,-8,-24,2.6,col);circ(c,8,-24,2.6,col);break;}
    case "kite":
      c.translate(0,bob-8);tri(c,0,-28,19,-4,0,16,col);tri(c,0,-28,-19,-4,0,16,alt);
      line(c,-19,-4,19,-4,2,"rgba(255,255,255,.7)");line(c,0,16,3,34,2,"#5d4037");
      tri(c,-5,24,6,27,0,33,col);tri(c,-3,33,8,36,2,42,alt);break;
    case "pumpkin":
      ell(c,0,-2,21,17,col);c.strokeStyle="rgba(0,0,0,.2)";c.lineWidth=2.4;
      [-11,0,11].forEach(dx=>{c.beginPath();c.ellipse(dx*0.5,-2,Math.abs(dx)+5,17,0,0,TAU);c.stroke();});
      rr(c,-3,-24,7,9,3,"#2e7d46");tri(c,-11,-8,-4,-8,-7,-2,"#2d2d2d");tri(c,4,-8,11,-8,7,-2,"#2d2d2d");
      c.strokeStyle="#2d2d2d";c.lineWidth=3;c.beginPath();c.arc(0,2,10,0.1*Math.PI,0.9*Math.PI);c.stroke();
      circ(c,0,-2,13,"rgba(255,200,90,.22)");break;
    case "teapot":
      ell(c,0,0,21,16,col);ell(c,0,-13,11,5,alt);circ(c,0,-19,4.5,alt);
      tri(c,17,-8,32,-16,20,2,col);c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.arc(-22,-2,10,Math.PI*0.6,Math.PI*1.55);c.stroke();
      circ(c,-6,-2,3.4,"#ffffff");circ(c,5,4,2.6,"#ffffff");ell(c,0,18,23,4,"#dfe6e9");break;
    case "rocket":
      c.translate(0,bob);ell(c,0,-12,13,24,"#f4f6f8");tri(c,-13,-24,0,-44,13,-24,col);
      circ(c,0,-16,7,"#aee6ff");c.strokeStyle=alt;c.lineWidth=3;c.beginPath();c.arc(0,-16,7,0,TAU);c.stroke();
      tri(c,-12,2,-24,18,-9,14,col);tri(c,12,2,24,18,9,14,col);
      tri(c,-7,12,0,30+Math.sin(time/90)*4,7,12,"#f39c12");tri(c,-4,12,0,23,4,12,"#ffe873");break;
    case "gem":
      c.translate(0,bob);tri(c,-18,-14,18,-14,0,20,col);tri(c,-18,-14,0,-26,18,-14,alt);
      tri(c,-18,-14,0,-14,0,20,"rgba(255,255,255,.35)");line(c,-18,-14,18,-14,2.5,"rgba(255,255,255,.8)");
      star(c,12,-24,5,"#ffffff");circ(c,0,-6,20,"rgba(255,255,255,.10)");break;
    case "penguin":
      ell(c,0,-2,16,22,"#2d3a4a");ell(c,0,3,10.5,16,"#ffffff");
      circ(c,-5,-15,2.6,"#ffffff");circ(c,5,-15,2.6,"#ffffff");circ(c,-5,-15,1.4,"#2d2d2d");circ(c,5,-15,1.4,"#2d2d2d");
      tri(c,-4,-10,4,-10,0,-5,"#f39c12");rr(c,-11,-7,22,7,3.5,col);rr(c,6,0,7,13,3,col);
      ell(c,-17,0,6,13,"#22303f");ell(c,17,0,6,13,"#22303f");
      ell(c,-8,21,7,3.5,"#f39c12");ell(c,8,21,7,3.5,"#f39c12");break;
    case "balloon":
      c.translate(0,bob-10);ell(c,0,-16,20,24,col);
      c.strokeStyle="rgba(255,255,255,.65)";c.lineWidth=3;
      [-11,0,11].forEach(dx=>{c.beginPath();c.ellipse(dx*0.45,-16,Math.abs(dx)+3,24,0,0,TAU);c.stroke();});
      ell(c,0,-16,7,24,alt);line(c,-12,4,-8,16,2.5,"#5d4037");line(c,12,4,8,16,2.5,"#5d4037");
      rr(c,-10,15,20,13,3,"#a9744f");circ(c,0,15,4.5,"#f5e6c4");break;
    case "bee":
      c.translate(0,bob-6);ell(c,-4,-16,13,8,"rgba(200,235,255,.85)");ell(c,9,-18,11,7,"rgba(200,235,255,.7)");
      ell(c,0,0,20,14,"#f6c453");rr(c,-9,-13,7,27,3,"#2d2d2d");rr(c,3,-13,7,27,3,"#2d2d2d");
      circ(c,16,-3,8,"#f6c453");circ(c,18,-5,2.4,"#2d2d2d");tri(c,-19,-3,-29,1,-19,5,col);break;
    case "umbrella":
      c.beginPath();c.arc(0,-6,25,Math.PI,0);c.fillStyle=col;c.fill();
      for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,-31);c.arc(0,-6,25,Math.PI+i*Math.PI/4,Math.PI+(i+1)*Math.PI/4);c.closePath();c.fillStyle=i%2?alt:"rgba(255,255,255,.25)";c.fill();}
      line(c,0,-31,0,18,4,"#5d4037");c.strokeStyle="#5d4037";c.lineWidth=4;c.beginPath();c.arc(6,18,7,0,Math.PI);c.stroke();
      circ(c,0,-34,3.5,alt);[-16,16].forEach(dx=>line(c,dx,2,dx-3,12,2,"rgba(174,230,255,.8)"));break;
    case "train":
      c.translate(0,bob);rr(c,-24,-14,44,24,5,col);rr(c,8,-28,16,16,4,alt);rr(c,-28,-26,12,14,3,"#34495e");
      [-16,-2].forEach(dx=>rr(c,dx,-9,10,10,2,"#aee6ff"));
      circ(c,-14,14,7,"#2d2d2d");circ(c,10,14,7,"#2d2d2d");circ(c,-14,14,3,"#f1c40f");circ(c,10,14,3,"#f1c40f");
      circ(c,24,-34,6,"rgba(255,255,255,.75)");circ(c,31,-42,8,"rgba(255,255,255,.55)");break;
    case "firefly":
      c.translate(0,bob-4);circ(c,0,0,26,"rgba(255,240,150,.30)");circ(c,0,0,15,"rgba(255,240,150,.35)");
      ell(c,-9,-10,11,6,"rgba(200,235,255,.8)");ell(c,9,-10,11,6,"rgba(200,235,255,.8)");
      ell(c,0,2,9,13,col);circ(c,0,9,6,"#ffe873");circ(c,-3,-8,2,"#2d2d2d");circ(c,3,-8,2,"#2d2d2d");break;
    case "dragon":
      c.translate(0,bob-4);tri(c,-4,-12,-30,-34,-24,-4,alt);tri(c,6,-14,28,-36,22,-4,col);
      ell(c,0,2,17,15,col);ell(c,0,7,10,10,"#fdf0d5");circ(c,13,-13,11,col);
      tri(c,7,-22,4,-33,13,-24,"#f5e6c4");tri(c,16,-23,17,-34,22,-24,"#f5e6c4");
      circ(c,16,-15,2.6,"#2d2d2d");ell(c,21,-9,6,4,"#fdf0d5");circ(c,23,-10,1.6,"#e74c3c");
      c.strokeStyle=col;c.lineWidth=8;c.beginPath();c.moveTo(-14,8);c.quadraticCurveTo(-30,12,-32,-2);c.stroke();
      tri(c,-32,-2,-40,-12,-26,-10,alt);break;
    default:circ(c,0,-6,16,col);
  }
  c.restore();
}
