const APIKEY = "e06513ab072e47b28b0190547261704";
let unitC=true, curData=null, isDark=true;

/* ============ FX CANVASES ============ */
const cvR=document.getElementById('cv-r'),cvF=document.getElementById('cv-f');
const cvS=document.getElementById('cv-s'),cvL=document.getElementById('cv-l'),cvW=document.getElementById('cv-w');
const xR=cvR.getContext('2d'),xF=cvF.getContext('2d');
const xS=cvS.getContext('2d'),xL=cvL.getContext('2d'),xW=cvW.getContext('2d');
let rafs={r:null,f:null,s:null,l:null,w:null},lTimer=null;

function resAll(){[cvR,cvF,cvS,cvL,cvW].forEach(c=>{c.width=window.innerWidth;c.height=window.innerHeight;});}
window.addEventListener('resize',resAll);resAll();

/* --- RAIN --- */
function startRain(){
  cvR.classList.add('on');
  const W=cvR.width,H=cvR.height;
  const d=Array.from({length:260},()=>({x:Math.random()*W,y:Math.random()*H,l:9+Math.random()*13,s:8+Math.random()*7,wx:2+Math.random()*3,w:0.8+Math.random()*0.5,o:0.07+Math.random()*0.2}));
  function fr(){xR.clearRect(0,0,W,H);d.forEach(p=>{xR.beginPath();xR.moveTo(p.x,p.y);xR.lineTo(p.x-p.wx,p.y+p.l);xR.strokeStyle=`rgba(147,197,253,${p.o})`;xR.lineWidth=p.w;xR.stroke();p.y+=p.s;p.x+=p.wx*.25;if(p.y>H+20||p.x>W+20){p.y=Math.random()*-80;p.x=Math.random()*W;}});rafs.r=requestAnimationFrame(fr);}fr();
}

/* --- FIRE --- */
function startFire(){
  cvF.classList.add('on');
  const W=cvF.width,H=cvF.height;
  let ps=[];
  function mk(){return{x:Math.random()*W,y:H+5,vx:(Math.random()-.5)*2.2,vy:-(2.5+Math.random()*5.5),sz:5+Math.random()*14,life:55+Math.random()*75,max:55+Math.random()*75};}
  function ff(){xF.clearRect(0,0,W,H);for(let i=0;i<8;i++)ps.push(mk());if(ps.length>600)ps.splice(0,ps.length-600);for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.x+=p.vx;p.y+=p.vy;p.life--;p.sz*=.987;const r=p.life/p.max,g=Math.floor(r>.5?(r-.5)*2*200:0);xF.beginPath();xF.arc(p.x,p.y,Math.max(p.sz,.1),0,Math.PI*2);xF.fillStyle=`rgba(255,${g},0,${r*.5})`;xF.fill();if(p.life<=0)ps.splice(i,1);}rafs.f=requestAnimationFrame(ff);}ff();
}

/* --- SNOW --- */
function startSnow(){
  cvS.classList.add('on');
  const W=cvS.width,H=cvS.height;
  function mk(rand){const r=2+Math.random()*6;return{x:Math.random()*W,y:rand?Math.random()*H:-20,r,s:.4+Math.random()*1.2,wave:.008+Math.random()*.012,rot:Math.random()*Math.PI*2,rspd:(Math.random()-.5)*.03,o:.35+Math.random()*.45,lw:.5+r*.08};}
  const fl=Array.from({length:180},()=>mk(true));
  function fs(){xS.clearRect(0,0,W,H);fl.forEach(f=>{f.y+=f.s;f.x+=Math.sin(f.y*f.wave)*.6;f.rot+=f.rspd;xS.save();xS.translate(f.x,f.y);xS.rotate(f.rot);xS.beginPath();for(let a=0;a<6;a++){xS.moveTo(0,0);xS.lineTo(0,f.r);xS.moveTo(-f.r*.25,f.r*.5);xS.lineTo(f.r*.25,f.r*.5);xS.rotate(Math.PI/3);}xS.strokeStyle=`rgba(219,234,254,${f.o})`;xS.lineWidth=f.lw;xS.stroke();xS.restore();if(f.y>H+20)Object.assign(f,mk(false));});rafs.s=requestAnimationFrame(fs);}fs();
}

