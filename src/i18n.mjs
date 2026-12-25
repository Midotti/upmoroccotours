// Traduit une page HTML anglaise en chinois traditionnel, à partir du dictionnaire data/zh/*.txt.
// Un texte absent du dictionnaire reste en anglais et est signalé par `node build.mjs`.
import fs from 'fs';
const VOID=new Set(['img','br','meta','link','input','source','hr','path']),INLINE=new Set(['a','strong','b','br','span','time','em']);
const dec=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&'),enc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
export const PRE='zh-hant/';
// Dictionnaire : blocs « anglais ⏎ = chinois », séparés par des lignes
export const dict=new Map;const D='data/zh';if(fs.existsSync(D))for(const f of fs.readdirSync(D).sort()){let en=null;for(const l of fs.readFileSync(D+'/'+f,'utf8').split('\n')){if(l.startsWith('#')||!l.trim())continue;if(l.startsWith('= ')){dict.set(en,l.slice(2).trim())}else en=l.trim()}}
export const missing=new Map;
const names=s=>{const p=s.split(', ');return p.length>1&&p.every(x=>dict.has(x)&&x.length<24)?p.map(x=>dict.get(x)).join('、'):null};
const R=[
 [/^Day (\d+)$/,m=>`第 ${m[1]} 天`],[/^Day (\d+): (.+)$/,m=>`第 ${m[1]} 天：${tr(m[2])}`],
 [/^(\d+) days?, (\d+) nights?$/,m=>`${m[1]} 天 ${m[2]} 夜`],[/^about ([\d.]+) km$/,m=>`約 ${m[1]} 公里`],
 [/^About (?:(\d+) km, )?([\d.]+(?: to [\d.]+)?) hours of driving$/,m=>`車程${m[1]?`約 ${m[1]} 公里，`:'約 '}${m[2].replace(' to ','～')} 小時`],
 [/^<0>(\d+)<\/0> days$/,m=>`<0>${m[1]}</0> 天`],[/^km (\d+)$/,m=>`${m[1]} 公里`],[/^All (\d+) tours$/,m=>`查看全部 ${m[1]} 條行程`],[/^(\d+) tours$/,m=>`${m[1]} 條行程`],
 [/^(\d+) tours, (\d+) to (\d+) days$/,m=>`${m[1]} 條行程，${m[2]}～${m[3]} 天`],[/^1 tour, (\d+) days$/,m=>`1 條行程，${m[1]} 天`],
 [/^(?:(\d+) nights? in a hotel or riad and )?(\d+) nights? in a desert camp$/,m=>`${m[1]?`飯店或里亞德庭院旅宿 ${m[1]} 晚、`:''}沙漠營地 ${m[2]} 晚`],
 [/^Local guide in (.+)$/,m=>`${m[1].split(' and ').map(tr).join('與')}當地導遊`],
 [/^3D relief map of the route: (.+)$/,m=>`行程 3D 立體地圖：${tr(m[1])}`],
 [/^(\d+) (January|December) (\d{4})$/,m=>`${m[3]} 年 ${m[2]==='January'?1:12} 月 ${m[1]} 日`],
 [/^Up Morocco Tours, <0>(.+)<\/0>$/,m=>`Up Morocco Tours，<0>${tr(m[1])}</0>`],
 [/^© (\d+) Up Morocco Tours · <0>.+<\/0>$/,m=>`© ${m[1]} Up Morocco Tours · <0>照片與地圖來源</0>`],
 [/^<0>(.+)<\/0>, ([^<]+)$/,m=>`<0>${tr(m[1])}</0>，${m[2]}`],
];
// Titres : coupures de ligne entre les mots seulement (balises <wbr>), jamais au milieu d'un nom de lieu
const seg=new Intl.Segmenter('zh-Hant',{granularity:'word'});let PN=null;
const breaks=s=>{PN??=[...new Set([...dict].filter(([k,v])=>/^[A-ZÀ-Ý][\wÀ-ÿ’'-]+( [\wÀ-ÿ’'-]+){0,2}$/.test(k)&&/^[\u4e00-\u9fff]{2,7}$/.test(v)).map(x=>x[1]).concat(['切比沙丘','哈桑二世清真寺','柏柏爾','格納瓦','包車','之旅','行程','天數','四輪驅動車','在地人','一日遊','庫圖比亞','高阿特拉斯山脈','中阿特拉斯山脈','沙灘車','騎駱駝','需要幾天','最佳','旅遊季節','旅遊專家','紅城','您的','我們','微信','在地','下一趟','導覽','出發','沙漠','撒哈拉沙漠','沃呂比利斯','遊牧']))].sort((a,b)=>b.length-a.length);
 return s.split(/(?<=[，。？！：、])/).filter(Boolean).map(ph=>{let i=0,cur='',o=[];const push=()=>{if(cur){for(const x of seg.segment(cur))o.push(x.segment);cur=''}};while(i<ph.length){const n=PN.find(x=>ph.startsWith(x,i));if(n){push();o.push(n);i+=n.length}else cur+=ph[i++]}push();const m=[];for(const x of o){if(m.length&&(/^[，。？！：、）」的之了嗎與\d]/.test(x)||/[（「\d]$/.test(m.at(-1))||/^\s/.test(x)||/\s$/.test(m.at(-1))))m[m.length-1]+=x;else m.push(x)}return `<span class="k">${m.map(enc).join('<wbr>')}</span>`}).join('')};
