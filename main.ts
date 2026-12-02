import fs from'fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??e.OUTPUT_DIR??'/output';
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const EP=Date.UTC(1899,11,30);
const X=v=>v&&v.e,[V,G,H,J,K,U,Y]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const fin=x=>isFinite(x)?x:U;
function P(s){let t=[],m,i=0;while(m=T.exec(s))t.push(m);
const o=v=>t[i]?.[5]==v,B=(n,ps)=>()=>{let a=n();while(ps.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p==q]}
if(x[4]){const w=x[4].toUpperCase();if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['w',w];const a=[];for(i++;!o(')');o(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const z=cmp();return i++,z};
const un=()=>(o('-')||o('+')?['n',t[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;o('%');i++)a=['p',0,a];return a};
const cmp=B(B(B(B(B(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(X(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const toT=v=>typeof v=='string'?v:v==null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toB=v=>typeof v=='boolean'?v:X(v)?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const ord=(a,b)=>{if(a==null||b==null){if(a==b)return 0;if(a==null)a=bl(b);else b=bl(a)}
const ra=rk(a),rb=rk(b);if(ra!=rb)return ra<rb?-1:1;
if(ra==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
return a<b?-1:a>b?1:0};
const st=(a,b)=>a!=null&&b!=null&&!X(a)&&!X(b)&&rk(a)==rk(b);
function wb(text){const C=new Map(),od=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};
if(s[0]=='='){x.a=P(s.slice(1));od.push([ref,c,r])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const Fs=[...C.values()].filter(x=>x.a),dep=new Map();
const wk=(n,Q=[])=>{if(n[0]=='g')Q.push(n[1]);else if(n[0]=='f')n[2].forEach(y=>wk(y,Q));else if(n[0]=='b'){wk(n[2],Q);wk(n[3],Q)}else if(n[0]=='n'||n[0]=='p')wk(n[2],Q);return Q};
for(const f of Fs)dep.set(f,Fs.filter(g=>wk(f.a).some(q=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])));
const circ=new Set();
for(const f of Fs){const s=new Set([f]),q=[f];let h=0;
while(q.length&&!h){const u=q.pop();for(const v of dep.get(u))if(v==f)h=1;else if(!s.has(v)){s.add(v);q.push(v)}}
if(h)circ.add(f)}
const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return Y;x.v??=ev(x.a)??0;return x.v};
const rc=n=>n[0]=='g'?n[1]:null;
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}else{const v=toN(ev(n));if(X(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>X(v)?v:Math.trunc(v),ok=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const sm=(a,f)=>{const x=nums(a);if(X(x))return x;let s=0;for(const v of x)s+=v;return f(s,x.length)};
const ex=(a,h)=>{const x=nums(a);if(X(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const side=(a,l)=>{if(!ok(a,1,2))return V;const t=toT(ev(a[0]));if(X(t))return t;const n=a.length==2?wh(toN(ev(a[1]))):1;if(X(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(!ok(a,1,1))return V;let n=toN(ev(a[0]));if(X(n))return n;n-=n%1;if(!(n>=61)||n>2958465)return U;const d=new Date(EP+n*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const Fns={
SUM:a=>sm(a,s=>fin(s)),
AVERAGE:a=>sm(a,(s,n)=>n?fin(s/n):G),
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!X(toN(v))))n++}}return n},
IF:a=>{if(!ok(a,2,3))return V;const c=toB(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!ok(a,3,4))return V;const v=ev(a[0]);if(X(v))return v;if(v==null)return K;const q=rc(a[1]);if(!q)return V;const c=wh(toN(ev(a[2])));if(X(c))return c;const p=a.length==4?toB(ev(a[3])):true;if(X(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return H;const k=look(v,all([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?K:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!ok(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wh(toN(ev(a[1])));if(X(r))return r;let c=1;if(a.length==3){c=wh(toN(ev(a[2])));if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return H;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ok(a,2,3))return V;const v=ev(a[0]);if(X(v))return v;if(v==null)return K;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=wh(toN(ev(a[2])));if(X(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return K;const k=look(v,all(q),t);return k<0?K:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?all(q):[ev(n)]){const t=toT(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!ok(a,1,1))return V;const t=toT(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(!ok(a,3,3))return V;const p=[];for(const n of a){const x=wh(toN(ev(n)));if(X(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:U},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?get(...n[1]):V;
if(k=='w')return J;
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=toN(v);return X(x)?x:x==0?0:-x}
if(k=='p'){const x=toN(ev(n[2]));return X(x)?x:x/100}
if(k=='f'){const f=Fns[n[1]];return f?f(n[2]):J}
return bin(n[1],ev(n[2]),ev(n[3]))}
function bin(op,a,b){
if(op=='&'){const s=toT(a);if(X(s))return s;const t=toT(b);return X(t)?t:s+t}
if('<=>'.includes(op[0])){if(X(a))return a;if(X(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=toN(a);if(X(x))return x;const y=toN(b);if(X(y))return y;
if(op=='/')return y==0?G:fin(x/y);
if(op=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return G;const p=x**y;return p!=p?U:fin(p)}
return fin(op=='+'?x+y:op=='-'?x-y:x*y)}
const fmt=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+(v||0);
return od.map(([f,c,r])=>f+'\t'+fmt(get(c,r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id,p=I+'/'+id;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(p+'/workbook.txt','utf8')))}
