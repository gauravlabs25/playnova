const cv=document.getElementById("cv"),x=cv.getContext("2d");
const info=GAMES.find(g=>g.id===new URLSearchParams(location.search).get("game"))||GAMES[0];
document.getElementById("title").textContent=info.name;
if(info.embed){
 const f=document.createElement("iframe");f.src=info.embed;f.title=info.name;f.allow="autoplay; fullscreen";f.allowFullscreen=true;
 cv.replaceWith(f);
 document.getElementById("restart").onclick=()=>f.src=info.embed;
 document.getElementById("full").onclick=()=>f.requestFullscreen?.();
}else{
let score=0,state="ready",g,keys={},pointer=null;
const rnd=n=>Math.floor(Math.random()*n);
const box=(a,b,w,h,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,w,h,8);x.fill()};
const dot=(a,b,rad,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,rad,0,7);x.fill()};
const text=(t,a,b,s=28,f="#fff")=>{x.fillStyle=f;x.font=`600 ${s}px Outfit,sans-serif`;x.textAlign="center";x.textBaseline="middle";x.fillText(t,a,b)};
const end=(msg="Game over")=>{state=msg};

const G={
racing:{hint:"Arrow keys, or hold left / right side",
 init(){g={p:215,o:[],t:0}},
 step(d){const dir=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0)||(pointer?(pointer.x>240?1:-1):0);
  g.p=Math.max(90,Math.min(340,g.p+dir*320*d));g.t+=d;score+=d*10;
  if(g.t>Math.max(.55,1.1-score/300)){g.t=0;g.o.push({x:[90,215,340][rnd(3)],y:-80})}
  g.o.forEach(o=>{o.y+=(240+score)*d;if(Math.abs(o.x-g.p)<46&&o.y>310&&o.y<450)end()});g.o=g.o.filter(o=>o.y<500)},
 draw(){box(70,0,340,480,"#3a4a6b");for(let i=0;i<9;i++)box(237,(i*60+score*30)%540-60,6,34,"#fff");
  g.o.forEach(o=>box(o.x,o.y,50,76,"#ff5a5f"));box(g.p,375,50,76,"#ffd23f")}},
snake:{hint:"Arrow keys or swipe",
 init(){g={s:[[5,8],[4,8]],d:[1,0],n:[1,0],f:[11,8],t:0}},
 turn(a,b){if(a!==-g.d[0]||b!==-g.d[1])g.n=[a,b]},
 step(d){if((g.t+=d)<.13)return;g.t=0;g.d=g.n;const h=[g.s[0][0]+g.d[0],g.s[0][1]+g.d[1]];
  const eat=h[0]===g.f[0]&&h[1]===g.f[1],hit=p=>g.s.some(q=>q[0]===p[0]&&q[1]===p[1]);
  if(!eat)g.s.pop();if(h.some(v=>v<0||v>15)||hit(h))return end();g.s.unshift(h);
  if(eat){score+=10;do g.f=[rnd(16),rnd(16)];while(hit(g.f))}},
 draw(){g.s.forEach(p=>box(p[0]*30+1,p[1]*30+1,28,28,"#19d3a2"));dot(g.f[0]*30+15,g.f[1]*30+15,12,"#ffd23f")}},
"2048":{hint:"Arrow keys or swipe to merge tiles",
 init(){g=Array(16).fill(0);this.add();this.add()},
 add(){const e=g.map((v,i)=>v?-1:i).filter(i=>i>=0);if(e.length)g[e[rnd(e.length)]]=Math.random()<.9?2:4},
 turn(a,b){let moved=false;for(let l=0;l<4;l++){const ids=[0,1,2,3].map(k=>{const p=a+b>0?3-k:k;return a?l*4+p:p*4+l});
  const v=ids.map(i=>g[i]).filter(Boolean),out=[];for(let i=0;i<v.length;i++){if(v[i]===v[i+1]){out.push(v[i]*2);score+=v[i]*2;i++}else out.push(v[i])}
  ids.forEach((i,k)=>{if(g[i]!==(out[k]||0))moved=true;g[i]=out[k]||0})}
  if(moved)this.add();if(!g.some((v,i)=>!v||(i%4<3&&v===g[i+1])||v===g[i+4]))end()},
 draw(){g.forEach((v,i)=>{const a=i%4*118+7,b=(i>>2)*118+7;box(a,b,112,112,v?`hsl(${48-Math.log2(v)*9} 95% 58%)`:"#2b3b61");if(v)text(v,a+56,b+58,34,"#12213f")})}},
