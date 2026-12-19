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
    {n:"سماک اعزل",ra:13.42,dec:-11.16,m:0.98},{n:"فکه",ra:14.534,dec:-0.6,m:2.75},
    {n:"منکب‌الجوزا",ra:5.795,dec:-9.67,m:2.06},{n:"سهیل",ra:9.22,dec:-52.7,m:-0.7}
  ];
  const lines = [[2,3],[3,4],[2,20],[0,15],[15,16],[13,14],[1,10],[12,1],[6,2],[8,0],[17,18]];
  let stream=null, raf=0, heading=0, pitch=0, roll=0, lat=35.7, lon=51.4, sensorReady=false;
  const rad=d=>d*Math.PI/180, deg=r=>r*180/Math.PI;
  function lst(date) {
    const jd=date.getTime()/86400000+2440587.5, t=(jd-2451545)/36525;
    let gmst=280.46061837+360.98564736629*(jd-2451545)+.000387933*t*t-t*t*t/38710000;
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
    const elements={
      Earth:[0,0,282.9404+4.70935e-5*d,1,0.016709-1.151e-9*d,356.047+0.9856002585*d],
      Mercury:[48.3313+3.24587e-5*d,7.0047+5e-8*d,29.1241+1.01444e-5*d,.387098,.205635+5.59e-10*d,168.6562+4.0923344368*d],
      Venus:[76.6799+2.4659e-5*d,3.3946+2.75e-8*d,54.891+1.38374e-5*d,.72333,.006773-1.302e-9*d,48.0052+1.6021302244*d],
      Mars:[49.5574+2.11081e-5*d,1.8497-1.78e-8*d,286.5016+2.92961e-5*d,1.523688,.093405+2.516e-9*d,18.6021+.5240207766*d],
      Jupiter:[100.4542+2.76854e-5*d,1.303-1.557e-7*d,273.8777+1.64505e-5*d,5.20256,.048498+4.469e-9*d,19.895+.0830853001*d],
      Saturn:[113.6634+2.3898e-5*d,2.4886-1.081e-7*d,339.3939+2.97661e-5*d,9.55475,.055546-9.499e-9*d,316.967+.0334442282*d]
    };
    function xyz(el){
      const [N0,i0,w0,a,e0,M0]=el,N=rad(N0),i=rad(i0),w=rad(w0),e=e0,M=rad(((M0%360)+360)%360);
      let E=M;for(let k=0;k<7;k++)E=E-(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
      const xv=a*(Math.cos(E)-e),yv=a*Math.sqrt(1-e*e)*Math.sin(E),v=Math.atan2(yv,xv),rr=Math.hypot(xv,yv);
      return {x:rr*(Math.cos(N)*Math.cos(v+w)-Math.sin(N)*Math.sin(v+w)*Math.cos(i)),y:rr*(Math.sin(N)*Math.cos(v+w)+Math.cos(N)*Math.sin(v+w)*Math.cos(i)),z:rr*Math.sin(v+w)*Math.sin(i)};
    }
    const earth=xyz(elements.Earth),eps=rad(23.4393);
    return Object.entries(elements).filter(([n])=>n!=="Earth").map(([name,el])=>{
      const p=xyz(el),x=p.x-earth.x,y=p.y-earth.y,z=p.z-earth.z;
      const ye=y*Math.cos(eps)-z*Math.sin(eps),ze=y*Math.sin(eps)+z*Math.cos(eps);
      return {n:name,ra:(deg(Math.atan2(ye,x))+360)%360/15,dec:deg(Math.atan2(ze,Math.hypot(x,ye))),m:-2};
    });
  }

  function draw() {
    const c=$("skyCanvas"),v=$("skyVideo"); if(!c||!v)return;
    const w=c.clientWidth,h=c.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
    if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=w*dpr;c.height=h*dpr;}
    const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
    const now=new Date(), hf=58, vf=48, centerX=w/2, centerY=h/2;
    const objects=[];
    [...catalog,...planets(now)].forEach(st=>{
      const p=altAz(st.ra,st.dec,now); if(p.alt<0)return;
      let dx=((p.az-heading+540)%360)-180, dy=p.alt-pitch;
      if(Math.abs(dx)>hf/2+5||Math.abs(dy)>vf/2+5)return;
      const sx=centerX+dx/hf*w, sy=centerY-dy/vf*h;
      objects.push({sx,sy,st,p});
    });
    x.lineWidth=1.2;x.strokeStyle="rgba(115,210,255,.62)";
    lines.forEach(([a,b])=>{const A=catalog[a],B=catalog[b];if(!A||!B)return;const pa=altAz(A.ra,A.dec,now),pb=altAz(B.ra,B.dec,now);let ax=((pa.az-heading+540)%360)-180,bx=((pb.az-heading+540)%360)-180;let ay=pa.alt-pitch,by=pb.alt-pitch;if(Math.abs(ax)<hf/2&&Math.abs(bx)<hf/2&&Math.abs(ay)<vf/2&&Math.abs(by)<vf/2){x.beginPath();x.moveTo(centerX+ax/hf*w,centerY-ay/vf*h);x.lineTo(centerX+bx/hf*w,centerY-by/vf*h);x.stroke();}});
    objects.forEach(o=>{const isPlanet=["Mercury","Venus","Mars","Jupiter","Saturn"].includes(o.st.n);const r=isPlanet?5:Math.max(2,4.8-o.st.m*1.1);x.beginPath();x.arc(o.sx,o.sy,r,0,Math.PI*2);x.fillStyle=isPlanet?"#ffc66d":"#e9f8ff";x.shadowColor=isPlanet?"#ffb84d":"#8bdcff";x.shadowBlur=10;x.fill();x.shadowBlur=0;x.font="12px Tahoma";x.fillStyle="#fff";const fa={Mercury:"عطارد",Venus:"زهره",Mars:"مریخ",Jupiter:"مشتری",Saturn:"زحل"};x.fillText(fa[o.st.n]||o.st.n,o.sx+7,o.sy-7);});
    $("skyHeading").textContent="جهت: "+Math.round(heading)+"°";
    $("skyPitch").textContent="ارتفاع دوربین: "+Math.round(pitch)+"°";
    $("skyTime").textContent=now.toLocaleTimeString("fa-IR",{hour:"2-digit",minute:"2-digit"});
    raf=requestAnimationFrame(draw);
  }
  function onOrientation(e){
    if(e.absolute===true || Number.isFinite(e.alpha)){heading=(360-(e.alpha||0)+(screen.orientation?.angle||0))%360;pitch=90-(e.beta||90);roll=e.gamma||0;sensorReady=true;}
  }
  async function locate(){
    if(!navigator.geolocation)return;
    try{const p=await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:true,timeout:10000,maximumAge:300000}));lat=p.coords.latitude;lon=p.coords.longitude;$("skyLocation").textContent="موقعیت مکانی دریافت شد";}catch(e){$("skyLocation").textContent="موقعیت پیش‌فرض استفاده می‌شود";}
  }
  async function start(){
    const msg=$("skyMessage");msg.textContent="در حال درخواست دسترسی دوربین…";
    try{
      if(!navigator.mediaDevices?.getUserMedia)throw new Error("این محیط دسترسی دوربین را پشتیبانی نمی‌کند.");
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
      $("skyVideo").srcObject=stream;await $("skyVideo").play();
      if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){
        const p=await DeviceOrientationEvent.requestPermission();if(p!=="granted")throw new Error("دسترسی حسگر جهت‌یاب داده نشد.");
      }
      window.addEventListener("deviceorientationabsolute",onOrientation,true);
      window.addEventListener("deviceorientation",onOrientation,true);
      await locate();$("skyMessage").textContent="گوشی را آرام به سمت آسمان بگیر؛ برای دقت بهتر قطب‌نما را کالیبره کن.";
      $("skyStart").classList.add("hidden");$("skyStop").classList.remove("hidden");
      cancelAnimationFrame(raf);draw();
    }catch(e){msg.textContent=(e&&e.message)||"راه‌اندازی آسمان‌نما ممکن نشد. مجوز دوربین و حسگرها را بررسی کن.";if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}}
  }
  function stop(){
    cancelAnimationFrame(raf);if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
    window.removeEventListener("deviceorientationabsolute",onOrientation,true);window.removeEventListener("deviceorientation",onOrientation,true);
    const v=$("skyVideo");if(v)v.srcObject=null;
    $("skyStart").classList.remove("hidden");$("skyStop").classList.add("hidden");
  }
  function open(){ $("skyModal").classList.remove("hidden");document.body.style.overflow="hidden"; }
  function close(){stop();$("skyModal").classList.add("hidden");document.body.style.overflow="";}
  document.addEventListener("DOMContentLoaded",()=>{
    document.querySelectorAll("#openSkyExplorer").forEach(el=>el.addEventListener("click",open));
    $("skyClose")?.addEventListener("click",close);
    $("skyStart")?.addEventListener("click",start);
    $("skyStop")?.addEventListener("click",stop);
    $("skyModal")?.addEventListener("click",e=>{if(e.target.id==="skyModal")close();});
  });
})();