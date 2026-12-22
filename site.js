(function(){
var t=document.getElementById('top');
function sc(){if(t)t.classList.toggle('solid',window.scrollY>40)}
sc();window.addEventListener('scroll',sc,{passive:true});
var b=document.getElementById('burger'),m=document.getElementById('menu');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(t&&o)t.classList.remove('solid');else sc()});}
try{if(sessionStorage.getItem('m_intro')){var i=document.getElementById('intro');if(i)i.style.display='none'}else{sessionStorage.setItem('m_intro','1')}}catch(e){}
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.08});els.forEach(function(e){io.observe(e)});}
else{els.forEach(function(e){e.classList.add('on')})}
var f=document.getElementById('enrol');
if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
var n=document.getElementById('nm').value.trim()||'(name)';
var x='Hello Marvton Language School, my name is '+n+'. I want: '+document.getElementById('co').value+'. I would like to learn: '+document.getElementById('md').value+'. Please tell me the next class and the fee.';
window.location.href='https://wa.me/2348180410391?text='+encodeURIComponent(x);});}
})();
