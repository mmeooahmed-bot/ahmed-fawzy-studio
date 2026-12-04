
/* ===== PROJECTS: edit this list. Put each image in the img/ folder with exactly this file name. ===== */
var PROJECTS=[
 {title:"نست كيتشنز",cat:"تشطيبات وديكور",file:"img/01-nest-kitchens.jpg"},
 {title:"ميديك",cat:"مستلزمات طبية",file:"img/02-medic.jpg"},
 {title:"يونايتد ماترسز",cat:"منتجات منزلية",file:"img/03-united-mattresses.jpg"},
 {title:"كارا كارجو",cat:"شحن ولوجستيات",file:"img/04-kara-cargo-1.jpg"},
 {title:"كارا كارجو",cat:"شحن ولوجستيات",file:"img/05-kara-cargo-2.jpg"},
 {title:"دهانات الجزيرة",cat:"تشطيبات وديكور",file:"img/06-jazeera-paints.jpg"},
 {title:"يسكن الياقوت 2",cat:"عقارات",file:"img/07-yaskon-al-yaqoot.jpg"},
 {title:"بديل الخشب السعودي",cat:"تشطيبات وديكور",file:"img/08-saudi-wood.jpg"},
 {title:"ألواح رخام أقصري",cat:"تشطيبات وديكور",file:"img/09-aqsarai-marble.jpg"},
 {title:"أبواب أقصري",cat:"تشطيبات وديكور",file:"img/10-aqsarai-doors.jpg"},
 {title:"أنوار المساء",cat:"مقاولات",file:"img/11-anwar-al-masaa.jpg"},
 {title:"إف كوزمتكس",cat:"تجميل",file:"img/12-fcosmetics.jpg"},
 {title:"فستقة",cat:"أغذية ومشروبات",file:"img/13-fusteka-1.jpg"},
 {title:"فستقة",cat:"أغذية ومشروبات",file:"img/14-fusteka-2.jpg"},
 {title:"فستقة",cat:"أغذية ومشروبات",file:"img/15-fusteka-3.jpg"},
 {title:"البيت الرومانسي",cat:"مطاعم",file:"img/16-al-bayt-alromancy.jpg"},
 {title:"فستقة, summer campaign",cat:"أغذية ومشروبات",file:"img/17-fusteka-summer.jpg"},
 {title:"فستقة, FG Coins app",cat:"أغذية ومشروبات",file:"img/18-fusteka-fg-coins.jpg"},
 {title:"فستقة, Eid and giveaway",cat:"أغذية ومشروبات",file:"img/19-fusteka-eid.jpg"},
 {title:"YAS Academy",cat:"تعليم",file:"img/20-yas-academy-1.jpg"},
 {title:"YAS Academy, enrollment",cat:"تعليم",file:"img/21-yas-academy-2.jpg"}
];
var CLIENTS=["Nest","ميديك","كارا كارجو","دهانات الجزيرة","Aqsarai","فستقة","إف كوزمتكس","YAS Academy"];
/* ========================================================================================== */
(function(){
var d=document,$=function(s){return d.querySelector(s)};
function card(p,i){var c=d.createElement('div');c.className='card';
 c.innerHTML='<div class="slot"><span>'+p.file+'</span></div><b>'+p.title+'</b><i>'+p.cat+'</i>';
 var im=new Image();im.loading='lazy';im.alt=p.title;im.onload=function(){var s=c.firstChild;s.classList.add('has');s.innerHTML='';s.appendChild(im)};im.src=p.file;return c}
var tr=$('#track'),gr=$('#grid');
PROJECTS.slice(0,10).forEach(function(p,i){tr.appendChild(card(p,i))});
PROJECTS.forEach(function(p,i){var c=card(p,i);c.classList.add('rise');gr.appendChild(c)});
CLIENTS.forEach(function(n){var e=d.createElement('div');e.textContent=n;$('#cl').appendChild(e)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
d.querySelectorAll('.rise').forEach(function(e){io.observe(e)});
var hz=$('#work'),sun=$('#sun'),prog=$('.prog'),logo=$('.logo');
var secs=['top','work','cv','services','contact'].map(function(i){return d.getElementById(i)});
var links=d.querySelectorAll('.menu a');
function f(){var y=scrollY,vh=innerHeight,H=d.documentElement.scrollHeight-vh;
 prog.style.width=(y/H*100)+'%';
 sun.style.transform='translate3d(0,'+(-y*.18)+'px,0) scale('+(1+Math.min(y/vh,1)*.25)+')';
 var r=hz.getBoundingClientRect(),tot=Math.max(1,hz.offsetHeight-vh),p=Math.min(1,Math.max(0,-r.top/tot));
 var max=Math.max(0,tr.scrollWidth-d.documentElement.clientWidth+d.documentElement.clientWidth*.06);
 tr.style.transform='translate3d('+(-p*max)+'px,0,0)';
 var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<vh*.5)cur=i});
 links.forEach(function(a){a.classList.toggle('on',a.dataset.s===secs[cur].id)}); var mEl=d.querySelector('.menu'),ac=d.querySelector('.menu a.on'); if(ac&&mEl&&mEl.firstElementChild!==ac){mEl.insertBefore(ac,mEl.firstElementChild)} var pn=d.getElementById('pnum'); if(pn)pn.textContent=('0'+cur).slice(-2); var pl=d.getElementById('pline'); if(pl)pl.style.transform='scaleY('+(0.2+0.8*Math.min(1,y/H)) +')';
 var dark=false;['approach','services'].forEach(function(id){var q=d.getElementById(id).getBoundingClientRect();if(q.top<40&&q.bottom>40)dark=true});
 if(logo){logo.style.background=dark?'#f1f0ea':'#161616';logo.style.color=dark?'#161616':'#f1f0ea';}
 requestAnimationFrame(f)}
requestAnimationFrame(f);
})();


