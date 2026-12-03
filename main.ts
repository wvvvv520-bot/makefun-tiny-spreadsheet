import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const Z=v=>typeof v?.e=='string',T=c=>{throw{e:c}},fl=Math.floor,tr=Math.trunc;
const fin=x=>{if(x-x!=0)T(N);return x};
const V='#VALUE!',N='#NUM!',D='#DIV/0!',A='#N/A',M='#NAME?',R='#REF!';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const E=s=>[s.charCodeAt()-64,+s.slice(1)];
function ps(src){
const ts=[];let m,i=0;TOK.lastIndex=0;
while((m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]==v;
const bn=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const pr=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(E);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p==q]}
if(t[4]){const w=t[4].toUpperCase();
if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];
const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
const x=cm();i++;return x};
const un=()=>(op('-')||op('+')?['u',ts[i++][5],un()]:pr());
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const pw=bn(pc,['^']),pd=bn(pw,['*','/']),sm=bn(pd,['+','-']),cc=bn(sm,['&']),cm=bn(cc,['=','<>','<','>','<=','>=']);
return cm()}
function wb(text){
const C=new Map(),od=[];
for(const l of text.split('\n')){
if(!l)continue;
const t=l.indexOf('\t'),f=l.slice(0,t),s=l.slice(t+1),[c,r]=E(f),x={c,r};
if(s[0]=='='){x.a=ps(s.slice(1));od.push(f)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const Fm=[...C.values()].filter(x=>x.a);
const rf=(n,s)=>{const k=n[0];
if(k=='g'){if(n[2]){const g=C.get(n[1][1]*32+n[1][0]);if(g&&g.a)s.add(g)}else for(const g of Fm)if(g.c>=n[1][0]&&g.c<=n[1][2]&&g.r>=n[1][1]&&g.r<=n[1][3])s.add(g)}
else if(k=='b'){rf(n[2],s);rf(n[3],s)}
else if(k=='u')rf(n[2],s);
else if(k=='p')rf(n[1],s);
else if(k=='f')for(const a of n[2])rf(a,s)};
const dp=new Map();
for(const f of Fm){const s=new Set();rf(f.a,s);dp.set(f,s)}
const cy=new Set();
for(const f of Fm){const sn=new Set(),st=[...dp.get(f)];let h=false;
while(st.length){const g=st.pop();if(g==f){h=true;break}if(sn.has(g))continue;sn.add(g);for(const x of dp.get(g))st.push(x)}
if(h)cy.add(f)}
const $=(c,r)=>{const x=C.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(cy.has(x))return{e:'#CIRC!'};
if(x.v===undefined){try{x.v=J(x.a);if(x.v===null)x.v=0}catch(er){x.v=Z(er)?er:{e:V}}}
return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const U=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(Z(v))T(v.e);if(typeof v=='boolean')return+v;const m=NR.exec(v);if(!m)T(V);return m[2]=='%'?+m[1]/100:+m[1]};
const Y=v=>{if(typeof v=='string')return v;if(v==null)return'';if(Z(v))T(v.e);if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(+v.toPrecision(15))};
const W=v=>{if(typeof v=='boolean')return v;if(Z(v))T(v.e);if(v==null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;T(V)};
const G=a=>U(J(a));
const P=v=>typeof v=='number'?0:typeof v=='string'?1:2,L=t=>t=='number'?0:t=='string'?'':false;
const Q=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=L(typeof b);else b=L(typeof a)}const ra=P(a),rb=P(b);if(ra!=rb)return ra<rb?-1:1;if(ra==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return+a<+b?-1:+a>+b?1:0};
const B=n=>n[0]=='g'?n[1]:null;
const _=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push($(c,r));return o};
const S=a=>{const o=[];for(const x of a){const q=B(x);if(q)for(const v of _(q)){if(Z(v))T(v.e);if(typeof v=='number')o.push(v)}else o.push(G(x))}return o};
const H=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Z(x)||P(x)!=P(v))continue;const o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const K=(a,l,h)=>{if(a.length<l||a.length>h)T(V)};
const z=(a,l)=>{K(a,1,2);const t=Y(J(a[0]));const n=a.length==2?tr(G(a[1])):1;if(n<0)T(V);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const j=(a,k)=>{K(a,1,1);const n=fl(G(a[0]));if(n<61||n>2958465)T(N);const d=new Date(-2209161600000+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM(a){return fin(S(a).reduce((p,y)=>p+y,0))},
AVERAGE(a){const x=S(a);if(!x.length)T(D);return fin(x.reduce((p,y)=>p+y,0)/x.length)},
MIN(a){const x=S(a);return x.length?Math.min(...x):0},
MAX(a){const x=S(a);return x.length?Math.max(...x):0},
COUNT(a){let n=0;for(const x of a){const q=B(x);if(q){for(const v of _(q))if(typeof v=='number')n++}else{try{const v=J(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){U(v);n++}}catch{}}}return n},
IF(a){K(a,2,3);return W(J(a[0]))?J(a[1]):a.length==3?J(a[2]):false},
VLOOKUP(a){K(a,3,4);const v=J(a[0]);if(Z(v))T(v.e);if(v===null)T(A);const q=B(a[1]);if(!q)T(V);const c=tr(G(a[2]));const ap=a.length==4?W(J(a[3])):true;if(c<1)T(V);if(c>q[2]-q[0]+1)T(R);const k=H(v,_([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)T(A);return $(q[0]+c-1,q[1]+k)},
INDEX(a){K(a,2,3);const q=B(a[0]);if(!q)T(V);let r=tr(G(a[1]));let c=1;if(a.length==3)c=tr(G(a[2]));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)T(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T(R);return $(q[0]+c-1,q[1]+r-1)},
MATCH(a){K(a,2,3);const v=J(a[0]);if(Z(v))T(v.e);if(v===null)T(A);const q=B(a[1]);if(!q)T(V);let t=1;if(a.length==3)t=Math.sign(tr(G(a[2])));if(q[1]!=q[3]&&q[0]!=q[2])T(A);const k=H(v,_(q),t);if(k<0)T(A);return k+1},
CONCAT(a){let s='';for(const x of a){const q=B(x);for(const v of q?_(q):[J(x)])s+=Y(v)}return s},
LEFT:a=>z(a,1),
RIGHT:a=>z(a,0),
LEN(a){K(a,1,1);return Y(J(a[0])).length},
DATE(a){K(a,3,3);const[y,m,d]=a.map(x=>tr(G(x)));if(y<1900||y>9999)T(N);const mo=y*12+(m-1),yy=fl(mo/12),s=(Date.UTC(yy,mo-yy*12,1)+(d-1)*864e5+2209161600000)/864e5;if(s<61||s>2958465)T(N);return s},
YEAR:a=>j(a,0),
MONTH:a=>j(a,1),
DAY:a=>j(a,2)};
function bi(op,a,b){
if(op=='&')return Y(a)+Y(b);
if(['=','<>','<','>','<=','>='].includes(op)){if(Z(a))T(a.e);if(Z(b))T(b.e);const o=Q(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=U(a),y=U(b);
if(op=='+')return fin(x+y);
if(op=='-')return fin(x-y);
if(op=='*')return fin(x*y);
if(op=='/'){if(!y)T(D);return fin(x/y)}
if(!x&&!y)T(N);
if(!x&&y<0)T(D);
const p=x**y;
if(p!=p)T(N);
return fin(p)}
function J(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g'){if(n[2])return $(n[1][0],n[1][1]);T(V)}
if(k=='m')T(M);
if(k=='u'){if(n[1]=='+')return J(n[2]);const x=G(n[2]);return x==0?0:-x}
if(k=='p')return G(n[1])/100;
if(k=='f'){const f=F[n[1]];if(f===undefined)T(M);return f(n[2])}
return bi(n[1],J(n[2]),J(n[3]))}
const X=v=>Z(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return od.map(f=>{const[c,r]=E(f);let v;try{v=$(c,r)}catch(er){v=Z(er)?er:{e:V}}return f+'\t'+X(v)+'\n'}).join('');
}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id,{recursive:!0});
fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}