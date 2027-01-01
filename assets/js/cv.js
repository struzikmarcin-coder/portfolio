/* Video CV player */
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CH=[
 {t:'Intro',d:5.5,id:'intro',img:'TIOqaUY11Ak',k:'Video CV',h:'Marcin Struzik',y:'Senior Motion Designer · Gdańsk, remote',stat:[['15+','years in SaaS'],['2,000+','product videos']]},
 {t:'Senior Video Editor (Motion Design)',d:8,id:'senior',from:2019,to:2026,fc:[1,1],chips:['Product and UI animation for launches','Performance ads in every format','Clear visual stories for US, EMEA, Asia'],img:'Dh-i37iUYkI',k:'Chapter 1 · GetResponse',h:'Senior Video Editor (Motion Design)',y:'May 2019 to 2026 · remote',p:['Product and UI animation for launches, explainers, demos','Performance ads for YouTube, Facebook, Instagram in every format','Clear visual stories for US, EMEA and Asia'],co:'GetResponse · remote',b:['Product and UI animation for feature launches, announcements, explainers and demos','Video for product marketing and user education: onboarding, tutorials, webinars, case studies','Performance video ads for YouTube, Facebook and Instagram in every format and aspect ratio','Turned complex product functionality into clear visual stories for US, EMEA and Asia','150+ production tasks completed in the 2025 review period']},
 {t:'AI and code-based video',d:7,id:'ai',from:2023,to:'now',fc:[3,2],chips:['Code-based video templates','Localized versions in hours','AI workflows my team adopted'],img:'BUV6CTh2wVU',k:'Chapter 2 · since 2023',h:'AI-native, craft first',y:'Remotion · Claude Code · ElevenLabs · Screen Studio',p:['Code-based video templates and automated rendering','Localized versions in hours with ElevenLabs','AI workflows the rest of the team adopted'],co:'GetResponse and own projects',b:['Introduced AI-based production workflows that other team members adopted','Built code-based video templates and automated rendering with Remotion and Claude Code','Set up video localization with ElevenLabs','Introduced Screen Studio to other teams for product tutorials and training videos']},
 {t:'Video Manager',d:7,id:'mgr',from:2015,to:2019,fc:[4,1],chips:['Video strategy for global markets','Grew a top YouTube channel in its niche','Live streams, events, VO artists'],img:'iojlGiU4ACE',k:'Chapter 3 · GetResponse',h:'Video Manager',y:'Mar 2015 to Apr 2019 · Gdańsk',p:['Built and ran the video strategy for global markets','Helped build one of the best-known YouTube channels in email marketing','Live streams, events, animators, VO artists, filmmakers'],co:'GetResponse · Gdańsk',b:['Built and ran the video strategy for GetResponse products in global markets','Took projects from concept to publication: product marketing, user education, product communication','Produced live streams and industry event coverage','Worked with animators, voice-over artists, filmmakers and influencers','Helped build one of the best-known YouTube channels in email marketing']},
 {t:'Video Editor',d:5.5,id:'ed',from:2011,to:2015,fc:[2,2],chips:['Editing and motion graphics','Tutorials, promos, webinars'],img:'hWFtJcP_3k8',k:'Chapter 4 · GetResponse',h:'Video Editor',y:'Dec 2011 to Feb 2015 · Gdańsk',p:['Video editing and motion graphics','Product tutorials, promo videos and webinars'],co:'GetResponse · Gdańsk',b:['Video editing and motion graphics for product tutorials, promo videos and webinars']},
 {t:'Freelance and teaching',d:5.5,id:'fr',from:2015,to:'now',fc:[1,2],chips:['Motion design and Lottie for brands','Lectured video marketing, 2015 to 2018'],img:'ogk_iq_8Jx8',k:'Chapter 5 · alongside',h:'Freelance and teaching',y:'2015 to now · and WSB University 2015 to 2018',p:['Motion design and Lottie for brands and agencies','Lectured video marketing to postgraduate students'],co:'Self-employed · WSB University Gdańsk',b:['Motion design, product animation and Lottie animations for brands and agencies','Lecturer, postgraduate Brand Management at WSB University (2015 to 2018): video marketing, online marketing and social media','Earlier: freelance web developer and designer (2008 to 2012), IT consultant at Easy Access Technology (2009)']},
 {t:'In numbers',d:7,id:'stats',img:'aRzCg2gLBFU',k:'',h:'In numbers',y:''},
 {t:'Open to new roles',d:6,id:'end',img:'ogk_iq_8Jx8',k:'End card',h:'Open to new roles',y:'Senior motion design and product video · SaaS and B2B tech · remote or full-time'}
];
const THUMBS=['Dh-i37iUYkI','ogk_iq_8Jx8','UqFpYAMRscE','hby1h2SOqSo','aRzCg2gLBFU','BUV6CTh2wVU','H2gr8Xuzo_s','x8IydBbk6lg','iojlGiU4ACE','TIOqaUY11Ak'];
const STATS=[[2000,'product videos shipped',1],[15,'years in SaaS'],[10,'languages per launch']];
const cl=x=>x<0?0:x>1?1:x,lerp=(a,b,t)=>a+(b-a)*t,oExpo=t=>t>=1?1:1-Math.pow(2,-10*t),oCub=t=>1-Math.pow(1-t,3),iCub=t=>t*t*t,ioCub=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const oBack=t=>{const c1=1.5,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const pr=(lt,a,dur)=>cl((lt-a)/dur);
const wds=s=>s.split(' ').map(w=>`<span class="w"><span>${esc(w)}</span></span>`).join(' ');
const TW=420,TH=236,G=16,COLS=6,ROWS=4,ROLES=CH.filter(c=>c.fc);let tilesB=[],stageEl;
function buildB(){
 stageEl=document.getElementById('stage');
 const map={};ROLES.forEach(c=>map[c.fc[1]*COLS+c.fc[0]]=c.img);
 let th='';for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const k=r*COLS+c;th+=`<div class="tile" data-k="${k}" style="left:${c*(TW+G)}px;top:${r*(TH+G)}px"><img src="img/${map[k]||THUMBS[(k*3+r)%THUMBS.length]}.webp" alt=""><u></u></div>`}
 let h=`<div id="wall">${th}</div><div class="vig"></div>`;
 h+=`<div class="bsc" data-s="intro"><div class="bc"><div class="bh">${wds('Marcin Struzik')}</div><div class="bs">${wds('Senior Motion Designer · 15+ years in SaaS')}</div></div></div>`;
 ROLES.forEach((c,j)=>{h+=`<div class="bsc" data-s="${c.id}"><div class="chips">${c.chips.map(b=>`<div class="chip"><b></b>${esc(b)}</div>`).join('')}</div><div class="cnt">0${j+1}<small>OF 0${ROLES.length}</small></div><div class="lt"><div class="yb"><span class="yv">${c.from}</span><small>to ${c.to}</small></div><div class="pn"><div class="bk">${esc(c.k)}</div><h2>${esc(c.h)}</h2><p>${esc(c.y)}</p></div></div></div>`});
 h+=`<div class="bsc" data-s="stats"><div class="bc"><div class="bh sn" style="font-size:190px"></div><div class="bs sl" style="font-size:30px"></div></div></div>`;
 h+=`<div class="bsc" data-s="end"><div class="bc"><div class="bk" style="margin-bottom:14px;font-size:16px">${wds('Available now')}</div><div class="bh" style="font-size:124px">${wds('Open to new roles')}</div><div class="bs">${wds('Senior motion design and product video · SaaS and B2B tech')}</div></div></div>`;
 stageEl.innerHTML=h;
 tilesB=[...stageEl.querySelectorAll('.tile')].map(el=>({el,img:el.querySelector('img'),u:el.querySelector('u'),k:+el.dataset.k}));
 const CLIPS=['Dh-i37iUYkI','BUV6CTh2wVU','iojlGiU4ACE','hWFtJcP_3k8','ogk_iq_8Jx8'];
 tilesB.forEach(o=>{const id=(o.img.getAttribute('src').match(/img\/(.+)\.webp/)||[])[1];if(!CLIPS.includes(id))return;
  const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.preload='auto';v.className='cv';v.style.opacity=0;v.src=`clips/${id}.mp4`;
  v.addEventListener('playing',()=>v.style.opacity=1);v.addEventListener('loadeddata',()=>{try{v.currentTime=(o.k*1.37)%7}catch(e){}});o.el.insertBefore(v,o.u);o.vid=v;v.play().catch(()=>{})});
 const fit=()=>{stageEl.style.transform=`scale(${document.getElementById('cvp').clientWidth/1280})`};new ResizeObserver(fit).observe(document.getElementById('cvp'));fit();
}
const ctr=(c,r)=>[c*(TW+G)+TW/2,r*(TH+G)+TH/2],OV={x:1300,y:496,s:.56,r:-7};
function camOf(c,lt){const d=c.d;
 if(c.fc){const [x,y]=ctr(...c.fc);return{x:x+lt*4,y,s:2.72*(1+.035*lt/d),r:0}}
 if(c.id==='intro')return{x:OV.x-lt*18,y:OV.y,s:OV.s*(1+.06*lt/d),r:OV.r};
 if(c.id==='stats')return{x:OV.x+lt*14,y:OV.y,s:.5*(1+.05*lt/d),r:5};
 return{x:OV.x-lt*10,y:OV.y,s:.6*(1+.07*lt/d),r:-4}}
