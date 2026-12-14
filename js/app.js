const canvas=document.getElementById('vsCanvas'),ctx=canvas.getContext('2d'),toast=document.getElementById('toast');
const src=[document.createElement('canvas'),document.createElement('canvas')];
const circles=[document.createElement('canvas'),document.createElement('canvas')];
circles.forEach(c=>{c.width=520;c.height=520});
let currentRound='PRIMERA RONDA',currentMode='squircular',warpStrength=1,currentTheme='royal',activePasteTarget=1;
function notify(msg){toast.textContent=msg;toast.classList.remove('opacity-0');clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.add('opacity-0'),2300)}
function demo(c,name,tag,top,bottom,accent){
 c.width=720;c.height=900;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,900);g.addColorStop(0,top);g.addColorStop(1,bottom);x.fillStyle=g;x.fillRect(0,0,720,900);
 x.strokeStyle='#ffffff18';x.lineWidth=4;for(let y=-900;y<1800;y+=90){x.beginPath();x.moveTo(0,y);x.lineTo(720,y+430);x.stroke();x.beginPath();x.moveTo(720,y);x.lineTo(0,y+430);x.stroke()}
 const bg=x.createLinearGradient(40,70,680,290);bg.addColorStop(0,accent);bg.addColorStop(1,'#facc15');x.fillStyle=bg;x.beginPath();x.roundRect(45,70,630,220,24);x.fill();
 x.textAlign='center';x.font='bold 58px "Lilita One"';x.lineWidth=8;x.strokeStyle='#000';x.strokeText(name,360,430);x.fillStyle='#fff';x.fillText(name,360,430);x.font='bold 30px Inter';x.fillStyle='#cbd5e1';x.fillText(tag,360,480);x.font='bold 36px "Lilita One"';x.fillStyle='#fff';x.fillText('SOPAIPAS_CHILE',360,612);x.fillStyle='#fde047';x.fillText('LISTO PARA EL DUELO',360,755)
}
function transform(source,dest){
 const s=dest.width,h=s/2,R=h-4,sw=source.width,sh=source.height;if(!sw||!sh)return;
 const sc=source.getContext('2d'),data=sc.getImageData(0,0,sw,sh).data,out=dest.getContext('2d'),im=out.createImageData(s,s),d=im.data;
 for(let py=0;py<s;py++){let ny=(py-h+.5)/R,ny2=ny*ny;for(let px=0;px<s;px++){let nx=(px-h+.5)/R,r2=nx*nx+ny2;if(r2>1)continue;let u,v;
 if(currentMode==='squircular'){let x2=nx*nx,y2=ny2;if(r2<1e-9){u=0;v=0}else if(Math.abs(ny)<1e-5){u=nx;v=0}else if(Math.abs(nx)<1e-5){u=0;v=ny}else{let inner=Math.max(0,r2*r2-4*warpStrength*x2*y2),disc=Math.max(0,r2-Math.sqrt(inner));u=Math.sign(nx)*Math.sqrt(Math.max(0,disc/(2*y2)));v=Math.sign(ny)*Math.sqrt(Math.max(0,disc/(2*x2)))}}else{let mw=Math.sqrt(Math.max(1e-6,1-ny2));u=nx/mw;v=ny}
 u=Math.max(-1,Math.min(1,u));v=Math.max(-1,Math.min(1,v));let sx=(u+1)*.5*(sw-1),sy=(v+1)*.5*(sh-1),x0=Math.floor(sx),y0=Math.floor(sy),x1=Math.min(sw-1,x0+1),y1=Math.min(sh-1,y0+1),fx=sx-x0,fy=sy-y0,ids=[(y0*sw+x0)*4,(y0*sw+x1)*4,(y1*sw+x0)*4,(y1*sw+x1)*4],ws=[(1-fx)*(1-fy),fx*(1-fy),(1-fx)*fy,fx*fy],oi=(py*s+px)*4;
 for(let k=0;k<3;k++)d[oi+k]=data[ids[0]+k]*ws[0]+data[ids[1]+k]*ws[1]+data[ids[2]+k]*ws[2]+data[ids[3]+k]*ws[3];let edge=(1-Math.sqrt(r2))*R;d[oi+3]=edge<1.5?Math.max(0,edge/1.5*255):255;
 }}out.putImageData(im,0,0)
}
function drawPlayerFrame(x,y,r,side){
 const blue=side===1,main=blue?'#38c9ff':'#ff536f',deep=blue?'#075985':'#881337',light=blue?'#c7f2ff':'#ffd0d9';
 ctx.save();
 // diffuse outer aura
 let aura=ctx.createRadialGradient(x,y,r-10,x,y,r+45);aura.addColorStop(0,main+'00');aura.addColorStop(.78,main+'20');aura.addColorStop(1,main+'00');ctx.fillStyle=aura;ctx.beginPath();ctx.arc(x,y,r+48,0,Math.PI*2);ctx.fill();
 // heavy segmented metallic outer ring
 for(let i=0;i<48;i++){
  const a=i*Math.PI*2/48,major=i%3===0,ri=r+17,ro=r+(major?43:32);
  ctx.beginPath();ctx.moveTo(x+Math.cos(a)*ri,y+Math.sin(a)*ri);ctx.lineTo(x+Math.cos(a)*ro,y+Math.sin(a)*ro);
  ctx.strokeStyle=major?light:(i%2?main+'bb':'#94a3b8');ctx.lineWidth=major?7:4;ctx.lineCap='square';ctx.shadowColor=main;ctx.shadowBlur=major?9:2;ctx.stroke();
 }
 ctx.shadowBlur=0;
 for(let k=0;k<4;k++){
  ctx.beginPath();ctx.arc(x,y,r+10+k*7,0,Math.PI*2);ctx.strokeStyle=['#e2e8f0',deep,light,'#0f172a'][k];ctx.lineWidth=[5,5,2,2][k];ctx.stroke();
 }
 // armor plates every 45 degrees
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,px=x+Math.cos(a)*(r+25),py=y+Math.sin(a)*(r+25);
  ctx.save();ctx.translate(px,py);ctx.rotate(a+Math.PI/2);let g=ctx.createLinearGradient(-12,-8,12,8);g.addColorStop(0,'#f8fafc');g.addColorStop(.45,main);g.addColorStop(1,deep);
  ctx.fillStyle=g;ctx.strokeStyle=light;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-15,-9);ctx.lineTo(11,-9);ctx.lineTo(16,0);ctx.lineTo(11,9);ctx.lineTo(-15,9);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 }
 // bolts
 for(let i=0;i<16;i++){let a=i*Math.PI/8;ctx.beginPath();ctx.arc(x+Math.cos(a)*(r+19),y+Math.sin(a)*(r+19),3.3,0,Math.PI*2);ctx.fillStyle='#f8fafc';ctx.fill();ctx.strokeStyle=deep;ctx.lineWidth=2;ctx.stroke()}
 // inner rim
 ctx.beginPath();ctx.arc(x,y,r-2,0,Math.PI*2);ctx.strokeStyle=main;ctx.lineWidth=3;ctx.shadowColor=main;ctx.shadowBlur=15;ctx.stroke();ctx.shadowBlur=0;
 ctx.restore();
}