const skip=s=>!/[A-Za-z]{2}/.test(s)||/^(Up Morocco Tours|WhatsApp|Instagram|TikTok|YouTube|WeChat|[\w.+-]+@[\w.]+|English|OSRM)$/.test(s)||/^[+\d ]+$/.test(s);
export function tr(s,where=''){const k=s.replace(/\s+/g,' ').trim();if(dict.has(k))return dict.get(k);if(!k||/[\u4e00-\u9fff]/.test(k)||skip(k))return s;for(const[r,f]of R){const m=k.match(r);if(m)return f(m)}const n=names(k);if(n)return n;if(!missing.has(k))missing.set(k,where);return s}
function parse(h){const root={t:'root',c:[]};let st=[root];const re=/<!--[\s\S]*?-->|<!doctype[^>]*>|<(script|style|template)\b[^>]*>|<\/?([a-z][\w-]*)\b[^>]*>|[^<]+/gi;let m;while(m=re.exec(h)){const s=m[0],top=st[st.length-1];if(m[1]&&m[1]!=='template'){const e=h.indexOf('</'+m[1]+'>',re.lastIndex);top.c.push({raw:s,t:m[1],body:h.slice(re.lastIndex,e)});re.lastIndex=e+m[1].length+3}else if(s[0]!=='<')top.c.push({x:s});else if(s[1]==='!')top.c.push({raw:s});else if(s[1]==='/'){st.pop()}else{const n={t:(m[2]||m[1]).toLowerCase(),raw:s,c:[]};top.c.push(n);if(!VOID.has(n.t)&&!s.endsWith('/>'))st.push(n)}}return root}
export function page(html,{B,SITE,url,isPage}){const w=url||'accueil';
 const link=l=>{if(!l.startsWith(B))return l;const p=l.slice(B.length),[a,h]=p.split('#');return isPage(a.replace(/\/$/,''))?B+PRE+a+(h!==undefined?'#'+h:''):l};
 const attrs=(s,t)=>s.replace(/ (href|alt|aria-label|title|placeholder|content|data-l)="([^"]*)"/g,(m,k,v)=>{const d=dec(v);
   if(k==='href'){if(d.startsWith('https://wa.me/')){const u=new URL(d),x=u.searchParams.get('text');return ` href="${enc(u.origin+u.pathname+'?text='+encodeURIComponent('您好！我想詢問摩洛哥行程。\n'+x))}"`}return ` href="${enc(link(d))}"`}
   if(k==='content'&&!/name="description"|og:title|og:description/.test(s))return /og:url/.test(s)?` content="${enc(d.replace(SITE+'/',SITE+'/'+PRE))}"`:m;return ` ${k}="${enc(tr(d,w))}"`});
 const inl=n=>n.x!==undefined||(INLINE.has(n.t)&&(n.c||[]).every(inl));const has=n=>n.x!==undefined?!!n.x.trim():(n.c||[]).some(has);
 const out=n=>{if(n.x!==undefined){const s=dec(n.x),a=s.match(/^\s*/)[0],b=s.match(/\s*$/)[0];return s.trim()?a+enc(tr(s,w))+b:n.x}
  if(n.t==='script'){if(/ld\+json/.test(n.raw)){const j=JSON.parse(n.body),wk=(o,k)=>typeof o==='string'?(['url','item','mainEntityOfPage'].includes(k)&&o.startsWith(SITE)?o.replace(SITE+'/',SITE+'/'+PRE):['name','description','text','headline'].includes(k)?tr(o,w):o):Array.isArray(o)?o.map(x=>wk(x,k)):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([q,v])=>[q,o['@id']&&o['@type']==='TravelAgency'?v:wk(v,q)])):o;return n.raw+JSON.stringify(wk(j)).replace(/</g,'\\u003c')+'</script>'}
   if(/tours-data/.test(n.raw)){const j=JSON.parse(n.body).map(t=>({...t,en:t.title,title:tr(t.title,w),tb:breaks(tr(t.title,w)).replace(/<\/?span[^>]*>/g,'').split('<wbr>'),intro:tr(t.intro,w),toName:tr(t.toName,w),via:t.via&&tr(t.via,w),dayTitles:t.dayTitles.map(x=>tr(x,w))}));return n.raw+JSON.stringify(j).replace(/</g,'\\u003c')+'</script>'}return n.raw+n.body+'</script>'}
  if(/ translate="no"/.test(n.raw||''))return n.raw+(n.c||[]).map(function k(c){return c.x!==undefined?c.x:c.raw+c.c.map(k).join('')+(VOID.has(c.t)?'':`</${c.t}>`)}).join('')+`</${n.t}>`;if(n.t==='style')return n.raw+n.body+'</style>';if(!n.t)return n.raw;let kids;
  const mixed=n.c?.some(c=>c.x?.trim())&&n.c.some(c=>c.t&&has(c))&&n.c.every(inl);
  if(mixed){const T=[],ser=l=>l.map(c=>c.x!==undefined?dec(c.x):(()=>{const i=T.push(c)-1;return VOID.has(c.t)?`<${i}/>`:`<${i}>${ser(c.c)}</${i}>`})()).join('');const key=ser(n.c),z=tr(key,w);kids=z.split(/(<\/?\d+\/?>)/).map(p=>{const m=p.match(/^<(\/?)(\d+)(\/?)>$/);if(!m)return enc(p);const c=T[+m[2]];return m[1]?`</${c.t}>`:attrs(c.raw,c.t)}).join('')}
  else kids=(n.c||[]).map(out).join('');
  if(n.t==='root')return kids;
  let raw=attrs(n.raw,n.t);if(raw.includes('lang="zh-Hans"'))raw=raw.replace('zh-Hans','zh-Hant');if(/^h[123]$/.test(n.t)&&n.c.length===1&&n.c[0].x&&!mixed){const z=tr(dec(n.c[0].x),w);if(/[\u4e00-\u9fff]/.test(z))kids=breaks(z)}
  if(n.t==='option'&&!/ value=/.test(raw)&&n.c[0]?.x){const e=dec(n.c[0].x),z=tr(e,w);if(z!==e)raw=raw.replace('<option',`<option value="${enc(z+' / '+e)}"`)}
  if(n.t==='input'&&/id="q-tour"/.test(raw))raw=raw.replace(/value="([^"]*)"/,(m,v)=>`value="${enc(tr(dec(v),w)+' / '+dec(v))}"`);
  return raw+kids+(VOID.has(n.t)||n.raw.endsWith('/>')?'':`</${n.t}>`)};
 return out(parse(html)).replace('<html lang="en"','<html lang="zh-Hant"')}