function renderB(t){
 let i=CH.findIndex(c=>t<c.s+c.d);if(i<0)i=CH.length-1;const c=CH[i],lt=t-c.s,d=c.d;
 let cam=camOf(c,lt);
 if(i>0){const pc=CH[i-1],f=camOf(pc,pc.d),e=ioCub(pr(lt,0,1.15));if(e<1){const dip=Math.sin(Math.PI*e);cam={x:lerp(f.x,cam.x,e),y:lerp(f.y,cam.y,e),s:Math.exp(lerp(Math.log(f.s),Math.log(cam.s),e))*(1-.42*dip),r:lerp(f.r,cam.r,e)}}}
 document.getElementById('wall').style.transform=`translate(640px,360px) rotate(${cam.r}deg) scale(${cam.s}) translate(${-cam.x}px,${-cam.y}px)`;
 const fk=c.fc?c.fc[1]*COLS+c.fc[0]:-1,fe=oCub(pr(lt,.7,.6));
 const lit=c.id==='stats'?Math.floor(oCub(cl(lt/(d*.9)))*tilesB.length):-1;
 tilesB.forEach(o=>{let dim;
  if(fk>=0)dim=o.k===fk?lerp(.55,0,fe):lerp(.45,.72,fe);else if(c.id==='stats')dim=o.k<lit?.32:.78;else if(c.id==='end')dim=.7;else dim=lerp(.8,.6,oCub(cl(lt/2)));
  if(o.k===fk)dim=Math.max(dim,.18);o.u.style.opacity=dim;o.el.classList.toggle('f',o.k===fk&&fe>.5);
  (o.vid||o.img).style.transform=`scale(${1.06+.05*Math.sin(t*.35+o.k)}) translateX(${Math.sin(t*.25+o.k*1.7)*6}px)`});
 stageEl.querySelectorAll('.bsc').forEach(s=>s.style.visibility=s.dataset.s===c.id?'visible':'hidden');
 const sc=stageEl.querySelector(`.bsc[data-s="${c.id}"]`);if(!sc)return;const x=iCub(pr(lt,d-.45,.4));
 if(c.fc){const yb=sc.querySelector('.yb'),pn=sc.querySelector('.pn'),e1=oExpo(pr(lt,.9,.7)),e2=oExpo(pr(lt,1.05,.9));
  yb.style.clipPath=`inset(0 ${(1-e1)*100}% 0 0)`;pn.style.clipPath=`inset(0 ${(1-e2)*100}% 0 0)`;sc.querySelector('.lt').style.transform=`translateY(${x*180}px)`;
  sc.querySelector('.yv').textContent=Math.round(lerp(c.from-6,c.from,oCub(pr(lt,.9,1))));
  [...pn.children].forEach((el,k)=>{const e=oExpo(pr(lt,1.25+k*.08,.7));el.style.transform=`translateX(${(1-e)*-30}px)`;el.style.opacity=e});
  sc.querySelectorAll('.chip').forEach((ch,k)=>{const e=oBack(pr(lt,1.6+k*.28,.7));ch.style.transform=`translateY(${(1-e)*-30}px) scale(${lerp(.8,1,e)})`;ch.style.opacity=cl(pr(lt,1.6+k*.28,.25))*(1-x)});
  const cn=sc.querySelector('.cnt'),e=oExpo(pr(lt,1,.8));cn.style.opacity=e*(1-x);cn.style.transform=`translateY(${(1-e)*-20}px)`;
 }else if(c.id==='stats'){const per=d/3,j=Math.min(2,Math.floor(lt/per)),l=lt-j*per,st=STATS[j];
  const n=Math.round(st[0]*oCub(pr(l,.05,1.2))),e=oExpo(pr(l,0,.7)),xx=iCub(pr(l,per-.35,.3));
  const sn=sc.querySelector('.sn'),sl=sc.querySelector('.sl');sn.textContent=(st[2]?n.toLocaleString('en-US'):n)+'+';sl.textContent=st[1];
  sn.style.transform=`translateY(${(1-e)*80-xx*80}px)`;sn.style.opacity=e*(1-xx);sl.style.opacity=oCub(pr(l,.3,.5))*(1-xx);
 }else sc.querySelectorAll('.w>span').forEach((w,k)=>{const e=oExpo(pr(lt,.35+k*.06,.9));w.style.transform=`translateY(${(1-e)*110-x*110}%)`});
}

