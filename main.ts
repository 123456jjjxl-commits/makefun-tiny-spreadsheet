import fs from'node:fs';
let m,DL;
const er=c=>({e:c}),ie=v=>!!(v&&v.e),th=c=>{throw er(c)},fn=x=>isFinite(x)?x:th(U),tc=v=>Math.trunc(v),rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const D='#DIV/0!',V='#VALUE!',R='#REF!',W='#NAME?',N='#N/A',U='#NUM!',G='#CIRC!';
const qn=v=>rk(v)==0,qs=v=>rk(v)==1,qb=v=>typeof v=='boolean';
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>qn(v)?v:v===null?0:qb(v)?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:th(V);
const tt=v=>qs(v)?v:v===null?'':qb(v)?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const tb=v=>qb(v)?v:v===null?false:qn(v)?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:th(V);
const cp=(a,b)=>{if(a===null)a=qn(b)?0:qs(b)?'':false;if(b===null)b=qn(a)?0:qs(a)?'':false;const d=rk(a)-rk(b);if(d)return d<0?-1:1;if(rk(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ps(s){s=s.trim();let i=0;DL=[];
const nx=()=>{if(i>=s.length)return null;RX.lastIndex=i;const g=RX.exec(s);if(!g)throw 0;i=RX.lastIndex;if(g[3]!==undefined){const v=g[3].replace(/\$/g,'');DL.push(v);return[2,v]}return g[1]!==undefined?[0,+g[1]]:g[2]!==undefined?[1,g[2].slice(1,-1).replace(/""/g,'"')]:g[4]!==undefined?[3,g[4].toUpperCase()]:[4,g[5]]};
let t=nx(),q=nx();const adv=()=>{t=q;q=nx()};
function E(d){let n;const k=t;if(!k)throw 0;adv();
if(k[0]==4&&k[1]=='('){n=E(0);if(!t||t[1]!==')')throw 0;adv()}
else if(k[0]==4&&(k[1]=='-'||k[1]=='+'))n=[6,k[1],E(6)];
else if(k[0]==0||k[0]==1)n=[0,k[1]];
else if(k[0]==2){const a=k[1].split(':'),b=cr(a[0]),e=cr(a[1]||a[0]);n=a.length==1?[1,b[0],b[1]]:[2,Math.min(b[0],e[0]),Math.min(b[1],e[1]),Math.max(b[0],e[0]),Math.max(b[1],e[1])]}
else if(k[0]==3){if(t&&t[0]==4&&t[1]=='('){adv();const A=[];while(!(t&&t[0]==4&&t[1]==')')){A.push(E(0));if(t&&t[0]==4&&t[1]==',')adv();else break}if(!t||t[1]!==')')throw 0;adv();n=[4,k[1],A]}
else n=k[1]=='TRUE'?[0,true]:k[1]=='FALSE'?[0,false]:[3,k[1]]}
else throw 0;
while(t&&t[0]==4){const o=t[1];
if(o=='%'){adv();n=[7,n];continue}
const b=BP[o]||0;if(b<=d)break;adv();n=[5,o,n,E(b)]}
return n}
const r=E(0);if(t)throw 0;return r}
function rb(t){
const at=new Map(),al=[];
for(const ln of t.split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),w=cr(rf),cl={rf,c:w[0],r:w[1],f:ct[0]=='='};
if(cl.f){try{cl.a=ps(ct.slice(1));cl.d=DL}catch{cl.a=[3,'?'];cl.d=[]}}
else cl.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
at.set(cl.r*32+cl.c,cl);al.push(cl)}
const fm=al.filter(x=>x.f),ci=new Set();
for(const x of fm){const o=new Set();for(const s of x.d){const q=s.split(':'),a=cr(q[0]),b=cr(q[1]||q[0]),c1=Math.min(a[0],b[0]),c2=Math.max(a[0],b[0]),r1=Math.min(a[1],b[1]),r2=Math.max(a[1],b[1]);if(q.length==1){const g=at.get(a[1]*32+a[0]);if(g&&g.f)o.add(g)}else for(const g of fm)if(g.c>=c1&&g.c<=c2&&g.r>=r1&&g.r<=r2)o.add(g)}x.o=[...o]}
const cy=(x,r=x,s=new Set())=>{for(const w of x.o){if(w===r)return 1;if(!s.has(w)){s.add(w);if(cy(w,r,s))return 1}}return 0};
for(const x of fm)if(cy(x))ci.add(x);
function vl(c,r){const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))th(G);if(x.v===undefined)x.v=ev(x.a)??0;return x.v}
function rg(q){const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){try{o.push(vl(c,r))}catch(e){o.push(e)}}return o}
function rt(n){return n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null}
function ns(a){const o=[];for(const g of a){const q=rt(g);if(q){for(const v of rg(q)){if(ie(v))throw v;if(qn(v))o.push(v)}}else o.push(tn(ev(g)))}return o}
function lk(v,ls,t){let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||ie(x)||rk(x)!=rk(v))continue;const o=cp(x,v);if(o==0&&!t)return k;if(t*o>0)break;if(o==0||t)f=k}return f}
const ia=(a,i)=>tc(tn(ev(a[i])));
function sd(a,l){const t=tt(ev(a[0]));const n=a.length==2?ia(a,1):1;if(n<0)th(V);return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){const n=Math.floor(ia(a,0));if(n<61||n>2958465)th(U);const d=new Date(EP0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const EP0=Date.UTC(1899,11,30);
const ag=(a,k)=>{const x=ns(a);let s=0,n=x.length?x[0]:0;for(const v of x){s+=v;if(k==1&&v<n)n=v;if(k==2&&v>n)n=v}return k==0?fn(s):k==3?!x.length?th(D):fn(s/x.length):n};
const ar=(f,lo,hi)=>a=>a.length<lo||a.length>hi?th(V):f(a);
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,3),MIN:a=>ag(a,1),MAX:a=>ag(a,2),
COUNT:a=>{let n=0;for(const g of a){const q=rt(g);if(q){for(const v of rg(q))if(qn(v))n++}else{try{const v=ev(g);if(qn(v)||qb(v)||qs(v)&&NT.test(v))n++}catch{}}}return n},
IF:ar(a=>tb(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false,2,3),
VLOOKUP:ar(a=>{const v=ev(a[0]);if(v===null)th(N);const q=rt(a[1]);if(!q)th(V);const c=ia(a,2);const p=a.length==4?tb(ev(a[3])):true;if(c<1)th(V);if(c>q[3]-q[1]+1)th(R);const k=lk(v,rg([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)th(N);return vl(q[1]+c-1,q[2]+k)},3,4),
INDEX:ar(a=>{const q=rt(a[0]);if(!q)th(V);let r=ia(a,1),c=1;if(a.length==3)c=ia(a,2);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)th(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)th(R);return vl(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:ar(a=>{const v=ev(a[0]);if(v===null)th(N);const q=rt(a[1]);if(!q)th(V);let t=1;if(a.length==3)t=Math.sign(ia(a,2));if(q[2]!=q[4]&&q[1]!=q[3])th(N);const k=lk(v,rg(q),t);if(k<0)th(N);return k+1},2,3),
CONCAT:a=>{let s='';for(const g of a){const q=rt(g);for(const v of q?rg(q):[ev(g)]){if(ie(v))throw v;s+=tt(v)}}return s},
LEFT:ar(a=>sd(a,1),1,2),RIGHT:ar(a=>sd(a,0),1,2),
LEN:ar(a=>tt(ev(a[0])).length,1,1),
DATE:ar(a=>{const[y,mo,d]=a.map((_,i)=>ia(a,i));if(y<1900||y>9999)th(U);const s=(Date.UTC(y,mo-1,d)-EP0)/864e5;if(!(s>=61&&s<=2958465)&&isFinite(mo))th(U);return s},3,3),
YEAR:ar(a=>pt(a,0),1,1),MONTH:ar(a=>pt(a,1),1,1),DAY:ar(a=>pt(a,2),1,1)};
function ev(n){switch(n[0]){
case 0:return n[1];case 1:return vl(n[1],n[2]);case 2:th(V);case 3:th(W);
case 6:{const v=ev(n[2]);return n[1]=='+'?v:-tn(v)||0}
case 7:return tn(ev(n[1]))/100;
case 4:return(F[n[1]]||(()=>th(W)))(n[2]);
case 5:return bo(n[1],ev(n[2]),ev(n[3]))}
th(V)}
function bo(o,a,b){
if(o=='&')return tt(a)+tt(b);
if('<><=>='.includes(o)){const c=cp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=tn(a),y=tn(b);
if(o=='+')return fn(x+y);if(o=='-')return fn(x-y);if(o=='*')return fn(x*y);
if(o=='/')return y==0?th(D):fn(x/y);
if(x==0)if(y==0)th(U);else if(y<0)th(D);
const p=Math.pow(x,y);if(p!=p)th(U);return fn(p)}
function fv(v){return ie(v)?v.e:qb(v)?v?'TRUE':'FALSE':qs(v)?JSON.stringify(v):v===null?'0':''+(v==0?0:v)}
let s='';for(const x of al)if(x.f){let v;try{v=vl(x.c,x.r)}catch(e){v=ie(e)?e:er(W)}s+=x.rf+'\t'+fv(v)+'\n'}
return s}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I)){
let s='';
try{s=rb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'))}catch{}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',s)}
