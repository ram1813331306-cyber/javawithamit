const fs=require('fs'),path=require('path');
const day=Number(process.argv[2]);
if(!Number.isInteger(day)||day<1||day>100) throw Error('Usage: node update-day.js 11');
const file=path.join(__dirname,'challenge-data.js'); const original=fs.readFileSync(file,'utf8');
const start='const dailyOverrides = '; const a=original.indexOf(start)+start.length; const b=original.indexOf(';\n\n  const entries',a); const data=JSON.parse(original.slice(a,b));
const entry=data[day]; if(!entry) throw Error('Official problem metadata not available for this day. Add it before publishing.');
const folder=`solutions/Day${String(day).padStart(2,'0')}`;
for(let q=1;q<=2;q++){const f=`${folder}/Day${day}q${q}.java`; const code=fs.readFileSync(path.join(__dirname,f),'utf8'); if(!code.trim())throw Error('Empty solution: '+f); Object.assign(entry.problems[q-1],{sourceCode:code,testCases:(entry.problems[q-1].testCases||[]).map(t=>({input:t.input,output:t.output})),solutionPublished:true,approach:'Participant-submitted solution; review and test before publishing.',githubUrl:'https://github.com/ram1813331306-cyber/javawithamit/blob/main/'+f});}
entry.solvedProblems=2; fs.writeFileSync(file,original.slice(0,a)+JSON.stringify(data,null,2)+original.slice(b)); require('./generate-day-pages.js');