function drawVsShield(x,y){
 ctx.save();ctx.translate(x,y);ctx.shadowColor='#fbbf24';ctx.shadowBlur=32;
 const p=[[-80,-42],[-43,-62],[-15,-91],[0,-112],[15,-91],[43,-62],[80,-42],[57,9],[40,55],[0,94],[-40,55],[-57,9]];
 ctx.beginPath();p.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();
 let g=ctx.createLinearGradient(-75,-100,75,100);g.addColorStop(0,'#fff7c2');g.addColorStop(.2,'#fbbf24');g.addColorStop(.48,'#92400e');g.addColorStop(.72,'#fcd34d');g.addColorStop(1,'#451a03');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#e0f2fe';ctx.stroke();ctx.shadowBlur=0;
 ctx.beginPath();ctx.moveTo(-59,-34);ctx.lineTo(-25,-48);ctx.lineTo(0,-78);ctx.lineTo(25,-48);ctx.lineTo(59,-34);ctx.lineTo(39,18);ctx.lineTo(0,73);ctx.lineTo(-39,18);ctx.closePath();ctx.strokeStyle='#78350f';ctx.lineWidth=4;ctx.stroke();
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 76px "Lilita One"';ctx.lineWidth=12;ctx.strokeStyle='#451a03';ctx.strokeText('VS',0,4);ctx.fillStyle='#fff8db';ctx.fillText('VS',0,4);
 // tiny crown at top of shield
 ctx.beginPath();ctx.moveTo(-19,-91);ctx.lineTo(-24,-108);ctx.lineTo(-9,-99);ctx.lineTo(0,-116);ctx.lineTo(9,-99);ctx.lineTo(24,-108);ctx.lineTo(19,-91);ctx.closePath();ctx.fillStyle='#fef3c7';ctx.fill();ctx.strokeStyle='#92400e';ctx.lineWidth=2;ctx.stroke();ctx.restore();
}

