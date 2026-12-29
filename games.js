const art = s => `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
const r = (x,y,w,h,f,rx=4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const c = (x,y,rad,f) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}"/>`;
const ICON = art(r(33,18,34,64,"#fff",12)+r(39,32,22,15,"#23345c")+r(25,28,9,16,"#23345c")+r(66,28,9,16,"#23345c")+r(25,60,9,16,"#23345c")+r(66,60,9,16,"#23345c"));
const GAMES = [];

// GameDistribution games: copy a block, remove the //, paste the game's details.
// embed = the src link from the game's embed code. thumb = the game's image link.
// GAMES.push({id:"my-game",name:"Game name",cat:"Racing",bg:"#5b3df5",
//   thumb:"https://...",embed:"https://html5.gamedistribution.com/GAME_ID/?gd_sdk_referrer_url=https://YOUR-SITE/play.html"});

// GameDistribution racing games: [name, game id]. Image: add a 3rd value (thumbnail link).
[
 ["Road Fury","ec9b6d7eae374439be31c6e33b1dbaf9"],
 ["Racing Go","5167c5a7d37849d0b3766111500e0146"],
 ["Traffic Racing","f3ee6674b4ea4579aeefd54d7bf388f0"],
 ["Road Race 3D","361861cb4a054a2eb13f0087013b4f83"],
 ["Nitro Speed Car Racing","e2c37fb0a56946fc834501cc3fd6556b"],
 ["Speed Circular Racer","115edac95f86421a80550e0e93437753"],
 ["Car Stunt Racing 3D","b0341d9ce1d746ae94d26c20f0c8f4fa"],
 ["Moto Racing Club","7b7589a56024471782001da722a20deb"],
 ["Desert Racing","88b6a27e765b454aae4959390b7409e4"],
 ["Hex Crash - Racing Game","84cbf5386bcd4f92937268658ed149fa"],
 ["Monster Truck Sky Racing","ab6d7d06d41f411db21dbe5c61a25c52"],
 ["Drag Race!","ad4c6d8aca7e4ff3b5386f938af1f19a"],
 ["Army Tank Driving Simulation Game","b515645857be450f8d047b7e2aacce5d"],
 ["Motorbike","939466b673784325be7725224abbd70d"],
 ["Sky Bike Stunt 3D","846aa5c70a104bafbb4b1d223a9771c0"],
 ["Two RX7 Drifters","f85eee6b515c4aecb0ef6c6563d05e39"],
 ["Death Drive","d9a35c6b2380469fbf5a269f03e3012d"],
 ["Trial 2 Player Moto Racing","a423303dc75f407a89c0d4b84e1bb098"],
 ["Motorbike Simulator Stunt Racing","3dda60fa4e9342baad03e0f61369d310"],
 ["2 Player Moto Racing","59dfc35fbb794d02b18413ff129285db"],
 ["Race Burnout Drift","4d5b297350de4764a878ca67de280099"],
 ["Drift n Nitro","449f1c44b02e4e9a8e1f1ab48e7af71f"],
 ["Crazy Driver","f80a7b7c72f646eabaf7a9d380140595"],
 ["Pixel Crash 3D","fd74263a513045f7b5d1415224cea3b9"],
 ["Wrecked","97db685f8fee48bea218ce80d94225f4"],
 ["Max Speed","48f3d14ced3646b781e256ca7f9bfa30"],
 ["Kizi Kart","921e9abf318844b288b378598a578ad8"],
 ["Real Drift Racing","ea044fe9f2014393989d4196a64d0424"]
].forEach(([name,gid,thumb])=>GAMES.push({id:"gd-"+gid,name,cat:"Racing",bg:["#5b3df5","#ff5a5f","#19b97a","#1ea7ee"][GAMES.length%4],art:ICON,thumb:IMAGES[name]||thumb||`https://img.gamedistribution.com/${gid}-512x384.jpg`,
 embed:`https://html5.gamedistribution.com/${gid}/?gd_sdk_referrer_url=`+encodeURIComponent(location.href)}));
// Car Stunt Racing 3D: use the GameMonetize version, which comes with its image.
Object.assign(GAMES.find(g=>g.name==="Car Stunt Racing 3D"),{embed:"https://html5.gamemonetize.co/w624cstu4ev9qnmuatvjk46l7sbr3ah8/",thumb:"https://img.gamemonetize.com/w624cstu4ev9qnmuatvjk46l7sbr3ah8/512x384.jpg"});
