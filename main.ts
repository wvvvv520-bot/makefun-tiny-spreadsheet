import q from'fs';
const E=c=>({e:c}),Y=864e5,O=Date.UTC(1899,11,30),R=v=>typeof v=='number'?0:typeof v=='string'?1:2,Z=v=>[0,'',false][R(v)],CO={'=':c=>!c,'<>':c=>!!c,'<':c=>c<0,'>':c=>c>0,'<=':c=>c<=0,'>=':c=>c>=0},sv=f=>{try{return f()}catch{}};
const ac=(a,l,h=1/0)=>{if(a.length<l|a.length>h)throw E('#VALUE!');};
function N(v){if(v===null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;const m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%?)$/i.exec(v.trim());if(!m)throw E('#VALUE!');return Number(m[1])/(m[2]?100:1);}
function T(v){if(v===null)return '';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return+v.toPrecision(15)+'';}
function B(v){if(v===null)return false;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(/^true$/i.test(v))return true;if(/^false$/i.test(v))return false;throw E('#VALUE!');}
function C(a,b){if(a===null)a=Z(b);if(b===null)b=Z(a);const t=R(a),u=R(b);if(t!==u)return t-u;if(!t)return(a>b)-(a<b);if(t===1){const x=a.toLowerCase();return(x>(b=b.toLowerCase()))-(x<b);}return(a?1:0)-(b?1:0);}
function K(s){const t=[],re=/\s+|(\d+(?:\.\d+)?|\.\d+)|"((?:[^"]|"")*)"|(\$?[A-Za-z]\$?\d+)|([A-Za-z][A-Za-z0-9]*)|(<>|<=|>=|[<>=&+*/^%(),:-])/g;let m;const P=(k,v)=>t.push({k,v});
while(m=re.exec(s)){if(m[1])P('n',+m[1]);else if(m[2]!==undefined)P('s',m[2].replaceAll('""','"'));else if(m[3]){const w=m[3].replace(/\$/g,'');t.push({k:'r',c:(w.charCodeAt(0)|32)-97,r:+w.slice(1)});}else if(m[4]){const w=m[4].toUpperCase();if(w==='TRUE')P('b',true);else if(w==='FALSE')P('b',false);else P('name',w);}else if(m[5])P('o',m[5]);}return t;}
function P(f,deps){const t=K(f);let p=0;const O=v=>p<t.length&&t[p].k==='o'&&t[p].v===v;
const LV=[['=','<>','<','>','<=','>='],'&','+-','*/','^'];
function lv(i){if(i>4)return ps();let l=lv(i+1);while(p<t.length&&LV[i].includes(t[p].v))l={k:'o',op:t[p++].v,l,r:lv(i+1)};return l;}
function ps(){let l;if(O('-')||O('+'))l={k:'u',op:t[p++].v,x:ps()};else l=pr();while(O('%')){p++;l={k:'p',x:l};}return l;}
function pr(){const n=t[p++];
if('nsb'.includes(n.k))return n;
if(n.k==='r'){if(O(':')){p++;const q=t[p++];let a=n.c,b=q.c,c=n.r,d=q.r;if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];const keys=[];for(let y=c;y<=d;y++)for(let x=a;x<=b;x++){const k=x+','+y;keys.push(k);deps.add(k);}return{k:'g',c:a,r:c,rows:d-c+1,cols:b-a+1,keys,v:'#VALUE!'};}const k=n.c+','+n.r;deps.add(k);return{k:'r',c:n.c,r:n.r,rows:1,cols:1,keys:[k]};}
if(n.k==='name'){if(O('(')){p++;const a=[];if(!O(')'))for(;;){a.push(lv(0));if(!O(','))break;p++;}p++;return{k:'f',name:n.v,args:a};}return{k:'e',v:'#NAME?'};}
if(n.k==='o'&&n.v==='('){const x=lv(0);p++;return x;}
return{k:'e',v:'#VALUE!'};}
return lv(0);}
let A,J;
function V(k){if(J.has(k))throw E('#CIRC!');const c=A.get(k);if(!c)return null;if(!c.ast)return c.v;return X(c.ast);}
function bd(v,mx){if(v<1)throw E('#VALUE!');if(v>mx)throw E('#REF!');return v;}
function lk(val,keys,ty){let b=-1;for(let i=0;i<keys.length;i++){const v=sv(()=>V(keys[i]));if(typeof v!==typeof val)continue;const c=C(v,val);if(!ty){if(!c)return i+1;}else if(c*ty<=0)b=i+1;else break;}if(b<0)throw E('#N/A');return b;}
function X(n){const k=n.k;
if('nsb'.includes(k))return n.v;
if(k==='e'||k==='g')throw E(n.v);
if(k==='r')return V(n.keys[0]);
if(k==='p')return N(X(n.x))/100;
if(k==='u')return n.op==='+'?X(n.x):-N(X(n.x))||0;
if(k==='f')return F(n);
const l=X(n.l),r=X(n.r),o=n.op;
if(o==='&')return T(l)+T(r);
if(CO[o])return CO[o](C(l,r));
const a=N(l),b=N(r);let v;
if(o==='+')v=a+b;else if(o==='-')v=a-b;else if(o==='*')v=a*b;else if(o==='/'){if(!b)throw E('#DIV/0!');v=a/b;}
else{if(!a){if(!b)throw E('#NUM!');if(b<0)throw E('#DIV/0!');}v=Math.pow(a,b);if(isNaN(v))throw E('#NUM!');}
if(!isFinite(v))throw E('#NUM!');return v;}
function F(n){const nm=n.name,a=n.args,g=i=>X(a[i]),gi=i=>Math.trunc(N(g(i)));
if(nm==='SUM'||nm==='AVERAGE'||nm==='MIN'||nm==='MAX'){ac(a,1);const o=a.flatMap(x=>x.keys?x.keys.map(k=>V(k)).filter(v=>typeof v=='number'):[N(X(x))]);const s=o.reduce((p,q)=>p+q,0);
if(nm==='SUM'||nm==='AVERAGE'){if(!isFinite(s))throw E('#NUM!');if(nm==='SUM')return s;if(!o.length)throw E('#DIV/0!');return s/o.length;}
if(!o.length)return 0;return Math[nm==='MIN'?'min':'max'](...o);}
if(nm==='COUNT'){ac(a,1);let c=0;for(const x of a){if(x.keys){for(const k of x.keys)if(typeof sv(()=>V(k))=='number')c++;}else{const v=sv(()=>X(x));c+=typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'&&sv(()=>N(v))!==undefined?1:0;}}return c;}
if(nm==='IF'){ac(a,2,3);return B(g(0))?g(1):a.length===3?g(2):false;}
if(nm==='VLOOKUP'){ac(a,3,4);const v=g(0);if(v===null)throw E('#N/A');if(!a[1].keys)throw E('#VALUE!');const w=a[1];const col=bd(gi(2),w.cols);let ap=true;
if(a.length===4)ap=B(g(3));
const fc=a[1].keys.filter((_,i)=>i%w.cols===0);const pos=lk(v,fc,ap?1:0);return V((w.c+col-1)+','+(w.r+pos-1));}
if(nm==='INDEX'){ac(a,2,3);if(!a[0].keys)throw E('#VALUE!');const w=a[0];let row,col;
if(a.length===2){const q=gi(1),h=w.rows===1&&w.cols>1;row=h?1:bd(q,w.rows);col=h?bd(q,w.cols):1;}
else{row=bd(gi(1),w.rows);col=bd(gi(2),w.cols);}
return V((w.c+col-1)+','+(w.r+row-1));}
if(nm==='MATCH'){ac(a,2,3);const v=g(0);if(v===null)throw E('#N/A');if(!a[1].keys)throw E('#VALUE!');const ty=a.length===3?Math.sign(gi(2)):1;
const w=a[1];if(w.rows>1&&w.cols>1)throw E('#N/A');return lk(v,a[1].keys,ty);}
if(nm==='CONCAT'){ac(a,1);return a.map(x=>x.keys?x.keys.map(k=>T(V(k))).join(''):T(X(x))).join('');}
if(nm==='LEFT'||nm==='RIGHT'){ac(a,1,2);const s=T(g(0)),q=a.length===2?gi(1):1;if(q<0)throw E('#VALUE!');return nm==='LEFT'?s.slice(0,q):q===0?'':s.slice(-q);}
if(nm==='LEN'){ac(a,1,1);return T(g(0)).length;}
if(nm==='DATE'){ac(a,3,3);const y=gi(0),m=gi(1),d=gi(2);if(y<1900|y>9999)throw E('#NUM!');const s=Math.round((Date.UTC(y,m-1,d)-O)/Y);if(s<61|s>2958465)throw E('#NUM!');return s;}
if(nm==='YEAR'||nm==='MONTH'||nm==='DAY'){ac(a,1,1);const s=Math.floor(N(g(0)));if(s<61|s>2958465)throw E('#NUM!');const dt=new Date(O+s*Y);if(nm==='YEAR')return dt.getUTCFullYear();if(nm==='MONTH')return dt.getUTCMonth()+1;return dt.getUTCDate();}
throw E('#NAME?');}
function fm(v){if(v===null)return '0';if(typeof v=='number')return''+v;if(typeof v=='string')return JSON.stringify(v);return v?'TRUE':'FALSE';}
function run(id){const text=q.readFileSync('/input/'+id+'/workbook.txt','utf8');const cells=new Map(),forms=[];
for(const line of text.split('\n')){if(!line)continue;const i=line.indexOf('\t'),ref=line.slice(0,i),ct=line.slice(i+1);const c=(ref.charCodeAt(0)|32)-97,r=+ref.slice(1),key=c+','+r;
const[k,v]=ct[0]==='='?['f',ct.slice(1)]:ct[0]==="'"?['s',ct.slice(1)]:ct==='TRUE'||ct==='FALSE'?['b',ct==='TRUE']:/^-?\d+(\.\d+)?$/.test(ct)?['n',+ct]:['s',ct];
if(k==='f')forms.push({key,ref,f:v});
cells.set(key,{v});}
for(const f of forms){const d=new Set(),c=cells.get(f.key);c.ast=P(f.f,d);c.deps=f.deps=d;}
A=cells;const cyc=new Set();for(const f of forms){const s=new Set(),st=[...f.deps];while(st.length){const k=st.pop();if(k===f.key){cyc.add(f.key);break;}if(s.has(k))continue;s.add(k);st.push(...(A.get(k)?.deps||[]));}}
J=cyc;const out=forms.map(f=>{try{return f.ref+'\t'+fm(V(f.key));}catch(e){return f.ref+'\t'+e.e;}});
q.mkdirSync('/output/'+id,{recursive:true});q.writeFileSync('/output/'+id+'/values.txt',out.join('\n')+'\n');}
for(const id of q.readdirSync('/input').sort())run(id);