function namePlate(x,y,text,color){
 if(!text.trim())return;ctx.save();let t=text.trim().toUpperCase();ctx.font='bold 29px "Lilita One"';let w=Math.min(360,Math.max(220,ctx.measureText(t).width+58));
 let g=ctx.createLinearGradient(x-w/2,y-25,x+w/2,y+25);g.addColorStop(0,'#0b1729');g.addColorStop(.5,'#1e293b');g.addColorStop(1,'#080d18');
 ctx.shadowColor=color;ctx.shadowBlur=18;ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x-w/2,y-25,w,50,14);ctx.fill();ctx.shadowBlur=0;ctx.lineWidth=4;ctx.strokeStyle=color;ctx.stroke();
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 29px "Lilita One"';ctx.lineWidth=5;ctx.strokeStyle='#020617';ctx.strokeText(t,x,y+1);ctx.fillStyle='#fff';ctx.fillText(t,x,y+1);ctx.restore();
}
function render(){
 const W=canvas.width,H=canvas.height;ctx.clearRect(0,0,W,H);
 let left,right,edge;
 if(currentTheme==='gold'){left=['#071626','#164e63','#1e3a8a'];right=['#1b1020','#713f12','#7f1d1d'];edge='#fde68a'}
 else if(currentTheme==='fire'){left=['#06172b','#075985','#1d4ed8'];right=['#260b16','#991b1b','#450a0a'];edge='#fed7aa'}
 else if(currentTheme==='epic'){left=['#100b24','#312e81','#581c87'];right=['#210d37','#701a75','#9d174d'];edge='#f5d0fe'}
 else{left=['#06172b','#075985','#1d4ed8'];right=['#190d1b','#881337','#be123c'];edge='#fcdca0'}
 // Split arena background with blue and red battle territories
 let bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,left[0]);bg.addColorStop(.25,left[1]);bg.addColorStop(.49,left[2]);bg.addColorStop(.51,right[0]);bg.addColorStop(.76,right[1]);bg.addColorStop(1,right[2]);ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 // arena perspective grid and angular stone panels
 ctx.save();ctx.strokeStyle='#dbeafe12';ctx.lineWidth=1;
 for(let x=0;x<W;x+=64){ctx.beginPath();ctx.moveTo(x,150);ctx.lineTo(x,660);ctx.stroke()}
 for(let y=160;y<680;y+=54){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 for(let i=-650;i<1900;i+=105){ctx.beginPath();ctx.moveTo(i,145);ctx.lineTo(i+370,H);ctx.stroke()}
 ctx.restore();
 // energy glow behind each fighter frame
 [[292,445,'#0ea5e9'],[988,445,'#e11d48']].forEach(v=>{let a=ctx.createRadialGradient(v[0],v[1],10,v[0],v[1],350);a.addColorStop(0,v[2]+'66');a.addColorStop(.55,v[2]+'20');a.addColorStop(1,v[2]+'00');ctx.fillStyle=a;ctx.fillRect(v[0]-360,v[1]-360,720,720)});
 // central lightning seam
 let seam=ctx.createLinearGradient(600,0,680,H);seam.addColorStop(0,'#38bdf800');seam.addColorStop(.45,'#e0f2feaa');seam.addColorStop(.53,'#fbbf24aa');seam.addColorStop(1,'#fb718500');ctx.fillStyle=seam;ctx.fillRect(600,0,80,H);
 // Outer HUD frame and four luminous corner brackets
 ctx.strokeStyle=edge;ctx.lineWidth=3;ctx.strokeRect(13,13,W-26,H-26);ctx.strokeStyle='#ffffff55';ctx.lineWidth=1.2;ctx.strokeRect(24,24,W-48,H-48);
 function corner(x,y,sx,sy,c){ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.strokeStyle=c;ctx.shadowColor=c;ctx.shadowBlur=17;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,100);ctx.lineTo(0,25);ctx.quadraticCurveTo(0,0,25,0);ctx.lineTo(190,0);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(20,108);ctx.lineTo(20,39);ctx.quadraticCurveTo(20,20,39,20);ctx.lineTo(210,20);ctx.stroke();ctx.restore()}
 corner(17,17,1,1,'#38bdf8');corner(W-17,17,-1,1,'#fbbf24');corner(17,H-17,1,-1,'#38bdf8');corner(W-17,H-17,-1,-1,'#fb7185');
 // Permanent Clash Royale identity
 ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.shadowColor='#000';ctx.shadowBlur=9;
 ctx.font='800 18px Inter';ctx.fillStyle='#f8dfa0';ctx.fillText('♛  CLASH ROYALE  •  TORNEO DE CLAN  ♛',640,51);
 let title=(document.getElementById('tournamentTitle').value.trim()||'TORNEO SOPAIPAS_CHILE').toUpperCase();let fs=title.length>27?31:title.length>20?36:42;ctx.font=`bold ${fs}px "Lilita One"`;ctx.fillStyle='#fff';ctx.fillText(title,640,94);ctx.shadowBlur=0;
 // clan name shield
 let sh=ctx.createLinearGradient(490,0,790,0);sh.addColorStop(0,'#0b1729');sh.addColorStop(.5,'#334155');sh.addColorStop(1,'#0b1729');ctx.fillStyle=sh;ctx.beginPath();ctx.roundRect(490,108,300,38,13);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=edge;ctx.stroke();
 ctx.font='bold 18px "Lilita One"';ctx.fillStyle='#fcd34d';ctx.textBaseline='middle';ctx.fillText('⚔  SOPAIPAS_CHILE  ⚔',640,127);
 // gold round banner
 let round=(document.getElementById('customRoundInput').value.trim()||currentRound).toUpperCase();ctx.font='bold 43px "Lilita One"';let rw=Math.min(900,Math.max(440,ctx.measureText(round).width+110)),rx=(W-rw)/2,ry=166;
 ctx.save();ctx.shadowColor='#f59e0b';ctx.shadowBlur=25;let rg=ctx.createLinearGradient(rx,ry,rx+rw,ry+72);rg.addColorStop(0,'#78350f');rg.addColorStop(.17,'#fef3c7');rg.addColorStop(.5,'#f59e0b');rg.addColorStop(.83,'#b45309');rg.addColorStop(1,'#451a03');ctx.fillStyle=rg;ctx.beginPath();ctx.roundRect(rx,ry,rw,72,18);ctx.fill();ctx.shadowBlur=0;ctx.lineWidth=5;ctx.strokeStyle='#ffedb0';ctx.stroke();ctx.beginPath();ctx.roundRect(rx+10,ry+9,rw-20,54,11);ctx.lineWidth=2;ctx.strokeStyle='#7c2d12';ctx.stroke();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 41px "Lilita One"';ctx.lineWidth=7;ctx.strokeStyle='#451a03';ctx.strokeText(round,640,ry+37);ctx.fillStyle='#fff7d6';ctx.fillText(round,640,ry+37);ctx.restore();
 // large circular player arenas, deliberately clear for uploaded profile screenshots
 const p1=document.getElementById('p1NameInput').value,p2=document.getElementById('p2NameInput').value;const r=202,y=447,x1=300,x2=980;
 for(const x of [x1,x2]){ctx.beginPath();ctx.arc(x,y+10,r+42,0,Math.PI*2);ctx.fillStyle='#02061799';ctx.fill()}
 ctx.drawImage(circles[0],x1-r,y-r,r*2,r*2);drawPlayerFrame(x1,y,r,1);
 ctx.drawImage(circles[1],x2-r,y-r,r*2,r*2);drawPlayerFrame(x2,y,r,2);
 // central ornate VS shield overlaps both territories
 drawVsShield(640,449);
 namePlate(x1,680,p1,'#38bdf8');namePlate(x2,680,p2,'#fb7185');
 // signature footer
 ctx.fillStyle='#07111fee';ctx.beginPath();ctx.roundRect(315,684,650,25,9);ctx.fill();ctx.lineWidth=1.8;ctx.strokeStyle=edge;ctx.stroke();ctx.font='bold 14px Inter';ctx.fillStyle='#f8fafc';ctx.textBaseline='middle';ctx.fillText('SOPAIPAS_CHILE  •  COMPROMISO  •  LEALTAD  •  VICTORIA',640,696);
 ctx.font='bold 9px Inter';ctx.fillStyle='#bae6fd';ctx.fillText('COMUNIDAD COMPETITIVA CLASH ROYALE',640,716);
}

