import * as THREE from "three";

/*
  PHOTO SETUP:
  Put your own pictures in assets/photos/ and keep these filenames,
  or change the filenames and captions below.
*/
const PHOTO_CONFIG = [
  { file: "photo1.jpg", caption: "Where our story became special ❤️" },
  { file: "photo2.jpg", caption: "One of my favourite memories." },
  { file: "photo3.jpg", caption: "You make ordinary days beautiful." },
  { file: "photo4.jpg", caption: "Little moments, endless memories." },
  { file: "photo5.jpg", caption: "My favourite place is beside you." },
  { file: "photo6.jpg", caption: "And I would choose you again." },
  { file: "photo7.jpg", caption: "Every chapter is better with you." },
  { file: "photo8.jpg", caption: "My person. My favourite story. ❤️" }
];

const $ = (id) => document.getElementById(id);
const canvas = $("world");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x100c17);
scene.fog = new THREE.Fog(0x100c17, 20, 65);

const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 150);
camera.position.set(0, 5.2, 10);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const clock = new THREE.Clock();
const world = new THREE.Group();
scene.add(world);

scene.add(new THREE.HemisphereLight(0xffe9d1, 0x24172d, 1.7));
const keyLight = new THREE.DirectionalLight(0xffdba6, 2.1);
keyLight.position.set(-8, 15, 8);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
scene.add(keyLight);
const pinkLight = new THREE.PointLight(0xc66d9b, 55, 28);
pinkLight.position.set(0, 6, -9);
scene.add(pinkLight);
const goldLight = new THREE.PointLight(0xffd18a, 42, 25);
goldLight.position.set(0, 6, 5);
scene.add(goldLight);

const mat = (color, roughness=.55, metalness=.05) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const marble = mat(0x5b4b5c, .24, .32);
const dark = mat(0x211a29, .48, .2);
const gold = mat(0xd7ae70, .28, .7);
const cream = mat(0xf1dfc9, .5, .05);
const rose = mat(0xb75e7c, .42, .1);

function box(parent, w,h,d, material, x,y,z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material);
  mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
}
function cylinder(parent, rt, rb, h, material, x,y,z, seg=24) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg), material);
  mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
}
function makeRoom() {
  box(world, 42,.6,42, marble, 0,-.35,-5);
  // floor inlaid lines
  for (let i=-18;i<=18;i+=3) {
    const line = box(world, .025,.012,38, gold, i,.0,-5);
    line.material = new THREE.MeshStandardMaterial({color:0xb18a58,metalness:.8,roughness:.35,transparent:true,opacity:.45});
  }
  box(world, 42,.5,1, dark, 0,7,-25);
  box(world, 42,.5,1, dark, 0,7,15);
  box(world, 1,7,42, dark, -21,3.5,-5);
  box(world, 1,7,42, dark, 21,3.5,-5);
  // ceiling
  box(world, 42,.35,42, dark, 0,7.4,-5);
  // gold ceiling ribs and columns
  for(let z=-22;z<=12;z+=8){
    box(world, 42,.12,.16,gold,0,7.12,z);
    for(let x of [-18,18]){
      cylinder(world,.22,.3,7,gold,x,3.5,z);
      cylinder(world,.34,.34,.18,cream,x,.1,z);
      cylinder(world,.34,.34,.18,cream,x,6.9,z);
    }
  }
  // glowing ceiling panels
  for(let x=-12;x<=12;x+=8){
    const panel=box(world,4,.08,2,cream,x,7.15,-5);
    panel.material = new THREE.MeshStandardMaterial({color:0xffe7c5,emissive:0x8d5b42,emissiveIntensity:.65});
    const lamp=new THREE.PointLight(0xffdcae,22,14); lamp.position.set(x,6.6,-5); world.add(lamp);
  }
  // rear entrance arch
  box(world,12,.35,.5,gold,0,6.1,-24);
  box(world,.35,5,.5,gold,-6,3.6,-24);
  box(world,.35,5,.5,gold,6,3.6,-24);
  // planters
  for(const x of [-17,17]) for(const z of [-18,-5,8]){
    cylinder(world,.85,.95,.65,dark,x,.35,z);
    cylinder(world,.72,.8,.12,gold,x,.72,z);
    for(let k=0;k<5;k++){
      const stem=cylinder(world,.035,.05,1.5,mat(0x49634c),x+(Math.random()-.5)*.6,1.45,z+(Math.random()-.5)*.6);
      stem.rotation.z=(Math.random()-.5)*.6;
      const leaf=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),mat(0x567b58));
      leaf.scale.set(1.5,.45,.55); leaf.position.set(stem.position.x+.25,2.1+Math.random()*.3,stem.position.z); world.add(leaf);
    }
  }
  // wall sconces
  for(let z=-21;z<13;z+=5){
    for(const x of [-20.45,20.45]){
      const s=box(world,.15,1,.28,gold,x,4,z);
      const glow=new THREE.PointLight(0xffc987,10,8); glow.position.set(x*-1.01,4,z); world.add(glow);
    }
  }
}
makeRoom();