/* --- LIGHTNING --- */
function startLightning(){
  cvL.classList.add('on');
  const W=cvL.width,H=cvL.height;
  function bolt(){if(!cvL.classList.contains('on'))return;xL.clearRect(0,0,W,H);xL.fillStyle='rgba(200,220,255,0.04)';xL.fillRect(0,0,W,H);const sx=W*.15+Math.random()*W*.7;draw(sx,0,sx+(Math.random()-.5)*120,H*.55+Math.random()*H*.35,8);setTimeout(()=>xL.clearRect(0,0,W,H),130);lTimer=setTimeout(bolt,1800+Math.random()*4500);}
  function draw(x1,y1,x2,y2,w){if(w<1)return;xL.beginPath();xL.moveTo(x1,y1);const mx=(x1+x2)/2+(Math.random()-.5)*70,my=(y1+y2)/2;xL.quadraticCurveTo(mx,my,x2,y2);xL.strokeStyle=`rgba(210,235,255,${Math.min(1,w/8)})`;xL.lineWidth=w;xL.stroke();if(w>1.5){draw(x1,y1,mx,my,w*.58);draw(mx,my,x2,y2,w*.48);}}
  rafs.l=1;bolt();
}

/* --- WIND --- */
function startWind(){
  cvW.classList.add('on');
  const W=cvW.width,H=cvW.height;
  function mk(){return{x:-60,y:Math.random()*H,vy:(Math.random()-.5)*.4,len:40+Math.random()*130,s:5+Math.random()*9,o:.05+Math.random()*.15,lw:.8+Math.random()*1.2,curve:Math.random()*30-15};}
  const ls=Array.from({length:40},()=>{const l=mk();l.x=Math.random()*W;return l;});
  function fw(){xW.clearRect(0,0,W,H);ls.forEach(l=>{xW.beginPath();xW.moveTo(l.x,l.y);xW.quadraticCurveTo(l.x+l.len*.5,l.y+l.curve,l.x+l.len,l.y+l.curve*.5);xW.strokeStyle=`rgba(100,210,255,${l.o})`;xW.lineWidth=l.lw;xW.stroke();l.x+=l.s;l.y+=l.vy;if(l.x>W+l.len)Object.assign(l,mk());});rafs.w=requestAnimationFrame(fw);}fw();
}

function stopAll(){
  Object.keys(rafs).forEach(k=>{if(rafs[k]){cancelAnimationFrame(rafs[k]);rafs[k]=null;}});
  if(lTimer){clearTimeout(lTimer);lTimer=null;}
  [[xR,cvR],[xF,cvF],[xS,cvS],[xL,cvL],[xW,cvW]].forEach(([x,c])=>{x.clearRect(0,0,c.width,c.height);c.classList.remove('on');});
}

/* ============ MOOD ============ */
function setMood(data){
  const t=data.current.temp_c,code=parseInt(data.current.condition.code),day=data.current.is_day;
  const isRain=[1063,1150,1153,1180,1183,1186,1189,1192,1195,1198,1201,1240,1243,1246].includes(code);
  const isStorm=[1087,1273,1276,1279,1282].includes(code);
  const isSnow=[1066,1069,1204,1207,1210,1213,1216,1219,1222,1225,1249,1252,1255,1258].includes(code);
  const isWind=data.current.wind_kph>=50&&!isRain&&!isStorm;
  document.body.className='';stopAll();
  if(isStorm){document.body.classList.add('rainy');startRain();startLightning();return;}
  if(isRain){document.body.classList.add('rainy');startRain();return;}
  if(isSnow||t<=2){document.body.classList.add('cold');startSnow();return;}
  if(!day){document.body.classList.add('night');return;}
  if(t>=38){document.body.classList.add('hot');startFire();return;}
  if(isWind){document.body.classList.add('windy');startWind();return;}
  if(t>=28){document.body.classList.add('warm');return;}
  document.body.classList.add('cool');
}

/* ============ THEME ============ */
function toggleTheme(){
  isDark=!isDark;
  document.getElementById('thico').innerHTML=isDark?'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>':'<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
  document.getElementById('thtxt').textContent=isDark?'Dark':'Light';
  document.body.style.filter=isDark?'':'brightness(1.5) saturate(0.7)';
}

