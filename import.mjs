// Run: node import.mjs   (Node 18+). Writes gd.js from the GameDistribution catalog feed.
import {writeFileSync,readFileSync} from "node:fs";
const PAGES=300; // 100 games per page
const SKIP=/subway|temple run|talking tom|sonic|minion|mario|angry birds|fruit ninja|candy crush|cut the rope|roblox|minecraft|ludo king|geometry dash|piano tiles|crossy road|plants vs|clash|shadow fight|hill climb racing|jetpack joyride|among us|squid/i;
const have=new Set([...readFileSync("games.js","utf8").matchAll(/[0-9a-f]{32}/g)].map(m=>m[0]));
const clean=s=>String(s).replace(/&amp;/g,"&").replace(/[<>"`]/g,"").trim();
const out=[];
for(let p=1;p<=PAGES;p++){
  let list;
  try{
    const res=await fetch(`https://catalog.api.gamedistribution.com/api/v2.0/rss/All/?collection=all&categories=All&tags=All&subType=all&type=all&mobile=all&rewarded=all&amount=100&page=${p}&format=json`);
    if(!res.ok)throw new Error("Feed error "+res.status);
    list=await res.json();
  }catch(e){console.log("Stopped at page "+p+": "+e.message);break}
  console.log("Page "+p+", games so far: "+out.length);
  if(!list.length)break;
  for(const g of list){
    const gid=g.Url?.match(/[0-9a-f]{32}/)?.[0],name=clean(g.Title||"");
    if(!gid||!name||have.has(gid)||SKIP.test(name))continue;
    have.add(gid);
    const assets=[].concat(g.Asset||[]);
    out.push([name,gid,clean([].concat(g.Category||[])[0]||"More"),assets.find(u=>/512x512/.test(u))||assets[0]||""]);
  }
}
if(out.length<200)throw new Error("Too few games, old gd.js kept");
writeFileSync("gd.js",`${JSON.stringify(out)}.forEach(([name,gid,cat,thumb])=>GAMES.push({id:"gd-"+gid,name,cat,thumb,bg:"#5b3df5",art:ICON,
embed:"https://html5.gamedistribution.com/"+gid+"/?gd_sdk_referrer_url="+encodeURIComponent(location.href)}));\n`);
console.log(out.length+" games added to gd.js");
