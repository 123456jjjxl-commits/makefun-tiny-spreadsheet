import fs from"node:fs";let m,L;
const th=c=>{throw{e:c}},fn=x=>x*0==0?x:th(U),rk=v=>'nsb'.indexOf((typeof v)[0]);
const U='#NUM!',N='#N/A',W='#NAME?',R='#REF!',V='#VALUE!',D='#DIV/0!',J='TRUE',K='FALSE';
const qn=v=>rk(v)==0,qs=v=>rk(v)==1,qb=v=>rk(v)==2;
const T=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/;
const tn=v=>qn(v)?v:v==null?0:qb(v)?v?1:0:(m=T.exec(v))?+m[1]/(m[2]?100:1):th(V);
const tt=v=>qs(v)?v:v==null?'':qb(v)?v?J:K:+v.toPrecision(15)+'';
const tb=v=>qb(v)?v:v==null?false:qn(v)?v!=0:({[J]:true,[K]:false}[v.toUpperCase()]??th(V));
const cp=(a,b)=>{a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];const d=rk(a)-rk(b);if(d)return d<0?-1:1;if(qs(a))a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const cr=s=>[s.charCodeAt()-64,+s.slice(1)];
const X=/ *(?:(\d+\.?\d*)|("((?:[^"]|"")*)")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/;const B={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ps=s=>{let i=0;L=[];
const nx=()=>{const w=s.slice(i);if(!w.trim())return null;const g=X.exec(w);if(!g)th(0);i+=g[0].length;if(g[4]){const u=g[4].replace(/\$/g,'').split(':'),a=cr(u[0]),b=cr(u[1]||u[0]),v=u.length<2?[a[0],a[1]]:[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];L.push(v);return[2,v]}return g[1]?[0,+g[1]]:g[2]?[1,g[3].replace(/""/g,'"')]:g[5]?[3,g[5].toUpperCase()]:[4,g[6]]};
let t=nx(),q=nx();const adv=()=>(t=q,q=nx());
const E=d=>{let n;const k=t||th(0);adv();
if(k[0]==4&&k[1]=='('){n=E(0);if(!t||t[1]!==')')th(0);adv()}
else if(k[0]==4&&/[+-]/.test(k[1]))n=[6,k[1],E(6)];
else if(k[0]<2)n=[0,k[1]];
else if(k[0]==2){const a=k[1];n=[a.length/2,...a]}
else if(k[0]==3){if(t&&t[0]==4&&t[1]=='('){adv();const A=[];while(!t||t[0]!=4||t[1]!=')'){A.push(E(0));if(t[0]!=4||t[1]!=',')break;adv()}if(!t||t[1]!==')')th(0);adv();n=[4,k[1],A]}
else n=k[1]==J?[0,true]:k[1]==K?[0,false]:[3,k[1]]}
else th(0);
while(t&&t[0]==4){const o=t[1];if(o=='%'){adv();n=[7,n]}else{const b=B[o]||0;if(b<=d)break;adv();n=[5,o,n,E(b)]}}return n}
const r=E(0);if(t)th(0);return r}
const rb=t=>{const at=[],al=[];
for(const ln of t.split('\n'))if(ln){const[rf,ct]=ln.split('\t'),[c,r]=cr(rf),cl={rf,c,r,f:ct[0]=='='};
if(cl.f){try{cl.a=ps(ct.slice(1));cl.d=L}catch{cl.d=[];cl.a=[3,'?']}}
else cl.v=ct[0]=="'"?ct.slice(1):ct==J?true:ct==K?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
(at[cl.r]??=[])[cl.c]=cl;al.push(cl)}
const fm=al.filter(x=>x.f),ci=new Set;
for(const x of fm){const o=[];for(const s of x.d){if(s.length==2){const g=(at[s[1]]||[])[s[0]];g&&g.f&&o.push(g)}else for(const g of fm)if(g.c>=s[0]&&g.c<=s[2]&&g.r>=s[1]&&g.r<=s[3])o.push(g)}x.o=o}
const cy=(x,r=x,s=[])=>{for(const w of x.o)if(w===r||!s.includes(w)&&s.push(w)&&cy(w,r,s))return 1;return 0};for(const x of fm)if(cy(x))ci.add(x);
const vl=(c,r)=>{const x=(at[r]||[])[c];return!x?null:!x.f?x.v:ci.has(x)?th('#CIRC!'):x.v??(x.v=ev(x.a)??0)}
const rg=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)try{o.push(vl(c,r))}catch(e){o.push(e)}return o}
const rt=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const lk=(v,ls,t)=>{let f=-1;for(const[k,x]of ls.entries()){if(x==null||x&&x.e||rk(x)!=rk(v))continue;const o=cp(x,v);if(o==0&&!t)return k;if(t*o>0)break;if(o==0||t)f=k}return f}
const ia=(a,i)=>Math.trunc(tn(ev(a[i]))),sd=l=>ar(a=>{const t=tt(ev(a[0])),n=a[1]?ia(a,1):1;if(n<0)th(V);return l?t.slice(0,n):n==0?'':t.slice(-n)},1,2);
const pt=k=>ar(a=>{const n=ia(a,0);if(n<61||n>2958465)th(U);const d=new Date(E+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},1,1),E=-22091616e5;
const ag=(a,k)=>{const x=[];for(const g of a){const q=rt(g);if(q){for(const v of rg(q)){if(v&&v.e)throw v;if(qn(v))x.push(v)}}else x.push(tn(ev(g)))}let s=0,n=x.length?x[0]:0;for(const v of x){s+=v;n=k==1&&v<n||k==2&&v>n?v:n}return k==0?fn(s):k==3?!x.length?th(D):fn(s/x.length):n};
const ar=(f,lo,hi)=>a=>a.length<lo|a.length>hi?th(V):f(a);
const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,3),MIN:a=>ag(a,1),MAX:a=>ag(a,2),
COUNT:a=>{let n=0;for(const g of a){const q=rt(g);if(q){for(const v of rg(q))if(qn(v))n++}else{try{const v=ev(g);if(rk(v)-1||qs(v)&&T.test(v))n++}catch{}}}return n},
IF:ar(a=>tb(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false,2,3),
VLOOKUP:ar(a=>{const v=ev(a[0]);if(v==null)th(N);const q=rt(a[1])||th(V);const c=ia(a,2);const p=a[3]?tb(ev(a[3])):true;if(c<1)th(V);if(c>q[3]-q[1]+1)th(R);const k=lk(v,rg([2,q[1],q[2],q[1],q[4]]),+p);if(k<0)th(N);return vl(q[1]+c-1,q[2]+k)},3,4),
INDEX:ar(a=>{const q=rt(a[0])||th(V);let r=ia(a,1),c=1;if(a[2])c=ia(a,2);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)th(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)th(R);return vl(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:ar(a=>{const v=ev(a[0]);if(v==null)th(N);const q=rt(a[1])||th(V);let t=1;if(a[2])t=Math.sign(ia(a,2));if(q[2]-q[4]&&q[1]-q[3])th(N);const k=lk(v,rg(q),t);if(k<0)th(N);return k+1},2,3),
CONCAT:a=>a.reduce((s,g)=>{const q=rt(g);for(const v of q?rg(q):[ev(g)]){if(v&&v.e)throw v;s+=tt(v)}return s},''),
LEFT:sd(1),RIGHT:sd(0),LEN:ar(a=>tt(ev(a[0])).length,1,1),
DATE:ar(a=>{const[y,mo,d]=a.map((_,i)=>ia(a,i));if(y<1900||y>9999)th(U);const s=(Date.UTC(y,mo-1,d)-E)/864e5;if(!(s>=61&&s<=2958465)&&isFinite(mo))th(U);return s},3,3),
YEAR:pt(0),MONTH:pt(1),DAY:pt(2)};
const ev=n=>{switch(n[0]){case 0:return n[1];case 1:return vl(n[1],n[2]);case 2:th(V);case 3:th(W);
case 6:{const v=ev(n[2]);return n[1]=='+'?v:-tn(v)||0}case 7:return tn(ev(n[1]))/100;case 4:return(F[n[1]]||(()=>th(W)))(n[2]);case 5:return bo(n[1],n[2],n[3])}th(V)}
function bo(o,a,b){if(o=='&')return tt(ev(a))+tt(ev(b));
if(/[<>=]/.test(o)){const x=ev(a),y=ev(b),c=cp(x,y);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const x=tn(ev(a)),y=tn(ev(b));
if(o=='/')return y==0?th(D):fn(x/y);if(o!='^')return fn({'+':x+y,'-':x-y,'*':x*y}[o]);
if(x==0)if(y==0)th(U);else if(y<0)th(D);const p=x**y;if(p!=p)th(U);return fn(p)}
let s='';for(const x of al)if(x.f){let v;try{v=vl(x.c,x.r)}catch(e){v=e&&e.e?e:{e:W}}s+=x.rf+'\t'+(v&&v.e?v.e:qb(v)?v?J:K:qs(v)?JSON.stringify(v):v==null?'0':''+v)+'\n'}return s}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';for(const id of fs.readdirSync(I)){const p=I+'/'+id,q=O+'/'+id;let s='';try{s=rb(fs.readFileSync(p+'/workbook.txt','utf8'))}catch{}fs.mkdirSync(q,{recursive:true});fs.writeFileSync(q+'/values.txt',s)}