function update(){transform(src[0],circles[0]);transform(src[1],circles[1]);render()}
function loadImage(n,file){if(!file||!file.type.startsWith('image/'))return;let reader=new FileReader();reader.onload=e=>{let im=new Image();im.onload=()=>{let c=src[n-1];c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);document.getElementById('statusP'+n).textContent=im.width+' × '+im.height+' px';update();notify('Captura del jugador '+n+' cargada')};im.src=e.target.result};reader.readAsDataURL(file)}
[1,2].forEach(n=>{
 document.getElementById('fileInput'+n).addEventListener('change',e=>{if(e.target.files[0])loadImage(n,e.target.files[0])});
 const dz=document.getElementById('dropZone'+n);dz.addEventListener('click',()=>activePasteTarget=n);dz.addEventListener('focus',()=>activePasteTarget=n);
 dz.addEventListener('dragover',e=>{e.preventDefault();dz.classList.add('ring-2','ring-amber-400')});dz.addEventListener('dragleave',()=>dz.classList.remove('ring-2','ring-amber-400'));
 dz.addEventListener('drop',e=>{e.preventDefault();dz.classList.remove('ring-2','ring-amber-400');activePasteTarget=n;if(e.dataTransfer.files[0])loadImage(n,e.dataTransfer.files[0])});
 document.getElementById('btnPaste'+n).addEventListener('click',async e=>{e.stopPropagation();activePasteTarget=n;try{let items=await navigator.clipboard.read();for(let it of items){let type=it.types.find(t=>t.startsWith('image/'));if(type){loadImage(n,await it.getType(type));return}}notify('No hay imagen en el portapapeles')}catch{notify('Selecciona el jugador y pega con Ctrl + V')}})
});
window.addEventListener('paste',e=>{let items=e.clipboardData?.items;if(!items)return;for(let it of items)if(it.type.startsWith('image/')){loadImage(activePasteTarget,it.getAsFile());break}});
document.querySelectorAll('#roundButtons button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('#roundButtons button').forEach(x=>x.classList.remove('pill-active'));b.classList.add('pill-active');currentRound=b.dataset.round;document.getElementById('customRoundInput').value='';render()}));
['customRoundInput','tournamentTitle','p1NameInput','p2NameInput'].forEach(id=>document.getElementById(id).addEventListener('input',render));
document.getElementById('btnSwapPlayers').addEventListener('click',()=>{let a=document.createElement('canvas');a.width=src[0].width;a.height=src[0].height;a.getContext('2d').drawImage(src[0],0,0);src[0].width=src[1].width;src[0].height=src[1].height;src[0].getContext('2d').drawImage(src[1],0,0);src[1].width=a.width;src[1].height=a.height;src[1].getContext('2d').drawImage(a,0,0);let n1=document.getElementById('p1NameInput'),n2=document.getElementById('p2NameInput');[n1.value,n2.value]=[n2.value,n1.value];let s1=document.getElementById('statusP1'),s2=document.getElementById('statusP2');[s1.textContent,s2.textContent]=[s2.textContent,s1.textContent];update();notify('Jugadores intercambiados')});
document.querySelectorAll('.mode-btn').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.mode-btn').forEach(x=>x.classList.remove('pill-active'));b.classList.add('pill-active');currentMode=b.dataset.mode;update()}));
document.getElementById('warpStrength').addEventListener('input',e=>{warpStrength=Number(e.target.value)/100;document.getElementById('warpStrengthVal').textContent=e.target.value+'%';update()});
document.querySelectorAll('.theme-btn').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.theme-btn').forEach(x=>x.classList.remove('pill-active'));b.classList.add('pill-active');currentTheme=b.dataset.theme;render()}));
document.getElementById('btnDownloadPng').addEventListener('click',()=>{let slug=(document.getElementById('customRoundInput').value.trim()||currentRound).toLowerCase().replace(/\s+/g,'_');let a=document.createElement('a');a.download='sopaipas_chile_vs_'+slug+'.png';a.href=canvas.toDataURL('image/png');a.click();notify('Flyer PNG descargado')});
document.getElementById('btnCopyPng').addEventListener('click',()=>canvas.toBlob(async blob=>{try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);notify('Imagen copiada al portapapeles')}catch{notify('No se pudo copiar. Descarga el PNG')}},'image/png'));
(document.fonts?.ready||Promise.resolve()).then(()=>{
 demo(src[0],'JUGADOR 1','#TAG001','#164e96','#0f366b','#0284c7');demo(src[1],'JUGADOR 2','#TAG002','#7f1d1d','#450a0a','#ea580c');update();
});