breaker:{hint:"Move mouse or finger, or use arrow keys",
 init(){g={p:240,x:240,y:400,vx:170,vy:-260,b:[...Array(32)].map((_,i)=>({x:i%8*58+9,y:(i>>3)*28+50}))}},
 step(d){if(pointer)g.p=pointer.x;g.p+=((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*420*d;g.p=Math.max(50,Math.min(430,g.p));
  g.x+=g.vx*d;g.y+=g.vy*d;if(g.x<9||g.x>471)g.vx=(g.x<9?1:-1)*Math.abs(g.vx);if(g.y<9)g.vy=Math.abs(g.vy);
  if(g.vy>0&&g.y>431&&g.y<448&&Math.abs(g.x-g.p)<58){g.vy=-Math.abs(g.vy);g.vx=(g.x-g.p)*6}
  const i=g.b.findIndex(b=>g.x>b.x-8&&g.x<b.x+60&&g.y>b.y-8&&g.y<b.y+30);
  if(i>=0){g.b.splice(i,1);g.vy*=-1;score+=10;if(!g.b.length)end("You win")}if(g.y>490)end()},
 draw(){g.b.forEach(b=>box(b.x,b.y,52,22,["#ff5a5f","#ffd23f","#19d3a2","#1ea7ee"][(b.y-50)/28]));box(g.p-50,440,100,14,"#fff");dot(g.x,g.y,9,"#fff")}},
memory:{hint:"Find all 8 pairs",
 init(){g={c:[..."AABBCCDDEEFFGGHH"].sort(()=>Math.random()-.5),open:[],done:[],t:0}},
 tap(a,b){const i=Math.floor(b/120)*4+Math.floor(a/120);if(g.open.length>1||g.open.includes(i)||g.done.includes(i))return;g.open.push(i);
  if(g.open.length===2){score+=1;if(g.c[g.open[0]]===g.c[g.open[1]]){g.done.push(...g.open);g.open=[];if(g.done.length===16)end("You win")}else g.t=.8}},
 step(d){if(g.t>0&&(g.t-=d)<=0)g.open=[]},
 draw(){g.c.forEach((v,i)=>{const a=i%4*120+8,b=(i>>2)*120+8,up=g.open.includes(i)||g.done.includes(i);box(a,b,104,104,up?"#fff":"#e8479c");text(up?v:"?",a+52,b+54,44,up?"#5b3df5":"#fff")})}},
hop:{hint:"Tap, click or press Space to fly",
 init(){g={y:240,v:0,p:[],t:2}},
 flap(){g.v=-330},
 step(d){g.v+=900*d;g.y+=g.v*d;if((g.t+=d)>1.6){g.t=0;g.p.push({x:480,h:60+rnd(200)})}
  g.p.forEach(p=>{p.x-=170*d;if(!p.s&&p.x<60){p.s=1;score++}if(p.x<134&&p.x+60>86&&(g.y-14<p.h||g.y+14>p.h+160))end()});
  g.p=g.p.filter(p=>p.x>-70);if(g.y<0||g.y>480)end()},
 draw(){g.p.forEach(p=>{box(p.x,-10,60,p.h+10,"#19d3a2");box(p.x,p.h+160,60,480,"#19d3a2")});dot(110,g.y,17,"#ffd23f")}}
};
const game=G[info.id];
document.getElementById("hint").textContent=game.hint;
function reset(){score=0;state="ready";keys={};game.init()}
function act(){if(state==="ready"){state="play";return false}if(state!=="play"){reset();return false}return true}
const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
addEventListener("keydown",e=>{if(!dirs[e.key]&&e.key!==" ")return;e.preventDefault();keys[e.key]=true;
 if(e.repeat||!act())return;if(dirs[e.key])game.turn?.(...dirs[e.key]);else game.flap?.()});
addEventListener("keyup",e=>keys[e.key]=false);
const pos=e=>{const b=cv.getBoundingClientRect(),s=Math.min(b.width,b.height);return{x:(e.clientX-b.left-(b.width-s)/2)*480/s,y:(e.clientY-b.top-(b.height-s)/2)*480/s}};
let start=null;
cv.onpointerdown=e=>{start=pos(e);if(!act())return;pointer=start;game.flap?.();
 if(game.tap&&start.x>=0&&start.x<480&&start.y>=0&&start.y<480)game.tap(start.x,start.y)};
cv.onpointermove=e=>{if(info.id==="breaker"||pointer)pointer=pos(e)};
addEventListener("pointerup",e=>{if(start&&state==="play"&&game.turn){const p=pos(e),a=p.x-start.x,b=p.y-start.y;
 if(Math.hypot(a,b)>25)Math.abs(a)>Math.abs(b)?game.turn(Math.sign(a),0):game.turn(0,Math.sign(b))}start=pointer=null});
addEventListener("pointercancel",()=>start=pointer=null);
document.getElementById("restart").onclick=e=>{e.target.blur();reset()};
document.getElementById("full").onclick=e=>{e.target.blur();cv.requestFullscreen?.()};
let last=0;
function loop(t){const d=Math.min((t-last)/1000,.04);last=t;
 if(state==="play")game.step?.(d);
 x.clearRect(0,0,480,480);game.draw();
 if(state!=="play"){x.fillStyle="#12213fcc";x.fillRect(0,0,480,480);text(state==="ready"?info.name:state,240,200,44);text(state==="ready"?"Tap to play":"Tap to play again",240,270,24)}
 document.getElementById("score").textContent=(info.id==="memory"?"Moves: ":"Score: ")+Math.floor(score);
 requestAnimationFrame(loop)}
cv.style.objectFit="contain";
reset();requestAnimationFrame(loop);
}
