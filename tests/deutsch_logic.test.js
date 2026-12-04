// Deutsch-Bobins: every question answers itself, the checker's tolerance, round building. Run: node tests/deutsch_logic.test.js
const vm=require('vm'),fs=require('fs');const ctx={console,Date,Math,JSON};ctx.window=ctx;vm.createContext(ctx);
for (const f of ['data/content.js','js/logic.js']) vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..','apps','deutsch',f),'utf8'),ctx);
const DB=ctx.DB, L=DB.logic; let pass=0, fail=0; const ok=(c,m)=>{ if(c) pass++; else {fail++; console.log('FAIL',m);} };
const ids={}; DB.questions.forEach(q=>{ ok(!ids[q.id],'dup '+q.id); ids[q.id]=1; ok(DB.topics.some(t=>t.id===q.topic),'topic '+q.id); ok(q.why,'why '+q.id);
  if(q.t==='choice'){ ok(q.a<q.o.length,'a '+q.id); ok(L.check(q,q.a).ok,'self '+q.id); ok(!L.check(q,(q.a+1)%q.o.length).ok,'wrong '+q.id);}
  if(q.t==='multi'){ ok(L.check(q,q.a).ok,'self '+q.id); ok(!L.check(q,[q.a[0]]).ok||q.a.length===1,'partial '+q.id);}
  if(q.t==='order'){ ok(L.check(q,q.items.slice()).ok,'self '+q.id); ok(!L.check(q,q.items.slice().reverse()).ok,'rev '+q.id);}
  if(q.t==='match'){ ok(q.a.length===q.left.length && q.a.every(x=>x<q.right.length),'shape '+q.id); ok(new Set(q.a).size===q.a.length,'uniq '+q.id); ok(L.check(q,q.a).ok,'self '+q.id);}
  if(q.t==='gap'){ const n=(q.q.match(/\{\d\}/g)||[]).length; ok(n===q.a.length,'gaps '+q.id); ok(L.check(q,q.a).ok,'self '+q.id);}
  if(q.t==='input'){ q.a.forEach(a=>ok(L.check(q,a).ok,'self '+q.id+' '+a)); ok(!L.check(q,'Banane').ok,'neg '+q.id); }
  if(q.t==='mark'){ const words=q.passage.split(/\s+/).map(w=>w.replace(/[.,;:]/g,'')); q.keys.forEach(k=>ok(words.includes(k),'key in passage '+q.id+' '+k)); ok(L.check(q,q.keys).ok,'self '+q.id); ok(!L.check(q,['die','und','es','der','das'].concat(q.keys.slice(0,q.min))).ok,'small '+q.id); ok(!L.check(q,q.keys.slice(0,q.min-1)).ok,'few '+q.id);}
  if(q.text) ok(DB.texts[q.text],'text '+q.id); if(q.chart) ok(DB.charts[q.chart],'chart '+q.id);
});
const qi=id=>DB.questions.find(q=>q.id===id);
ok(L.check(qi('g05'),'Straus').ok,'Straus typo'); ok(L.check(qi('g05'),'strauss').spell==='Strauss','case spell');
ok(L.check(qi('g06'),'140.000').ok,'140.000'); ok(L.check(qi('g06'),'140 000').ok,'140 000'); ok(!L.check(qi('g06'),'14000').ok,'14000');
ok(L.check(qi('g17'),'vier').ok,'vier'); ok(L.check(qi('w08'),'Ingeneur').ok,'Ingeneur'); ok(L.check(qi('w15'),'überall').ok&&!L.check(qi('w15'),'überall').spell,'überall');
ok(L.check(qi('m08'),'zügig lesen').ok,'zügig lesen'); ok(!L.check(qi('m08'),'sorgfältig lesen').ok,'sorgfältig ≠ zügig');
ok(L.check(qi('g16'),'27. Mai 1937').ok,'date'); ok(L.check(qi('g16'),'27.5.1937').ok,'date2');
ok(!L.check(qi('w09'),'Rost').ok,'Rost not Farbe');
const st=new L.Store('t',{getItem:()=>null,setItem:()=>{}}); const r=L.pick(st,{test:true,n:14}); ok(r.length===14,'test 14'); ok(new Set(r.map(q=>q.topic)).size>=7,'test spread');
const r2=L.pick(st,{topic:'gg'}); ok(r2.length===10 && r2.every(q=>q.topic==='gg'),'topic round');
st.record('g01',false); const r3=L.pick(st,{}); ok(r3[0].id==='g01','wrong first');
let c=0; for(let i=0;i<50;i++) c+=st.coinFor(true); ok(c===40,'coin cap');
console.log('deutsch logic:',pass,'passed,',fail,'failed; questions',DB.questions.length);
