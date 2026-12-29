const $=id=>document.getElementById(id),grid=$("grid"),search=$("search"),cats=$("cats"),heading=$("heading"),empty=$("empty");
let cat="All",limit=60;
const more=document.createElement("button");more.textContent="Load more";more.style.cssText="display:block;margin:28px auto 0";grid.after(more);
more.onclick=()=>{limit+=60;show()};
const pic=g=>`<span class="pic">${cover(g)}${g.thumb?`<img src="${g.thumb}" alt="" loading="lazy" onerror="nextImg(this)">`:""}</span>`;
const count={};GAMES.forEach(g=>count[g.cat]=(count[g.cat]||0)+1);
["All",...Object.keys(count).sort((a,b)=>count[b]-count[a]).slice(0,11)].forEach(name=>{
  const b=document.createElement("button");b.textContent=name;
  b.onclick=()=>{cat=name;limit=60;show()};cats.append(b);
});
const star=GAMES.filter(g=>g.thumb)[new Date().getDate()%28];
const hero=document.createElement("a");
if(star){hero.className="hero";hero.href="play.html?game="+star.id;
 hero.innerHTML=`<div><small>Game of the day, ${star.cat}</small><h2>${star.name}</h2><span class="play">Play now</span></div>${pic(star)}`;heading.before(hero)}
function show(){
  const q=search.value.trim().toLowerCase();
  const list=GAMES.filter(g=>(cat==="All"||g.cat===cat)&&g.name.toLowerCase().includes(q));
  grid.innerHTML=list.slice(0,limit).map(g=>`<a class="tile" href="play.html?game=${g.id}">${pic(g)}<b>${g.name}</b><small>${g.cat}</small></a>`).join("");
  heading.textContent=(cat==="All"?"All games":cat+" games");
  hero.hidden=cat!=="All"||!!q;
  more.hidden=list.length<=limit;empty.hidden=!!list.length;
  [...cats.children].forEach(b=>b.setAttribute("aria-pressed",b.textContent===cat));
}
search.oninput=()=>{limit=60;show()};show();
// Try other image sizes first; if none load, keep the card with its icon.
function nextImg(img){
  const n=Number(img.dataset.n||0),base=img.src.match(/^(https:\/\/img\.gamedistribution\.com\/[0-9a-f]{32})/)?.[1];
  const tries=base?[base+"-512x512.jpg",base+"-200x120.jpg",base+".jpg"]:[];
  if(n<tries.length){img.dataset.n=n+1;img.src=tries[n]}else img.remove();
}
// Own cover art, shown whenever a game's image does not load.
function cover(g){
  const h=[...g.name].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,7);
  const w=(x,y,r=11)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#12142b" stroke="#fff" stroke-width="3"/>`;
  const car=`<path d="M45 88 L60 68 H95 L115 88 H128 V102 H36 V90Z" fill="#fff"/>`+w(58,103)+w(108,103);
  const bike=w(52,100,15)+w(112,100,15)+`<path d="M52 100 L72 78 H98 L112 100 M72 78 L86 100 H52 M98 78 L94 64 H106" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const truck=`<path d="M38 60 H94 V72 H112 L126 88 V94 H38Z" fill="#fff"/>`+w(58,100,15)+w(108,100,15);
  const tank=`<path d="M66 66 H96 V80 H66Z M96 70 H132 V76 H96Z M42 80 H118 L126 94 H36Z" fill="#fff"/><rect x="36" y="94" width="90" height="18" rx="9" fill="#12142b" stroke="#fff" stroke-width="3"/>`;
  const art=/moto|bike/i.test(g.name)?bike:/truck/i.test(g.name)?truck:/tank|army/i.test(g.name)?tank:car;
  const words=g.name.toUpperCase().split(" "),lines=[""];
  words.forEach(t=>{const i=lines.length-1;if((lines[i]+" "+t).trim().length>16&&lines[i])lines.push(t);else lines[i]=(lines[i]+" "+t).trim()});
  return `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="120" fill="hsl(${h} 70% 45%)"/><circle cx="130" cy="28" r="34" fill="hsl(${(h+40)%360} 85% 62%)"/><path d="M0 92 L160 78 V120 H0Z" fill="#12142b" opacity=".45"/>${art}${lines.slice(0,3).map((t,i)=>`<text x="10" y="${20+i*14}" fill="#fff" font-size="12" font-weight="700" font-family="Outfit,sans-serif">${t}</text>`).join("")}</svg>`;
}