// Procedural human avatars: stylized game-like NPCs, no external model downloads.
function makeAvatar(isFemale=false) {
  const root = new THREE.Group();
  const skin = mat(isFemale?0xe7b99e:0xc99173);
  const outfit = mat(isFemale?0x9d536e:0x26364d,.42,.15);
  const trim = isFemale ? rose : gold;
  const hair = mat(isFemale?0x241821:0x211b1a);
  const head = new THREE.Group(); root.add(head);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.42,.78,5,10), outfit);
  torso.position.y=1.55; torso.castShadow=true; root.add(torso);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.12,16),gold); belt.position.y=1.2; root.add(belt);
  const neck=cylinder(root,.13,.14,.2,skin,0,2.05,0);
  const face=new THREE.Mesh(new THREE.SphereGeometry(.31,20,16),skin); face.position.y=2.34; face.scale.set(.88,1.1,.85); face.castShadow=true; root.add(face);
  const hairCap=new THREE.Mesh(new THREE.SphereGeometry(.325,18,12,0,Math.PI*2,0,Math.PI*.58),hair); hairCap.position.y=2.43; root.add(hairCap);
  if(isFemale){
    const backHair=new THREE.Mesh(new THREE.SphereGeometry(.31,16,12),hair); backHair.scale.set(1,1.45,.72); backHair.position.set(0,2.13,-.13); root.add(backHair);
  }
  // eyes
  const eyeMat=new THREE.MeshBasicMaterial({color:0x21151a});
  for(const x of [-.105,.105]){
    const eye=new THREE.Mesh(new THREE.SphereGeometry(.027,8,8),eyeMat); eye.position.set(x,2.36,.265); root.add(eye);
  }
  // arms, pivoted for animation
  const arms=[];
  for(const side of [-1,1]){
    const pivot=new THREE.Group(); pivot.position.set(side*.48,1.86,0); root.add(pivot);
    const upper=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.48,4,8),outfit); upper.position.y=-.34; upper.rotation.z=side*.12; pivot.add(upper);
    const hand=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),skin); hand.position.set(0,-.72,.02); pivot.add(hand);
    arms.push(pivot);
  }
  const legs=[];
  for(const side of [-1,1]){
    const pivot=new THREE.Group(); pivot.position.set(side*.19,.93,0); root.add(pivot);
    const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.16,.62,4,8),isFemale?mat(0x282333):mat(0x1d2635)); leg.position.y=-.42; pivot.add(leg);
    const shoe=new THREE.Mesh(new THREE.BoxGeometry(.28,.13,.43),dark); shoe.position.set(0,-.79,.08); pivot.add(shoe);
    legs.push(pivot);
  }
  const badge = new THREE.Group(); badge.position.y=3.05; root.add(badge);
  const badgePlate= new THREE.Mesh(new THREE.PlaneGeometry(1.45,.32),new THREE.MeshBasicMaterial({color:0x211722,transparent:true,opacity:.82,side:THREE.DoubleSide}));
  badge.add(badgePlate);
  return {root, head, torso, arms, legs, isFemale, badge};
}
const yvone = makeAvatar(true);
yvone.root.position.set(0,0,7);
world.add(yvone.root);
const hanz = makeAvatar(false);
hanz.root.position.set(0,0,-5);
hanz.root.rotation.y=Math.PI;
world.add(hanz.root);

