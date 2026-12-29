const fs=require('node:fs');
const get=f=>fs.readFileSync(__dirname+'/'+f,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
fs.mkdirSync(__dirname+'/dist',{recursive:true});
fs.writeFileSync(__dirname+'/dist/Festknappen.js',get('src/card.js').replace('__GAME__',()=>JSON.stringify(get('index.html'))));
