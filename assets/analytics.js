/* Umami analytics: no cookies, no consent banner. Loaded on every page.
   Skip your own visits: open any page with ?notrack=1 once per browser (?notrack=0 undoes it).

   Events (Umami > Events):
     landing          where the visit came from       {source: google | bing | chatgpt | perplexity | linkedin | ... , kind: search | ai | social | other, page}
     section-view     a home page section was seen    {section}
     time-on-page     visible time passed             {page, seconds: 30 | 120}
     scroll           share of the page seen          {page, depth: 50 | 90}
     video-play       a film was opened               {id, film, page}
     video-progress   how far the film got            {film, percent: 50 | 95}
     case-study       a case study was opened         {id}
     cv-chapter       a chapter of the video CV       {chapter}
     quick-answer     a question in the corner chat   {question}
     recommendation   another quote was opened
     contact-click    email or LinkedIn link          {type, place}
     email-copied     the address was copied          {place}
     profile-click    LinkedIn of a person who recommended me
     outbound         any other external link         {to, page}
     pdf-download, extension-download                 {file}
     note-half, note-read   half or the end of an article  {note, source}
     note-next        what a reader opened next       {note, to}
     note-tool        the calculator or copy button   {note, tool}
     not-found        a page that does not exist      {path, source} */
(function(){
  var ID='1556e948-c8d7-4c55-bd3e-17a06cd1ce02',q=location.search,path=location.pathname,doc=document,H=doc.documentElement;
  try{if(/[?&]notrack=1/.test(q))localStorage.setItem('umami.disabled','1');if(/[?&]notrack=0/.test(q))localStorage.removeItem('umami.disabled')}catch(e){}
  var wait=[],once={};
  function send(n,d){try{umami.track(n,d)}catch(e){}}
  function track(n,d){if(window.umami&&umami.track)send(n,d);else if(wait&&wait.length<40)wait.push([n,d])}
  function first(k,n,d){if(once[k])return;once[k]=1;track(n,d)}

  var s=doc.createElement('script');s.defer=true;s.src='https://cloud.umami.is/script.js';
  s.setAttribute('data-website-id',ID);s.setAttribute('data-domains','imstruzik.com');s.setAttribute('data-do-not-track','true');
  s.onload=function(){var w=wait;wait=null;w.forEach(function(x){send(x[0],x[1])})};s.onerror=function(){wait=null};doc.head.appendChild(s);

  /* source of the visit: the referrer, or utm_source (ChatGPT adds utm_source=chatgpt.com) */
  var KIND=[['ai','chatgpt',/chatgpt|openai/],['ai','perplexity',/perplexity/],['ai','gemini',/gemini\.google|bard\.google/],['ai','claude',/claude\.ai|anthropic/],['ai','copilot',/copilot/],
    ['other','gmail',/android\.gm|mail\.google/],['search','google',/(^|\.)google\.|googlequicksearchbox/],['search','bing',/(^|\.)bing\./],['search','duckduckgo',/duckduckgo/],['search','other',/yahoo\.|ecosia|brave|yandex|qwant/],
    ['social','linkedin',/linkedin|lnkd/],['social','facebook',/facebook|fb\./],['social','instagram',/instagram|^ig$/],['social','youtube',/youtube|youtu\.be|^yt$/],['social','substack',/substack/]];
  var ref='',utm=(q.match(/[?&](?:utm_source|ref)=([^&]+)/)||[])[1]||'';
  try{ref=doc.referrer?new URL(doc.referrer).hostname:''}catch(e){}
  function kind(x){x=x.toLowerCase();for(var i=0;i<KIND.length;i++)if(KIND[i][2].test(x))return KIND[i]}
  var internal=ref===location.hostname,src=(utm&&kind(decodeURIComponent(utm)))||(ref&&!internal&&kind(ref)),source=src?src[1]:internal?'imstruzik.com':ref||'direct';
  if(!internal&&(src||ref))track('landing',{source:source,kind:src?src[0]:'other',page:path});
  if(doc.querySelector('meta[name="robots"][content^="noindex"]')&&/not found|404/i.test(doc.title))track('not-found',{path:path,source:source});

  var note=(path.match(/^\/notes\/([^\/]+)\/?$/)||[])[1],secs=0;
  setInterval(function(){if(doc.hidden)return;secs++;if(secs===30||secs===120)track('time-on-page',{page:path,seconds:secs})},1000);

  function host(u){try{return new URL(u,location.href)}catch(e){}}
  doc.addEventListener('click',function(ev){
    var t=ev.target;if(!t.closest)return;
    var b=t.closest('[data-q],.chc,#pp button,[data-copy]');
    if(b){if(b.matches('[data-q]'))track('quick-answer',{question:b.textContent.trim()});
      else if(b.matches('.chc'))track('cv-chapter',{chapter:(b.querySelector('b')||b).textContent.trim()});
      else if(b.matches('[data-copy]'))track('note-tool',{note:note||path,tool:'copy'});else track('recommendation')}
    var a=t.closest('a[href]');if(!a)return;
    var href=a.getAttribute('href'),u=host(href),place=note||path;
    if(/^mailto:/i.test(href))track('contact-click',{type:'email',place:place});
    else if(!u)return;
    else if(/linkedin\.com$/.test(u.hostname)){if(/\/in\/stroozik/.test(u.pathname))track('contact-click',{type:'linkedin',place:place});else track('profile-click')}
    else if(/\.pdf$/i.test(u.pathname))track('pdf-download',{file:u.pathname.split('/').pop()});
    else if(/\.zip$/i.test(u.pathname))track('extension-download',{file:u.pathname.split('/').pop()});
    else if(u.hostname!==location.hostname){if(!/youtube\.com$/.test(u.hostname)||a.closest('.pl'))track('outbound',{to:u.hostname,page:path})}
    else{var c=(u.pathname.match(/^\/work\/([^\/]+)/)||[])[1];if(c&&u.pathname!==path)track('case-study',{id:c});
      if(note&&u.pathname!==path)track('note-next',{note:note,to:u.pathname})}
  });
  doc.addEventListener('copy',function(){if(/hello@imstruzik/.test(String(getSelection())))track('email-copied',{place:note||path})});
  doc.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('[data-calc]'))first('calc','note-tool',{note:note||path,tool:'calculator'})});

  /* films: site.js says which one is open, the YouTube player says how far it is */
  var film='',dur=0;
  doc.addEventListener('film',function(e){film=e.detail.film;dur=0;track('video-play',{id:e.detail.id,film:film,page:path})});
  addEventListener('message',function(e){
    if(!film||!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin))return;
    var i;try{i=JSON.parse(e.data).info}catch(x){}
    if(!i||!i.currentTime)return;if(i.duration)dur=i.duration;
    var p=dur?i.currentTime/dur*100:0;[50,95].forEach(function(n){if(p>=n&&p<=101)first(film+n,'video-progress',{film:film,percent:n})});
  });

  doc.addEventListener('DOMContentLoaded',function(){
    if(!('IntersectionObserver' in window))return;
    if(path==='/')doc.querySelectorAll('main section[id]').forEach(function(x){
      if(x.id==='top')return;
      new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();track('section-view',{section:x.id})}},{rootMargin:'-45% 0px -45% 0px'}).observe(x)});
    var body=note?doc.querySelector('article'):doc.querySelector('main');if(!body)return;
    function seen(){var r=body.getBoundingClientRect(),p=(innerHeight-r.top)/r.height*100;
      if(note){if(p>=50)first('half','note-half',{note:note,source:source});if(p>=98)first('read','note-read',{note:note,source:source})}
      else{if(p>=50)first('s50','scroll',{page:path,depth:50});if(p>=90)first('s90','scroll',{page:path,depth:90})}}
    var w=0;addEventListener('scroll',function(){if(!w)w=setTimeout(function(){w=0;seen()},250)},{passive:true});
  });
})();
