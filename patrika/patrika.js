/* Sanatan Patrika on Gitagraph: today's read, text size, reading-room tabs. */
(function(){
var R=[["give-your-best-loosen-your-grip", null], ["say-what-is-true-make-it-useful", null], ["your-mind-wandered-begin-again", null], ["leave-room-for-a-better-question", null], ["give-what-is-useful-leave-room-for-dignity", null], ["disagree-keep-the-person-in-view", null], ["a-broken-streak-is-not-the-end", null], ["when-does-more-become-enough", null], ["before-you-pass-it-on", null], ["leave-room-to-be-taught", null], ["find-the-effort-you-can-sustain", null], ["let-a-difficult-moment-stay-a-moment", null], ["help-the-shared-work-move", null], ["give-anger-a-pause", null], ["make-your-words-worth-trusting", null], ["ask-the-question-you-still-have", null], ["return-to-the-next-good-step", null], ["let-enough-have-a-place", null], ["give-respect-before-you-know-the-title", null], ["ask-what-the-choice-leaves-behind", null], ["let-the-help-be-useful-in-itself", null], ["let-a-correction-improve-the-work", null], ["say-what-helps-without-bending-the-truth", null], ["leave-room-for-a-sustainable-day", null], ["make-room-for-company-that-helps-you-grow", null], ["begin-with-the-practice-you-can-repeat", null], ["let-judgment-catch-up-before-you-react", null], ["meet-a-changing-day-with-steadiness", null], ["let-your-actions-give-your-words-weight", null], ["close-the-year-by-naming-what-helped-you", "12-31"]], EPOCH='2027-01-01', d=document, hi=d.documentElement.lang==='hi';
try{if(sessionStorage.getItem('gg-app'))[].forEach.call(d.querySelectorAll('a[target=_blank]'),function(a){if(a.origin===location.origin)a.removeAttribute('target')})}catch(e){}
function ist(){var p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return p}
function pick(){var t=ist(), md=t.slice(5), i;for(i=0;i<R.length;i++)if(R[i][1]===md)return R[i][0];
 var free=R.filter(function(r){return !r[1]}), n=Math.round((Date.parse(t+'T00:00:00Z')-Date.parse(EPOCH+'T00:00:00Z'))/864e5);
 return free[((n%free.length)+free.length)%free.length][0]}
function longDate(){return new Intl.DateTimeFormat(hi?'hi-IN':'en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'}).format(new Date())}
var today=pick(), slug=d.body.getAttribute('data-slug'), front=d.body.hasAttribute('data-front');
if(d.body.hasAttribute('data-go')){var toHi=false;try{toHi=!hi&&localStorage.getItem('gg-lang')==='hi'}catch(e){}
 location.replace((toHi?'../../hi/patrika/':'../')+today+'/');return}
if(front||slug===today){var ds=d.querySelector('[data-pk=date]');if(ds)ds.textContent=longDate();
 var lb=d.querySelector('[data-pk=label]');if(lb)lb.textContent=hi?'आज का पाठ':'TODAY’S READ'}
if(front&&window.PATRIKA_FRONT){var f=window.PATRIKA_FRONT[today];if(f){
 var set=function(k,v,h){var n=d.querySelector('[data-f='+k+']');if(n){if(h)n.innerHTML=v;else n.textContent=v}};
 set('thread',f.th);set('theme',f.t,1);set('intro',f.i,1);set('word',f.w);set('translit',f.tr);set('wordbody',f.wb,1);
 [].forEach.call(d.querySelectorAll('[data-f=href]'),function(a){a.setAttribute('href',today+'/')});
 [].forEach.call(d.querySelectorAll('.reads li'),function(li){li.hidden=li.getAttribute('data-s')===today})}}
var big=false;try{big=localStorage.getItem('patrika-large')==='1'}catch(e){}
d.body.classList.toggle('large',big);
var tb=d.getElementById('type');if(tb)tb.addEventListener('click',function(){big=!big;d.body.classList.toggle('large',big);try{localStorage.setItem('patrika-large',big?'1':'0')}catch(e){}});
var pr=d.getElementById('progress');if(pr){var up=function(){var t=d.documentElement.scrollHeight-innerHeight;pr.style.width=(t>0?Math.min(100,scrollY/t*100):0)+'%'};addEventListener('scroll',up,{passive:true});up()}
var ps=d.querySelector('.text-panels');if(ps){ps.classList.add('js');var tabs=d.querySelectorAll('.text-tabs [role=tab]'),pan=ps.querySelectorAll('.text-panel');
 var show=function(n){[].forEach.call(tabs,function(t,i){t.setAttribute('aria-selected',i===n?'true':'false');t.tabIndex=i===n?0:-1});[].forEach.call(pan,function(p,i){p.classList.toggle('on',i===n)})};
 [].forEach.call(tabs,function(t,i){t.addEventListener('click',function(){show(i)})});show(0)}
var ab=d.getElementById('about'),eb=d.getElementById('editorial'),cb=d.getElementById('close-about');
if(ab&&eb&&ab.showModal){eb.addEventListener('click',function(){ab.showModal()});if(cb)cb.addEventListener('click',function(){ab.close()})}
})();
(function(){var s=document.createElement('script');s.src='/shared/share.js';document.head.appendChild(s)})();   // the Share button, where the page has none (shared/share.js)
