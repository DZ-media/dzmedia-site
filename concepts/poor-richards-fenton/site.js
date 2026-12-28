(function(){
var d=document,r=d.documentElement,q=function(s){return d.querySelector(s)};
// Opening: starts once the page has loaded, ends by itself or on a tap or key
if(r.classList.contains('intro')){var end=function(){r.classList.remove('intro','go')},go=function(){r.classList.add('go');setTimeout(end,2150)};
 if(d.readyState==='complete')go();else{addEventListener('load',go);setTimeout(function(){if(!r.classList.contains('go'))go()},2500)}
 q('.splash').addEventListener('click',end);addEventListener('keydown',end,{once:true})}
var t=q('.toggle'),n=q('#nav');t.addEventListener('click',function(){t.setAttribute('aria-expanded',n.classList.toggle('open'))});
n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('open');t.setAttribute('aria-expanded',false)}});
// Fenton time. New Year hours are the ones Poor Richard's Fenton posted on Facebook.
var p={};new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
var day=p.year+'-'+p.month+'-'+p.day,h=+p.hour+p.minute/60,closes=function(k){return k==='2026-12-31'?25:k==='2027-01-01'?24:[5,6].indexOf(new Date(k+'T12:00:00Z').getUTCDay())>-1?24:23};
var y=new Date(Date.parse(day+'T12:00:00Z')-864e5).toISOString().slice(0,10),o=q('[data-open]'),late=h+24<closes(y),c=late?closes(y):closes(day);
var say=function(x){return x===24?'midnight':x>24?x-24+' a.m.':x-12+' p.m.'};
if(o){var on=late||(h>=11&&h<c);o.textContent=on?'Open now until '+say(c):h<11?'Opens today at 11 a.m.':'Closed for the night. Open tomorrow at 11 a.m.';o.classList.toggle('on',on)}
if(day>='2026-12-26'&&day<='2027-01-01'){var a=q('[data-announce]'),b=q('[data-holiday]'),s='New Year’s Eve 11 a.m. to 1 a.m. New Year’s Day 11 a.m. to midnight.';a.textContent=s;if(b){b.textContent=s;b.hidden=false}}
// Menu search and section buttons
var s=q('[data-search]');if(s)s.addEventListener('input',function(){var v=s.value.trim().toLowerCase(),any=false;d.querySelectorAll('.msec').forEach(function(m){var hit=false;m.querySelectorAll('li').forEach(function(l){var k=!v||(m.id+' '+l.dataset.s).indexOf(v)>-1;l.hidden=!k;hit=hit||k});m.hidden=!hit;any=any||hit});q('[data-none]').hidden=any;q('[data-dessert]').hidden=!!v&&!/dessert|cake|tart|sweet/.test(v);if(/dessert|cake|tart|sweet/.test(v))q('[data-none]').hidden=true});
var ch=d.querySelectorAll('.chips a');if(ch.length&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){ch.forEach(function(c){var m=c.getAttribute('href')==='#'+e.target.id;if(e.isIntersecting)c.classList.toggle('on',m);else if(m)c.classList.remove('on')})})},{rootMargin:'-170px 0px -60% 0px'});d.querySelectorAll('.msec').forEach(function(m){io.observe(m)})}
var f=q('#req');if(f)f.addEventListener('submit',function(e){e.preventDefault();f.reset();q('[data-sent]').textContent='This is a concept, so nothing was sent. On the live site, this would go to the restaurant.'});
// Slow drift on the wide photo
var g=q('.bandbg');if(g&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var w=false,mv=function(){var b=g.parentElement.getBoundingClientRect();g.style.transform='translateY('+((b.top+b.height/2-innerHeight/2)/innerHeight*-50).toFixed(1)+'px)';w=false};addEventListener('scroll',function(){if(!w){w=true;requestAnimationFrame(mv)}},{passive:true})}
})();
