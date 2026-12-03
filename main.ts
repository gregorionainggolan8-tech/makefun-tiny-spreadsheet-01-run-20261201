import fs from'node:fs';
const[D0,VL,RF,NM,NA,NU,CC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>{let i=0,m;const L=[],t=[];R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const is=v=>t[i]?.[5]==v;
const J=v=>{if(!is(v))throw 0;i++};
const BP=o=>o&&'111233445'['=<>&+-*/^'.indexOf(o[0])];
const E2=m=>{let a=U();while(t[i]){if(!(BP(t[i][5])>=m))break;const o=t[i++][5];a=['b',o,a,E2(+BP(o)+1)]}return a};
const U=()=>{let a;if(is('-')||is('+')){const o=t[i++][5];a=['u',o,U()]}
else{const x=t[i++];if(!x)throw 0;
if(x[1]||x[2])a=['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];
else if(x[3]){const p=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),[c0,r0]=p[0],[c1,r1]=p[1]||p[0];a=p[1]?['g',Math.min(c0,c1),Math.min(r0,r1),Math.max(c0,c1),Math.max(r0,r1)]:['r',c0,r0],L.push(a)}
else if(x[4]){const w=x[4].toUpperCase();
if(is('(')){i++;const g=[];while(!is(')')){g.push(E2(0));if(!is(','))break;i++}J(')');a=['f',w,g]}
else a=w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}
else if(x[5]=='(')a=E2(0),J(')');
else throw 0}
while(is('%'))i++,a=['p',a];return a};
try{const r=E2(0);if(t[i])throw 0;return[r,L]}catch{return[['l',VL],[]]}}
const W=text=>{const at=[],fs=[];
for(const ln of text.split('\n')){if(!ln)continue;const[n,ct]=ln.split('\t');
const c=n.charCodeAt(0)-64,r=+n.slice(1),f=ct[0]==='=';
const cl={rf:n,c,r,f,at:f?A(ct.slice(1)):null,v:f?undefined:ct[0]=="'"?ct.slice(1):ct=='TRUE'?!0:ct=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct,dp:[]};
at[r*32+c]=cl;if(f)fs.push(cl)}
for(const f of fs)for(const n of f.at[1]){if(n[0]=='r'){const g=at[n[2]*32+n[1]];g?.f&&f.dp.push(g)}else for(const g of fs)if(!(g.c<n[1]||g.c>n[3]||g.r<n[2]||g.r>n[4]))f.dp.push(g)}
const cy=(t,f,s)=>f.dp.some(g=>g==t||!s.has(g)&&s.add(g)&&cy(t,g,s));
const cr=new Set(fs.filter(f=>cy(f,f,new Set([f]))));
const G=(c,r)=>{const x=at[r*32+c];if(!x||!x.f)return x?x.v:null;if(cr.has(x))return CC;try{x.v??=ev(x.at[0])??0}catch(e){x.v=e}return x.v};
const T=e=>{throw e};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n2=v=>+v===v?v:v===null?0:v?.e?T(v):typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):T(VL))(NT.exec(v));
const t2=v=>typeof v=='string'?v:v===null?'':v?.e?T(v):typeof v=='number'?''+ +v.toPrecision(15):v?'TRUE':'FALSE';
const b2=v=>typeof v=='boolean'?v:v?.e?T(v):v===null?!1:typeof v=='number'?!!v:(u=>u=='TRUE'?1:u=='FALSE'?0:T(VL))(v.toUpperCase());
const od=(a,b)=>{if(a===null)a=+b===b?0:typeof b=='string'?'':!1;if(b===null)b=+a===a?0:typeof a=='string'?'':!1;
if(typeof a!==typeof b)return typeof a=='number'||typeof b=='boolean'?-1:1;
if(typeof a=='string'){const p=a.toLowerCase(),s=b.toLowerCase();return(p>s)-(p<s)}
return(a>b)-(a<b)};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=k=>{const o=[];for(let r=k[2];r<=k[4];r++)for(let c=k[1];c<=k[3];c++)o.push(G(c,r));return o};
const lk=(v,ls,t)=>{let f=-1;for(let k=0,x;k<ls.length;k++){x=ls[k];if(typeof x!==typeof v)continue;const o=od(x,v);
if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}return f};
const fn=x=>isFinite(x)?x:NU;
const wn=v=>Math.trunc(n2(v));
const vk=a=>{const v=ev(a[0]);if(v?.e)T(v);if(v==null)T(NA);const k=rc(a[1]);if(!k)T(VL);return[v,k]};
const ag=(a,k)=>{const x=[];for(const g of a){const q=rc(g);if(q)for(const v of co(q)){if(v?.e)T(v);if(typeof v=='number')x.push(v)}else x.push(n2(ev(g)))}let s=0,m=1/0,q=-1/0;for(const v of x){s+=v;m=v<m?v:m;q=v>q?v:q}return[fn(s),x.length?fn(s/x.length):D0,x.length&&m,x.length&&q][k]};
const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const g of a){const k=rc(g);if(k){for(const v of co(k))if(typeof v=='number')n++;continue}try{const v=ev(g);if(typeof v=='number'||v!==null&&!n2(v)?.e)n++}catch{}}return n},
IF:a=>{if(a.length-2>>>0>1)T(VL);const c=b2(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):!1},
VLOOKUP:a=>{if(a.length-3>>>0>1)T(VL);const[v,k]=vk(a);const c=wn(ev(a[2]));const p=a[3]?b2(ev(a[3])):!0;if(c<1)T(VL);if(c>k[3]-k[1]+1)T(RF);const j=lk(v,co([0,k[1],k[2],k[1],k[4]]),p?1:0);return j<0?NA:G(k[1]+c-1,k[2]+j)},
INDEX:a=>{if(a.length-2>>>0>1)T(VL);const k=rc(a[0]);if(!k)T(VL);let r=wn(ev(a[1]));let c=1;if(a[2])c=wn(ev(a[2]));else if(k[2]==k[4]&k[3]>k[1]){c=r;r=1}if(r<1|c<1)T(VL);if(r>k[4]-k[2]+1|c>k[3]-k[1]+1)T(RF);return G(k[1]+c-1,k[2]+r-1)},
MATCH:a=>{if(a.length-2>>>0>1)T(VL);const[v,k]=vk(a);let t=1;if(a[2]){t=wn(ev(a[2]));t=Math.sign(t)}if(k[2]!==k[4]&k[1]!==k[3])T(NA);const j=lk(v,co(k),t);return j<0?NA:j+1},
CONCAT:a=>{let s='';for(const g of a){const k=rc(g);for(const v of k?co(k):[ev(g)])s+=t2(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>a.length-1?VL:t2(ev(a[0])).length,
DATE:a=>{if(a.length-3)T(VL);const p=a.map(g=>wn(ev(g)));const[y,m,d]=p;if(y<1900|y>9999)T(NU);const o=y*12+(m-1),z=o/12|0;if(z<1900|z>9999)T(NU);const s=Date.UTC(z,o%12,1)/864e5+25568+d;return s<61|s>2958465?NU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(a.length-1>>>0>1)T(VL);const t=t2(ev(a[0]));const n=a[1]?wn(ev(a[1])):1;if(n<0)T(VL);return l?t.slice(0,n):n?t.slice(-n):''}
function pt(a,k){if(a.length-1)T(VL);let n=n2(ev(a[0]));n|=0;if(n<61|n>2958465)T(NU);const g=new Date((n-25569)*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]}
const ev=n=>{switch(n[0]){
case 'l':return n[1];case 'r':return G(n[1],n[2]);case 'g':throw VL;case 'n':throw NM;
case 'u':{const v=ev(n[2]);return n[1]=='+'?v:-n2(v)}
case 'p':return n2(ev(n[1]))/100;
case 'f':return(F[n[1]]||(()=>T(NM)))(n[2]);
case 'b':{const op=n[1],a=ev(n[2]);if(a?.e)return a;
if(op=='&')return t2(a)+t2(ev(n[3]));
if('+-*/^'.includes(op)){const x=n2(a),b=ev(n[3]);if(b?.e)return b;const y=n2(b);
if(op=='^'){if(!x&&!y)return NU;if(!x&&y<0)return D0;return fn(x**y)}
if(op=='/')return y?fn(x/y):D0;
return fn(op=='+'?x+y:op=='-'?x-y:x*y)}
const b=ev(n[3]);if(b?.e)return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}}}
let o='';for(const f of fs){const v=G(f.c,f.r);o+=`${f.rf}\t${v===null?'0':v?.e||(typeof v=='number'?v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')}\n`}
return o}
for(const id of fs.readdirSync('/input')){const d='/input/'+id,e='/output/'+id;fs.mkdirSync(e,{recursive:!0});fs.writeFileSync(e+'/values.txt',W(fs.readFileSync(d+'/workbook.txt')+''))}
