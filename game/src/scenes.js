// Twin Tales III — twenty-four storybook pictures in three books, dense code-drawn scenes.
export const LEVELS = [
  { name:"Sunrise Garden", place:"Chapter 1 · The Garden Gate", sky:["#ffe9b0","#ffab73"], far:"#e8876b", ground:"#5da85f", ground2:"#3f7d46", kind:"flower", diffs:5, time:150, hero:"tree", story:"Pip the fox found the garden gate ajar. “Someone rearranged the flowerbeds overnight!”", tip:"Start with big shapes, then sweep row by row." },
  { name:"Harbor Morning", place:"Chapter 2 · Gull Harbor", sky:["#c9efff","#6fb7e8"], far:"#5b93b8", ground:"#2e86b8", ground2:"#1f6a94", kind:"boat", diffs:5, time:150, hero:"lighthouse", story:"The fleet came home at dawn — but a few sails no longer match the harbour log.", tip:"Turned boats hide their flag on the other side." },
  { name:"Bakery Lane", place:"Chapter 3 · Crumb Street", sky:["#fff3da","#ffcf8f"], far:"#d99a6c", ground:"#b07a52", ground2:"#8a5a38", kind:"cake", diffs:6, time:160, hero:"shop", story:"Madame Brioche swears the window was perfect at closing. The twin disagrees.", tip:"Icing colours are easiest to miss." },
  { name:"Pinewood Camp", place:"Chapter 4 · Ember Pines", sky:["#d8f2c4","#79c98d"], far:"#4e7d5a", ground:"#3c6b47", ground2:"#274a30", kind:"mushroom", diffs:6, time:160, hero:"tent", story:"Oona the owl counted the mushrooms twice. The forest keeps changing the total.", tip:"Check the shadow under every cap." },
  { name:"Starlight Fair", place:"Chapter 5 · Lantern Fair", sky:["#241f5c","#5b4a9e"], far:"#3d3670", ground:"#463d7d", ground2:"#2e2760", kind:"lantern", diffs:7, time:170, hero:"wheel", night:true, story:"A thousand lanterns, and the twin has been swapping their colours for fun.", tip:"Lanterns that grow glow brighter too." },
  { name:"Coral Cove", place:"Chapter 6 · The Shallows", sky:["#b5f0ff","#4fc3d8"], far:"#3d9db5", ground:"#f2d492", ground2:"#ddb264", kind:"shell", diffs:7, time:170, hero:"palm", story:"The tide left two beaches. Only one is telling the truth.", tip:"Shells near the waterline love to vanish." },
  { name:"Autumn Library", place:"Chapter 7 · Maple Stacks", sky:["#ffe3ba","#ee9a4e"], far:"#b96a44", ground:"#8a5a3b", ground2:"#664026", kind:"book", diffs:8, time:180, hero:"house", story:"The catalogue lists every book. The twin has been reshelving in secret.", tip:"Spine colours first, sizes second." },
  { name:"Snowy Village", place:"Chapter 8 · Frost Hollow", sky:["#e3f2ff","#9fc2e8"], far:"#7d9cc4", ground:"#f2f8ff", ground2:"#cfe0f2", kind:"snowman", diffs:8, time:180, hero:"house", story:"The snow friends paraded at midnight. Someone joined — or left — the line.", tip:"Scarves change colour against the white." },
  { name:"Desert Oasis", place:"Chapter 9 · Mirage Wells", sky:["#ffedb5","#ffab4e"], far:"#e08e4a", ground:"#f0c475", ground2:"#d69c48", kind:"cactus", diffs:8, time:180, hero:"palm", story:"A mirage copies anything except details. Prove which oasis is real.", tip:"Cactus arms point the way — watch them flip." },
  { name:"Clockwork City", place:"Chapter 10 · Brass District", sky:["#ddd6f5","#8f83c4"], far:"#6b639b", ground:"#57507e", ground2:"#3d3760", kind:"gear", diffs:9, time:190, hero:"tower", story:"The clock struck thirteen, and every gear shifted a tooth.", tip:"Count teeth on the biggest gears first." },
  { name:"Moonlit Observatory", place:"Chapter 11 · Comet Hill", sky:["#101736","#2c3a6e"], far:"#232c52", ground:"#2a3358", ground2:"#1a2140", kind:"star", diffs:9, time:190, hero:"telescope", night:true, story:"Oona charted the star charms by moonlight. The twin charted them differently.", tip:"New stars appear where none were charted." },
  { name:"Rainbow Falls", place:"Chapter 12 · The Last Picture", sky:["#cdf4ff","#7fd0f2"], far:"#6db3c9", ground:"#5fae7d", ground2:"#3f8560", kind:"butterfly", diffs:10, time:210, hero:"falls", story:"Every colour of the rainbow took wing. Catch the ones that changed.", tip:"Butterflies turn — wings give them away." },
  { name:"Kite Festival", place:"Chapter 13 · Windy Heights", sky:["#c4ecff","#7cc7f0"], far:"#6aa8c9", ground:"#6fbf73", ground2:"#4c9a55", kind:"kite", diffs:10, time:210, hero:"hill", story:"Book Two opens above the clouds, where kites argue who flew highest.", tip:"Tails shrink and grow with the wind." },
  { name:"Pumpkin Hollow", place:"Chapter 14 · Harvest Moon", sky:["#3a2a63","#8a5a8e"], far:"#4a3670", ground:"#5a4632", ground2:"#40301f", kind:"pumpkin", diffs:10, time:210, hero:"barn", night:true, story:"The harvest moon rose twice — once over each hollow. The pumpkins noticed.", tip:"Grins flip; stems change colour." },
  { name:"Teapot Terrace", place:"Chapter 15 · Porcelain Row", sky:["#ffe8f0","#ffb3c9"], far:"#d98aa8", ground:"#a86a8a", ground2:"#86506e", kind:"teapot", diffs:11, time:220, hero:"shop", story:"Tea for two hundred, and the twin keeps swapping the good china.", tip:"Spouts point left or right — never both." },
  { name:"Rocket Yard", place:"Chapter 16 · Countdown Flats", sky:["#1b2350","#4a5aa8"], far:"#2e3870", ground:"#4a4a6e", ground2:"#34344e", kind:"rocket", diffs:11, time:220, hero:"gantry", night:true, story:"Launch at dawn. Someone repainted half the fleet on the night shift.", tip:"Fins change colour before liftoff." },
  { name:"Crystal Cavern", place:"Chapter 17 · The Singing Deep", sky:["#2a1e5c","#5c3a8e"], far:"#3d2a70", ground:"#4a3670", ground2:"#332452", kind:"gem", diffs:12, time:240, hero:"crystal", night:true, story:"Crystals sing in harmony — except the ones the twin retuned.", tip:"Gems that grow catch more light." },
  { name:"Penguin Parade", place:"Chapter 18 · The Final March", sky:["#d8f4ff","#8fd0ee"], far:"#7db8d9", ground:"#eef9ff", ground2:"#c4e2f2", kind:"penguin", diffs:12, time:240, hero:"igloo", story:"The last picture marches south. Every penguin accounted for, twice.", tip:"Scarves and bellies — check both." },
  { name:"Balloon Regatta", place:"Chapter 19 · Book III · Sky Harbor", sky:["#ffe3c2","#ff9e9e"], far:"#c97b8a", ground:"#7fbf7a", ground2:"#57945c", kind:"balloon", diffs:11, time:230, hero:"castle", story:"Book Three opens at dawn, when a hundred balloons argue with the wind — and the twin argues back.", tip:"Stripes change colour; baskets turn." },
  { name:"Honey Meadow", place:"Chapter 20 · The Buzzing Rows", sky:["#fff6c9","#ffd166"], far:"#d9a84e", ground:"#8fce62", ground2:"#63a843", kind:"bee", diffs:11, time:230, hero:"windmill", story:"The bees keep perfect accounts. Someone has been forging entries in the honey ledger.", tip:"Wings and stripes — count both." },
  { name:"Rainy Market", place:"Chapter 21 · Puddle Lane", sky:["#b8cfe8","#7d9cc4"], far:"#5d7ea6", ground:"#6b7f96", ground2:"#4c5e73", kind:"umbrella", diffs:12, time:240, hero:"shop", story:"Rain polished every puddle into a mirror. The twin polished a few umbrellas too.", tip:"Umbrella panels swap colours in the rain." },
  { name:"Coral Railway", place:"Chapter 22 · The Undersea Line", sky:["#a8ecff","#3fb6c9"], far:"#2b8aa6", ground:"#2e7d9e", ground2:"#1f5e7a", kind:"train", diffs:12, time:240, hero:"lighthouse", story:"The little train runs beneath the waves, and its carriages keep changing their paint.", tip:"Chimneys, windows, wheels — in that order." },
  { name:"Firefly Forest", place:"Chapter 23 · The Glowing Deep", sky:["#14264a","#2e5e6e"], far:"#1d3a4a", ground:"#24503e", ground2:"#16352a", kind:"firefly", diffs:13, time:260, hero:"tree", night:true, story:"Ten thousand fireflies spell a message. The twin edited a few letters.", tip:"Glows grow and shrink — watch the halos." },
  { name:"Dragon Castle", place:"Chapter 24 · The Final Page", sky:["#ffd9a8","#ff8f6b"], far:"#a65d7d", ground:"#7a9e5f", ground2:"#577544", kind:"dragon", diffs:14, time:300, hero:"castle", story:"The last page guards a castle of dragons. Set it straight and the storybook closes itself.", tip:"Wings, horns and tails — the grand sweep." },
];
export const PALETTES = Array.from({length:24},(_,i)=>[
  ["#e74c3c","#f39c12","#f1c40f","#9b59b6","#e84393","#ffffff"],
  ["#ffffff","#e74c3c","#2980b9","#f39c12","#16a085","#fdcb6e"],
  ["#e84393","#fdcb6e","#e17055","#a29bfe","#00b894","#ffffff"],
  ["#e74c3c","#f5f6fa","#e67e22","#c0392b","#f1c40f","#a29bfe"],
  ["#fdcb6e","#e84393","#00cec9","#a29bfe","#fab1a0","#ffeaa7"],
  ["#fd79a8","#fdcb6e","#00b894","#e17055","#74b9ff","#ffffff"],
][i%6]);
export function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
export function buildField(levelIndex,seed){
  const rand=rng(seed*7919+levelIndex*104729+101),items=[];
  [0.50,0.575,0.655,0.74,0.825,0.91].forEach((ry,row)=>{
    const count=7+row;
    for(let i=0;i<count;i++)items.push({x:0.045+0.91*(i+0.5+(row%2?0.22:-0.1))/count+(rand()-0.5)*0.022,
      y:ry+(rand()-0.5)*0.024,s:0.5+row*0.17+rand()*0.14,c:Math.floor(rand()*6),flip:rand()>0.5,row});
  });
  const sky=Array.from({length:26},()=>({x:0.03+rand()*0.94,y:0.04+rand()*0.34,s:0.5+rand()*0.9,c:Math.floor(rand()*6)}));
  const props=Array.from({length:150},()=>({x:rand(),y:0.47+rand()*0.52,s:0.5+rand(),k:Math.floor(rand()*4),c:Math.floor(rand()*6)}));
  const garland=Array.from({length:22},(_,i)=>({x:0.03+0.94*i/21,y:0.40+Math.sin(i/21*Math.PI)*0.035,c:Math.floor(rand()*6)}));
  const clouds=Array.from({length:7},()=>({x:0.08+rand()*0.84,y:0.06+rand()*0.2,s:0.7+rand()*0.9}));
  return{items,sky,props,clouds,garland};
}
const TYPES=["color","gone","grow","swap","extra","color","shrink","swap","gone","grow","color","extra"];
export function buildDifferences(level,field,seed){
  const rand=rng(seed*31+7);
  const pool=field.items.map((_,i)=>i).filter(i=>field.items[i].row>0),diffs=[];
  for(let d=0;d<level.diffs;d++){
    const pick=pool.splice(Math.floor(rand()*pool.length),1)[0],item=field.items[pick],type=TYPES[d%TYPES.length];
    diffs.push({index:pick,type,x:item.x,y:item.y,r:0.05+item.s*0.022,label:labelFor(level.kind,type),found:false});
  }
  return diffs;
}
function labelFor(kind,type){
  const noun={flower:"flower",boat:"boat",cake:"pastry",mushroom:"mushroom",lantern:"lantern",shell:"shell",book:"book",snowman:"snow friend",cactus:"cactus",gear:"gear",star:"star charm",butterfly:"butterfly",kite:"kite",pumpkin:"pumpkin",teapot:"teapot",rocket:"rocket",gem:"crystal",penguin:"penguin",balloon:"balloon",bee:"bee",umbrella:"umbrella",train:"train carriage",firefly:"firefly",dragon:"dragon"}[kind]||"object";
  return{gone:`A ${noun} vanished`,color:`A ${noun} changed colour`,grow:`A ${noun} grew`,shrink:`A ${noun} shrank`,swap:`A ${noun} turned around`,extra:`A ${noun} appeared`}[type];
}
export const ACHIEVEMENTS=[
  {id:"first",icon:"✦",name:"First Ring",desc:"Find your first difference"},
  {id:"sharp",icon:"◎",name:"Sharp Eyes",desc:"Finish a picture with no misses"},
  {id:"swift",icon:"⚡",name:"Swift Sweep",desc:"Finish with 60+ seconds to spare"},
  {id:"streak5",icon:"🔥",name:"On a Roll",desc:"Chain a streak of 5"},
  {id:"streak10",icon:"🌟",name:"Unstoppable",desc:"Chain a streak of 10"},
  {id:"nohint",icon:"🦉",name:"Owl's Pride",desc:"Finish without a hint"},
  {id:"book1",icon:"📖",name:"Book One Done",desc:"Complete chapters 1–12"},
  {id:"book2",icon:"📚",name:"Book Two Done",desc:"Complete chapters 13–18"},
  {id:"book3",icon:"👑",name:"Story Master",desc:"Complete all 24 chapters"},
  {id:"stars36",icon:"★★★",name:"Star Collector",desc:"Earn 36 stars total"},
  {id:"stars60",icon:"💫",name:"Constellation",desc:"Earn 60 stars total"},
  {id:"daily",icon:"☀",name:"Daily Reader",desc:"Complete a Daily Picture"},
  {id:"endless5",icon:"∞",name:"Trail Walker",desc:"Clear 5 Endless rounds"},
  {id:"endless10",icon:"🌀",name:"Trail Legend",desc:"Clear 10 Endless rounds"},
  {id:"blitz",icon:"⏱",name:"Blitz Brain",desc:"Clear a Blitz picture"},
  {id:"hardcore",icon:"💀",name:"Iron Eyes",desc:"Clear a Hardcore picture"},
  {id:"found100",icon:"🔎",name:"Hundred Rings",desc:"Find 100 differences in total"},
];