const T=CH.reduce((a,c)=>a+c.d,0);let acc=0;CH.forEach(c=>{c.s=acc;acc+=c.d});
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const $=id=>document.getElementById(id);
$('scenes').innerHTML='<div id="stage"></div>';buildB();
$('prog').innerHTML=CH.map(c=>`<div class="seg" style="--w:${c.d}" title="${esc(c.t)}"><i></i></div>`).join('');
let t=0,play=!matchMedia('(prefers-reduced-motion: reduce)').matches,cur=-1,last=performance.now();
const segs=[...document.querySelectorAll('.seg i')],scs=[...document.querySelectorAll('.sc')],cards=[...document.querySelectorAll('.chc')];
const setPP=()=>{$('pp').textContent=play?'❚❚':'▶';$('pp').setAttribute('aria-label',play?'Pause':'Play')};setPP();
const loop=now=>{if(play){t+=(now-last)/1000;if(t>=T){t=T-.001;play=false;setPP()}}last=now;
 let i=CH.findIndex(c=>t<c.s+c.d);if(i<0)i=CH.length-1;
 renderB(t);if(i!==cur){cur=i;cards.forEach((c,j)=>c.classList.toggle('on',j===i));$('chn').textContent='· '+CH[i].t}
 segs.forEach((s,j)=>{const c=CH[j];s.style.width=Math.max(0,Math.min(1,(t-c.s)/c.d))*100+'%'});
 $('tc').textContent=`${mmss(t)} / ${mmss(T)}`;requestAnimationFrame(loop)};requestAnimationFrame(loop);
const seek=i=>{t=CH[i].s+.01;cur=-1;play=true;setPP()};
$('pp').addEventListener('click',e=>{e.stopPropagation();if(t>=T-.01)t=0;play=!play;setPP()});
$('cvp').addEventListener('click',()=>{play=!play;setPP()});
$('prog').addEventListener('click',e=>{e.stopPropagation();const r=e.currentTarget.getBoundingClientRect();t=(e.clientX-r.left)/r.width*T;cur=-1});
cards.forEach(c=>c.addEventListener('click',()=>{const i=+c.dataset.i;seek(i);const r=document.getElementById('r-'+i);if(r){document.querySelectorAll('.rl').forEach(x=>x.classList.remove('hi'));r.classList.add('hi')}scrollTo({top:0,behavior:'smooth'})}));

{const pl=document.getElementById('cvp');let tm;const wake=()=>{pl.classList.remove('idle');clearTimeout(tm);tm=setTimeout(()=>{if(play)pl.classList.add('idle')},2200)};['mousemove','touchstart','click'].forEach(ev=>pl.addEventListener(ev,wake,{passive:true}));pl.addEventListener('mouseleave',()=>{if(play)pl.classList.add('idle')});wake();}
}
