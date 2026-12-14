'use strict';
const fs = require('fs'), path = require('path');
const root = __dirname, file = path.join(root,'challenge-data.js');
const original = fs.readFileSync(file,'utf8');
const marker = 'const dailyOverrides = ';
const a = original.indexOf(marker) + marker.length;
const b = original.indexOf(';', a); // JSON can contain semicolons in strings; locate declaration boundary instead
const end = original.indexOf(';\n', a);
const boundary = original.search(/;\s*const entries\s*=/);
if (!original.includes(marker) || boundary < a) throw Error('Unsupported challenge-data.js format');
const data = JSON.parse(original.slice(a,boundary));
const base = require(file);
for (let day=1; day<=100; day++) {
  const folder = `solutions/Day${String(day).padStart(2,'0')}`;
  const dir = path.join(root,folder);
  if (!fs.existsSync(dir)) continue;
  const entry = data[day] || {solvedProblems:0,problems:base.entries[day-1].problems};
  let count=0;
  for(let q=1;q<=2;q++) {
    const p=entry.problems[q-1];
    const name=fs.readdirSync(dir).find(n=>new RegExp(`^Day0?${day}q${q}\\.java$`,'i').test(n));
    const meta=path.join(dir,`problem-${q}.json`);
    if(fs.existsSync(meta)) {
      const m=JSON.parse(fs.readFileSync(meta,'utf8'));
      for(const k of ['title','statement','topic','difficulty','approach','input','output','testCases','officialUrl','timeComplexity','spaceComplexity','learned','linkedinUrl']) if(m[k]!==undefined && m[k]!=='' && !(Array.isArray(m[k])&&!m[k].length)) p[k]=m[k];
    }
    const code=name?fs.readFileSync(path.join(dir,name),'utf8'):'';
    const meaningful=code.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,'').trim();
    if(meaningful && /\bclass\s+\w+/.test(meaningful) && /\bmain\s*\(/.test(meaningful)) {
      Object.assign(p,{sourceCode:code,solutionPublished:true,githubUrl:base.siteUrl.replace('https://ram1813331306-cyber.github.io/javawithamit/','https://github.com/ram1813331306-cyber/javawithamit/blob/main/')+folder+'/'+name});
      count++;
    } else if(p.solutionPublished && p.sourceCode && !name) { count++; }
    else { p.solutionPublished=false; p.sourceCode=''; }
  }
  entry.solvedProblems=count; data[day]=entry;
}
fs.writeFileSync(file,original.slice(0,a)+JSON.stringify(data,null,2)+original.slice(boundary));
delete require.cache[require.resolve(file)];
require('./generate-day-pages.js');
