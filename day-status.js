(function(root){
  function today(now=new Date()) { return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).filter(p=>p.type!=='literal').reduce((a,p)=>(a[p.type]=p.value,a),{}); }
  function currentDay(now=new Date()){const t=today(now);return Math.floor((Date.UTC(+t.year,+t.month-1,+t.day)-Date.UTC(2026,11,1))/86400000)+1;}
  function status(entry,now=new Date()){if(entry.solvedProblems===2)return 'completed'; const d=currentDay(now);return entry.day===d?'in-progress':entry.day>d?'upcoming':'incomplete';}
  const api={currentDay,status}; if(typeof module==='object')module.exports=api; root.JavaChallengeStatus=api;
})(globalThis);