(function(){
 var root=document.documentElement;
 function set(m){
  if(m==='night'){root.classList.add('night')}else{root.classList.remove('night')}
  document.querySelectorAll('.modes button').forEach(function(b){b.classList.toggle('on',b.dataset.mode===m)});
  try{localStorage.setItem('af-mode',m)}catch(e){}
 }
 document.querySelectorAll('.modes button').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.mode)})});
 var saved='day';try{saved=localStorage.getItem('af-mode')||'day'}catch(e){}
 set(saved);
})();


(function(){
 var box=document.querySelector('.ringTxt'); if(!box) return;
 var txt='AHMED FAWZY \u00b7 GRAPHIC DESIGNER \u00b7 AD CREATOR \u00b7 ';
 var chars=txt.split(''), R=40, step=360/chars.length;
 chars.forEach(function(ch,i){
  var s=document.createElement('span');
  s.textContent=ch;
  s.style.transform='translate(-50%,-50%) rotate('+(i*step)+'deg) translateY(-'+R+'px)';
  box.appendChild(s);
 });
})();


(function(){
 var box=document.querySelector('.ringTxt'); if(!box) return;
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 var deg=0, boost=0, last=performance.now(), px=null, py=null, lastS=window.pageYOffset||0;
 function loop(t){
  var dt=(t-last)/1000; last=t; if(dt>0.05)dt=0.05;
  boost*=Math.pow(0.90,dt*60);
  deg+=(30+(reduce?0:boost))*dt;
  box.style.transform='rotate('+deg.toFixed(2)+'deg)';
  requestAnimationFrame(loop);
 }
 window.addEventListener('pointermove',function(e){
  if(px!==null){var d=Math.hypot(e.clientX-px,e.clientY-py); boost=Math.min(boost+d*8,900);}
  px=e.clientX; py=e.clientY;
 },{passive:true});
 window.addEventListener('scroll',function(){
  var s=window.pageYOffset||0, d=Math.abs(s-lastS); lastS=s;
  boost=Math.min(boost+d*5,900);
 },{passive:true});
 requestAnimationFrame(loop);
})();


(function(){
 var stage=document.getElementById('projStage'); if(!stage||typeof PROJECTS==='undefined') return;
 var nm=document.getElementById('projName'),ct=document.getElementById('projCat'),cn=document.getElementById('pCount');
 var i=0,n=PROJECTS.length;
 function pad(x){return (x<10?'0':'')+x}
 function render(){
  var p=PROJECTS[i];
  stage.style.opacity='0';
  setTimeout(function(){
   stage.innerHTML='<span class="fn">'+p.file+'</span>';
   var im=new Image(); im.alt=p.title;
   im.onload=function(){stage.innerHTML='';stage.appendChild(im)};
   im.src=p.file;
   stage.style.opacity='1';
  },170);
  nm.textContent=p.title; ct.textContent=p.cat; cn.textContent=pad(i+1)+' من '+pad(n);
 }
 document.getElementById('pPrev').addEventListener('click',function(){i=(i-1+n)%n;render()});
 document.getElementById('pNext').addEventListener('click',function(){i=(i+1)%n;render()});
 document.addEventListener('keydown',function(e){
  if(e.key==='ArrowLeft'){i=(i+1)%n;render()}
  if(e.key==='ArrowRight'){i=(i-1+n)%n;render()}
 });
 render();
})();


