const RAW=[
['Andhra Pradesh',16.51,80.52,27,5,'cloudy',14,70],
['Arunachal Pradesh',27.08,93.61,16,5,'rain',8,80],
['Assam',26.14,91.79,19,6,'cloudy',9,78],
['Bihar',25.59,85.14,19,7,'clear',10,62],
['Chhattisgarh',21.25,81.63,23,7,'clear',10,55],
['Delhi',28.61,77.21,18,7,'clear',11,46],
['Goa',15.5,73.83,28,4,'clear',13,72],
['Gujarat',23.22,72.65,23,7,'clear',14,45],
['Haryana',30.73,76.78,16,8,'clear',10,50],
['Himachal Pradesh',31.1,77.17,6,6,'snow',12,60],
['Jammu & Kashmir',34.08,74.8,3,5,'snow',14,66],
['Jharkhand',23.34,85.31,20,7,'clear',9,58],
['Karnataka',12.97,77.59,23,5,'cloudy',13,64],
['Kerala',8.52,76.94,28,3,'rain',12,82],
['Ladakh',34.15,77.58,-8,6,'snow',20,35],
['Madhya Pradesh',23.26,77.41,21,8,'clear',11,48],
['Maharashtra',19.08,72.88,28,4,'clear',14,66],
['Manipur',24.82,93.94,17,6,'cloudy',7,74],
['Meghalaya',25.57,91.88,14,5,'rain',9,85],
['Mizoram',23.73,92.72,18,5,'rain',8,80],
['Nagaland',25.67,94.11,15,5,'cloudy',7,76],
['Odisha',20.3,85.82,25,5,'cloudy',13,70],
['Punjab',30.73,75.84,15,8,'cloudy',9,60],
['Rajasthan',26.91,75.79,20,9,'clear',12,38],
['Sikkim',27.33,88.61,8,5,'storm',10,78],
['Tamil Nadu',13.08,80.27,27,4,'storm',16,78],
['Telangana',17.39,78.48,24,7,'clear',11,52],
['Tripura',23.83,91.28,22,6,'cloudy',8,72],
['Uttar Pradesh',26.85,80.95,18,7,'cloudy',9,64],
['Uttarakhand',30.32,78.03,12,8,'cloudy',9,58],
['West Bengal',22.57,88.36,23,6,'clear',10,66]
];
const CITIES=RAW.map(r=>({n:r[0],lat:r[1],lon:r[2],base:r[3],amp:r[4],c:r[5],w:r[6],h:r[7]}));
const ICON={clear:'☀️',cloudy:'☁️',rain:'🌧️',snow:'❄️',storm:'⛈️'};
const NAME={clear:'Clear skies',cloudy:'Overcast',rain:'Rainy',snow:'Snowfall',storm:'Thunderstorm'};
const SKY=[[0,'#070b24','#161d4a'],[5,'#1b2250','#4a3f7a'],[6.5,'#4a5a9a','#ff9a6b'],[9,'#3d8fe8','#a8d8ff'],[13,'#2f86f0','#bfe3ff'],[17,'#4a6fc0','#ffb27a'],[18.5,'#5b4a9a','#ff6f61'],[20,'#1b2250','#3a2f6a'],[24,'#070b24','#161d4a']];
let city=CITIES.find(c=>c.n==='Delhi'),F=false,hour=new Date().getHours()+new Date().getMinutes()/60,hourly=[],live=false;

const $=id=>document.getElementById(id);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const css=a=>`rgb(${a.map(Math.round)})`;
function sky(h,cond){
  let i=0;while(SKY[i+1][0]<h)i++;
  const t=(h-SKY[i][0])/(SKY[i+1][0]-SKY[i][0]);
  let top=mix(hex(SKY[i][1]),hex(SKY[i+1][1]),t),bot=mix(hex(SKY[i][2]),hex(SKY[i+1][2]),t);
  const g={clear:0,cloudy:.4,rain:.55,snow:.35,storm:.75}[cond];
  const gray=[90,98,115];
  return [mix(top,gray,g*.7),mix(bot,gray,g)];
}
const deg=t=>F?Math.round(t*9/5+32):Math.round(t);
const u=()=>F?'°F':'°C';

