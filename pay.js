(function(){
var $=function(i){return document.getElementById(i)},form=$('pay');if(!form)return;
var step=1,S={},EX=10000;
function val(n){var e=form.querySelector('[name="'+n+'"]:checked');return e?e.value:''}
function naira(n){return '\u20A6'+Number(n).toLocaleString('en-NG')}
function sum(){
 S.lang=val('lang');S.who=val('who');S.mode=val('mode');S.level=$('level').value;S.name=$('pn').value.trim();S.child=$('cn').value.trim();S.phone=$('pp').value.trim();S.method=val('method');
 $('childbox').hidden=S.who!=='My child';
 $('s_lang').textContent=S.lang||'Choose a language';$('s_level').textContent=S.level;$('s_who').textContent=S.who==='My child'?(S.child||'My child'):(S.name||'Me');$('s_mode').textContent=S.mode;
 $('m_card').hidden=S.method!=='Card';$('m_bank').hidden=S.method!=='Bank transfer';
 $('paybtn').textContent=S.method==='Card'?'Pay '+naira(EX):'I have sent '+naira(EX);
}
function show(n,quiet){step=n;[1,2,3,4].forEach(function(i){$('st'+i).hidden=i!==n;var d=$('d'+i);d.className=i<n||n===4?'done':i===n?'now':'';if(i===n)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current')});
 $('sumbox').hidden=n===4;$('paygrid').classList.toggle('full',n===4);
 if(!quiet){var h=$('st'+n).querySelector('h2');h.focus({preventScroll:true});window.scrollTo({top:$('steps').getBoundingClientRect().top+window.scrollY-90,behavior:'auto'})}}
function err(id,t){var e=$(id+'_e');e.textContent=t||'';var f=$(id);if(f&&f.tagName==='INPUT'){if(t)f.setAttribute('aria-invalid','true');else f.removeAttribute('aria-invalid')}return !t}
form.addEventListener('input',function(e){sum();if(e.target.id&&$(e.target.id+'_e'))err(e.target.id,'');if(e.target.name==='lang')err('lang','')});
form.addEventListener('change',sum);form.addEventListener('submit',function(e){e.preventDefault()});
$('n1').onclick=function(){sum();if(err('lang',S.lang?'':'Choose a language to continue.'))show(2);else form.querySelector('[name=lang]').focus()};
$('n2').onclick=function(){sum();var a=err('pn',S.name.length>1?'':'Enter your full name.'),c=S.who!=='My child'||err('cn',S.child.length>1?'':'Enter your child\u2019s name.'),b=err('pp',/^(\+?234|0)[789]\d{9}$/.test(S.phone.replace(/[\s-]/g,''))?'':'Enter a Nigerian phone number, for example 0803 000 0000.');
 if(a&&b&&c)show(3);else $(!a?'pn':!c?'cn':'pp').focus()};
$('b2').onclick=function(){show(1)};$('b3').onclick=function(){show(2)};
$('paybtn').onclick=function(){sum();var b=this;if(b.disabled)return;b.disabled=true;$('b3').disabled=true;b.classList.add('busy');b.textContent='Checking payment';
 setTimeout(function(){b.disabled=false;$('b3').disabled=false;b.classList.remove('busy');
 var d=new Date(),ref='SAMPLE-'+String(d.getTime()).slice(-6),who=S.who==='My child'?S.child+' (parent: '+S.name+')':S.name;
 var R={r_ref:ref,r_name:who,r_class:S.lang+', '+S.level.toLowerCase(),r_mode:S.mode,r_method:S.method,r_date:d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+', '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),r_amt:naira(EX),a_name:who,a_class:S.lang+' \u00b7 '+S.mode,a_phone:S.phone,a_amt:naira(EX)};
 for(var k in R)$(k).textContent=R[k];
 $('r_wa').href='https://wa.me/2348180410391?text='+encodeURIComponent('SAMPLE from the website preview, no money was paid.\n\nHello Marvton Language School, I have registered and paid.\nName: '+who+'\nClass: '+S.lang+', '+S.level.toLowerCase()+', '+S.mode+'\nReference: '+ref);
 sum();show(4)},1500)};
$('print').onclick=function(){window.print()};
$('again').onclick=function(){form.reset();sum();show(1)};
var q=new URLSearchParams(location.search).get('l');if(q){var o=[].filter.call(form.querySelectorAll('[name=lang]'),function(x){return x.value.toLowerCase()===q.toLowerCase()})[0];if(o)o.checked=true}
sum();show(1,true);
})();
