// Mathe-Bobins: every generator × many seeds answers itself, wrong answers fail, numbers stay in Klasse-4 range,
// mirror tasks are really symmetric, pictures build, rounds are built right. Run: node tests/mathe_logic.test.js
const vm=require('vm'),fs=require('fs'),path=require('path');const ctx={console,Date,Math,JSON};ctx.window=ctx;vm.createContext(ctx);
for (const f of ['data/content.js','js/gens.js','js/figs.js','js/logic.js']) vm.runInContext(fs.readFileSync(path.join(__dirname,'..','apps','mathe',f),'utf8'),ctx);
const MB=ctx.MB, L=MB.logic; let pass=0, fail=0; const fails={};
const ok=(c,m)=>{ if(c) pass++; else { fail++; const k=m.split(' ')[0]; fails[k]=(fails[k]||0)+1; if(fails[k]<=3) console.log('FAIL',m);} };
const skills=L.allSkills(); ok(skills.length===25,'skills count '+skills.length);
skills.forEach(s=>{ ok(typeof MB.gens[s]==='function','gen '+s); ok(MB.skillNames[s],'name '+s); });
const bankIds={}; MB.bank.forEach(q=>{ ok(!bankIds[q.id],'bankdup '+q.id); bankIds[q.id]=1; ok(skills.includes(q.skill),'bankskill '+q.id); ok(q.why,'bankwhy '+q.id);
  if(q.t==='choice') ok(q.a<q.o.length,'banka '+q.id); if(q.t==='multi') ok(q.a.every(i=>i<q.o.length),'banka '+q.id); });