// Gallery photo frames along both side walls, with placeholder cards until user adds files.
const photoMeshes=[];
const loader=new THREE.TextureLoader();
const placeholderCanvas=document.createElement("canvas");
placeholderCanvas.width=640; placeholderCanvas.height=420;
const ctx=placeholderCanvas.getContext("2d");
ctx.fillStyle="#322638"; ctx.fillRect(0,0,640,420);
ctx.strokeStyle="#d7ae70"; ctx.lineWidth=10; ctx.strokeRect(18,18,604,384);
ctx.fillStyle="#f2d7b0"; ctx.textAlign="center"; ctx.font="44px Georgia";
ctx.fillText("YOUR PHOTO HERE",320,195);
ctx.font="28px Georgia"; ctx.fillText("add photo in assets/photos",320,245);
const placeholderTexture=new THREE.CanvasTexture(placeholderCanvas);

PHOTO_CONFIG.forEach((p,i)=>{
  const side=i%2===0?-1:1;
  const row=Math.floor(i/2);
  const z=-18+row*7.2;
  const x=side*20.35;
  const frame=new THREE.Group(); frame.position.set(x,3.45,z); frame.rotation.y=side===-1?Math.PI/2:-Math.PI/2; world.add(frame);
  const backing=new THREE.Mesh(new THREE.BoxGeometry(3.5,2.55,.22),dark); backing.castShadow=true; frame.add(backing);
  const outer=new THREE.Mesh(new THREE.BoxGeometry(3.65,2.7,.12),gold); outer.position.z=.14; frame.add(outer);
  const inner=new THREE.Mesh(new THREE.PlaneGeometry(3.35,2.35),new THREE.MeshBasicMaterial({map:placeholderTexture})); inner.position.z=.22; frame.add(inner);
  const captionPlate=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.34),new THREE.MeshBasicMaterial({color:0x211722,transparent:true,opacity:.88,side:THREE.DoubleSide}));
  captionPlate.position.set(0,-1.55,.23); frame.add(captionPlate);
  const light=new THREE.PointLight(0xffd49b,7,6); light.position.set(0,1.25,1.1); frame.add(light);
  const photo={...p,frame,inner,light,index:i,visited:false};
  photoMeshes.push(photo);
  loader.load(`./assets/photos/${p.file}`, tex=>{
    tex.colorSpace=THREE.SRGBColorSpace;
    inner.material.map=tex; inner.material.needsUpdate=true;
  },undefined,()=>{ /* Keep the clear placeholder if no user photo exists yet. */ });
});

// Decorative centre display plinths
for(const z of [-15,-7,1,9]){
  cylinder(world,1.2,1.35,.35,dark,0,.18,z,32);
  cylinder(world,1.15,1.2,.1,gold,0,.4,z,32);
  const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(.25,1),new THREE.MeshStandardMaterial({color:0xd9b5c1,metalness:.6,roughness:.2,emissive:0x482237,emissiveIntensity:.4}));
  orb.position.set(0,.95,z); world.add(orb);
}

// Soft floating dust / petals
const dustCount=260, dustGeo=new THREE.BufferGeometry(), dustPos=[];
for(let i=0;i<dustCount;i++) dustPos.push((Math.random()-.5)*38,Math.random()*7,(Math.random()-.5)*38-5);
dustGeo.setAttribute("position",new THREE.Float32BufferAttribute(dustPos,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xf5d9b0,size:.055,transparent:true,opacity:.65}));
world.add(dust);

// Flower shower particles
let petals=[];
function startPetals(){
  for(let i=0;i<190;i++){
    const geo=new THREE.CircleGeometry(.09+Math.random()*.08,7);
    const m=new THREE.MeshBasicMaterial({color:[0xd95f82,0xf1b6c4,0xc94f70,0xf0d4a5][i%4],side:THREE.DoubleSide});
    const petal=new THREE.Mesh(geo,m);
    petal.position.set((Math.random()-.5)*30,7+Math.random()*12,(Math.random()-.5)*28-5);
    petal.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);
    petal.userData={speed:1.2+Math.random()*2,spin:(Math.random()-.5)*2,drift:(Math.random()-.5)*.8};
    world.add(petal); petals.push(petal);
  }
}

