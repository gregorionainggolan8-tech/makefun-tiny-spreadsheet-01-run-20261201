import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I='/input',O='/output';
const D0={e:'#DIV/0!'},VL={e:'#VALUE!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CC={e:'#CIRC!'};
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
// AST: ['l',v] ['r',c,r] ['g',c1,r1,c2,r2] ['n',name] ['u',op,a] ['p',a] ['b',op,a,b] ['f',name,args]
// A returns [tree, refs]: refs are the ref/range nodes, collected while parsing.
function A(s){let i=0;const L=[],t=[];let m;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const is=v=>t[i]?.[5]===v;
const J=v=>{if(!is(v))throw 0;i++;};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const E2=m=>{let a=U();while(t[i]){if(!(BP[t[i][5]]>=m))break;const o=t[i++][5];a=['b',o,a,E2(BP[o]+1)];}return a;};
const U=()=>{let a;if(is('-')||is('+')){const o=t[i++][5];a=['u',o,U()];}
else{const x=t[i++];if(!x)throw 0;
if(x[1]!==undefined||x[2]!==undefined)a=['l',x[1]!==undefined?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];
else if(x[3]!==undefined){const p=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),[c0,r0]=p[0],[c1,r1]=p[1]||p[0];a=p[1]?['g',Math.min(c0,c1),Math.min(r0,r1),Math.max(c0,c1),Math.max(r0,r1)]:['r',c0,r0];L.push(a);}
else if(x[4]!==undefined){const w=x[4].toUpperCase();
if(is('(')){i++;const g=[];if(!is(')')){do{g.push(E2(0));}while(is(',')&&i++);}J(')');a=['f',w,g];}
else a=w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w];}
else if(x[5]==='('){const e=E2(0);J(')');a=e;}
else throw 0;}
while(is('%')){i++;a=['p',a];}return a;};
try{const r=E2(0);if(t[i])throw 0;return[r,L];}catch{return[['l',VL],[]];}}
function W(text){const at=[],fs=[];
for(const ln of text.split('\n')){if(!ln)continue;const[n,ct]=ln.split('\t');
const c=n.charCodeAt(0)-64,r=+n.slice(1),f=ct[0]==='=';
const cl={rf:n,c,r,f,at:f?A(ct.slice(1)):null,v:f?undefined:ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct,dp:[]};
at[r*32+c]=cl;if(f)fs.push(cl);}
for(const f of fs)for(const n of f.at[1]){if(n[0]==='r'){const g=at[n[2]*32+n[1]];if(g&&g.f)f.dp.push(g);}else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])f.dp.push(g);}
const cr=new Set();
for(const f of fs){const s=new Set([f]),q=[...f.dp];while(q.length){const v=q.pop();if(v===f){cr.add(f);break;}if(s.has(v))continue;s.add(v);q.push(...v.dp);}}
const G=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(cr.has(x))return CC;if(x.v===undefined)x.v=ev(x.at[0])??0;return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n2=v=>typeof v=='number'?v:v===null?0:v?.e?v:typeof v=='boolean'?v?1:0:(m=>m===null?VL:+m[1]/(m[2]==='%'?100:1))(NT.exec(v));
const t2=v=>typeof v=='string'?v:v===null?'':v?.e?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15));
const b2=v=>typeof v=='boolean'?v:v?.e?v:v===null?false:typeof v=='number'?v!==0:(u=>u==='TRUE'?!0:u==='FALSE'?!1:VL)(v.toUpperCase());
const dv=v=>+v===v?0:typeof v=='string'?'':false;
const od=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=dv(b);if(b===null)b=dv(a);
if(typeof a!==typeof b)return typeof a=='number'||typeof b=='boolean'?-1:1;
if(typeof a=='string'){const p=a.toLowerCase(),s=b.toLowerCase();return p<s?-1:p>s?1:0;}
return a<b?-1:a>b?1:0;};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=k=>{const o=[];for(let r=k[2];r<=k[4];r++)for(let c=k[1];c<=k[3];c++)o.push(G(c,r));return o;};
const lk=(v,ls,t)=>{let f=-1;
for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||typeof x!==typeof v)continue;const o=od(x,v);
if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}
return f;};
const fn=x=>isFinite(x)?x:NU;
const wn=v=>{const x=n2(v);return x?.e?x:Math.trunc(x);};
const vk=a=>{const v=ev(a[0]);if(v?.e)return v;if(v===null)return NA;const k=rc(a[1]);if(!k)return VL;return[v,k];};
const ag=(a,k)=>{const x=[];for(const g of a){const q=rc(g);if(q){for(const v of co(q)){if(v?.e)return v;if(typeof v=='number')x.push(v);}}else{const v=n2(ev(g));if(v?.e)return v;x.push(v);}}let s=0,m=1/0,q=-1/0;for(const v of x){s+=v;if(v<m)m=v;if(v>q)q=v;}return[fn(s),x.length?fn(s/x.length):D0,x.length?m:0,x.length?q:0][k];};
const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const g of a){const k=rc(g);if(k){for(const v of co(k))if(typeof v=='number')n++;}else{const v=ev(g);if(typeof v=='number'||(v!==null&&!n2(v)?.e))n++;}}return n;},
IF:a=>{if(a.length-2>>>0>1)return VL;const c=b2(ev(a[0]));if(c?.e)return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):!1;},
VLOOKUP:a=>{if(a.length-3>>>0>1)return VL;const w=vk(a);if(w?.e)return w;const[v,k]=w;const c=wn(ev(a[2]));if(c?.e)return c;const p=a.length===4?b2(ev(a[3])):!0;if(p?.e)return p;if(c<1)return VL;if(c>k[3]-k[1]+1)return RF;const j=lk(v,co(['g',k[1],k[2],k[1],k[4]]),p?1:0);return j<0?NA:G(k[1]+c-1,k[2]+j);},
INDEX:a=>{if(a.length-2>>>0>1)return VL;const k=rc(a[0]);if(!k)return VL;let r=wn(ev(a[1]));if(r?.e)return r;let c=1;if(a.length===3){c=wn(ev(a[2]));if(c?.e)return c;}else if(k[2]===k[4]&&k[3]>k[1]){c=r;r=1;}if(r<1||c<1)return VL;if(r>k[4]-k[2]+1||c>k[3]-k[1]+1)return RF;return G(k[1]+c-1,k[2]+r-1);},
MATCH:a=>{if(a.length-2>>>0>1)return VL;const w=vk(a);if(w?.e)return w;const[v,k]=w;let t=1;if(a.length===3){t=wn(ev(a[2]));if(t?.e)return t;t=Math.sign(t);}if(k[2]!==k[4]&&k[1]!==k[3])return NA;const j=lk(v,co(k),t);return j<0?NA:j+1;},
CONCAT:a=>{let s='';for(const g of a){const k=rc(g);for(const v of k?co(k):[ev(g)]){const t=t2(v);if(t?.e)return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return VL;const t=t2(ev(a[0]));return t?.e?t:t.length;},
DATE:a=>{if(a.length!==3)return VL;const p=a.map(g=>wn(ev(g)));for(const x of p)if(x?.e)return x;const[y,m,d]=p;if(y<1900||y>9999)return NU;const o=y*12+(m-1),z=o/12|0;if(z<1900||z>9999)return NU;const s=Date.UTC(z,o%12,1)/864e5+25568+d;return s<61||s>2958465?NU:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(a.length-1>>>0>1)return VL;const t=t2(ev(a[0]));if(t?.e)return t;const n=a.length===2?wn(ev(a[1])):1;if(n?.e)return n;if(n<0)return VL;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){if(a.length!==1)return VL;let n=n2(ev(a[0]));if(n?.e)return n;n|=0;if(n<61||n>2958465)return NU;const g=new Date((n-25569)*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k];}
function ev(n){switch(n[0]){
case 'l':return n[1];case 'r':return G(n[1],n[2]);case 'g':return VL;case 'n':return NM;
case 'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=n2(v);return x?.e?x:-x||0;}
case 'p':{const x=n2(ev(n[1]));return x?.e?x:x/100;}
case 'f':return(F[n[1]]||(()=>NM))(n[2]);
case 'b':{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=t2(a);if(s?.e)return s;const t=t2(b);return t?.e?t:s+t;}
if('+-*/^'.includes(op)){const x=n2(a);if(x?.e)return x;const y=n2(b);if(y?.e)return y;
if(op==='+')return fn(x+y);if(op==='-')return fn(x-y);if(op==='*')return fn(x*y);if(op==='/')return y===0?D0:fn(x/y);
if(x===0&&y===0)return NU;if(x===0&&y<0)return D0;const p=x**y;return p!==p?NU:fn(p);}
if(a?.e)return a;if(b?.e)return b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}}}
let o='';for(const f of fs){const v=G(f.c,f.r);o+=`${f.rf}\t${typeof v=='number'?''+v:v?.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':'0'}\n`;}
return o;}
for(const id of rd(I)){const d=I+'/'+id,e=O+'/'+id;mk(e,{recursive:!0});wf(e+'/values.txt',W(rf(d+'/workbook.txt')+''));}
