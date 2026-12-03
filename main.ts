const fs=require('fs');process.umask(0o022);
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
const ER=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const E=i=>({e:ER[i]}),isE=v=>v&&v.e,TH=i=>{throw E(i)};
const NUM=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
const fmt=n=>n.toPrecision(15)*1+'';
const tr=Math.trunc,D0=Date.UTC(1899,11,31);
const cv=(v,k)=>{if(isE(v))throw v;if(Array.isArray(v))throw E(0);if(k===0){if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;if(v===null)return 0;if(typeof v==='string'&&NUM.test(v.trim()))return+v}else if(k===1){if(typeof v==='string')return v;if(typeof v==='number')return fmt(v);if(typeof v==='boolean')return v?'TRUE':'FALSE';if(v===null)return ''}else{if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(v===null)return false;if(typeof v==='string'){let s=v.trim().toUpperCase();if(s==='TRUE')return true;if(s==='FALSE')return false}}throw E(0)};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const ord=(a,b)=>{if(isE(a))throw a;if(isE(b))throw b;if(a===null)a=typeof b==='boolean'?false:typeof b==='string'?'':0;if(b===null)b=typeof a==='boolean'?false:typeof a==='string'?'':0;let r=rk(a)-rk(b);if(r)return r<0?-1:1;if(typeof a==='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
function tk(s){let T=[],i=0;while(i<s.length){let c=s[i],r=s.slice(i),m;if(c<=' '){i++;continue}if(m=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(r)){T.push(['n',parseFloat(m[0])]);i+=m[0].length;continue}if(c==='"'){let m2=/^"((?:[^"]|"")*)"/.exec(r);T.push(['s',m2[1].replace(/""/g,'"')]);i+=m2[0].length;continue}if(m=/^[A-Za-z_$][A-Za-z0-9_.$]*/.exec(r)){T.push(['i',m[0].toUpperCase()]);i+=m[0].length;continue}if((c==='<'||c==='>')&&(r[1]==='='||r[1]==='>')){T.push(['o',r.slice(0,2)]);i+=2;continue}T.push(['o',c]);i++}T.push(['e']);return T}
let T,p;
const pk=()=>T[p]||['e'],nx=()=>T[p++];
const OP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(d){let l=U();for(;;){let t=pk();if(t[0]!=='o')return l;let o=t[1],q=OP[o];if(!q||q<d)return l;nx();let r=P(o==='^'?q:q+1);l=[o,l,r]}}
function U(){if(pk()[1]==='-'){nx();return['neg',U()]}if(pk()[1]==='+'){nx();return U()}let v=R();while(pk()[1]==='%'){nx();v=['%',v]}return v}
const RF=/^\$?([A-Z]{1,3})\$?([0-9]+)$/;
function R(){let t=nx();if(t[0]==='n')return['n',t[1]];if(t[0]==='s')return['s',t[1]];if(t[0]==='o'&&t[1]==='('){let v=P(1);nx();return v}if(t[0]==='i'){let n=t[1];if(n==='TRUE')return['b',true];if(n==='FALSE')return['b',false];if(pk()[1]==='('){nx();let a=[];if(pk()[1]!==')'){a.push(P(1));while(pk()[1]===','){nx();a.push(P(1))}}nx();return['f',n,a]}let m=RF.exec(n);if(m){if(+m[2]===0)return['E',2];let r=m[1]+m[2];if(pk()[1]===':'){nx();let u=nx();let m2=RF.exec(u[1]||'');if(!m2||+m2[2]===0)return['E',2];return['g',r,m2[1]+m2[2]]}return['r',r]}return['E',3]}return['E',0]}
function rng(a,b){let p=s=>{let m=/^([A-Z]+)(\d+)$/.exec(s),c=0;for(let ch of m[1])c=c*26+ch.charCodeAt(0)-64;return[c,+m[2]]},A=p(a),B=p(b),c1=Math.min(A[0],B[0]),r1=Math.min(A[1],B[1]),c2=Math.max(A[0],B[0]),r2=Math.max(A[1],B[1]),v=[],L=[];for(let c=c1;c<=c2;c++){let s='',x=c;while(x>0){let m=(x-1)%26;s=String.fromCharCode(65+m)+s;x=(x-1-m)/26}L.push(s)}for(let r=r1;r<=r2;r++)for(let i=0;i<L.length;i++)v.push(cell(L[i]+r));v.r=r2-r1+1;v.c=c2-c1+1;return v}
function rg(a){if(a[0]==='g')return ev(a);if(a[0]==='r'){let v=[cell(a[1])];v.r=1;v.c=1;return v}return null}
let C={};
function cell(r){let c=C[r];if(!c)return null;if(c.s)return c.s===2?c.v:E(6);c.s=1;let v;try{v=c.f?ev(c.a):c.l}catch(e){v=e.e?e:E(0)}c.s=2;return c.v=v}
function ev(n){if(!n)throw E(0);let t=n[0];if(t==='n'||t==='s'||t==='b')return n[1];if(t==='r'){let v=cell(n[1]);if(isE(v))throw v;return v}if(t==='g')return rng(n[1],n[2]);if(t==='E')throw E(n[1]);if(t==='f')return fn(n[1],n[2]);if(t==='neg'||t==='%'){let v=cv(ev(n[1]),0);return t==='neg'?-v:v/100}let a=ev(n[1]),b=ev(n[2]);if(t==='&')return cv(a,1)+cv(b,1);if(t==='='||t[0]==='<'||t[0]==='>'){let o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[t]}a=cv(a,0);b=cv(b,0);if(t==='^'){let r=Math.pow(a,b);return isFinite(r)?r:TH(5)}if(t==='/'&&b===0)TH(1);let r=t==='+'?a+b:t==='-'?a-b:t==='*'?a*b:a/b;return isFinite(r)?r:TH(5)}
const X=(n,k)=>cv(ev(n),k);
function fn(n,A){
 if(n==='IF'){let c=X(A[0],2);return c?ev(A[1]):A.length>2?ev(A[2]):false}
 if('SUM AVERAGE MIN MAX COUNT'.includes(n)){let s=0,k=0,mn=0,mx=0;const ad=(v,f)=>{if(isE(v))throw v;if(typeof v!=='number'){if(f)return;try{v=cv(v,0)}catch(e){if(n==='COUNT')return;throw e}}s+=v;k++;if(k===1||v<mn)mn=v;if(k===1||v>mx)mx=v};for(let a of A){if(a[0]==='r')ad(cell(a[1]),1);else if(a[0]==='g'){let g=ev(a);for(let v of g)ad(v,1)}else ad(ev(a))}return n==='SUM'?s:n==='AVERAGE'?(k?s/k:TH(1)):n==='MIN'?(k?mn:0):n==='MAX'?(k?mx:0):k}
 if(n==='VLOOKUP'){let a=ev(A[0]);let t=rg(A[1]);if(!t)throw E(0);let c=tr(X(A[2],0));if(c<1)throw E(0);if(c>t.c)throw E(2);let ex=true;if(A.length===4)ex=X(A[3],2);let f=-1;for(let i=0;i<t.r;i++){let v=t[i*t.c],o=ord(a,v);if(o===0){f=i;if(!ex)break}else if(ex){if(o<0)break;f=i}}if(f<0)throw E(4);return t[f*t.c+c-1]}
 if(n==='INDEX'){let t=rg(A[0]);if(!t)throw E(0);let r=tr(X(A[1],0)),c=0;if(A.length===3)c=tr(X(A[2],0));else{if(t.r===1){c=r;r=1}else if(t.c===1)c=1;else throw E(0)}if(r<1||c<1)throw E(r===0||c===0?0:2);if(r>t.r||c>t.c)throw E(2);return t[(r-1)*t.c+c-1]}
 if(n==='MATCH'){let a=ev(A[0]);let t=rg(A[1]);if(!t)throw E(0);if(t.r!==1&&t.c!==1)throw E(4);let m=1;if(A.length===3)m=tr(X(A[2],0));if(m!==0&&m!==1&&m!==-1)throw E(4);let f=0;for(let i=0;i<t.r*t.c;i++){let v=t[i],o=ord(a,v);if(m===0){if(o===0)return i+1}else if(o*m<0)break;else f=i+1}return f||TH(4)}
 if(n==='CONCAT'){let o='';for(let a of A){if(a[0]==='g'){let g=ev(a);for(let v of g)o+=cv(v,1)}else o+=cv(ev(a),1)}return o}
 if('LEFT RIGHT'.includes(n)){let s=X(A[0],1),k=1;if(A.length===2)k=tr(X(A[1],0));if(k<0)throw E(0);return n==='LEFT'?s.slice(0,k):s.slice(s.length-k)}
 if(n==='LEN')return X(A[0],1).length;
 if(n==='DATE'){let y=tr(X(A[0],0)),m=tr(X(A[1],0)),d=tr(X(A[2],0));if(y<0)throw E(5);if(y<1900)y+=1900;if(y===1900&&m===2&&d===29)return 60;let t=Date.UTC(y,m-1,d),s=(t-D0)/864e5;if(s>=60)s++;if(!(s>=1&&s<=2958465))throw E(5);return s}
 if('YEAR MONTH DAY'.includes(n)){let s=tr(X(A[0],0));if(s<1||s>2958465)throw E(5);if(s===60&&n==='DAY')return 29;let D=new Date(D0+(s>=60?s-1:s)*864e5);return n==='YEAR'?D.getUTCFullYear():n==='MONTH'?D.getUTCMonth()+1:D.getUTCDate()}
 throw E(3);
}
for(const id of fs.readdirSync(IN)){
 let f=IN+'/'+id+'/workbook.txt',t;
 try{t=fs.readFileSync(f,'utf8')}catch(e){continue}
 C={};
 let out=[];
 for(let ln of t.split('\n')){
  let i=ln.indexOf('\t');if(i<0)continue;
  let ref=ln.slice(0,i),val=ln.slice(i+1),U=ref.toUpperCase();
  if(val[0]==='='){
   let a;try{T=tk(val.slice(1));p=0;a=P(1);if(p<T.length-1)throw 0}catch(e){a=['E',0]}
   out.push(U);
   C[U]={f:1,a:a};
  }else{
   let l=val,u=val.toUpperCase();
   if(val==='')l=null;else if(u==='TRUE')l=true;else if(u==='FALSE')l=false;else if(NUM.test(val.trim()))l=+val;
   C[U]={f:0,l:l};
  }
 }
 let r=[];
 for(let ref of out){let v=cell(ref);r.push(ref+'\t'+(v===null?'0':isE(v)?v.e:Array.isArray(v)?ER[0]:typeof v==='number'?fmt(v):typeof v==='boolean'?String(v).toUpperCase():JSON.stringify(v)))}
 let od=OU+'/'+id;
 fs.mkdirSync(od,{recursive:true});
 fs.writeFileSync(od+'/values.txt',r.join('\n')+'\n');
}
