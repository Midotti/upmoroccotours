// Produit data/zh-hans/ (chinois simplifié, Chine continentale) à partir de data/zh/ (traditionnel).
// Usage : node tools/zh-hans.mjs /chemin/vers/node_modules/opencc-js   (npm i opencc-js@1.0.5 dans un dossier à part)
// Les textes propres à la Chine continentale sont dans EXACT ; le vocabulaire dans MOTS.
import fs from 'fs';import {createRequire} from 'module';const O=createRequire(import.meta.url)(process.argv[2]);const conv=O.Converter({from:'tw',to:'cn'});
const MOTS=[['冷氣車飯店','空調車酒店'],['飯店','酒店'],['菲斯','非斯'],['公尺','米'],['廂型車','商務車'],['四輪驅動車','四驅車'],['冷氣','空調'],['暖氣','供暖'],['在地旅行社','本地旅行社'],['在地','當地'],['道地','地道'],['《神鬼戰士》','《角鬥士》'],['《權力遊戲》','《權力的遊戲》'],['紅鶴','火烈鳥'],['庫斯庫斯','古斯米'],['行動電源','充電寶'],['夾腳拖','人字拖'],['刷毛外套','抓絨外套'],['保暖大衣','厚外套'],['太陽眼鏡','太陽鏡'],['防曬乳','防曬霜'],['濕紙巾','濕巾'],[' QR 碼','二維碼'],['QR 碼','二維碼'],['儲存','保存'],['航廈','航站樓'],['共乘計程車','拼車出租車'],['計程車','出租車'],['齋戒月','齋月'],['週','周'],['影片','視頻'],['客製','定制'],['量身訂製','量身定制'],['訂製','定制'],['選單','菜單'],['訊息','消息'],['傳送','發送'],['隘口','山口'],['併團','拼團'],['相簿','相冊'],['彈性','靈活'],['馬若雷勒花園','馬約爾花園'],['德吉瑪廣場','德吉瑪廣場（不眠廣場）'],['千篇一律的套裝行程','千篇一律的跟團行程'],['套裝行程','跟團行程'],['社群媒體','社交媒體'],['阿甘樹','摩洛哥堅果樹'],['阿甘油','摩洛哥堅果油'],['沙灘車','沙地摩托'],['越野車可在','沙漠越野車可在'],['抵用金','抵用額度'],['登機','登機'],['網站','網站'],['電子郵件','電子郵件'],['巴士','大巴'],['小大巴','小巴'],['手電筒','手電筒'],['無車古城區','無車老城區'],['摩洛哥皇家航空','摩洛哥皇家航空'],['連結','鏈接'],['資訊','信息'],['貼心','貼心'],['獼猴','獼猴'],['磁磚','瓷磚'],['觀光','旅遊'],['摩洛哥包車詢價','摩洛哥包車諮詢'],['「','“'],['」','”'],['艾爾福德','埃爾富德'],['拉希迪耶','拉希迪耶'],['渡輪','渡輪'],['民宿','民宿'],['餘款','尾款'],['少量訂金','少量訂金'],['推薦這條路線','推薦這條線路'],['路線','線路'],['聯絡','聯繫'],['市集','集市'],['日夜皆有支援','全天候支持'],['支援','支持'],['旅人','旅行者'],['怎麼綁','怎麼繫'],['全素','純素'],['日夜都有人回覆','隨時有人回覆']];
const EXACT={
 'WhatsApp':'微信咨询','Send on WhatsApp':'复制内容，用微信发送','Send by email':'用电子邮件发送',
 'This opens WhatsApp or your email with the message ready. Nothing is sent until you press send.':'点击后会复制询价内容，并显示我们的微信二维码。添加好友后粘贴发送即可。也可以选择电子邮件。',
 '<0>Easy to reach</0>We answer on WhatsApp day and night, before and during your trip.':'<0>随时联系</0>出发前和旅途中，都可以通过微信或 WhatsApp 联系我们。',
 'Ask us. We answer on WhatsApp day and night.':'问我们吧，微信或 WhatsApp 都可以。',
 'Plan your private Morocco tour with us. Message Up Morocco Tours in Marrakech on WhatsApp at +212 708 137 836 or by email. We answer day and night.':'和我们一起规划摩洛哥私人包车。可通过微信、WhatsApp +212 708 137 836 或电子邮件联系马拉喀什的 Up Morocco Tours，日夜都有回复。',
 'Photo and Map Credits | Up Morocco Tours':'图片与地图来源 | Up Morocco Tours',
};
fs.rmSync('data/zh-hans',{recursive:true,force:true});fs.mkdirSync('data/zh-hans',{recursive:true});let n=0;
for(const f of fs.readdirSync('data/zh').sort()){let en='',o='# Généré par tools/zh-hans.mjs : corriger de préférence data/zh ou les listes de cet outil\n';for(const l of fs.readFileSync('data/zh/'+f,'utf8').split('\n')){if(!l.trim()||l.startsWith('#'))continue;if(!l.startsWith('= ')){en=l;continue}let z=l.slice(2);if(EXACT[en])z=EXACT[en];else{for(const[a,b]of MOTS)z=z.replaceAll(a,b);
 const m=z.split('（不眠廣場）');z=m.length>2?m[0]+'（不眠廣場）'+m.slice(1).join(''):z;if(en.length<40)z=z.replace('（不眠廣場）','');z=conv(z)}o+=en+'\n= '+z+'\n';n++}fs.writeFileSync('data/zh-hans/'+f,o)}
fs.writeFileSync('data/zh-hans/0-continent.txt','# Généré par tools/zh-hans.mjs\n'+Object.entries(EXACT).map(([a,b])=>a+'\n= '+b+'\n').join(''));console.log(n,'textes');