(function(){
 var h1=document.querySelector('.hero h1'); if(!h1) return;
 var LINES=[['عرّف','الناس'],['بقيمة','شغلك.'],['ووضّح','الخطوة','القادمة.']];
 h1.innerHTML='';
 var words=[];
 LINES.forEach(function(ws,li){
  ws.forEach(function(w,wi){
   var sp=document.createElement('span'); sp.className='w'; sp.textContent=w;
   h1.appendChild(sp); words.push(sp);
   if(wi<ws.length-1) h1.appendChild(document.createTextNode(' '));
  });
  if(li<LINES.length-1) h1.appendChild(document.createElement('br'));
 });
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 var busy=false;
 function play(){
  if(reduce||busy) return; busy=true;
  words.forEach(function(w,i){
   var dx=(Math.random()*70-35).toFixed(0)+'px', rot=(Math.random()*10-5).toFixed(1)+'deg';
   w.style.setProperty('--dx',dx); w.style.setProperty('--rot',rot);
   w.classList.remove('lit');
   w.style.transitionDelay='0ms';
  });
  h1.classList.add('anim'); void h1.offsetWidth;
  requestAnimationFrame(function(){
   h1.classList.remove('anim');
   words.forEach(function(w,i){
    w.style.transitionDelay=(i*85)+'ms';
    setTimeout(function(){w.classList.add('lit')},i*85+60);
   });
   setTimeout(function(){busy=false;words.forEach(function(w){w.style.transitionDelay='0ms'})},words.length*85+1200);
  });
 }
 play();
 if('IntersectionObserver' in window){
  var was=true;
  new IntersectionObserver(function(es){
   es.forEach(function(e){
    if(e.isIntersecting){ if(!was){was=true;play()} }
    else { was=false }
   });
  },{threshold:0.2}).observe(h1);
 }
})();

/* hero: sticky frame, art grows + drifts up, text slides away (matches the reference) */
(function(){
 var sky=document.getElementById('sky'),txt=document.querySelector('.htxt');
 if(!sky)return;
 function tick(){
  var y=Math.min(window.scrollY||0,1400);
  var sc=1+Math.min(y,280)*0.00107;
  var ty=y*0.31;
  sky.style.transform='translateX(-50%) translateY('+(-ty).toFixed(1)+'px) scale('+sc.toFixed(4)+')';
  if(txt)txt.style.transform='translateY('+(-y*0.50).toFixed(1)+'px)';
  document.documentElement.classList.toggle('onimg',y>70);
 }
 var raf=0;
 window.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;tick()})},{passive:true});
 window.addEventListener('resize',tick);tick();
})();

/* adaptive colour: chrome is light over the artwork and over dark/orange panels, dark on cream */
(function(){
 function upd(){
  var py=140,on=false,y=window.scrollY||0;
  var hw=document.querySelector('.herowrap');
  if(hw){var r=hw.getBoundingClientRect();if(y>70&&r.top<=py&&r.bottom>=py)on=true}
  var panels=document.querySelectorAll('.oath,section.dark,section.orange');
  for(var i=0;i<panels.length;i++){var b=panels[i].getBoundingClientRect();if(b.top<=py&&b.bottom>=py){on=true;break}}
  document.documentElement.classList.toggle('onimg',on);
 }
 window.addEventListener('scroll',upd,{passive:true});
 window.addEventListener('resize',upd);
 setTimeout(upd,300);upd();
})();

/* orange disc reveal: grows over the pinned hero as the section scrolls in */
(function(){
 var o=document.querySelector('.oath');if(!o)return;
 var disc=o.querySelector('.disc'),mark=o.querySelector('.omark');
 function tick(){
  var y=window.scrollY||0,vh=window.innerHeight;
  var top=o.getBoundingClientRect().top+y;
  var p=(y-(top-vh*0.55))/(vh*0.95);
  p=Math.max(0,Math.min(1,p));
  var sc=0.0001+p*p*1.35;
  if(disc)disc.style.transform='scale('+sc.toFixed(4)+')';
  if(mark){var m=Math.max(0,Math.min(1,(p-0.45)/0.35));mark.style.opacity=m.toFixed(3);mark.style.transform='translate(-50%,-50%) scale('+(0.92+m*0.08).toFixed(3)+')'}
 }
 var raf=0;
 window.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;tick()})},{passive:true});
 window.addEventListener('resize',tick);tick();
})();
