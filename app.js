const btns=document.querySelectorAll('[data-l]');
function setLang(l){document.documentElement.lang=l;document.documentElement.dataset.lang=l;btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));try{localStorage.setItem('lang2',l)}catch(e){}}
btns.forEach(b=>b.onclick=()=>setLang(b.dataset.l));
document.getElementById('gt').onchange=e=>{if(e.target.value)location.href='https://translate.google.com/translate?sl=auto&tl='+e.target.value+'&u='+encodeURIComponent('https://manushhoup.github.io/')};
document.getElementById('bk').onsubmit=e=>{e.preventDefault();const v=i=>document.getElementById(i).value;
const msg=['সেশন বুকিং অনুরোধ','প্রতিষ্ঠান: '+v('bn1'),'ঠিকানা: '+v('bn2'),'তারিখ: '+v('bn3'),'শিক্ষার্থী: '+v('bn4'),'যোগাযোগকারী: '+v('bn5'),'মোবাইল: '+v('bn6')].join('\n');
location.href=e.submitter&&e.submitter.value==='mail'?'mailto:manushp.2016@gmail.com?subject='+encodeURIComponent('সেশন বুকিং: '+v('bn1'))+'&body='+encodeURIComponent(msg):'https://wa.me/8801728266444?text='+encodeURIComponent(msg)};
const sl=['q1.jpg','q2.jpg','q3.jpg','q4.jpg','q5.jpg'];let si=0,st;
function show(i){si=(i+sl.length)%sl.length;document.getElementById('sli').src=sl[si];document.getElementById('sla').href=sl[si]}
function run(){clearInterval(st);st=setInterval(()=>show(si+1),4000)}
document.getElementById('slp').onclick=()=>{show(si-1);run()};
document.getElementById('sln').onclick=()=>{show(si+1);run()};
run();
const ps=['values.png','manners.png','empathy.png'];let pi=0;setInterval(()=>{pi=(pi+1)%ps.length;document.getElementById('psi').src=ps[pi]},4000);
let saved;try{saved=localStorage.getItem('lang2')}catch(e){}
setLang(saved==='en'?'en':'bn');
