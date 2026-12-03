import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const isE=v=>typeof v?.e==='string',T=c=>{throw{e:c}},fl=Math.floor,tr=Math.trunc;
const fin=x=>{if(!isFinite(x))T('#NUM!');return x};
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src){
const ts=[];let m,i=0;TOK.lastIndex=0;
while((m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bn=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const pr=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q]}
if(t[4]){const w=t[4].toUpperCase();
if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w];
const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
const x=cm();i++;return x};
const un=()=>(op('-')||op('+')?['u',ts[i++][5],un()]:pr());
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const pw=bn(pc,['^']),pd=bn(pw,['*','/']),sm=bn(pd,['+','-']),cc=bn(sm,['&']),cm=bn(cc,['=','<>','<','>','<=','>=']);
return cm()}
const DS=Date.UTC(1899,11,30);
function wb(text){
const C=new Map(),od=[];
for(const l of text.split('\n')){
if(!l)continue;
const t=l.indexOf('\t'),f=l.slice(0,t),s=l.slice(t+1),[c,r]=at(f),x={c,r};
if(s[0]==='='){x.a=ps(s.slice(1));od.push(f)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const Fm=[...C.values()].filter(x=>x.a);
const rf=(n,s)=>{const k=n[0];
if(k==='g'){if(n[2]){const g=C.get(n[1][1]*32+n[1][0]);if(g&&g.a)s.add(g)}else for(const g of Fm)if(g.c>=n[1][0]&&g.c<=n[1][2]&&g.r>=n[1][1]&&g.r<=n[1][3])s.add(g)}
else if(k==='b'){rf(n[2],s);rf(n[3],s)}
else if(k==='u')rf(n[2],s);
else if(k==='p')rf(n[1],s);
else if(k==='f')for(const a of n[2])rf(a,s)};
const dp=new Map();
for(const f of Fm){const s=new Set();rf(f.a,s);dp.set(f,s)}
const cy=new Set();
for(const f of Fm){const sn=new Set(),st=[...dp.get(f)];let h=false;
while(st.length){const g=st.pop();if(g===f){h=true;break}if(sn.has(g))continue;sn.add(g);for(const x of dp.get(g))st.push(x)}
if(h)cy.add(f)}
const get=(c,r)=>{const x=C.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(cy.has(x))return{e:'#CIRC!'};
if(x.v===undefined){try{x.v=ev(x.a);if(x.v===null)x.v=0}catch(er){x.v=isE(er)?er:{e:'#VALUE!'}}}
return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v==='number')return v;if(v==null)return 0;if(isE(v))T(v.e);if(typeof v==='boolean')return+v;const m=NR.exec(v);if(!m)T('#VALUE!');return m[2]==='%'?+m[1]/100:+m[1]};
const toT=v=>{if(typeof v==='string')return v;if(v==null)return'';if(isE(v))T(v.e);if(typeof v==='boolean')return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))};
const toB=v=>{if(typeof v==='boolean')return v;if(isE(v))T(v.e);if(v==null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;T('#VALUE!')};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,bl=t=>t==='number'?0:t==='string'?'':false;
const ord=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=bl(typeof b);else b=bl(typeof a)}const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return+a<+b?-1:+a>+b?1:0};
const rc=n=>n[0]==='g'?n[1]:null;
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q)for(const v of all(q)){if(isE(v))T(v.e);if(typeof v==='number')o.push(v)}else o.push(toN(ev(x)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>tr(v);
const cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!cnt(a,1,2))T('#VALUE!');const t=toT(ev(a[0]));const n=a.length===2?wh(toN(ev(a[1]))):1;if(n<0)T('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!cnt(a,1,1))T('#VALUE!');const n=fl(toN(ev(a[0])));if(!(n>=61&&n<=2958465))T('#NUM!');const d=new Date(DS+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM(a){return fin(nm(a).reduce((p,y)=>p+y,0))},
AVERAGE(a){const x=nm(a);if(!x.length)T('#DIV/0!');return fin(x.reduce((p,y)=>p+y,0)/x.length)},
MIN(a){const x=nm(a);return x.length?Math.min(...x):0},
MAX(a){const x=nm(a);return x.length?Math.max(...x):0},
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q))if(typeof v==='number')n++}else{try{const v=ev(x);if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'){toN(v);n++}}catch{}}}return n},
IF(a){if(!cnt(a,2,3))T('#VALUE!');return toB(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP(a){if(!cnt(a,3,4))T('#VALUE!');const v=ev(a[0]);if(isE(v))T(v.e);if(v===null)T('#N/A');const q=rc(a[1]);if(!q)T('#VALUE!');const c=wh(toN(ev(a[2])));const ap=a.length===4?toB(ev(a[3])):true;if(c<1)T('#VALUE!');if(c>q[2]-q[0]+1)T('#REF!');const k=lk(v,all([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)T('#N/A');return get(q[0]+c-1,q[1]+k)},
INDEX(a){if(!cnt(a,2,3))T('#VALUE!');const q=rc(a[0]);if(!q)T('#VALUE!');let r=wh(toN(ev(a[1])));let c=1;if(a.length===3)c=wh(toN(ev(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)T('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T('#REF!');return get(q[0]+c-1,q[1]+r-1)},
MATCH(a){if(!cnt(a,2,3))T('#VALUE!');const v=ev(a[0]);if(isE(v))T(v.e);if(v===null)T('#N/A');const q=rc(a[1]);if(!q)T('#VALUE!');let t=1;if(a.length===3)t=Math.sign(wh(toN(ev(a[2]))));if(q[1]!==q[3]&&q[0]!==q[2])T('#N/A');const k=lk(v,all(q),t);if(k<0)T('#N/A');return k+1},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)])s+=toT(v)}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN(a){if(!cnt(a,1,1))T('#VALUE!');return toT(ev(a[0])).length},
DATE(a){if(!cnt(a,3,3))T('#VALUE!');const[y,m,d]=a.map(x=>wh(toN(ev(x))));if(y<1900||y>9999)T('#NUM!');const mo=y*12+(m-1),yy=fl(mo/12),s=(Date.UTC(yy,mo-yy*12,1)+(d-1)*864e5-DS)/864e5;if(!(s>=61&&s<=2958465))T('#NUM!');return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function bi(op,a,b){
if(op==='&')return toT(a)+toT(b);
if(['=','<>','<','>','<=','>='].includes(op)){if(isE(a))T(a.e);if(isE(b))T(b.e);const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=toN(a),y=toN(b);
if(op==='+')return fin(x+y);
if(op==='-')return fin(x-y);
if(op==='*')return fin(x*y);
if(op==='/'){if(!y)T('#DIV/0!');return fin(x/y)}
if(!x&&!y)T('#NUM!');
if(!x&&y<0)T('#DIV/0!');
const p=x**y;
if(Number.isNaN(p))T('#NUM!');
return fin(p)}
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g'){if(n[2])return get(n[1][0],n[1][1]);T('#VALUE!')}
if(k==='m')T('#NAME?');
if(k==='u'){if(n[1]==='+')return ev(n[2]);const x=toN(ev(n[2]));return x===0?0:-x}
if(k==='p')return toN(ev(n[1]))/100;
if(k==='f'){const f=F[n[1]];if(f===undefined||!Object.hasOwn(F,n[1]))T('#NAME?');return f(n[2])}
return bi(n[1],ev(n[2]),ev(n[3]))}
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
return od.map(f=>{const[c,r]=at(f);let v;try{v=get(c,r)}catch(er){v=isE(er)?er:{e:'#VALUE!'}}return`${f}\t${fmt(v)}\n`}).join('');
}
for(const id of readdirSync(I).sort()){
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
