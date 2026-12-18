(function(){
var $=function(s){return document.querySelector(s)},H=document.documentElement;
/* language */
function setL(l){H.dataset.lang=l;H.lang=l;try{localStorage.setItem('mhp-lang',l)}catch(e){}}
try{var sv=localStorage.getItem('mhp-lang');if(sv==='en'||sv==='bn')setL(sv)}catch(e){}
document.querySelectorAll('[data-l]').forEach(function(b){b.onclick=function(){setL(b.dataset.l)}});
/* mobile menu */
$('#bg').onclick=function(){$('#lk').classList.toggle('open')};
$('#lk').onclick=function(){this.classList.remove('open')};
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
/* slider: auto-detects q1.jpg ... q20.jpg */
var imgs=[],i=0,si=$('#si'),dt=$('#dt'),tm;
function show(n){i=(n+imgs.length)%imgs.length;si.src=imgs[i];[].forEach.call(dt.children,function(d,k){d.className=k===i?'on':''})}
function start(){clearInterval(tm);if(imgs.length>1)tm=setInterval(function(){show(i+1)},4000)}
function build(){if(!imgs.length){$('#sl').style.display='none';return}
 dt.innerHTML=imgs.map(function(){return'<i></i>'}).join('');show(0);start();
 if(imgs.length<2){$('#sp').style.display=$('#sn').style.display='none'}}
var n=1,found=[];
(function probe(){if(n>20)return fin();var im=new Image(),u='q'+n+'.jpg';
 im.onload=function(){found.push(u);n++;probe()};im.onerror=fin;im.src=u})();
function fin(){imgs=found;build()}
$('#sp').onclick=function(){show(i-1);start()};$('#sn').onclick=function(){show(i+1);start()};
si.onclick=function(){window.open(imgs[i],'_blank')};
/* ===== SESSION VIDEO SETTINGS (edit here) =====
   Option 1: upload a file named session.mp4 to GitHub (same folder as index.html)
   Option 2: paste a YouTube link or video ID inside the quotes below (best for big videos) */
var VIDEO={youtube:'',file:'session.mp4'};
(function(){var box=$('#vid'),ph='<div class="vph"><b>▶</b><span class="en">Session video coming soon</span><span class="bn">সেশনের ভিডিও শীঘ্রই আসছে</span></div>';
box.innerHTML=ph;
if(VIDEO.youtube){var m=VIDEO.youtube.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/),id=m?m[1]:VIDEO.youtube.trim();
 box.innerHTML='<iframe src="https://www.youtube.com/embed/'+id+'?rel=0" title="Session video" loading="lazy" allow="accelerometer;encrypted-media;picture-in-picture;fullscreen" allowfullscreen></iframe>';return}
var v=document.createElement('video');v.controls=true;v.preload='metadata';v.setAttribute('playsinline','');
v.onloadedmetadata=function(){box.innerHTML='';box.appendChild(v)};v.onerror=function(){box.innerHTML=ph};v.src=VIDEO.file})();
/* big banner slider: slides left to right */
(function(){var L=['values.png','manners.png','empathy.png'],ok=[],left=L.length,bt=$('#bt'),bd=$('#bd'),n,i,t,busy=false;
function pos(a){bt.style.transition=a?'':'none';bt.style.transform='translateX(-'+i*100+'%)';
 [].forEach.call(bd.children,function(d,j){d.className=j===(n-i)%n?'on':''});}
function step(d){if(busy)return;if(d>0&&i===n){i=0;pos(false);bt.offsetWidth}busy=true;i+=d;pos(true)}
function auto(){clearInterval(t);if(n>1)t=setInterval(function(){step(-1)},4500)}
function run(){ok=L.filter(function(u){return ok.indexOf(u)>-1});n=ok.length;
 if(!n){$('.bs').remove();return}
 var dom=[ok[0]].concat(ok.slice(1).reverse(),[ok[0]]);
 bt.innerHTML=dom.map(function(u){return'<img src="'+u+'" alt="মানুষ হও প্রথমে">'}).join('');
 [].forEach.call(bt.children,function(im){im.onclick=function(){window.open(im.getAttribute('src'),'_blank')}});
 bd.innerHTML=ok.map(function(){return'<i></i>'}).join('');
 i=n;pos(false);
 bt.addEventListener('transitionend',function(){if(i<=0){i=n;pos(false)}busy=false});
 if(n<2){$('#bp').style.display=$('#bnx').style.display='none';return}
 $('#bp').onclick=function(){step(1);auto()};$('#bnx').onclick=function(){step(-1);auto()};
 var b=$('.bsl');b.onmouseenter=function(){clearInterval(t)};b.onmouseleave=auto;auto()}
L.forEach(function(u){var x=new Image();x.onload=function(){ok.push(u);if(!--left)run()};x.onerror=function(){if(!--left)run()};x.src=u});
})();
/* booking */
$('#bk').addEventListener('submit',function(e){e.preventDefault();
 var v=function(id){return $('#'+id).value.trim()};
 var t='মানুষ হও প্রথমে: সেশন বুকিং / Session Booking\n\n'+
 'প্রতিষ্ঠান / Institution: '+v('f1')+'\nঠিকানা / Address: '+v('f2')+'\nতারিখ / Date: '+v('f3')+
 '\nশিক্ষার্থী / Students: '+v('f4')+'\nনাম ও পদবি / Name: '+v('f5')+'\nমোবাইল / Mobile: '+v('f6');
 if(e.submitter&&e.submitter.value==='mail')
  location.href='mailto:manushp.2016@gmail.com?subject='+encodeURIComponent('Session Booking: '+v('f1'))+'&body='+encodeURIComponent(t);
 else window.open('https://wa.me/8801728266444?text='+encodeURIComponent(t),'_blank');
});
})();

/* ===== VISITOR STATS (GoatCounter, free) =====
   1) Sign up at goatcounter.com and choose a site code (example: manushhoup)
   2) Put that code between the quotes below. Leave it empty to keep stats off.
   3) Your visitor summary is at https://YOURCODE.goatcounter.com */
var COUNTER='manushhoup';
if(COUNTER){var gc=document.createElement('script');gc.async=true;gc.src='https://gc.zgo.at/count.js';
 gc.setAttribute('data-goatcounter','https://'+COUNTER+'.goatcounter.com/count');document.head.appendChild(gc)}

/* ===== SHOW VISIT COUNT ON THE SITE =====
   'me'  = only you see it: open  manushhoup.github.io/#visits
   'all' = everyone sees it in the footer
   ''    = off
   Also turn on in GoatCounter: Settings > Site > "Allow adding visitor counts on your website" */
var SHOW_VISITORS='all';
if(COUNTER&&(SHOW_VISITORS==='all'||(SHOW_VISITORS==='me'&&location.hash==='#visits'))){
 fetch('https://'+COUNTER+'.goatcounter.com/counter/TOTAL.json').then(function(r){return r.json()}).then(function(d){
  var p=document.createElement('p'),b=document.createElement('b');p.style.marginTop='8px';
  p.innerHTML='<span class="en">Total visits: </span><span class="bn">মোট ভিজিট: </span>';
  b.textContent=d.count;p.appendChild(b);document.querySelector('footer .w').appendChild(p)}).catch(function(){})}
