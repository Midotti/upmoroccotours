const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const LG=document.documentElement.lang,ZH=LG.startsWith('zh'),HANS=LG==='zh-Hans';
// textes chinois écrits en traditionnel, convertis pour la version simplifiée
const hz=s=>HANS?s.replaceAll('影片','視頻').replaceAll('客製','定制').replace(/[經數終點詢問這個價與暫圖條沒訴們為規劃製發營視頻騎駝]/g,c=>'经数终点询问这个价与暂图条没诉们为规划制发营视频骑驼'['經數終點詢問這個價與暫圖條沒訴們為規劃製發營視頻騎駝'.indexOf(c)]):s;
// Textes affichés par les scripts, dans les deux langues
const L=ZH?{len:t=>`${t.days} 天${t.back?'（返回原地）':`（到${t.toName}）`}${t.via?`，經${t.via}`:''}`,back:'天數，返回原地',end:n=>'天數，終點'+n,num:t=>t.days+(t.via?` 經${t.via}`:''),ask:t=>`您好！我想詢問這個行程的價格：${t.title}\n(${t.en})\n\n日期與人數 / Dates and group size: `,day:(d,n)=>`第 ${d} 天，${n}`,pauseV:'暫停影片',playV:'播放影片',pauseP:'暫停圖片播放',playP:'播放圖片',count:k=>k+' 條行程',none:'沒有完全符合的行程。告訴我們您的需求，我們為您規劃。'}
:{len:t=>t.days+' days'+(t.back?' and back':' to '+t.toName)+(t.via?', by '+t.via:''),back:'Days, and back',end:n=>'Days, ending in '+n,num:t=>t.days+(t.via?' by '+t.via:''),ask:t=>`Hello Up Morocco Tours, I am interested in the ${t.title}. Could you send me a price? My dates and group size: `,day:(d,n)=>`Day ${d}, ${n}`,pauseV:'Pause video',playV:'Play video',pauseP:'Pause pictures',playP:'Play pictures',count:k=>k+(k>1?' tours':' tour'),none:'No ready-made tour matches. Tell us what you need and we will plan it.'};
if(HANS)for(const k in L){const v=L[k];L[k]=typeof v==='string'?hz(v):(...a)=>hz(v(...a))}
const base=document.documentElement.dataset.base,WA='212708137836',MAIL='upmoroccotours@gmail.com';
// menu mobile
const nav=$('#menu'),mb=$('#menu-btn');mb?.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o)});
// menu de langue : se ferme au clic ailleurs ou avec Échap
const lgm=$('.langs');addEventListener('click',e=>{if(lgm?.open&&!lgm.contains(e.target))lgm.open=false});addEventListener('keydown',e=>{if(e.key==='Escape'&&lgm?.open){lgm.open=false;$('summary',lgm).focus()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))mb.click()});
// accueil : fondu lent entre cinq lieux ; les autres photos se chargent après la page
const hr=$('.hero'),pl=$('.places');if(hr&&pl){const still=matchMedia('(prefers-reduced-motion:reduce)').matches,box=$('.slides'),bt=$$('button[data-c]',pl),hp=$('.hp',pl);let i=0,tm=0,pre=0,run=!still,vis=true,sl=[];
 const arm=()=>{clearTimeout(tm);const on=run&&vis&&!document.hidden;pl.classList.remove('run');if(on){void pl.offsetWidth;pl.classList.add('run');pre=setTimeout(()=>ready((i+1)%sl.length),4200);tm=setTimeout(()=>show((i+1)%sl.length),6500)}};
 const ready=n=>{if(!sl[n].isConnected)box.append(sl[n])};
 const show=async(n,user)=>{clearTimeout(tm);clearTimeout(pre);ready(n);const g=$('img',sl[n]);g.loading='eager';try{await g.decode()}catch{}if(n!==i){const o=sl[i];setTimeout(()=>{if(!o.classList.contains('on'))o.classList.remove('go')},1700);o.classList.remove('on')}i=n;sl[n].classList.add('on');if(!still)sl[n].classList.add('go');$('#pl-n').textContent=bt[n].ariaLabel||bt[n].getAttribute('aria-label');bt.forEach((b,k)=>k===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));arm()};
 const start=()=>{sl=[$('.sl',box),...[...$('#hs').content.children].map(x=>x.cloneNode(true))];pl.classList.remove('wait');sl[0].classList.add('go');bt.forEach((b,k)=>b.onclick=()=>show(k));hp.onclick=()=>{run=!run;hp.setAttribute('aria-label',run?L.pauseP:L.playP);box.classList.toggle('hold',!run);arm()};if(still){run=false;hp.setAttribute('aria-label',L.playP)}
  new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;arm()}).observe(hr);document.addEventListener('visibilitychange',arm);$('#f-from')?.addEventListener('change',e=>{const k=bt.findIndex(b=>b.dataset.c===e.target.value);if(k>=0)show(k)});arm()};
 document.readyState==='complete'?start():addEventListener('load',start)}