// Movement and camera
const keys={};
let mobileMove={forward:false,back:false,left:false,right:false};
let cameraYaw=0, cameraPitch=.22, dragging=false, lastX=0,lastY=0;
let phase="intro", dialogueIndex=0, noCount=0, soundOn=true;
let currentPhoto=-1, visitedCount=0, celebrationStart=0;
const dialogueLines=[
  "Hey beautiful, come with me. I've been waiting to show you something. ❤️",
  "I wanted to bring you somewhere that holds a little piece of us.",
  "Every picture here reminds me how lucky I am to have you.",
  "Take your time, my love. These are some of my favourite moments.",
  "There's just one last thing I want to show you..."
];
const hint=$("hint");
function show(el){el.classList.remove("hidden");}
function hide(el){el.classList.add("hidden");}
function setPhase(p){phase=p;}
function openDialogue(lines, after){
  let idx=0; $("dialogueText").textContent=lines[idx]; show($("dialogue"));
  $("dialogueNext").onclick=()=>{
    idx++;
    if(idx<lines.length){$("dialogueText").textContent=lines[idx];}
    else {hide($("dialogue")); after?.();}
  };
}
function faceEachOther(){
  const dx=hanz.root.position.x-yvone.root.position.x;
  const dz=hanz.root.position.z-yvone.root.position.z;
  yvone.root.rotation.y=Math.atan2(dx,dz);
  hanz.root.rotation.y=Math.atan2(-dx,-dz);
}
function beginGallery(){
  setPhase("gallery"); hide($("dialogue")); show($("hud"));
  hint.textContent="Explore the gallery and walk close to each framed memory";
  $("mobileInteract").textContent="CONTINUE";
}
function triggerProposal(){
  setPhase("proposal");
  faceEachOther();
  cameraYaw=0;
  hide($("hud")); hide($("photoCaption"));
  openDialogue([
    "Yvone, every picture tells a story...",
    "...but my favourite story is the one I'm living with you.",
    "Every memory with you means more than words can explain.",
    "And I don't want this beautiful story to ever end."
  ],()=>{
    setPhase("proposal");
    yvone.root.position.x=hanz.root.position.x;
    yvone.root.position.z=hanz.root.position.z+2.1;
    faceEachOther();
    $("proposal").classList.remove("hidden");
    kneel=true;
  });
}
let kneel=false;
$("startBtn").addEventListener("click",()=>{
  hide($("intro")); show($("hud")); show($("mobileControls"));
  setPhase("meet");
  openDialogue([dialogueLines[0]],beginGallery);
});
$("dialogueNext").addEventListener("click",()=>{});
$("yesBtn").addEventListener("click",()=>{
  hide($("proposal")); hide($("mobileControls")); setPhase("celebration");
  kneel=false; celebrationStart=clock.elapsedTime; startPetals();
  hanz.root.position.set(0,0,-1); yvone.root.position.set(0,0,1);
  faceEachOther();
  $("celebration").classList.remove("hidden");
});
$("noBtn").addEventListener("click",()=>{
  noCount++;
  const messages=[
    "Are you sure, my love? 🥺",
    "Please think again, my love. You know how much you mean to me. ❤️",
    "Again? After all these memories? 🥺",
    "Yvone, please say yes. You know how much I love you. ❤️",
    "Okay, now you're just breaking my heart. 😭 One last time... please? 🥺"
  ];
  $("noMessage").textContent=messages[Math.min(noCount-1,messages.length-1)];
  if(noCount>=5){$("noBtn").classList.add("hidden"); $("noMessage").textContent="No more NO button... just one YES from my favourite person? 🥺❤️";}
});
$("replayBtn").addEventListener("click",()=>location.reload());

