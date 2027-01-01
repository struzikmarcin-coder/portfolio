{
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),play=v=>{if(!calm)v.play().catch(()=>{})},yt=id=>'https://www.youtube.com/watch?v='+id,SP='cubic-bezier(.3,1.32,.42,1)',OUT='cubic-bezier(.16,1,.3,1)';
const R=document.documentElement.dataset.r,F=all('#pj .p').map(p=>[p.dataset.id,p.querySelector('h3').textContent,p.dataset.d]);
const recs=all('#qs figure').map(f=>[f.dataset.k,f.dataset.n,f.dataset.t,f.dataset.u,f.firstElementChild.textContent]);
/* one quote on stage, the other twelve in even rows; a click swaps them */
const rq=$('rq'),pp=$('pp'),qs=n=>innerWidth<=640?(n>420?17:n>220?19:n>110?23:27):Math.min(innerWidth/1440,1)*(n>420?25:n>220?32:n>110?42:54);let on=0,slots=recs.map((_,i)=>i).slice(1);
const face=i=>`<img width="64" height="64" src="${R}assets/m/person-${recs[i][0]}.webp" alt=""><span><b>${esc(recs[i][1])}</b><small>${esc(recs[i][2])}</small></span>`;
const show=i=>{const r=recs[i];rq.children[0].textContent='“'+r[4]+'”';rq.children[0].style.fontSize=Math.max(17,qs(r[4].length))+'px';rq.children[1].innerHTML=`<img width="64" height="64" src="${R}assets/m/person-${r[0]}.webp" alt=""><div><a href="${esc(r[3])}" target="_blank" rel="noopener" aria-label="${esc(r[1])} on LinkedIn"><b>${esc(r[1])}</b><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5"/><path fill="#fff" d="M5.300 9.600h2.900V19H5.300zM6.750 5a1.680 1.680 0 1 1 0 3.360 1.680 1.680 0 0 1 0-3.360zM10 9.600h2.780v1.290h.04c.390-.730 1.330-1.500 2.740-1.500 2.930 0 3.470 1.930 3.470 4.440V19h-2.900v-4.580c0-1.090-.020-2.500-1.520-2.500-1.520 0-1.760 1.190-1.760 2.420V19H10z"/></svg></a><small>${esc(r[2])}</small></div>`};
/* the card is as tall as the quote; a change of height is animated, never a jump */
show(on);let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;show(on)}});
pp.onclick=e=>{const b=e.target.closest('button');if(!b||rq.classList.contains('sw'))return;const k=+b.dataset.k,n=slots[k];rq.classList.add('sw');b.classList.add('sw');setTimeout(()=>{slots[k]=on;on=n;const h0=rq.offsetHeight;show(on);const h1=rq.offsetHeight;if(!calm&&h0!==h1)rq.animate([{height:h0+'px'},{height:h1+'px'}],{duration:600,easing:OUT});b.innerHTML=face(slots[k]);b.setAttribute('aria-label','Read what '+recs[slots[k]][1]+' says');rq.classList.remove('sw');void b.offsetWidth;b.classList.remove('sw')},calm?0:300)};
let sk=0;
function scr(){sk=0;$('ch').classList.toggle('up',scrollY>innerHeight*.7)}scr();
addEventListener('scroll',()=>{if(!sk)sk=requestAnimationFrame(scr)},{passive:true});