/* ============ UNITS ============ */
function setUnit(u){
  unitC=u==='C';
  document.querySelectorAll('.ubtn').forEach(b=>b.classList.toggle('active',b.textContent.includes(u)));
  if(curData)updateUI(curData);
}
const fmt=c=>unitC?Math.round(c)+'°C':Math.round(c*9/5+32)+'°F';
const fmtN=c=>unitC?Math.round(c):Math.round(c*9/5+32);
const fmtU=()=>unitC?'°C':'°F';
const aqiL=i=>['','Good','Fair','Moderate','Poor','Very Poor'][i]||'';
function localDT(lt){
  const d=new Date(lt);
  const D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return{date:`${D[d.getDay()]}, ${d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`,time:d.getHours().toString().padStart(2,'0')+':'+d.getMinutes().toString().padStart(2,'0')};
}

/* ============ SVG ICONS ============ */
const BIGS={
  sun:`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="13" fill="#FCD34D" stroke="#F59E0B" stroke-width="1.5"/><g stroke="#FDE68A" stroke-width="2.5" stroke-linecap="round"><line x1="32" y1="7" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="57"/><line x1="7" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="57" y2="32"/><line x1="15.9" y1="15.9" x2="20.9" y2="20.9"/><line x1="43.1" y1="43.1" x2="48.1" y2="48.1"/><line x1="48.1" y1="15.9" x2="43.1" y2="20.9"/><line x1="20.9" y1="43.1" x2="15.9" y2="48.1"/></g></svg>`,
  moon:`<svg viewBox="0 0 64 64"><path d="M46 37a20 20 0 1 1-22-27 15 15 0 0 0 22 27z" fill="#C7D2FE" stroke="#818CF8" stroke-width="1.5"/><circle cx="45" cy="13" r="2" fill="#E0E7FF" opacity=".8"/><circle cx="51" cy="23" r="1.5" fill="#E0E7FF" opacity=".6"/></svg>`,
  cloud:`<svg viewBox="0 0 64 64"><path d="M50 38H18a11 11 0 1 1 3.7-21.3A13 13 0 1 1 50 30v8z" fill="#94A3B8" stroke="#64748B" stroke-width="1.5"/></svg>`,
  partly:`<svg viewBox="0 0 64 64"><circle cx="21" cy="22" r="10" fill="#FCD34D" stroke="#F59E0B" stroke-width="1.5"/><g stroke="#FDE68A" stroke-width="1.5" stroke-linecap="round"><line x1="21" y1="7" x2="21" y2="11"/><line x1="21" y1="33" x2="21" y2="37"/><line x1="6" y1="22" x2="10" y2="22"/><line x1="32" y1="22" x2="36" y2="22"/></g><path d="M54 44H32a10 10 0 1 1 3.3-19.4A11.5 11.5 0 1 1 54 38v6z" fill="#CBD5E1" stroke="#94A3B8" stroke-width="1.2"/></svg>`,
  rain:`<svg viewBox="0 0 64 64"><path d="M50 30H22a11 11 0 1 1 3.7-21.3A13 13 0 1 1 50 22v8z" fill="#78909C" stroke="#546E7A" stroke-width="1.5"/><g stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"><line x1="23" y1="38" x2="19" y2="50"/><line x1="32" y1="38" x2="28" y2="50"/><line x1="41" y1="38" x2="37" y2="50"/><line x1="27" y1="46" x2="23" y2="57"/><line x1="37" y1="46" x2="33" y2="57"/></g></svg>`,
  snow:`<svg viewBox="0 0 64 64"><path d="M48 28H22a10 10 0 1 1 3.3-19.4A11.5 11.5 0 1 1 48 22v6z" fill="#BFDBFE" stroke="#93C5FD" stroke-width="1.5"/><g stroke="#DBEAFE" stroke-width="2" stroke-linecap="round"><line x1="23" y1="36" x2="23" y2="48"/><line x1="19" y1="40" x2="27" y2="44"/><line x1="27" y1="40" x2="19" y2="44"/><line x1="37" y1="36" x2="37" y2="48"/><line x1="33" y1="40" x2="41" y2="44"/><line x1="41" y1="40" x2="33" y2="44"/></g></svg>`,
  storm:`<svg viewBox="0 0 64 64"><path d="M50 28H22a11 11 0 1 1 3.7-21.3A13 13 0 1 1 50 20v8z" fill="#475569" stroke="#334155" stroke-width="1.5"/><polyline points="37,30 28,46 35,46 25,62" fill="#FDE68A" stroke="#F59E0B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
  drizzle:`<svg viewBox="0 0 64 64"><path d="M48 28H22a10 10 0 1 1 3.3-19.4A11.5 11.5 0 1 1 48 22v6z" fill="#CBD5E1" stroke="#94A3B8" stroke-width="1.5"/><g stroke="#93C5FD" stroke-width="1.8" stroke-linecap="round"><line x1="20" y1="36" x2="18" y2="44"/><line x1="27" y1="36" x2="25" y2="44"/><line x1="34" y1="36" x2="32" y2="44"/><line x1="41" y1="36" x2="39" y2="44"/></g></svg>`
};
const SMALLS={
  sun:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#FCD34D"/><g stroke="#FDE68A" stroke-width="1.5" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></g></svg>`,
  moon:`<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#C7D2FE" stroke="#818CF8" stroke-width="1.5"/></svg>`,
  cloud:`<svg viewBox="0 0 24 24"><path d="M18 10H6a4 4 0 1 1 1.3-7.8A5 5 0 1 1 18 7v3z" fill="#94A3B8"/></svg>`,
  partly:`<svg viewBox="0 0 24 24"><path d="M18 10H6a4 4 0 1 1 1.3-7.8A5 5 0 1 1 18 7v3z" fill="#94A3B8"/><circle cx="6" cy="9" r="4" fill="#FCD34D"/></svg>`,
  rain:`<svg viewBox="0 0 24 24"><path d="M18 10H6a4 4 0 1 1 1.3-7.8A5 5 0 1 1 18 7v3z" fill="#78909C"/><g stroke="#60A5FA" stroke-width="1.5" stroke-linecap="round"><line x1="9" y1="14" x2="7.5" y2="19"/><line x1="12" y1="14" x2="10.5" y2="19"/><line x1="15" y1="14" x2="13.5" y2="19"/></g></svg>`,
  snow:`<svg viewBox="0 0 24 24"><path d="M18 10H6a4 4 0 1 1 1.3-7.8A5 5 0 1 1 18 7v3z" fill="#BFDBFE"/><g fill="#DBEAFE"><circle cx="8" cy="16" r="1.5"/><circle cx="12" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/></g></svg>`,
  storm:`<svg viewBox="0 0 24 24"><path d="M18 10H6a4 4 0 1 1 1.3-7.8A5 5 0 1 1 18 7v3z" fill="#475569"/><polyline points="14,11 10,17 13,17 9,22" fill="#FDE68A" stroke="#F59E0B" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
  drizzle:`<svg viewBox="0 0 24 24"><path d="M18 10H6a4 4 0 1 1 1.3-7.8A5 5 0 1 1 18 7v3z" fill="#CBD5E1"/><g stroke="#93C5FD" stroke-width="1.2" stroke-linecap="round"><line x1="8" y1="13" x2="7" y2="17"/><line x1="12" y1="13" x2="11" y2="17"/><line x1="16" y1="13" x2="15" y2="17"/></g></svg>`
};

function getIco(code,day,big){
  const c=parseInt(code),B=big?BIGS:SMALLS;
  if(c===1000)return day?B.sun:B.moon;
  if(c===1003)return big?BIGS.partly:(day?SMALLS.sun:SMALLS.moon);
  if([1006,1009].includes(c))return B.cloud;
  if([1030,1135,1147].includes(c))return B.cloud;
  if([1063,1150,1153,1180,1183].includes(c))return big?BIGS.drizzle:SMALLS.rain;
  if([1186,1189,1192,1195,1198,1201,1240,1243,1246].includes(c))return B.rain;
  if([1066,1069,1204,1207,1210,1213,1216,1219,1222,1225,1249,1252,1255,1258].includes(c))return B.snow;
  if([1072,1168,1171].includes(c))return big?BIGS.drizzle:SMALLS.rain;
  if([1087,1273,1276,1279,1282].includes(c))return B.storm;
  return B.cloud;
}

/* ============ ALERTS ============ */
function doAlerts(data){
  const bar=document.getElementById('abar'),txt=document.getElementById('atxt');
  const a=[];
  if(data.current.temp_c>=40)a.push('Extreme heat');
  if(data.current.temp_c<=0)a.push('Freezing temps');
  if(data.current.wind_kph>=60)a.push('High winds');
  if([1087,1273,1276,1279,1282].includes(parseInt(data.current.condition.code)))a.push('Thunderstorm');
  if(data.current.uv>=8)a.push('Very high UV');
  if(a.length){txt.textContent='Warning: '+a.join(' · ');bar.classList.add('show');}
  else bar.classList.remove('show');
}

/* ============ HEART ============ */
function setHeart(on){
  document.getElementById('hrtF').style.display=on?'block':'none';
  document.getElementById('hrtE').style.display=on?'none':'block';
}

/* ============ UPDATE UI ============ */
function updateUI(data){
  curData=data;const c=data.current;
  document.getElementById('mcard').classList.add('show');
  document.getElementById('hsec').style.display='block';
  document.getElementById('fsec').style.display='block';
  document.getElementById('lname').textContent=data.location.name;
  document.getElementById('lcty').textContent=(data.location.region?data.location.region+', ':'')+data.location.country;
  const dt=localDT(data.location.localtime);
  document.getElementById('dstr').textContent=dt.date;
  document.getElementById('tstr').textContent=dt.time;
  document.getElementById('wxbox').innerHTML=getIco(c.condition.code,c.is_day,true);
  document.getElementById('tnum').textContent=fmtN(c.temp_c);
  document.getElementById('tunit').innerHTML=fmtU();
  document.getElementById('feels').innerHTML=fmt(c.feelslike_c);
  document.getElementById('ctext').textContent=c.condition.text;
  const aqi=c.air_quality?.['us-epa-index'];
  const ab=document.getElementById('aqib');
  if(aqi){ab.style.display='inline-block';ab.className='aqib aq'+aqi;ab.textContent='Air: '+aqiL(aqi);}
  else ab.style.display='none';
  document.getElementById('humi').textContent=c.humidity;
  document.getElementById('wind').textContent=Math.round(c.wind_kph)+' km/h';
  document.getElementById('visi').textContent=c.vis_km;
  document.getElementById('uvi').textContent=c.uv;
  setHeart(getFavs().includes(data.location.name));
  // Hourly
  const hn=new Date().getHours(),hw=document.getElementById('hinner');
  hw.innerHTML='';
  data.forecast.forecastday[0].hour.forEach(h=>{
    const hh=parseInt(h.time.split(' ')[1]);
    const now=hh===hn;
    const lbl=now?'Now':(hh===0?'12am':hh<12?hh+'am':hh===12?'12pm':(hh-12)+'pm');
    hw.innerHTML+=`<div class="hcard${now?' hnow':''}"><div class="htime">${lbl}</div><div class="hwx">${getIco(h.condition.code,h.is_day,false)}</div><div class="htemp">${fmtN(h.temp_c)}${fmtU()}</div>${h.chance_of_rain>10?`<div class="hrain">${h.chance_of_rain}%</div>`:''}</div>`;
  });
  // 3-day forecast
  const fg=document.getElementById('fgrid');fg.innerHTML='';
  data.forecast.forecastday.forEach((day,i)=>{
    const d=new Date(day.date);
    const dn=i===0?'Today':i===1?'Tomorrow':d.toLocaleDateString('en-US',{weekday:'short'});
    fg.innerHTML+=`<div class="fcard"><div class="fday">${dn}</div><div class="fwx">${getIco(day.day.condition.code,1,true)}</div><div class="ftemp">${fmtN(day.day.avgtemp_c)}${fmtU()}</div><div class="frange">${fmtN(day.day.mintemp_c)}° / ${fmtN(day.day.maxtemp_c)}°</div><div class="fdesc">${day.day.condition.text}</div></div>`;
  });
  setMood(data);doAlerts(data);
  mapUpdate(data);
}

/* ============ FETCH ============ */
async function fetchW(url){
  document.getElementById('loader').classList.add('show');
  document.getElementById('abar').classList.remove('show');
  try{const r=await fetch(url),d=await r.json();if(d.error){showErr(d.error.message);return;}updateUI(d);}
  catch(e){showErr('Network error — open via Live Server, not file://');}
  finally{document.getElementById('loader').classList.remove('show');}
}
function showErr(m){document.getElementById('atxt').textContent=m;document.getElementById('abar').classList.add('show');}
function getWeather(){const v=document.getElementById('cityInput').value.trim();if(!v)return;fetchW(`https://api.weatherapi.com/v1/forecast.json?key=${APIKEY}&q=${encodeURIComponent(v)}&days=3&aqi=yes`);}
function getWC(lat,lon){fetchW(`https://api.weatherapi.com/v1/forecast.json?key=${APIKEY}&q=${lat},${lon}&days=3&aqi=yes`);}
function autoLocate(){if(!navigator.geolocation){showErr('Geolocation not supported');return;}navigator.geolocation.getCurrentPosition(p=>getWC(p.coords.latitude,p.coords.longitude),()=>showErr('Location permission denied'));}
document.getElementById('cityInput').addEventListener('keydown',e=>{if(e.key==='Enter')getWeather();});

/* ============ MAP ============ */
let mapInst=null,mapMark=null;
function initMap(){
  mapInst=L.map('map',{zoomControl:true}).setView([20.5937,78.9629],4);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:''}).addTo(mapInst);
  mapInst.on('click',e=>{
    const{lat,lng}=e.latlng;
    document.getElementById('coords').textContent=`Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)} — loading...`;
    if(mapMark)mapInst.removeLayer(mapMark);
    mapMark=L.marker([lat,lng]).addTo(mapInst);
    getWC(lat,lng);
  });
}
function mapUpdate(data){
  if(!mapInst)return;
  const lat=data.location.lat,lon=data.location.lon;
  mapInst.setView([lat,lon],10);
  if(mapMark)mapInst.removeLayer(mapMark);
  mapMark=L.marker([lat,lon]).addTo(mapInst)
    .bindPopup(`<b>${data.location.name}</b><br>${fmtN(data.current.temp_c)}${fmtU()} &middot; ${data.current.condition.text}`)
    .openPopup();
  document.getElementById('coords').textContent=`${data.location.name} — Lat: ${lat.toFixed(4)}, Lng: ${lon.toFixed(4)}`;
}
initMap();

