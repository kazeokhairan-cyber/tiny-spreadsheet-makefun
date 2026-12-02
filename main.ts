import fs from 'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},A={e:'#N/A'},R={e:'#REF!'},U={e:'#NUM!'},D={e:'#DIV/0!'},M={e:'#NAME?'},G={e:'#CIRC!'},iE=v=>!!(v&&v.e);
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m,j=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);
const o=v=>t[j]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[j]&&x.includes(t[j][5]))a=['b',t[j++][5],a,n()];return a};
const p=()=>{const u=t[j++];if(u[1])return+u[1];if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[a,c=a]=u[3].replaceAll('$','').split(':').map(v=>[v.charCodeAt(0)-64,+v.slice(1)]);return['g',[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])],a===c]}
if(u[4]){const w=u[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'?true:w==='FALSE'?false:['m',w];for(j++;!o(')');o(',')&&j++)a.push(C());j++;return['f',w,a]}
const e=C();j++;return e};
const u=()=>o('-')||o('+')?['n',t[j++][5],u()]:p();
const q=()=>{let a=u();for(;o('%');j++)a=['p',a];return a};
const C=b(b(b(b(b(q,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return C()}
const EP=Date.UTC(1899,11,30);
function W(s){const cs=new Map(),od=[];
for(const ln of s.split('\n')){if(!ln)continue;const[r,c]=ln.split('\t'),x={};
if(c[0]==='=')x.a=P(c.slice(1)),od.push(r);else x.v=c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
cs.set(+r.slice(1)*32+(r.charCodeAt(0)-64),x)}
const fs=[...cs.values()].filter(x=>x.a);
const wk=n=>{let o=[];if(n[0]==='g'){const q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=cs.get(r*32+c);if(y&&y.a)o.push(y)}}else if(n[0]==='b')o.push(...wk(n[2]),...wk(n[3]));else if(n[0]==='n')o.push(...wk(n[2]));else if(n[0]==='p')o.push(...wk(n[1]));else if(n[0]==='f')for(const a of n[2])o.push(...wk(a));return o};
const cc=new Set();
for(const f of fs){const sn=new Set(),st=wk(f.a);while(st.length){const x=st.pop();if(x===f){cc.add(f);break}if(sn.has(x))continue;sn.add(x);st.push(...wk(x.a))}}
const gt=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(cc.has(x))return G;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nn=v=>typeof v==='number',ns=v=>typeof v==='string',nb=v=>typeof v==='boolean';
const N=v=>{if(nn(v))return v;if(v===null)return 0;if(iE(v))return v;if(nb(v))return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const T=v=>ns(v)?v:v===null?'':iE(v)?v:nb(v)?v?'TRUE':'FALSE':''+Number(v.toPrecision(15));
const B=v=>{if(nb(v))return v;if(iE(v))return v;if(v===null)return false;if(nn(v))return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V};
const rk=v=>nn(v)?0:ns(v)?1:2;
const or=(a,b)=>{if(a===null)a=nn(b)?0:ns(b)?'':false;if(b===null)b=nn(a)?0:ns(a)?'':false;
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const fn=x=>Number.isFinite(x)?x:U;
const bn=(o,a,b)=>{if(o==='&'){const s=T(a);if(iE(s))return s;const t=T(b);return iE(t)?t:s+t}
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(iE(a))return a;if(iE(b))return b;const c=or(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(a);if(iE(x))return x;const y=N(b);if(iE(y))return y;
if(o==='/')return y===0?D:fn(x/y);
if(o==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?U:fn(p)}
return fn({'+':x+y,'-':x-y,'*':x*y}[o])};
const rc=n=>n[0]==='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(iE(v))return v;if(nn(v))o.push(v)}}else{const v=N(ev(n));if(iE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||iE(x)||iE(v)||rk(x)!==rk(v))continue;const o=or(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>iE(v)?v:Math.trunc(v);
const sd=(a,l)=>{if(a.length<1||a.length>2)return V;const t=T(ev(a[0]));if(iE(t))return t;const n=a.length===2?wh(N(ev(a[1]))):1;if(iE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!==1)return V;let n=N(ev(a[0]));if(iE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,d)=>{const x=nm(a);if(iE(x))return x;const s=x.reduce((p,y)=>p+y,0);return d?x.length?fn(s/x.length):D:fn(s)};
const ex=(a,h)=>{const x=nm(a);if(iE(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(nn(v))n++;continue}const v=ev(x);if(nn(v)||nb(v))n++;else if(ns(v)&&!iE(N(v)))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=B(ev(a[0]));if(iE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(iE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wh(N(ev(a[2])));if(iE(c))return c;const p=a.length===4?B(ev(a[3])):true;if(iE(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return A;return gt(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(!q)return V;let r=wh(N(ev(a[1])));if(iE(r))return r;let c=1;if(a.length===3){c=wh(N(ev(a[2])));if(iE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(iE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=wh(N(ev(a[2])));if(iE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)]){const t=T(v);if(iE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return V;const t=T(ev(a[0]));return iE(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const p=[];for(const n of a){const x=wh(N(ev(n)));if(iE(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return Number.isFinite(s)?s<61||s>2958465?U:s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{if(typeof n!=='object')return n;switch(n[0]){
case'l':return n[1];
case'g':return n[2]?gt(n[1][0],n[1][1]):V;case'm':return M;
case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return iE(x)?x:x===0?0:-x}
case'p':{const x=N(ev(n[1]));return iE(x)?x:x/100}
case'f':{const f=F[n[1]];return f?f(n[2]):M}
default:return bn(n[1],ev(n[2]),ev(n[3]))}};
const fm=v=>iE(v)?v.e:nb(v)?v?'TRUE':'FALSE':ns(v)?JSON.stringify(v):''+v;
return od.map(r=>r+'\t'+fm(gt(r.charCodeAt(0)-64,+r.slice(1)))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