/* corner bubble */
const Q=[['Are you available?',`Yes, I can start now. Remote, or in-house in Gdańsk, Gdynia or Sopot, Poland.`],['What hours can you work?',`My hours are flexible, between 7 am and 6 pm Polish time (CET, UTC+1). 6 pm here is noon in New York, so US East Coast teams get their whole morning with me.`],['What roles?',`Motion design, product video or video lead roles.`],['What was your last job?',`I made video and motion design at GetResponse, an email marketing platform. I started there in 2011. My last title was Senior Video Editor.`],['Do you write the scripts too?',`Yes. I can take a video from the brief to the final files, or join at any step. If you already have a script or a designer, I work with that.`],['How do you use AI?',`For the repetitive work: blurring emails in screen recordings, rendering many ad versions, checking that captions fit every app. I decide on the story, the timing and the look.`],['Which tools?',`After Effects, Premiere Pro, Figma, Remotion and Claude Code most days. I also use Illustrator, Photoshop, Lottie, ElevenLabs and Screen Studio.`],['Who have you worked with?',`Mostly product marketing, PPC and customer success teams in SaaS companies. <a href="#recs">13 people I worked with wrote about it</a>.`],['Which languages?',`Polish and English.`],['Can I see your CV?',`Yes, it plays like a video and takes under a minute. <a href="${R}cv/">Watch the video CV</a>`],['Show me a film',null]];
const cb=$('cb'),say=(t,u)=>{$('log').insertAdjacentHTML('beforeend',`<p class="${u?'u':''}">${t}</p>`);$('log').scrollTop=1e5};
$('ask').innerHTML=Q.map((q,i)=>`<button data-q="${i}">${q[0]}</button>`).join('')+'<a href="mailto:hello@imstruzik.com?subject=Role%20for%20Marcin">Email me</a>';
const chat=o=>{cb.classList.toggle('on',o);$('ch').style.visibility=o?'hidden':'';if(o){if(!$('log').children.length)setTimeout(()=>say('Hi, I’m Marcin. What would you like to know?'),calm?0:250);$('cc').focus({preventScroll:true})}else $('fa').focus({preventScroll:true})};
$('fa').onclick=()=>chat(true);$('cc').onclick=()=>chat(false);
$('ask').onclick=async e=>{const b=e.target.closest('[data-q]');if(!b)return;const q=Q[b.dataset.q];if(!q[1]){chat(false);openFilm('ogk_iq_8Jx8');return}b.remove();say(q[0],1);await wait(calm?0:450);say(q[1])};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(H.classList.contains('film'))return;if(cb.classList.contains('on'))chat(false)});
/* opening: the address, one marker line under it, then the page */
const H=document.documentElement,stage=$('intro');let run=0;
const end=()=>{if(run)return;run=1;H.classList.remove('pre','play');stage.remove()};
async function start(){try{sessionStorage.setItem('signed',1)}catch(e){}
 await Promise.race([document.fonts.load('600 60px Disp','imstruzik.com'),wait(700)]).catch(()=>{});if(run)return;if(scrollY>4)return end();
 stage.classList.add('go');await wait(1080);if(run)return;H.classList.remove('pre');stage.firstElementChild.animate([{opacity:1,translate:0},{opacity:0,translate:'0 -.35em'}],{duration:200,easing:'ease-in',fill:'both'});stage.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-out',fill:'both'}).onfinish=end}
stage.addEventListener('pointerdown',end);addEventListener('wheel',()=>H.classList.contains('play')&&end(),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?play(e.target):e.target.pause()),{threshold:.1});const po=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.poster=e.target.dataset.poster;po.unobserve(e.target)}}),{rootMargin:'900px'});all('[data-poster]').forEach(v=>po.observe(v));
if(!calm)all('[data-v]').forEach(v=>io.observe(v));
/* first screen: a ribbon of films and tools, and frames that drift behind the headline */
const load=v=>{if(v&&v.dataset.id&&!v.src)v.src=`${R}cv/clips/${v.dataset.id}.mp4?v=4`;if(v&&v.play)play(v)},live=el=>{let on=0;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(el);return()=>on&&!document.hidden&&!H.classList.contains('play')&&!H.classList.contains('film')};
{const tk=$('rib'),cs=all('.f',tk),pn=tk.querySelector('.pn'),up=live(tk);let c=0,hx=null,t=0,l=0,x=null,W=0,w=0,gp=0;
 const size=()=>{W=tk.clientWidth;gp=parseFloat(getComputedStyle(tk).columnGap)||0;w=cs[0].offsetHeight*16/9;tk.style.setProperty('--mw',Math.ceil(w)+'px')};if(matchMedia('(min-width:641px)').matches)size();addEventListener('resize',()=>{if(innerWidth>640)size()});
 const go=n=>{n=(n+5)%5;if(n!==c)t=0;c=n;cs.forEach((f,i)=>{f.classList.toggle('on',i===c);});run2()},big=matchMedia('(min-width:641px)').matches,run2=()=>{if(calm)return;const u=up();cs.forEach((f,i)=>{const v=f.querySelector('video');u&&(big||i===c)?v.paused&&load(v):v.pause()})},left=()=>c*((W-w-4*gp)/4+gp);
 if(!calm){setInterval(run2,500);
 const tick=n=>{const d=Math.min(60,n-l);l=n;if(up()){if(hx===null){t+=d/6500;if(t>=1)go(c+1)}const to=hx===null?left()+t*w:hx;x=x===null?to:x+(to-x)*(1-Math.exp(-d/(hx===null?110:45)));pn.style.transform=`translateX(${x.toFixed(1)}px)`}requestAnimationFrame(tick)};requestAnimationFrame(tick)}else pn.style.display='none';
 tk.onpointermove=e=>{if(e.pointerType!=='mouse')return;const b=tk.getBoundingClientRect();hx=Math.max(0,Math.min(W,e.clientX-b.left));const i=cs.indexOf(e.target.closest('.f'));if(i>=0&&i!==c)go(i)};
 tk.onpointerleave=()=>{if(hx!==null)t=Math.max(0,Math.min(.9,(hx-left())/w));hx=null};
 tk.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))go(cs.indexOf(e.target))});
 tk.onclick=e=>{const f=e.target.closest('.f'),i=cs.indexOf(f);if(i<0)return;if(i!==c){e.preventDefault();return go(i)}}}