// route Marrakech – Merzouga : la bande avance avec le défilement de la page
const rd=$('#road');if(rd&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const st=$('.strip',rd),box=$('.stick',rd),cm=$('.camel',rd),km=$('#r-km'),at=$('#r-at'),fg=$$('figure',st),pics=fg.map(f=>$('img',f)),cap=$('figcaption',st);
 const tint=[[0,168,70,26],[.45,154,58,28],[.72,112,44,62],[1,11,21,48]];let max=1,xs=[],y0=0,vw=0,p=0,raf=0,near=false;rd.classList.add('pin');
 const size=()=>{vw=box.clientWidth;xs=fg.map(f=>f.offsetLeft);max=Math.max(1,st.scrollWidth-vw);rd.style.height=max*1.15+innerHeight+'px';y0=cap.offsetTop+st.offsetTop;go()};
 const goal=()=>Math.max(0,Math.min(1,-rd.getBoundingClientRect().top/(rd.offsetHeight-innerHeight)));
 const paint=t=>{const x=p*max,n=xs.length-1,mx=xs[0]+p*(xs[n]-xs[0]);let i=0;while(i<n-1&&mx>=xs[i+1])i++;const f=Math.min(1,(mx-xs[i])/(xs[i+1]-xs[i])),a=+fg[i].dataset.km,b=+fg[i+1].dataset.km,on=f>.6?i+1:i;
  st.style.transform=`translate3d(${-x}px,0,0)`;cm.style.transform=`translate3d(${mx-x}px,${y0-cm.offsetHeight+2+Math.sin(mx/13)*1.6}px,0) rotate(${Math.sin(mx/26)*1.8}deg)`;km.textContent=Math.round(a+(b-a)*f);const name=L.day(fg[on].dataset.day,$('strong',fg[on]).textContent);if(at.textContent!==name){at.textContent=name;fg.forEach((e,k)=>e.classList.toggle('on',k===on))}
  pics.forEach((e,k)=>e.style.setProperty('--px',Math.max(0,Math.min(100,50+(xs[k]-x-vw/2+200)/vw*55)).toFixed(1)+'%'));let c=0;while(c<tint.length-2&&p>tint[c+1][0])c++;const A=tint[c],D=tint[c+1],g=(p-A[0])/(D[0]-A[0]);box.style.setProperty('--rc',`rgb(${[1,2,3].map(q=>Math.round(A[q]+(D[q]-A[q])*g)).join()})`)};
 const step=()=>{raf=0;const g=goal(),d=g-p;p=Math.abs(d)<.0004?g:p+d*.16;paint();if(p!==g&&near)go()};const go=()=>{if(!raf)raf=requestAnimationFrame(step)};
 addEventListener('scroll',()=>{if(near)go()},{passive:true});new IntersectionObserver(e=>{near=e[e.length-1].isIntersecting;if(near){pics.forEach(i=>i.loading='eager');go()}},{rootMargin:'600px'}).observe(rd);new ResizeObserver(size).observe(box);document.fonts?.ready.then(size);
 // glisser à la souris ou au doigt, flèches du clavier
 let dg=null;const mv=d=>scrollBy({top:d*1.15,behavior:'instant'});st.addEventListener('pointerdown',e=>{dg=e.clientX;st.setPointerCapture(e.pointerId)});st.addEventListener('pointermove',e=>{if(dg===null)return;mv(dg-e.clientX);dg=e.clientX});for(const n of['pointerup','pointercancel'])st.addEventListener(n,()=>dg=null);
 st.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();scrollBy({top:d*(xs[1]-xs[0])*1.15,behavior:'smooth'})}})}