function demo(c){
  return Array.from({length:24},(_,h)=>c.base+c.amp*Math.sin((h-9)/24*Math.PI*2));
}
function tempAt(h){
  const a=Math.floor(h)%24,b=(a+1)%24,f=h-Math.floor(h);
  return hourly[a]+(hourly[b]-hourly[a])*f;
}
function fmt(h){
  const H=Math.floor(h),M=Math.floor((h-H)*60);
  return String(H).padStart(2,'0')+':'+String(M).padStart(2,'0');
}

function buildCities(){
  const box=$('cities');box.innerHTML='';
  const sel=document.createElement('select');
  sel.className='chip on';sel.setAttribute('aria-label','Choose state');
  CITIES.forEach((c,i)=>{
    const o=document.createElement('option');
    o.value=i;o.textContent=c.n;if(c===city)o.selected=true;
    sel.appendChild(o);
  });
  sel.onchange=()=>{city=CITIES[sel.value];load()};
  box.appendChild(sel);
  const u2=document.createElement('button');
  u2.className='unit';u2.textContent=u().replace('°','° ');
  u2.onclick=()=>{F=!F;buildCities();render()};
  box.appendChild(u2);
}

async function load(){
  hourly=demo(city);live=false;
  buildCities();render();
  try{
    const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&hourly=temperature_2m&forecast_days=1&timezone=auto`);
    const j=await r.json();
    if(j.hourly&&j.hourly.temperature_2m.length>=24){hourly=j.hourly.temperature_2m.slice(0,24);live=true;render()}
  }catch(e){}
}

function render(){
  const t=tempAt(hour);
  $('temp').textContent=deg(t)+'°';
  $('cond').textContent=ICON[city.c]+' '+NAME[city.c]+' in '+city.n;
  $('badge').textContent=live?'Live data':'Demo data · open the file locally for live weather';
  $('time').textContent=fmt(hour);
  $('scrub').value=hour;
  $('feel').textContent=deg(t-city.w/12)+'°';
  $('wind').textContent=city.w+' km/h';
  $('hum').textContent=city.h+'%';
  const hr=$('hours');hr.innerHTML='';
  for(let i=0;i<24;i+=2){
    const d=document.createElement('div');
    d.className='h'+(Math.floor(hour/2)*2===i?' on':'');
    const night=i<6||i>=19;
    d.innerHTML=`${String(i).padStart(2,'0')}<i>${city.c==='clear'&&night?'🌙':ICON[city.c]}</i>${deg(hourly[i])}°`;
    d.onclick=()=>{hour=i;render()};
    hr.appendChild(d);
  }
  const names=['Today','Tomorrow'],dn=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const kinds=['clear','cloudy','rain','clear','cloudy','storm','snow'];
  const mn=Math.min(...hourly),mx=Math.max(...hourly);
  $('days').innerHTML='';
  for(let i=0;i<5;i++){
    const shift=Math.sin(i*1.7+city.lat)*3;
    const lo=mn+shift,hi=mx+shift*.8;
    const kind=i===0?city.c:kinds[(i*3+Math.floor(Math.abs(city.lat)))%7];
    const day=names[i]||dn[(new Date().getDay()+i)%7];
    const L=-10,R=45,x1=(lo-L)/(R-L)*100,x2=(hi-L)/(R-L)*100;
    const row=document.createElement('div');row.className='d';
    row.innerHTML=`<span>${day}</span><span>${ICON[kind]}</span><div class="bar"><u style="left:${Math.max(0,x1)}%;width:${Math.max(8,x2-x1)}%"></u></div><span>${deg(lo)}° / ${deg(hi)}°</span>`;
    $('days').appendChild(row);
  }
}

$('scrub').addEventListener('input',e=>{hour=parseFloat(e.target.value);render()});

/* ---------- canvas sky ---------- */
const cv=$('c'),x=cv.getContext('2d');
let W,H,P=[],clouds=[],stars=[],flash=0;
function resize(){
  const d=Math.min(devicePixelRatio||1,2);
  W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
  stars=Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*H*.7,r:Math.random()*1.4+.3,p:Math.random()*6}));
  clouds=Array.from({length:7},()=>({x:Math.random()*W,y:H*(.06+Math.random()*.35),s:70+Math.random()*90,v:.1+Math.random()*.3}));
}
addEventListener('resize',resize);resize();

function frame(ts){
  const [top,bot]=sky(hour,city.c);
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,css(top));g.addColorStop(1,css(bot));
  x.fillStyle=g;x.fillRect(0,0,W,H);

  const night=hour<5.5||hour>19.5?1:(hour<7?(7-hour)/1.5:hour>18.5?(hour-18.5):0);
  const clear=city.c==='clear'?1:.35;
  x.fillStyle='#fff';
  stars.forEach(s=>{x.globalAlpha=Math.max(0,night)*clear*(.5+.5*Math.sin(ts/700+s.p));x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()});
  x.globalAlpha=1;

  // sun / moon along an arc
  const isDay=hour>=6&&hour<=18;
  const t=isDay?(hour-6)/12:((hour+6)%24)/12;
  const bx=W*(.1+.8*t),by=H*.55-Math.sin(Math.PI*t)*H*.4;
  const rg=x.createRadialGradient(bx,by,0,bx,by,isDay?150:90);
  rg.addColorStop(0,isDay?'rgba(255,240,190,.95)':'rgba(220,230,255,.7)');
  rg.addColorStop(.25,isDay?'rgba(255,200,120,.35)':'rgba(180,200,255,.2)');
  rg.addColorStop(1,'rgba(255,255,255,0)');
  x.globalAlpha=city.c==='clear'?1:.45;x.fillStyle=rg;x.fillRect(bx-160,by-160,320,320);
  x.fillStyle=isDay?'#fff6d6':'#eef2ff';x.beginPath();x.arc(bx,by,isDay?26:20,0,7);x.fill();
  if(!isDay){x.fillStyle=css(top);x.beginPath();x.arc(bx+10,by-5,17,0,7);x.fill()}
  x.globalAlpha=1;

  // clouds
  const cc={clear:.12,cloudy:.8,rain:.9,snow:.7,storm:1}[city.c];
  const dark=['rain','storm'].includes(city.c);
  clouds.forEach(c=>{
    c.x+=c.v;if(c.x-c.s>W)c.x=-c.s*2;
    x.globalAlpha=cc*(night>.5?.35:.6);
    x.fillStyle=dark?'#4b5368':(night>.5?'#8a90b8':'#ffffff');
    [[0,0,1],[.7,.15,.75],[-.7,.2,.7],[.2,-.3,.7]].forEach(o=>{x.beginPath();x.arc(c.x+o[0]*c.s,c.y+o[1]*c.s*.5,c.s*.5*o[2],0,7);x.fill()});
  });
  x.globalAlpha=1;

  // precipitation
  const n={rain:4,storm:7,snow:3}[city.c]||0;
  for(let i=0;i<n;i++)P.push({x:Math.random()*W,y:-10,v:city.c==='snow'?1+Math.random()*1.5:10+Math.random()*8,r:Math.random()*2+1,k:city.c==='snow'});
  P=P.filter(p=>{
    p.y+=p.v;p.x+=p.k?Math.sin(p.y/30):-1.5;
    if(p.k){x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
    else{x.strokeStyle='rgba(190,215,255,.55)';x.lineWidth=1.2;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x+1.5,p.y-12);x.stroke()}
    return p.y<H+20;
  });
  if(city.c==='storm'){
    if(Math.random()<.004)flash=1;
    if(flash>0){x.fillStyle=`rgba(255,255,255,${flash*.5})`;x.fillRect(0,0,W,H);flash-=.06}
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)clouds.forEach(c=>c.v=0)}catch(e){}
load();