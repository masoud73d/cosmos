(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const catalog = [
    {n:"سماک رامح",ra:14.261,dec:19.18,m:0.0},{n:"نسر واقع",ra:18.615,dec:38.78,m:0.03},
    {n:"ابط‌الجوزا",ra:5.919,dec:7.41,m:0.5},{n:"رجل‌الجبار",ra:5.242,dec:-8.2,m:0.1},
    {n:"شعرای یمانی",ra:6.752,dec:-16.72,m:-1.46},{n:"شعرای شامی",ra:6.399,dec:-52.7,m:-0.7},
    {n:"الدبران",ra:4.599,dec:16.51,m:0.85},{n:"عیوق",ra:5.278,dec:45.99,m:0.08},
    {n:"قلب‌العقرب",ra:16.49,dec:-26.43,m:1.06},{n:"فم‌الحوت",ra:22.96,dec:-29.62,m:1.16},
    {n:"ذنب‌الدجاجه",ra:20.69,dec:45.28,m:1.25},{n:"رأس‌الغول",ra:3.136,dec:40.96,m:2.1},
    {n:"نسر طایر",ra:19.846,dec:8.87,m:0.77},{n:"رأس‌التوأم‌المقدم",ra:7.576,dec:31.89,m:1.14},
    {n:"رأس‌التوأم‌المؤخر",ra:7.755,dec:28.03,m:1.14},{n:"قلب‌الاسد",ra:10.139,dec:11.97,m:1.35},
    {n:"ذنب‌الاسد",ra:11.235,dec:15.43,m:2.0},{n:"سنبله",ra:13.42,dec:-11.16,m:0.98},
    {n:"فکه",ra:14.534,dec:-0.6,m:2.75},{n:"منکب‌الجوزا",ra:5.795,dec:-9.67,m:2.06},
    {n:"سهیل",ra:9.22,dec:-52.7,m:-0.7},{n:"رأس‌الحوا",ra:17.582,dec:12.56,m:2.08},
    {n:"قلب‌الحوا",ra:16.239,dec:-3.69,m:2.75},{n:"ذنب‌الحوا",ra:16.305,dec:-4.69,m:3.2},
    {n:"مرفق‌الفرس",ra:23.063,dec:28.08,m:2.49},{n:"سرة‌الفرس",ra:0.139,dec:29.09,m:2.83},
    {n:"جنب‌الفرس",ra:0.220,dec:15.18,m:2.49},{n:"رأس‌المرأة‌مسلسله",ra:0.675,dec:56.54,m:2.06},
    {n:"ذنب‌المرأة‌مسلسله",ra:1.162,dec:35.62,m:2.26},{n:"رأس‌قنطورس",ra:14.660,dec:-60.84,m:-0.27},
    {n:"رجل‌قنطورس",ra:14.064,dec:-60.37,m:1.33},{n:"منقار‌الصقر",ra:19.512,dec:27.96,m:2.72},
    {n:"رأس‌الثعبان",ra:15.580,dec:26.71,m:2.78},{n:"قلب‌الثعبان",ra:15.737,dec:6.43,m:2.65},
    {n:"ذنب‌الثعبان",ra:17.173,dec:-15.72,m:3.2},{n:"رأس‌الجاثی",ra:16.503,dec:21.49,m:2.81},
    {n:"نسر‌الواقع‌کوچک",ra:18.834,dec:33.36,m:3.5},{n:"رأس‌التنین",ra:17.507,dec:52.30,m:2.23},
    {n:"قلب‌التنین",ra:12.558,dec:69.79,m:3.07},{n:"رأس‌قیطس",ra:0.323,dec:10.11,m:2.04},
    {n:"ذنب‌قیطس",ra:1.143,dec:-10.18,m:2.53},{n:"رأس‌حوت",ra:23.079,dec:3.82,m:3.62},
    {n:"رأس‌دجاجه",ra:20.370,dec:40.26,m:2.46},{n:"قلب‌دجاجه",ra:20.690,dec:45.28,m:1.25}
  ];
  const lines = [
    [2,3],[3,4],[2,19],[0,15],[15,16],[13,14],[1,10],[12,1],[6,2],[8,0],[17,18],
    [24,25],[25,26],[26,27],[27,28],[28,29],[29,24],[13,14],[31,1],[37,38],[38,39],
    [32,33],[33,34],[34,35],[35,36],[40,41],[41,42],[42,43],[43,10],[6,7],[2,19]
  ];
  const constellationLabels = [
    {n:"جبار",ra:5.6,dec:0},{n:"دب اکبر",ra:11.5,dec:55},{n:"دجاجه",ra:20.4,dec:42},
    {n:"عقاب",ra:19.5,dec:8},{n:"اسد",ra:10.8,dec:18},{n:"عقرب",ra:16.5,dec:-25},
    {n:"ذات‌الکرسی",ra:0.8,dec:58},{n:"فرس اعظم",ra:23.5,dec:22}
  ];
  let stream=null, raf=0, heading=0, pitch=35, lat=35.7, lon=51.4;
  let sensorReady=false, manualMode=true, lastSensorAt=0, visibleCount=0, isRunning=false;
  let orientationListener=null, absoluteOrientationListener=null, sessionId=0;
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
    if($("skyCount"))$("skyCount").textContent="جرم قابل مشاهده در قاب: "+visibleCount;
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
    [...catalog,...planets(now)].forEach(st=>{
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
    // صورت‌های فلکی
    x.save();x.lineWidth=1.35;x.strokeStyle="rgba(104,211,255,.72)";
    lines.forEach(([a,b])=>{const A=catalog[a],B=catalog[b];if(!A||!B)return;const pa=altAz(A.ra,A.dec,now),pb=altAz(B.ra,B.dec,now);if(pa.alt<0||pb.alt<0)return;const ax=((pa.az-heading+540)%360)-180,bx=((pb.az-heading+540)%360)-180,ay=pa.alt-pitch,by=pb.alt-pitch;if(Math.abs(ax)<hf/2&&Math.abs(bx)<hf/2&&Math.abs(ay)<vf/2&&Math.abs(by)<vf/2){x.beginPath();x.moveTo(cx+ax/hf*w,cy-ay/vf*h);x.lineTo(cx+bx/hf*w,cy-by/vf*h);x.stroke();}});
    x.restore();
    // ستاره‌ها و سیاره‌ها با اندازه متناسب با روشنایی
    objects.forEach(o=>{
      const isPlanet=["Mercury","Venus","Mars","Jupiter","Saturn"].includes(o.st.n),r=isPlanet?5.8:clamp(4.8-o.st.m*.75,2,6.2);
      x.beginPath();x.arc(o.sx,o.sy,r,0,Math.PI*2);x.fillStyle=isPlanet?"#ffc66d":"#e9f8ff";x.shadowColor=isPlanet?"#ffb84d":"#8bdcff";x.shadowBlur=isPlanet?16:9;x.fill();x.shadowBlur=0;
      x.font=isPlanet?"bold 12px Tahoma":"11px Tahoma";x.fillStyle=isPlanet?"#ffe0a6":"#f4f8ff";x.fillText(({Mercury:"عطارد",Venus:"زهره",Mars:"مریخ",Jupiter:"مشتری",Saturn:"زحل"})[o.st.n]||o.st.n,o.sx+8,o.sy-8);
    });
    // نام صورت‌های فلکی در نزدیکی مرکز تقریبی آن‌ها
    x.font="bold 11px Tahoma";x.fillStyle="rgba(155,220,255,.9)";
    constellationLabels.forEach(q=>{const p=altAz(q.ra,q.dec,now),dx=((p.az-heading+540)%360)-180,dy=p.alt-pitch;if(p.alt>0&&Math.abs(dx)<hf/2&&Math.abs(dy)<vf/2)x.fillText(q.n,cx+dx/hf*w+8,cy-dy/vf*h+18);});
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
    document.querySelectorAll("#openSkyExplorer").forEach(el=>el.addEventListener("click",open));
    $("skyClose")?.addEventListener("click",close);
    $("skyStart")?.addEventListener("click",start);
    $("skyStop")?.addEventListener("click",stop);
    $("skyModal")?.addEventListener("click",e=>{if(e.target.id==="skyModal")close();});
  });
})();