/* ============ FAVOURITES ============ */
function getFavs(){try{return JSON.parse(localStorage.getItem('nb3_favs')||'[]');}catch{return[];}}
function saveFavs(a){localStorage.setItem('nb3_favs',JSON.stringify(a));}
function toggleFav(){
  if(!curData)return;const n=curData.location.name;let f=getFavs();const i=f.indexOf(n);
  if(i===-1)f.push(n);else f.splice(i,1);saveFavs(f);setHeart(i===-1);renderFavs();
}
function toggleFavPanel(){
  const p=document.getElementById('fpanel'),b=document.getElementById('btnFav');
  p.classList.toggle('show');b.classList.toggle('act',p.classList.contains('show'));renderFavs();
}
function renderFavs(){
  const favs=getFavs(),list=document.getElementById('flist'),empty=document.getElementById('fempty');
  list.innerHTML='';
  favs.forEach(city=>{
    const ch=document.createElement('div');ch.className='fchip';
    ch.innerHTML=`<span>${city}</span><span class="frm" data-c="${city}">x</span>`;
    ch.addEventListener('click',ev=>{
      const rm=ev.target.closest('[data-c]');
      if(rm){ev.stopPropagation();const cc=rm.dataset.c;saveFavs(getFavs().filter(x=>x!==cc));if(curData&&curData.location.name===cc)setHeart(false);renderFavs();}
      else{document.getElementById('cityInput').value=city;getWeather();}
    });
    list.appendChild(ch);
  });
  empty.style.display=favs.length?'none':'block';
}