/* small films play while the pointer is on them */
if(!calm&&matchMedia('(hover:hover)').matches)all('[data-hv]').forEach(v=>{const t=v.closest('.wt');t.addEventListener('pointerenter',()=>play(v));t.addEventListener('pointerleave',()=>v.pause())});
/* the timeline: --p runs 0 to 100, the clips fill in behind the playhead */
{const tl=$('tml'),bt=$('tp'),tc=$('tc'),ic=p=>p?'<svg class="ic" viewBox="0 0 16 16"><path d="M5.500 3.500v9M10.500 3.500v9"/></svg>':'<svg class="ic" style="fill:currentColor;stroke:none"><use href="#pl"/></svg>';const rows=all('li',tl),ls=[0,14,28,44,62,82];let p=calm?100:0,on=!calm,vis=0,last=0,rest=0,st=-1;const sp=all('#sp li'),cut=[0,11,40,80];
const set=()=>{tl.style.setProperty('--p',p.toFixed(2));const s=Math.min(30,Math.floor(p*.3));tc.textContent='00:'+String(s).padStart(2,'0');let q=5;while(q&&p<ls[q])q--;if(q!==ls.q){ls.q=q;rows.forEach((e,i)=>e.classList.toggle('at',i===q))}if(!calm){let k=3;while(k&&p<cut[k])k--;if(k!==st)sp.forEach((e,i)=>{e.classList.toggle('now',i===k);e.classList.toggle('done',i<k)});st=k}},lab=()=>{bt.innerHTML=ic(on);bt.setAttribute('aria-label',on?'Pause the timeline':'Play the timeline')};
const tick=t=>{if(!vis||!on)return last=0;if(last){const d=Math.min(60,t-last);if(p>=100){rest+=d;if(rest>2600){p=0;rest=0}}else p=Math.min(100,p+d/95);set()}last=t;requestAnimationFrame(tick)},go=()=>{if(!last)requestAnimationFrame(tick)};
{const seen=new Set,io=new IntersectionObserver(e=>{e.forEach(x=>seen[x.isIntersecting?'add':'delete'](x.target));vis=seen.size;vis&&on&&go()},{threshold:.15});io.observe(tl);io.observe($('sp'))}sp.forEach((e,i)=>e.firstElementChild.onclick=()=>{p=cut[i]+.1;rest=0;set()});bt.onclick=()=>{on=!on;if(on&&p>=100)p=0;lab();on&&go()};set();lab()}
/* links to the old in-page case studies keep working */
const old=location.hash.match(/^#case-([\w-]+)$/);if(old)location.replace(R+'work/'+old[1]+'/');
if(H.classList.contains('play'))start();else end();
}
