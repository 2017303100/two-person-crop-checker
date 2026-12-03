"use strict";
const byId = id => document.getElementById(id);
const img = byId("image"), vid = byId("video");
const sourceCanvas=byId("original"), cropCanvas=byId("preview");
let media=null, W=0, H=0, localURL="", active=0, isSample=false, generation=0, points=[null,null];
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
function geometry() {
  const [a,b]=byId("shape").value.split("/").map(Number);
  const width=Math.min(W,H*a/b), height=Math.min(H,W*b/a);
  const p=Number(byId("position").value)/100;
  return {x:(W-width)*p,y:(H-height)*p,width,height};
}
function selectMarker(i) {
  active=i;
  byId("pickA").setAttribute("aria-pressed",String(i===0));
  byId("pickB").setAttribute("aria-pressed",String(i===1));
}
function render(){
  if(!media||!W||!H)return;
  const g=geometry(), scale=Math.min(1,960/W,800/H);
  sourceCanvas.width=Math.max(1,Math.round(W*scale));sourceCanvas.height=Math.max(1,Math.round(H*scale));
  const c=sourceCanvas.getContext("2d");
  c.drawImage(media,0,0,sourceCanvas.width,sourceCanvas.height);
  c.save();c.beginPath();c.rect(0,0,sourceCanvas.width,sourceCanvas.height);
  c.rect(g.x*scale,g.y*scale,g.width*scale,g.height*scale);c.fillStyle="rgba(12,24,18,.43)";c.fill("evenodd");c.restore();
  c.strokeStyle="#ff8961";c.lineWidth=3;c.strokeRect(g.x*scale+1.5,g.y*scale+1.5,Math.max(0,g.width*scale-3),Math.max(0,g.height*scale-3));
  points.forEach((p,i)=>{
    if(!p)return;
    const x=p.x*scale,y=p.y*scale;
    c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.strokeStyle=i?"#82e4ff":"#ffe779";c.lineWidth=4;c.stroke();
    const lx=clamp(x+11,0,sourceCanvas.width-22),ly=clamp(y-11,1,sourceCanvas.height-22);
    c.fillStyle="#14231d";c.fillRect(lx,ly,20,21);c.font="bold 15px sans-serif";c.fillStyle="white";c.fillText(i?"B":"A",lx+4,ly+16);
  });
  const outScale=Math.min(1,620/g.width,620/g.height);
  cropCanvas.width=Math.max(1,Math.round(g.width*outScale));cropCanvas.height=Math.max(1,Math.round(g.height*outScale));
  cropCanvas.getContext("2d").drawImage(media,g.x,g.y,g.width,g.height,0,0,cropCanvas.width,cropCanvas.height);
  const present=points.filter(Boolean);
  const inside=present.filter(p=>p.x>=g.x-.01&&p.x<=g.x+g.width+.01&&p.y>=g.y-.01&&p.y<=g.y+g.height+.01).length;
  const possible=present.length===2&&Math.abs(points[1].x-points[0].x)<=g.width&&Math.abs(points[1].y-points[0].y)<=g.height;
  const status=present.length<2?"Mark both people on this frame.":inside===2?"Both markers are inside the crop.":possible?"Move the crop to include both markers.":"These markers are too far apart for one crop.";
  byId("status").textContent=status;
  const format=n=>Number(n.toFixed(1)).toLocaleString("en-US");
  byId("detail").textContent="Crop: "+format(g.width)+" × "+format(g.height)+" of "+format(W)+" × "+format(H)+" pixels. "+(present.length===2?inside+" of 2 markers currently visible.":"Choose A or B, then tap the source.");
  const horizontal=W-g.width>0.01,vertical=H-g.height>0.01;
  byId("position").disabled=!horizontal&&!vertical;
  byId("axis").textContent=horizontal?"Slide left or right.":vertical?"Slide up or down.":"The frame already matches this aspect ratio.";
  byId("fit").disabled=present.length<2||!possible;
  byId("download").disabled=false;
}
function place(x,y){
  if(!media||(media===vid&&vid.seeking))return;
  points[active]={x:clamp(x,0,W),y:clamp(y,0,H)};
  selectMarker(1-active);render();
}
sourceCanvas.addEventListener("click",event=>{
  const r=sourceCanvas.getBoundingClientRect();place((event.clientX-r.left)*W/r.width,(event.clientY-r.top)*H/r.height);
});
sourceCanvas.addEventListener("keydown",e=>{
  if(!media)return;
  if(e.key==="Enter"){e.preventDefault();if(!points[active])place(W/2,H/2);else selectMarker(1-active);return}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;
  e.preventDefault();const p=points[active]||{x:W/2,y:H/2};const step=e.shiftKey?10:1;
  points[active]={x:clamp(p.x+d[0]*step,0,W),y:clamp(p.y+d[1]*step,0,H)};render();
});
byId("fit").onclick=()=>{
  const g=geometry(), horizontal=W-g.width>.01;
  const span=horizontal?W-g.width:H-g.height;
  if(span>.01){
    const axis=horizontal?"x":"y",extent=horizontal?g.width:g.height;
    const raw=(points[0][axis]+points[1][axis]-extent)/2;
    byId("position").value=String(100*clamp(raw,0,span)/span);
  }
  render();
};
byId("pickA").onclick=()=>selectMarker(0);byId("pickB").onclick=()=>selectMarker(1);
byId("shape").onchange=render;byId("position").oninput=render;
function clearOld(){
  generation++;media=null;W=0;H=0;points=[null,null];selectMarker(0);
  img.onload=img.onerror=vid.onloadeddata=vid.onerror=vid.onseeked=null;
  vid.pause();vid.removeAttribute("src");vid.load();img.removeAttribute("src");
  if(localURL)URL.revokeObjectURL(localURL);localURL="";
  byId("videoControls").hidden=true;byId("position").value="50";byId("fit").disabled=byId("download").disabled=true;
  for(const canvas of [sourceCanvas,cropCanvas])canvas.getContext("2d").clearRect(0,0,canvas.width,canvas.height);
  byId("detail").textContent="";byId("status").textContent="Loading frame…";
}
function problem(){
  byId("source").textContent="This browser could not read the file. Try a JPEG, PNG, WebP or a browser-playable MP4.";
  byId("status").textContent="Choose another file or use the sample.";byId("detail").textContent="";
}
function load(file){
  clearOld();const token=generation;isSample=!file;
  if(file&&!file.type.startsWith("video/")&&!file.type.startsWith("image/")){problem();return}
  const video=Boolean(file&&file.type.startsWith("video/"));
  const el=video?vid:img;
  el.onerror=()=>{if(token===generation)problem()};
  function ready(){
    if(token!==generation)return;
    W=video?vid.videoWidth:img.naturalWidth;H=video?vid.videoHeight:img.naturalHeight;
    if(!W||!H){problem();return}
    media=el;
    if(isSample)points=[{x:W*.269,y:H*.203},{x:W*.721,y:H*.185}];
    byId("source").textContent=isSample?"Sample · two dancers at 0.2 seconds. A and B mark the centers of their faces.":"Selected locally · "+file.name;
    if(video&&Number.isFinite(vid.duration)){
      byId("videoControls").hidden=false;byId("time").max=String(Math.max(0,vid.duration-.05));byId("time").value="0";byId("stamp").textContent="0.00 s";
    }
    render();
  }
  if(video){vid.onloadeddata=ready;vid.onseeked=()=>{if(token===generation&&media){byId("stamp").textContent=vid.currentTime.toFixed(2)+" s";render()}}}
  else img.onload=ready;
  if(file)localURL=URL.createObjectURL(file);
  el.src=file?localURL:"sample.jpg";
}
byId("time").oninput=e=>{
  if(media!==vid)return;
  points=[null,null];selectMarker(0);vid.currentTime=Number(e.target.value);
  byId("status").textContent="Seeking frame…";byId("detail").textContent="";byId("download").disabled=true;byId("fit").disabled=true;
};
byId("file").onchange=e=>{if(e.target.files[0])load(e.target.files[0])};
byId("demo").onclick=()=>{byId("file").value="";load(null)};
byId("download").onclick=()=>{
  if(!media||(media===vid&&vid.seeking))return;
  const sheet=document.createElement("canvas");sheet.width=1200;sheet.height=820;const d=sheet.getContext("2d");
  d.fillStyle="#f5f2e9";d.fillRect(0,0,1200,820);d.fillStyle="#172722";d.font="bold 35px sans-serif";d.fillText(byId("status").textContent,35,56);
  d.font="23px sans-serif";d.fillText(byId("detail").textContent,35,99);
  const draw=(canvas,x,w)=>{const s=Math.min(w/canvas.width,555/canvas.height);d.drawImage(canvas,x+(w-canvas.width*s)/2,155+(555-canvas.height*s)/2,canvas.width*s,canvas.height*s)};
  draw(sourceCanvas,30,742);draw(cropCanvas,792,375);
  d.font="20px sans-serif";d.fillText("Source frame and markers",36,745);d.fillText("Crop preview",795,745);
  d.font="16px sans-serif";d.fillText(isSample?"AISwapLab · Sample footage by Kampus Production / Pexels 7554452":"AISwapLab · Local frame check",36,794);
  sheet.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="two-person-frame-check.png";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},"image/png");
};
const referralDomains = [
  ["quora.com", "quora"], ["linkedin.com", "linkedin"], ["lnkd.in", "linkedin"],
  ["youtube.com", "youtube"], ["youtu.be", "youtube"], ["blogspot.com", "blogger"],
];

function studioSource(referrer, landing) {
  if (referrer) {
    try {
      const origin = new URL(referrer);
      if (origin.protocol !== "https:" && origin.protocol !== "http:") return "";
      const domain = origin.hostname.toLowerCase();
      const match = referralDomains.find(([host]) => domain === host || domain.endsWith("." + host));
      return match ? match[1] : "";
    } catch {
      return "";
    }
  }
  const tag = landing.searchParams.get("utm_source");
  const campaign = landing.searchParams.get("utm_campaign");
  return campaign === "studio2" && referralDomains.some(([, source]) => source === tag) ? tag : "";
}

function labelStudioReferral(referrer, landing) {
  const source = studioSource(referrer, landing);
  const link = byId("studioLink");
  if (!source || !link) return;
  const url = new URL(link.href);
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", "framing_checker");
  url.searchParams.set("utm_campaign", "studio2");
  link.href = url.href;
}
labelStudioReferral(document.referrer, new URL(location.href));
load(null);