const MAXN=1000000, idsPer={};
for (const s of skills) {
  idsPer[s]=new Set();
  for (let seed=1; seed<=600; seed++) {
    const q=MB.make(s, MB.util.rng(seed*7919+s.length)); const tag=s+'#'+seed;
    idsPer[s].add(q.id);
    ok(q.id && q.skill===s && q.q,'shape '+tag);
    ok(q.why,'why '+tag);
    const nums=JSON.stringify([q.a,q.q]).match(/\d[\d ]*/g)||[];
    nums.forEach(n=>ok(+n.replace(/ /g,'')<=MAXN,'range '+tag+' '+n));
    if(q.t==='choice'){ ok(Number.isInteger(q.a)&&q.a>=0&&q.a<q.o.length,'choice-a '+tag); ok(new Set(q.o).size===q.o.length,'choice-dup '+tag+' '+q.o);
      ok(L.check(q,q.a).ok,'self '+tag); ok(!L.check(q,(q.a+1)%q.o.length).ok,'neg '+tag); }
    if(q.t==='multi'){ ok(q.a.length>=1 && q.a.length<q.o.length,'multi-a '+tag+' '+JSON.stringify(q.o)); ok(new Set(q.o).size===q.o.length,'multi-dup '+tag);
      ok(L.check(q,q.a).ok,'self '+tag); ok(!L.check(q,q.a.slice(1)).ok || q.a.length===0,'partial '+tag);
      if(s==='m_finde'){ const T=+q.q.match(/\*\*([\d ]+)\*\*/)[1].replace(/ /g,''); q.o.forEach((o,i)=>{ const [x,y]=o.split(' · ').map(v=>+v.replace(/ /g,'')); ok((x*y===T)===q.a.includes(i),'finde-truth '+tag+' '+o); }); }
      if(s==='f_beet'){ const A=+q.q.match(/\*\*(\d+) m²/)[1]; q.o.forEach((o,i)=>{ const [x,y]=o.split(' m × ').map(parseFloat); ok((x*y===A)===q.a.includes(i),'beet-truth '+tag+' '+o); }); } }
    if(q.t==='num'||q.t==='schrift'){ ok(Number.isInteger(q.a)&&q.a>0,'int '+tag); ok(L.check(q,String(q.a)).ok,'self '+tag); ok(L.check(q,MB.util.fmt(q.a)).ok,'fmt '+tag);
      ok(L.check(q,String(q.a).replace(/\B(?=(\d{3})+(?!\d))/g,'.')).ok,'dots '+tag); ok(!L.check(q,String(q.a+1)).ok,'neg '+tag); ok(L.check(q,'').empty,'empty '+tag);
      (q.diag||[]).forEach(d=>{ ok(d[1]!==q.a,'diag≠a '+tag); if(Number.isInteger(d[1])&&d[1]>0) ok(L.check(q,String(d[1])).msg===d[2],'diagmsg '+tag); }); }
    if(q.t==='fields'){ ok(q.a.every(Number.isInteger),'fint '+tag);
      if(q.layout==='line'){ const ph=(q.q.match(/\{\d\}/g)||[]); ok(ph.length===q.a.length,'placeholders '+tag); }
      if(q.layout==='kreuz') ok(q.a.length===5 && q.a[4]===q.a[0]+q.a[1]+q.a[2]+q.a[3],'kreuz-sum '+tag);
      ok(L.check(q,q.a.map(String)).ok,'self '+tag); const bad=q.a.map(String); bad[bad.length-1]=String(q.a[q.a.length-1]+1); const r=L.check(q,bad); ok(!r.ok && r.wrongAt.length===1,'neg '+tag);
      (q.diag||[]).forEach(d=>{ ok(d[1]!==q.a[d[0]],'diag≠a '+tag+' '+JSON.stringify(d)); }); }
    if(q.t==='schrift'){ ok(q.a===q.s.top*q.s.m && q.s.top>=1000&&q.s.top<=9999 && q.a<100000,'schrift '+tag); }
    if(q.t==='mirror'){
      ok(q.a.length>0,'mirror-nonempty '+tag);
      const all=new Set(q.given.concat(q.a)); ok(all.size===q.given.length+q.a.length,'mirror-overlap '+tag);
      [...all].forEach(k=>{ const [r,c]=k.split(',').map(Number); ok(r>=0&&c>=0&&r<q.h&&c<q.w,'mirror-in '+tag+' '+k);
        q.axes.forEach(ax=>{ const m=MB.mirrorCell(ax,q.w,q.h,r,c); ok(all.has(m.join(',')),'mirror-sym '+tag+' '+k); }); });
      ok(L.check(q,q.a.slice()).ok,'self '+tag); ok(!L.check(q,q.a.slice(1)).ok,'missing '+tag); ok(!L.check(q,q.a.concat(q.given.slice(0,0)).concat(['99,99'])).ok,'extra '+tag);
      ok(/fehl/.test(L.check(q,q.a.slice(1)).msg),'missmsg '+tag); }
    if(q.fig){ const svg=MB.fig(q.fig); ok(/^<svg[\s\S]*<\/svg>$/.test(svg)&&!/NaN|undefined/.test(svg),'fig '+tag); }
    if(s==='f_figur'){ ok(q.a[1]===q.fig.cells.length && q.a[0]===MB.perimeter(q.fig.cells),'figur '+tag); ok(q.a[0]%2===0,'perim-even '+tag); }
    if(s==='sp_pruefen'){ const set=new Set(q.fig.cells); const sym=q.fig.cells.every(k=>{const [r,c]=k.split(',').map(Number); return set.has(r+','+(q.fig.w-1-c));}); ok(sym===(q.a===0),'pruefen-truth '+tag); }
    ok(L.oneLine(q).length>3 && !/\{\d\}|\*\*/.test(L.oneLine(q)),'oneline '+tag);
  }
}
// enough variety per generator (bank skills have fewer)
skills.forEach(s=>ok(idsPer[s].size>=(['g_wissen','s_warum','f_rf','sp_wissen'].includes(s)?4:(s==='g_form'?6:25)),'variety '+s+' '+idsPer[s].size));
// typical mistakes are recognised
const q1=MB.make('m_zehner',MB.util.rng(3)); ok(L.check(q1,String(q1.a/10)).msg.length>5,'zero-missing msg');
let trapSeen=0; for(let i=1;i<300;i++){ const q=MB.make('m_zehner',MB.util.rng(i)); if(q.trap){ trapSeen++; ok(/schon eine Null/.test(L.check(q,String(q.a/10)).msg),'trap msg'); } } ok(trapSeen>30,'traps '+trapSeen);
let carrySeen=0; for(let i=1;i<300;i++){ const q=MB.make('s_rechnen',MB.util.rng(i)); if(q.diag.length){ carrySeen++; ok(/Merkzahl/.test(L.check(q,String(q.diag[0][1])).msg),'carry msg'); } } ok(carrySeen>200,'carry tasks '+carrySeen);
// the book's own examples
ok(80*50===4000 && MB.util.fmt(45000)==='45 000' && MB.util.fmt(4800)==='4800','fmt');
ok(L.toNum('45 000')===45000 && L.toNum('45.000')===45000 && isNaN(L.toNum('4,5')) && isNaN(L.toNum('abc')),'toNum');
ok(MB.perimeter(['0,0','0,1','0,2','0,3'])===10,'4er-Stange 10 Hölzer');
// rounds
const mem={}, stor={getItem:k=>mem[k]||null,setItem:(k,v)=>{mem[k]=v;}};
const st=new L.Store('t',stor);
const t=L.pick(st,{test:true,n:16},MB.util.rng(5)); ok(t.length===16,'test 16'); ok(new Set(t.map(q=>L.topicOf(q.skill))).size===7,'test covers all 7 topics'); ok(new Set(t.map(q=>q.id)).size===16,'test unique');
MB.topics.forEach(tp=>{ const r=L.pick(st,{topic:tp.id,n:8},MB.util.rng(9)); ok(r.length===8 && r.every(q=>L.topicOf(q.skill)===tp.id),'topic round '+tp.id); ok(tp.skills.every(s=>r.some(q=>q.skill===s)),'topic covers skills '+tp.id); });
const h1=L.pick(st,{n:10},MB.util.rng(2)); ok(h1.length===10 && new Set(h1.map(q=>q.skill)).size===10,'heute 10 different skills');
skills.forEach(s=>{ if(s!=='h_kreuz') for(let k=0;k<5;k++) st.record(s,true); }); st.record('h_kreuz',false);
const h2=L.pick(st,{n:10},MB.util.rng(4)); ok(h2.some(q=>q.skill==='h_kreuz'),'weak skill comes up');
ok(st.sure('m_stufe') && !st.sure('h_kreuz'),'sure'); ok(st.topicState('mal0').sure===3,'topicState');
const st2=new L.Store('t',stor); ok(st2.stat('m_stufe').n===5,'persisted');
let c=0; for(let i=0;i<50;i++) c+=st.coinFor(true); ok(c===40,'coin cap');
console.log('mathe logic:',pass,'passed,',fail,'failed');
if(fail) process.exit(1);
