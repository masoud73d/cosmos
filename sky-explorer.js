(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const catalog = [
    // Orion
    {n:"ابط‌الجوزا",ra:5.9195,dec:7.407,m:0.5},{n:"بلاتریکس",ra:5.4189,dec:6.35,m:1.64},
    {n:"النطاق",ra:5.6793,dec:-1.943,m:1.74},{n:"النظام",ra:5.6036,dec:-1.202,m:1.69},
    {n:"منطقه",ra:5.5334,dec:-0.299,m:2.23},{n:"رجل‌الجبار",ra:5.2423,dec:-8.202,m:0.13},
    {n:"سیف",ra:5.7959,dec:-9.669,m:2.06},
    // Ursa Major
    {n:"دوبه",ra:11.0621,dec:61.751,m:1.79},{n:"مراق",ra:11.0307,dec:56.382,m:2.37},
    {n:"فخذ",ra:11.8972,dec:53.694,m:2.44},{n:"مغرز",ra:12.2571,dec:57.032,m:3.31},
    {n:"علیوت",ra:12.9005,dec:55.96,m:1.77},{n:"میزار",ra:13.3988,dec:54.925,m:2.23},
    {n:"القائد",ra:13.7923,dec:49.313,m:1.86},
    // Cassiopeia
    {n:"کف",ra:0.1528,dec:59.15,m:2.27},{n:"صدر",ra:0.6751,dec:56.537,m:2.24},
    {n:"گاما ذات‌الکرسی",ra:0.944,dec:60.717,m:2.47},{n:"رُخش",ra:1.4307,dec:60.235,m:2.68},
    {n:"سگین",ra:1.9066,dec:63.67,m:3.37},
    // Cygnus
    {n:"ذنب‌الدجاجه",ra:20.6905,dec:45.28,m:1.25},{n:"صدر‌الدجاجه",ra:20.3705,dec:40.257,m:2.23},
    {n:"منقار‌الدجاجه",ra:19.5119,dec:27.96,m:3.08},{n:"جناح‌الدجاجه",ra:20.7702,dec:33.97,m:2.48},
    {n:"دلتا دجاجه",ra:19.7496,dec:45.13,m:2.87},
    // Scorpius
    {n:"دُجوبا",ra:16.0906,dec:-22.62,m:2.32},{n:"عقرب",ra:16.0906,dec:-19.80,m:2.62},
    {n:"قلب‌العقرب",ra:16.4901,dec:-26.432,m:1.06},{n:"سارگاس",ra:17.6219,dec:-42.997,m:1.86},
    {n:"شاولا",ra:17.5601,dec:-37.104,m:1.63},{n:"لسعه",ra:17.5126,dec:-37.296,m:2.7},
    // Leo
    {n:"قلب‌الاسد",ra:10.1395,dec:11.967,m:1.35},{n:"الجبها",ra:10.3329,dec:19.842,m:2.0},
    {n:"زوسما",ra:11.2351,dec:20.524,m:2.56},{n:"ذنب‌الاسد",ra:11.8177,dec:14.572,m:2.14},
    {n:"شرتان",ra:11.2373,dec:15.43,m:3.34},
    // Taurus
    {n:"الدبران",ra:4.5987,dec:16.509,m:0.85},{n:"النطح",ra:5.4382,dec:28.608,m:1.65},
    {n:"عین",ra:4.4765,dec:19.18,m:3.53},{n:"هایدوم",ra:4.3297,dec:15.627,m:3.65},
    {n:"زتا ثور",ra:5.6273,dec:21.142,m:3.0},
    // Canis Major
    {n:"شعرای یمانی",ra:6.7525,dec:-16.716,m:-1.46},{n:"مرزم",ra:6.3783,dec:-17.956,m:1.98},
    {n:"عذار",ra:6.9774,dec:-28.972,m:1.5},{n:"وزن",ra:7.1397,dec:-26.393,m:1.84},
    {n:"عودرا",ra:7.4014,dec:-29.303,m:2.45},
    // Lyra
    {n:"نسر واقع",ra:18.6156,dec:38.784,m:0.03},{n:"شلیاق",ra:18.8347,dec:33.362,m:3.45},
    {n:"سلافات",ra:18.9824,dec:32.69,m:3.25},
    // Aquila
    {n:"نسر طایر",ra:19.8464,dec:8.868,m:0.77},{n:"طرّاز",ra:19.7709,dec:10.613,m:2.72},
    {n:"شاهین",ra:19.9219,dec:6.407,m:3.7},
    // Bootes
    {n:"سماک رامح",ra:14.261,dec:19.182,m:-0.05},{n:"اِزار",ra:14.749,dec:27.074,m:2.37},
    {n:"مفرد",ra:13.911,dec:18.398,m:2.68},{n:"سگینوس",ra:14.534,dec:38.308,m:3.03},
    {n:"نکار",ra:15.032,dec:40.39,m:3.5},
    // Pegasus and Andromeda
    {n:"سعد نافر",ra:23.0629,dec:28.0828,m:2.42},{n:"سرة‌الفرس",ra:0.1398,dec:29.09,m:2.06},
    {n:"مرفق‌الفرس",ra:23.0793,dec:15.205,m:2.49},{n:"جنب‌الفرس",ra:0.2206,dec:15.18,m:2.83},
    {n:"مراق‌المرأة‌مسلسله",ra:1.1622,dec:35.62,m:2.06},{n:"عناق‌الارض",ra:2.065,dec:42.33,m:2.1}
  ];
  const lines = [
    // Orion: shoulders, belt and legs
    [0,1],[0,2],[1,4],[2,3],[3,4],[2,6],[6,5],[5,4],
    // Ursa Major / Big Dipper
    [7,8],[8,9],[9,10],[10,7],[10,11],[11,12],[12,13],
    // Cassiopeia
    [14,15],[15,16],[16,17],[17,18],
    // Cygnus: cross and long body
    [19,20],[20,21],[20,22],[20,23],[23,19],
    // Scorpius
    [24,25],[25,26],[26,27],[27,28],[28,29],
    // Leo
    [30,31],[31,32],[32,33],[33,34],[34,30],
    // Taurus
    [37,35],[35,38],[35,36],[35,39],
    // Canis Major
    [40,41],[40,42],[42,43],[43,44],
    // Lyra
    [45,46],[46,47],[47,45],
    // Aquila
    [49,48],[48,50],
    // Bootes
    [51,52],[51,53],[51,54],[54,55],
    // Pegasus and Andromeda
    [56,57],[57,59],[59,58],[58,56],[57,60],[60,61]
  ];
  const constellations = [
    {n:"جبار",stars:[0,1,2,3,4,5,6]},
    {n:"دب اکبر",stars:[7,8,9,10,11,12,13]},
    {n:"ذات‌الکرسی",stars:[14,15,16,17,18]},
    {n:"دجاجه",stars:[19,20,21,22,23]},
    {n:"عقرب",stars:[24,25,26,27,28,29]},
    {n:"اسد",stars:[30,31,32,33,34]},
    {n:"ثور",stars:[35,36,37,38,39]},
    {n:"کلب اکبر",stars:[40,41,42,43,44]},
    {n:"چنگ رومی",stars:[45,46,47]},
    {n:"عقاب",stars:[48,49,50]},
    {n:"عوا",stars:[51,52,53,54,55]},
    {n:"فرس اعظم",stars:[56,57,58,59]},
    {n:"مرأة مسلسله",stars:[57,60,61]}
  ];
  let stream=null, raf=0, heading=0, pitch=35, lat=35.7, lon=51.4;
  let sensorReady=false, manualMode=true, lastSensorAt=0, visibleCount=0, isRunning=false;
  let orientationListener=null, absoluteOrientationListener=null, sessionId=0;
  let showLines=true, showConstellationNames=true, showStarNames=false, selectedStar=null;
  let backgroundStars=[], preciseLines=[], catalogLoadStarted=false;
  const rad=d=>d*Math.PI/180, deg=r=>r*180/Math.PI;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function lst(date) {
    const jd=date.getTime()/86400000+2440587.5, t=(jd-2451545)/36525;
    const gmst=280.46061837+360.98564736629*(jd-2451545)+.000387933*t*t-t*t*t/38710000;
    return ((gmst+lon)%360+360)%360/15;
  }
  function altAz(ra,dec,date) {
    const H=rad((lst(date)-ra)*15), p=rad(lat), d=rad(dec);
    const alt=Math.asin(Math.sin(p)*Math.sin(d)+Math.cos(p)*Math.cos(d)*Math.cos(H));
    const az=Math.atan2(-Math.sin(H)*Math.cos(d),Math.sin(d)*Math.cos(p)-Math.cos(d)*Math.sin(p)*Math.cos(H));
    return {alt:deg(alt),az:(deg(az)+360)%360};
  }
  function planets(date){
    const jd=date.getTime()/86400000+2440587.5, d=jd-2451543.5;
    const E={
      Earth:[0,0,282.9404+4.70935e-5*d,1,0.016709-1.151e-9*d,356.047+0.9856002585*d],
      Mercury:[48.3313+3.24587e-5*d,7.0047+5e-8*d,29.1241+1.01444e-5*d,.387098,.205635+5.59e-10*d,168.6562+4.0923344368*d],
      Venus:[76.6799+2.4659e-5*d,3.3946+2.75e-8*d,54.891+1.38374e-5*d,.72333,.006773-1.302e-9*d,48.0052+1.6021302244*d],
      Mars:[49.5574+2.11081e-5*d,1.8497-1.78e-8*d,286.5016+2.92961e-5*d,1.523688,.093405+2.516e-9*d,18.6021+.5240207766*d],
      Jupiter:[100.4542+2.76854e-5*d,1.303-1.557e-7*d,273.8777+1.64505e-5*d,5.20256,.048498+4.469e-9*d,19.895+.0830853001*d],
      Saturn:[113.6634+2.3898e-5*d,2.4886-1.081e-7*d,339.3939+2.97661e-5*d,9.55475,.055546-9.499e-9*d,316.967+.0334442282*d]
    };
    function xyz(el){
      const [N0,i0,w0,a,e0,M0]=el,N=rad(N0),i=rad(i0),w=rad(w0),e=e0,M=rad(((M0%360)+360)%360);
      let E=M;for(let k=0;k<8;k++)E-=((E-e*Math.sin(E)-M)/(1-e*Math.cos(E)));
      const xv=a*(Math.cos(E)-e),yv=a*Math.sqrt(1-e*e)*Math.sin(E),v=Math.atan2(yv,xv),rr=Math.hypot(xv,yv);
      return {x:rr*(Math.cos(N)*Math.cos(v+w)-Math.sin(N)*Math.sin(v+w)*Math.cos(i)),y:rr*(Math.sin(N)*Math.cos(v+w)+Math.cos(N)*Math.sin(v+w)*Math.cos(i)),z:rr*Math.sin(v+w)*Math.sin(i)};
    }
    const earth=xyz(E.Earth),eps=rad(23.4393);
    return Object.entries(E).filter(([n])=>n!=="Earth").map(([name,el])=>{
      const p=xyz(el),x=p.x-earth.x,y=p.y-earth.y,z=p.z-earth.z;
      const ye=y*Math.cos(eps)-z*Math.sin(eps),ze=y*Math.sin(eps)+z*Math.cos(eps);
      return {n:name,ra:(deg(Math.atan2(ye,x))+360)%360/15,dec:deg(Math.atan2(ze,Math.hypot(x,ye))),m:-2};
    });
  }
  function ensureControls(){
    const controls=$("skyControls"); if(!controls||$("skyManualControls"))return;
    const wrap=document.createElement("div");wrap.id="skyManualControls";wrap.style.cssText="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;width:100%;margin-bottom:4px";
    const defs=[["−۱۵°","rotate",-15],["+۱۵°","rotate",15],["↑ ارتفاع","tilt",8],["↓ ارتفاع","tilt",-8],["مرکز‌یابی","reset",0]];
    defs.forEach(([label,kind,value])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="background:#172554e8;color:#eaf6ff;border:1px solid #93c5fd66;padding:8px 11px;border-radius:10px;font:12px Tahoma";b.addEventListener("click",()=>{manualMode=true;sensorReady=false;if(kind==="rotate")heading=(heading+value+360)%360;else if(kind==="tilt")pitch=clamp(pitch+value,-10,90);else{heading=0;pitch=35;}updateHud();});wrap.appendChild(b);});
    controls.prepend(wrap);
    const toggles=document.createElement("div");toggles.id="skyDisplayToggles";toggles.style.cssText="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;width:100%;margin-bottom:4px";
    const toggleDefs=[["خطوط صورت‌ها","lines"],["نام صورت‌ها","constellations"],["نام ستاره‌ها","stars"]];
    toggleDefs.forEach(([label,key])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="background:#0b2948e8;color:#eaf6ff;border:1px solid #93c5fd66;padding:7px 10px;border-radius:10px;font:11px Tahoma";b.addEventListener("click",()=>{if(key==="lines")showLines=!showLines;else if(key==="constellations")showConstellationNames=!showConstellationNames;else showStarNames=!showStarNames;b.style.opacity=b.style.opacity==="0.55"?"1":"0.55";});toggles.appendChild(b);});
    controls.prepend(toggles);
    const selected=document.createElement("span");selected.id="skySelected";selected.textContent="برای دیدن نام ستاره روی آن بزن";selected.style.cssText="background:#071225bb;border:1px solid #9ac8ff44;border-radius:12px;padding:7px 10px;color:#eaf6ff;font:12px Tahoma";$("skyHud")?.appendChild(selected);
    const count=document.createElement("span");count.id="skyCount";count.textContent="در حال محاسبه اجرام…";count.style.cssText="background:#071225bb;border:1px solid #9ac8ff44;border-radius:12px;padding:7px 10px;color:#eaf6ff;font:12px Tahoma";$("skyHud")?.appendChild(count);
  }
  function directionName(degValue){
    const dirs=["شمال","شمال‌شرق","شرق","جنوب‌شرق","جنوب","جنوب‌غرب","غرب","شمال‌غرب"];
    return dirs[Math.round(((degValue%360)+360)%360/45)%8];
  }
  function updateHud(){
    const fresh=sensorReady && Date.now()-lastSensorAt<2500;
    $("skyHeading").textContent="جهت: "+(fresh?directionName(heading):"تنظیم دستی")+" · "+Math.round(heading)+"°";
    $("skyPitch").textContent="ارتفاع دید: "+Math.round(pitch)+"°";
    if($("skyCount"))$("skyCount").textContent="ستاره و سیاره در قاب: "+visibleCount;
    if($("skySelected"))$("skySelected").textContent=selectedStar?(selectedStar.n?("انتخاب: "+selectedStar.n):("ستاره با قدر ظاهری "+selectedStar.m)):"برای دیدن نام ستاره روی آن بزن";
  }
  function draw(){
    const c=$("skyCanvas");if(!c)return;
    const v=$("skyVideo"),w=c.clientWidth,h=c.clientHeight;if(!w||!h){raf=requestAnimationFrame(draw);return;}
    const dpr=Math.min(window.devicePixelRatio||1,2);
    if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);}
    const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
    const cameraOn=!!(v&&v.srcObject&&v.readyState>=2);
    if(!cameraOn){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(4,10,28,.98)");g.addColorStop(1,"rgba(9,24,52,.96)");x.fillStyle=g;x.fillRect(0,0,w,h);}
    const now=new Date(),hf=80,vf=58,cx=w/2,cy=h/2,objects=[];
    [...catalog,...backgroundStars,...planets(now)].forEach(st=>{
      const p=altAz(st.ra,st.dec,now);if(p.alt<0)return;
      const dx=((p.az-heading+540)%360)-180,dy=p.alt-pitch;
      if(Math.abs(dx)>hf/2+4||Math.abs(dy)>vf/2+4)return;
      objects.push({sx:cx+dx/hf*w,sy:cy-dy/vf*h,st,p});
    });
    visibleCount=objects.length;
    // خطوط راهنمای افق و جهت‌های اصلی
    x.save();x.strokeStyle="rgba(125,190,255,.22)";x.lineWidth=1;x.setLineDash([5,7]);
    for(let i=-2;i<=2;i++){const yy=cy+i*vf/4*h;x.beginPath();x.moveTo(0,yy);x.lineTo(w,yy);x.stroke();}
    for(let i=-2;i<=2;i++){const xx=cx+i*hf/4*w;x.beginPath();x.moveTo(xx,0);x.lineTo(xx,h);x.stroke();}
    x.setLineDash([]);x.strokeStyle="rgba(125,220,255,.48)";x.beginPath();x.moveTo(0,cy);x.lineTo(w,cy);x.stroke();x.restore();
    const project=(ra,dec)=>{const p=altAz(ra,dec,now),dx=((p.az-heading+540)%360)-180,dy=p.alt-pitch;return {x:cx+dx/hf*w,y:cy-dy/vf*h,inside:p.alt>=0&&Math.abs(dx)<=hf/2&&Math.abs(dy)<=vf/2};};
    if(showLines){x.save();x.lineWidth=1.55;x.strokeStyle="rgba(91,205,255,.78)";x.shadowColor="#38bdf8";x.shadowBlur=4;
      if(preciseLines.length){preciseLines.forEach(([ra1,dec1,ra2,dec2])=>{const pa=project(ra1,dec1),pb=project(ra2,dec2);if(pa.inside&&pb.inside){x.beginPath();x.moveTo(pa.x,pa.y);x.lineTo(pb.x,pb.y);x.stroke();}});}
      else lines.forEach(([a,b])=>{const A=catalog[a],B=catalog[b];if(!A||!B)return;const pa=project(A.ra,A.dec),pb=project(B.ra,B.dec);if(pa.inside&&pb.inside){x.beginPath();x.moveTo(pa.x,pa.y);x.lineTo(pb.x,pb.y);x.stroke();}});
      x.restore();}
    objects.forEach(o=>{const isPlanet=["Mercury","Venus","Mars","Jupiter","Saturn"].includes(o.st.n),r=isPlanet?5.2:clamp(3.9-(o.st.m+1)*.52,1.15,4.4);
      x.beginPath();x.arc(o.sx,o.sy,r,0,Math.PI*2);const starColor=isPlanet?"#ffc66d":(Number.isFinite(o.st.bv)&&o.st.bv>0.8?"#ffd09a":(Number.isFinite(o.st.bv)&&o.st.bv<0?"#b9d9ff":"#f4f8ff"));x.fillStyle=starColor;x.shadowColor=isPlanet?"#ffb84d":starColor;x.shadowBlur=isPlanet?13:(o.st.m<1.5?8:2);x.fill();x.shadowBlur=0;
      if(showStarNames&&!isPlanet&&o.st.n){x.font="10px Tahoma";x.fillStyle="#f8fbff";x.fillText(o.st.n,o.sx+7,o.sy-7);}
      if(selectedStar===o.st){x.beginPath();x.arc(o.sx,o.sy,r+5,0,Math.PI*2);x.strokeStyle="#fbbf24";x.lineWidth=1.5;x.stroke();}
      if(isPlanet){x.font="bold 11px Tahoma";x.fillStyle="#ffe0a6";x.fillText(({Mercury:"عطارد",Venus:"زهره",Mars:"مریخ",Jupiter:"مشتری",Saturn:"زحل"})[o.st.n],o.sx+8,o.sy-8);}
    });
    if(showConstellationNames){x.save();x.font="bold 12px Tahoma";x.textAlign="center";x.lineWidth=3;x.strokeStyle="rgba(2,8,23,.9)";x.fillStyle="#9de7ff";
      constellations.forEach(q=>{const pts=q.stars.map(i=>catalog[i]).filter(Boolean).map(st=>project(st.ra,st.dec)).filter(p=>p.inside);if(!pts.length)return;
        const px=pts.reduce((a,p)=>a+p.x,0)/pts.length,py=pts.reduce((a,p)=>a+p.y,0)/pts.length;x.strokeText(q.n,px,py-15);x.fillText(q.n,px,py-15);});
      x.restore();}
    x.save();x.textAlign="center";x.font="bold 13px Tahoma";x.fillStyle="#d8efff";x.fillText("شمال",cx,22);x.fillText("جنوب",cx,h-18);x.textAlign="left";x.font="11px Tahoma";x.fillStyle="#c7ddff";x.fillText("شرق",12,cy-8);x.textAlign="right";x.fillText("غرب",w-12,cy-8);x.restore();
    $("skyTime").textContent=now.toLocaleTimeString("fa-IR",{hour:"2-digit",minute:"2-digit"});
    updateHud();raf=requestAnimationFrame(draw);
  }
  function onOrientation(e, isAbsoluteEvent=false){
    if(!e || manualMode) return;
    let h=null;
    // iOS Safari exposes a calibrated compass heading; Android exposes alpha
    // through deviceorientationabsolute on supported devices.
    if(Number.isFinite(e.webkitCompassHeading)) h=e.webkitCompassHeading;
    else if((isAbsoluteEvent || e.absolute===true) && Number.isFinite(e.alpha)) h=(360-e.alpha+360)%360;
    if(h!==null){heading=(h+360)%360;sensorReady=true;lastSensorAt=Date.now();}
    // beta is the phone's tilt around its horizontal axis; clamp to the sky.
    if(Number.isFinite(e.beta)){
      pitch=clamp(90-e.beta,-10,90);
      lastSensorAt=Date.now();
      if(h!==null)sensorReady=true;
    }
  }
  async function loadStarCatalogs(){
    if(catalogLoadStarted)return;catalogLoadStarted=true;
    try{
      const [starsResponse,linesResponse]=await Promise.all([fetch("./sky-stars.json"),fetch("./sky-constellation-lines.json")]);
      if(!starsResponse.ok||!linesResponse.ok)throw new Error("catalog files unavailable");
      const starData=await starsResponse.json(),lineData=await linesResponse.json();
      backgroundStars=(starData.stars||[]).map(([ra,dec,m,bv])=>({ra,dec,m,bv})).filter(st=>!catalog.some(n=>Math.abs(((st.ra-n.ra+12)%24)-12)*15*Math.cos(rad(st.dec))<0.08&&Math.abs(st.dec-n.dec)<0.08));
      preciseLines=lineData.lines||[];
    }catch(e){console.warn("Sky catalog fallback:",e);backgroundStars=[];preciseLines=[];}
  }
  async function locate(){
    if(!navigator.geolocation)return;
    try{const p=await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:true,timeout:9000,maximumAge:300000}));lat=p.coords.latitude;lon=p.coords.longitude;$("skyLocation").textContent="موقعیت مکانی دریافت شد";}
    catch(e){$("skyLocation").textContent="موقعیت تقریبی پیش‌فرض؛ مکان‌یابی در دسترس نیست";}
  }
  async function start(){
    if(isRunning) return;
    isRunning=true;
    const session=++sessionId;
    const msg=$("skyMessage");msg.textContent="در حال آماده‌سازی آسمان‌نما…";
    ensureControls();
    manualMode=false;sensorReady=false;lastSensorAt=0;
    // درخواست حسگر باید پیش از اولین await و در همان لمس کاربر انجام شود.
    try{
      if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){
        const p=await DeviceOrientationEvent.requestPermission();
        if(session!==sessionId)return;
        if(p!=="granted")msg.textContent="حسگر جهت‌یاب مجوز نگرفت؛ از دکمه‌های تنظیم دستی استفاده کن.";
      }
    }catch(e){if(session!==sessionId)return;msg.textContent="حسگر جهت‌یاب فعال نشد؛ تنظیم دستی همچنان در دسترس است.";}
    if(session!==sessionId)return;
    try{
      if(!navigator.mediaDevices?.getUserMedia)throw new Error("دوربین در این محیط در دسترس نیست.");
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:false});
      if(session!==sessionId){stream.getTracks().forEach(t=>t.stop());stream=null;return;}
      $("skyVideo").srcObject=stream;await $("skyVideo").play();
      if(session!==sessionId){if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;return;}
    }catch(e){
      if(session!==sessionId)return;
      if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
      $("skyVideo").srcObject=null;
      msg.textContent="تصویر دوربین در دسترس نیست؛ نقشه مستقل آسمان فعال شد. جهت را با دکمه‌های پایین تنظیم کن.";
    }
    absoluteOrientationListener=e=>onOrientation(e,true);
    orientationListener=e=>onOrientation(e,false);
    window.addEventListener("deviceorientationabsolute",absoluteOrientationListener,true);
    window.addEventListener("deviceorientation",orientationListener,true);
    await locate();
    if(session!==sessionId)return;
    if(sensorReady)msg.textContent="آسمان‌نما فعال است؛ گوشی را آرام به سمت آسمان بگیر.";
    else if(!msg.textContent.includes("دوربین در دسترس نیست"))msg.textContent="حسگر جهت‌یاب پاسخ نمی‌دهد؛ با دکمه‌های چرخش و ارتفاع، نقشه را تنظیم کن.";
    $("skyStart").classList.add("hidden");$("skyStop").classList.remove("hidden");
    cancelAnimationFrame(raf);draw();
  }
  function stop(){
    sessionId++;
    isRunning=false;
    cancelAnimationFrame(raf);raf=0;
    if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
    if(absoluteOrientationListener)window.removeEventListener("deviceorientationabsolute",absoluteOrientationListener,true);
    if(orientationListener)window.removeEventListener("deviceorientation",orientationListener,true);
    absoluteOrientationListener=null;orientationListener=null;
    const v=$("skyVideo");if(v){v.pause?.();v.srcObject=null;}
    $("skyStart")?.classList.remove("hidden");$("skyStop")?.classList.add("hidden");
  }
  function open(){ const modal=$("skyModal");if(!modal)return;modal.classList.remove("hidden");document.body.style.overflow="hidden";ensureControls();cancelAnimationFrame(raf);draw(); }
  function close(){stop();$("skyModal").classList.add("hidden");document.body.style.overflow="";}
  document.addEventListener("DOMContentLoaded",()=>{
    ensureControls();
    loadStarCatalogs();
    document.querySelectorAll("#openSkyExplorer").forEach(el=>el.addEventListener("click",open));
    $("skyClose")?.addEventListener("click",close);
    $("skyStart")?.addEventListener("click",start);
    $("skyStop")?.addEventListener("click",stop);
    $("skyModal")?.addEventListener("click",e=>{if(e.target.id==="skyModal")close();});
    $("skyCanvas")?.addEventListener("click",e=>{const c=$("skyCanvas"),rect=c.getBoundingClientRect(),now=new Date(),w=rect.width,h=rect.height,cx=w/2,cy=h/2,hf=80,vf=58;let best=null,dist=24;[...catalog,...backgroundStars,...planets(now)].forEach(st=>{const p=altAz(st.ra,st.dec,now);if(p.alt<0)return;const dx=((p.az-heading+540)%360)-180,dy=p.alt-pitch;if(Math.abs(dx)>hf/2||Math.abs(dy)>vf/2)return;const sx=cx+dx/hf*w,sy=cy-dy/vf*h,d=Math.hypot(sx-(e.clientX-rect.left),sy-(e.clientY-rect.top));if(d<dist){dist=d;best=st;}});selectedStar=best;updateHud();});
  });
})();