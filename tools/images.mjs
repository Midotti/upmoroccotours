// Prépare les versions légères des photos : 960 px de large, et cadrage vertical pour téléphone (-m).
// Usage après ajout d'une photo NOM-1280.webp dans static/img : node tools/images.mjs /chemin/vers/node_modules/sharp
import fs from 'fs';import {createRequire} from 'module';const sharp=createRequire(import.meta.url)(process.argv[2]);const D='static/img/';const K=[...new Set(fs.readdirSync(D).filter(f=>/-1280\.webp$/.test(f)).map(f=>f.replace('-1280.webp','')))];
let n=0;await Promise.all(Array.from({length:6},async()=>{while(K.length){const k=K.shift(),big=fs.existsSync(`${D}${k}-2200.webp`)?`${D}${k}-2200.webp`:`${D}${k}-1280.webp`;
 if(!fs.existsSync(`${D}${k}-960.webp`)){await sharp(`${D}${k}-1280.webp`).resize(960).webp({quality:64,effort:5}).toFile(`${D}${k}-960.webp`);n++}
 if(!fs.existsSync(`${D}${k}-m.webp`)){const m=await sharp(big).metadata();const h=Math.min(1200,m.height),w=Math.round(h*.72);await sharp(big).resize(w,h,{fit:'cover',position:'centre'}).webp({quality:60,effort:5}).toFile(`${D}${k}-m.webp`);n++}}}));console.log(n,'images');