// vidéo de nuit : chargée à l'approche, en pause hors écran, image fixe si l'appareil demande moins d'animations ou de données
const nv=$('#night-v'),nb=$('#night-b');if(nv&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData){let stop=false;const mq=matchMedia('(max-width:640px)'),pickv=()=>nv.src=mq.matches?nv.dataset.small:nv.dataset.src;mq.addEventListener('change',()=>{if(nv.src){const p=!nv.paused;pickv();if(p)nv.play().catch(()=>{})}});const st=()=>{nb.classList.toggle('play',nv.paused);nb.setAttribute('aria-label',nv.paused?L.playV:L.pauseV)};
 nv.addEventListener('playing',()=>{nv.classList.add('on');nb.hidden=false;st()});nv.addEventListener('pause',st);nb.onclick=()=>{stop=!nv.paused;stop?nv.pause():nv.play()};
 new IntersectionObserver(es=>{const v=es[es.length-1].isIntersecting;if(v&&!nv.src){nv.muted=true;pickv()}if(v&&!stop)nv.play().catch(()=>{});else if(!v)nv.pause()},{rootMargin:'250px'}).observe(nv)}
// QR code WeChat
const wx=$('#wechat');// en Chine continentale : le message est copié, puis le QR code s'affiche
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';(wx?.open?wx:document.body).append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}};
const weixin=async t=>{const ok=t&&await copy(t);let n=$('.copied',wx);if(!n){n=document.createElement('p');n.className='copied';n.setAttribute('role','status');$('h2',wx).after(n)}n.hidden=!t;n.textContent=t?(ok?'询价内容已复制，添加好友后粘贴发送即可。':'请添加好友后告诉我们您的日期和人数。'):'';wx.showModal()};
for(const a of $$('[data-wechat]'))a.addEventListener('click',e=>{if(!wx?.showModal)return;e.preventDefault();weixin(a.dataset.copy)});wx?.addEventListener('click',e=>{if(e.target===wx||e.target.closest('.x'))wx.close()});
// en-tête : fond plein après la photo
const hd=$('header.top');if(hd&&document.body.classList.contains('over')){const f=()=>hd.classList.toggle('solid',scrollY>40);addEventListener('scroll',f,{passive:true});f()}
// carte 3D, chargée seulement à l'approche
const el=$('#map');
if(el){const near=new IntersectionObserver(async es=>{if(!es.some(e=>e.isIntersecting))return;near.disconnect();
  try{const[{createMap},data]=await Promise.all([import(base+'map.js?v='+document.documentElement.dataset.v),fetch(base+(ZH?`routes-${LG}.json?v=`:'routes.json?v=')+document.documentElement.dataset.v).then(r=>r.json())]);
   const wide=matchMedia('(min-width:900px)');const sh=()=>el.dataset.mode==='home'&&wide.matches?[.36,-.05]:el.dataset.mode==='home'?[0,-.14]:[0,0];
   const map=await createMap(el,{base,names:data.names,places:data.places,shift:sh(),pad:el.dataset.mode==='home'?1.22:1.3});wide.addEventListener('change',()=>map.setShift(sh()));
   const segs=t=>t.map(k=>{const l=data.legs[k];return l.at?{stops:[l.at],at:l.at}:l});
   if(el.dataset.legs){map.setRoute(segs(el.dataset.legs.split(' ')));days(map)}else{window.__map={map,segs};document.dispatchEvent(new Event('map'))}
  }catch(e){console.error(e);el.classList.add('failed')}},{rootMargin:el.dataset.mode==='home'?'-50px':'600px'});near.observe(el)}