// Sound: gentle synthesized ambient tones, no copyrighted song embedded.
let audioCtx=null, soundNodes=[];
function startSound(){
  if(!soundOn) return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==="suspended") audioCtx.resume();
    if(soundNodes.length) return;
    const master=audioCtx.createGain(); master.gain.value=.035; master.connect(audioCtx.destination);
    [196,246.94,293.66].forEach((freq,i)=>{
      const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
      osc.type="sine"; osc.frequency.value=freq; gain.gain.value=i===0?.5:.22;
      osc.connect(gain); gain.connect(master); osc.start(); soundNodes.push(osc,gain);
    });
    soundNodes.push(master);
  }catch(e){}
}
$("soundBtn").addEventListener("click",()=>{
  soundOn=!soundOn; $("soundBtn").textContent=soundOn?"♫ SOUND ON":"♫ SOUND OFF";
  if(soundOn) startSound(); else if(audioCtx) audioCtx.suspend();
});

// Keyboard + mobile controls
addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true; if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();});
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll("[data-move]").forEach(btn=>{
  const dir=btn.dataset.move;
  const on=()=>mobileMove[dir]=true, off=()=>mobileMove[dir]=false;
  btn.addEventListener("pointerdown",e=>{e.preventDefault();on();});
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>btn.addEventListener(ev,off));
});
$("mobileInteract").addEventListener("click",()=>{
  if(phase==="meet") $("dialogueNext").click();
  else if(phase==="gallery" && visitedCount>=PHOTO_CONFIG.length) triggerProposal();
});
canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;});
addEventListener("pointerup",()=>dragging=false);
addEventListener("pointermove",e=>{
  if(!dragging||phase==="proposal"||phase==="celebration")return;
  cameraYaw-=(e.clientX-lastX)*.004;
  cameraPitch=Math.max(-.05,Math.min(.55,cameraPitch+(e.clientY-lastY)*.002));
  lastX=e.clientX;lastY=e.clientY;
});

function distance(a,b){return a.position.distanceTo(b.position);}
function updateMovement(dt,t){
  if(!["gallery","meet"].includes(phase)) return;
  const forward=keys.w||keys.arrowup||mobileMove.forward;
  const back=keys.s||keys.arrowdown||mobileMove.back;
  const left=keys.a||keys.arrowleft||mobileMove.left;
  const right=keys.d||keys.arrowright||mobileMove.right;
  const v=new THREE.Vector3((right?1:0)-(left?1:0),0,(back?1:0)-(forward?1:0));
  const moving=v.lengthSq()>0;
  if(moving){
    v.normalize();
    const angle=cameraYaw;
    const dx=v.x*Math.cos(angle)+v.z*Math.sin(angle);
    const dz=-v.x*Math.sin(angle)+v.z*Math.cos(angle);
    yvone.root.position.x+=dx*dt*4.0;
    yvone.root.position.z+=dz*dt*4.0;
    yvone.root.position.x=THREE.MathUtils.clamp(yvone.root.position.x,-17.5,17.5);
    yvone.root.position.z=THREE.MathUtils.clamp(yvone.root.position.z,-22,12);
    yvone.root.rotation.y=Math.atan2(dx,dz);
    yvone.legs[0].rotation.x=Math.sin(t*9)*.55;
    yvone.legs[1].rotation.x=-Math.sin(t*9)*.55;
    yvone.arms[0].rotation.x=-Math.sin(t*9)*.25;
    yvone.arms[1].rotation.x=Math.sin(t*9)*.25;
  }else{
    yvone.legs.forEach(l=>l.rotation.x*=.85);
    yvone.arms.forEach((a,i)=>a.rotation.x=Math.sin(t*1.8+i)*.035);
  }
  // Keep avatars within the museum bounds; collision against display plinths is intentionally forgiving.
}
function updateGallery(){
  if(phase!=="gallery")return;
  let nearest=-1, nearDist=999;
  photoMeshes.forEach((p,i)=>{
    const d=yvone.root.position.distanceTo(p.frame.position);
    if(d<nearDist){nearDist=d;nearest=i;}
    if(d<4.2&&!p.visited){
      p.visited=true; visitedCount++;
      p.frame.scale.set(1.08,1.08,1.08);
      setTimeout(()=>p.frame.scale.set(1,1,1),650);
      $("captionText").textContent=p.caption; show($("photoCaption"));
      setTimeout(()=>{if(currentPhoto===i)hide($("photoCaption"));},4300);
      currentPhoto=i;
    }
  });
  if(visitedCount>=PHOTO_CONFIG.length){
    hint.textContent="All memories explored — return to Hanzallah for the final surprise";
    if(yvone.root.position.distanceTo(hanz.root.position)<4.3) triggerProposal();
  }else{
    hint.textContent=`Explore the memories · ${visitedCount}/${PHOTO_CONFIG.length} discovered`;
  }
  // NPC guides toward the next unvisited frame without moving unnaturally.
  const target=photoMeshes.find(p=>!p.visited);
  if(target && yvone.root.position.distanceTo(hanz.root.position)>5){
    hanz.root.rotation.y=Math.atan2(yvone.root.position.x-hanz.root.position.x,yvone.root.position.z-hanz.root.position.z);
  }else if(!target){
    hanz.root.rotation.y=Math.atan2(yvone.root.position.x-hanz.root.position.x,yvone.root.position.z-hanz.root.position.z);
  }
}
function updateCamera(dt){
  const target=new THREE.Vector3(yvone.root.position.x,1.55,yvone.root.position.z);
  const yaw=cameraYaw;
  const offset=new THREE.Vector3(Math.sin(yaw)*9,4.1+cameraPitch*4,Math.cos(yaw)*9);
  const desired=target.clone().add(offset);
  camera.position.lerp(desired,1-Math.pow(.001,dt));
  camera.lookAt(target.x,target.y+.15,target.z);
}
function updateNPCs(t){
  if(phase==="proposal" && kneel){
    hanz.root.position.lerp(new THREE.Vector3(yvone.root.position.x,0,yvone.root.position.z-1.4),.025);
    hanz.root.rotation.y=Math.PI;
    hanz.legs[0].rotation.x=-1.25; hanz.legs[1].rotation.x=-.15;
    hanz.torso.rotation.x=.08;
    hanz.arms[0].rotation.x=-1.2; hanz.arms[1].rotation.x=-1.2;
  }else if(phase==="celebration"){
    const elapsed=t-celebrationStart;
    // Lift the female avatar and rotate both together as a celebratory embrace.
    const lift=Math.min(1,elapsed*1.3);
    yvone.root.position.y=.9+Math.sin(t*3)*.12;
    const spin=elapsed*1.7;
    hanz.root.rotation.y=spin; yvone.root.rotation.y=spin+Math.PI;
    yvone.root.position.x=Math.sin(spin)*.7;
    yvone.root.position.z=1+Math.cos(spin)*.7;
    hanz.root.position.x=-Math.sin(spin)*.35;
    hanz.root.position.z=-1+Math.cos(spin)*.35;
    hanz.arms.forEach(a=>{a.rotation.x=-1.35;a.rotation.z=.25;});
    yvone.arms.forEach(a=>{a.rotation.x=-.8;a.rotation.z=.25;});
  }else{
    hanz.arms.forEach((a,i)=>a.rotation.x=Math.sin(t*1.5+i)*.04);
    hanz.head.rotation.y=Math.sin(t*.7)*.08;
  }
}
function updatePetals(dt,t){
  petals.forEach(p=>{
    p.position.y-=p.userData.speed*dt;
    p.position.x+=Math.sin(t+p.position.z)*dt*p.userData.drift;
    p.rotation.x+=dt*p.userData.spin; p.rotation.y+=dt*p.userData.spin;
    if(p.position.y<-.3){p.position.y=12+Math.random()*4;p.position.x=(Math.random()-.5)*30;p.position.z=(Math.random()-.5)*28-5;}
  });
}
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.04), t=clock.elapsedTime;
  updateMovement(dt,t);
  updateGallery();
  updateNPCs(t);
  if(phase!=="intro" && phase!=="proposal" && phase!=="celebration") updateCamera(dt);
  if(phase==="celebration"){updatePetals(dt,t);camera.position.lerp(new THREE.Vector3(0,7,11),.008);camera.lookAt(0,1.8,0);}
  dust.rotation.y=t*.008;
  renderer.render(scene,camera);
}
animate();

addEventListener("resize",()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
});

// Hide loading and show intro after the 3D scene is ready.
setTimeout(()=>{hide($("loading"));show($("intro"));},850);