function days(map){const d=$$('.day');let on=-2;const f=()=>{const y=innerHeight*(matchMedia('(min-width:900px)').matches?.5:.72);let k=-1;d.forEach((e,i)=>{if(e.getBoundingClientRect().top<y)k=i});const last=d[d.length-1].getBoundingClientRect();if(last.bottom<innerHeight*.3)k=-1;if(k===on)return;on=k;d.forEach((e,i)=>e.classList.toggle('on',i===k));map.focus(k<0?null:k)};addEventListener('scroll',f,{passive:true});f()}
// recherche d'itinéraire (accueil)
const F=$('#finder');
if(F){const tours=JSON.parse($('#tours-data').textContent);const from=$('#f-from'),len=$('#f-len');const out=$('#pick'),chips=$('#chips'),cities=$('#cities');let city='marrakech',cur=null;
 const list=()=>tours.filter(t=>t.from===city);
 const label=L.len;
 function fill(){len.textContent='';for(const t of list()){const o=new Option(label(t),t.slug);len.add(o)}}
 function drawChips(){chips.textContent='';const g=new Map;for(const t of list()){const k=t.back?L.back:L.end(t.toName);if(!g.has(k)){const r=document.createElement('div'),s=document.createElement('span'),d=document.createElement('div');r.className='grp';s.textContent=k;r.append(s,d);chips.append(r);g.set(k,d)}const b=document.createElement('button');b.type='button';b.textContent=L.num(t);b.setAttribute('aria-label',label(t));b.setAttribute('aria-pressed',t===cur);b.onclick=()=>pick(t);g.get(k).append(b)}for(const b of cities.children)b.setAttribute('aria-pressed',b.dataset.c===city)}
 function pick(t){cur=t;len.value=t.slug;drawChips();{const h=$('h3',out);h.textContent=t.tb?'':t.title;t.tb?.forEach((x,i)=>h.append(...(i?[document.createElement('wbr')]:[]),x))}$('p',out).textContent=t.intro;const ol=$('ol',out);ol.textContent='';t.dayTitles.forEach((x,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=x;b.setAttribute('aria-pressed',false);b.onclick=()=>{const was=b.getAttribute('aria-pressed')==='true';$$('button',ol).forEach(z=>z.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',!was);window.__map?.map.focus(was?null:i)};li.append(b);ol.append(li)});$('.see',out).href=base+(ZH?LG.toLowerCase()+'/':'')+'trip/'+t.slug+'/';const ak=$('.ask',out);if(HANS)ak.dataset.copy=L.ask(t);else ak.href='https://wa.me/'+WA+'?text='+encodeURIComponent(L.ask(t));window.__map?.map.setRoute(window.__map.segs(t.legs))}
 function setCity(c,slug){city=c;from.value=c;fill();const l=list();pick(l.find(t=>t.slug===slug)||l.find(t=>t.pop)||l[0])}
 from.onchange=()=>setCity(from.value);len.onchange=()=>pick(tours.find(t=>t.slug===len.value));for(const b of cities.children)b.onclick=()=>setCity(b.dataset.c);
 F.addEventListener('submit',e=>{e.preventDefault();$('#route').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
 document.addEventListener('map',()=>pick(cur));setCity('marrakech')}
// filtre de la liste des circuits
const fl=$('#filter');if(fl){const c=$('#x-from'),d=$('#x-days'),n=$('#x-count');const f=()=>{let k=0;$$('.tcard').forEach(e=>{const g=+e.dataset.days,ok=(!c.value||e.dataset.from===c.value)&&(!d.value||(g>=+d.value.split('-')[0]&&g<=+d.value.split('-')[1]));e.hidden=!ok;k+=ok});n.textContent=k?L.count(k):L.none};c.onchange=d.onchange=f;f()}
// demande de prix : ouvre WhatsApp ou l'e-mail avec le message prêt
const q=$('#quote');if(q){const dt=$('#q-date');if(dt){const n=new Date;dt.min=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`}
 const msg=()=>{const v=i=>$('#'+i)?.value.trim()||'';const day=v('q-date')?new Date(v('q-date')+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'not fixed yet';if(ZH)return hz(['您好，Up Morocco Tours！','','我想詢價 / Price request: '+(v('q-tour')||'客製行程 / custom tour'),'姓名 / Name: '+v('q-name'),'出發日期 / Start date: '+(v('q-date')||'未定 / not fixed yet'),'人數 / Travellers: '+v('q-pax'),v('q-camp')?'沙漠營地 / Desert camp: '+v('q-camp'):null,null].filter(x=>x!==null).join('\n'))+(v('q-msg')?'\n\n'+v('q-msg'):'');return['Hello Up Morocco Tours,','','I would like a price for: '+(v('q-tour')||'a custom tour'),'Name: '+v('q-name'),'Start date: '+day,'Travellers: '+v('q-pax'),v('q-camp')?'Desert camp: '+v('q-camp'):null,v('q-msg')?'\n'+v('q-msg'):null].filter(x=>x!==null).join('\n')};
 q.addEventListener('submit',e=>{e.preventDefault();const by=e.submitter?.value;const m=encodeURIComponent(msg());if(by==='mail')location.href=`mailto:${MAIL}?subject=${encodeURIComponent((ZH?'詢價 / ':'')+'Price request: '+($('#q-tour').value||'custom tour'))}&body=${m}`;else if(HANS)weixin(msg());else window.open(`https://wa.me/${WA}?text=${m}`,'_blank','noopener')})}
