const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-DpVsmwUB.js","./index-BFLJkVLZ.js","./index-BvDEV0RR.css","./index.browser-uafhoF7o.js"])))=>i.map(i=>d[i]);
import{e as at,s as Ft,m as Nt,I as Vt,r as Lt,i as Bt,g as Wt,f as zt}from"./index-BFLJkVLZ.js";var ze={exports:{}},st;function Gt(){return st||(st=1,(function(J){(Q=>{var H=Object.defineProperty,ce=Object.getOwnPropertyDescriptor,he=Object.getOwnPropertyNames,ue=Object.prototype.hasOwnProperty,ee=(e,n)=>{for(var r in n)H(e,r,{get:n[r],enumerable:!0})},$e=(e,n,r,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let p of he(n))!ue.call(e,p)&&p!==r&&H(e,p,{get:()=>n[p],enumerable:!(a=ce(n,p))||a.enumerable});return e},ge=e=>$e(H({},"__esModule",{value:!0}),e),K=(e,n,r)=>new Promise((a,p)=>{var y=u=>{try{E(r.next(u))}catch(R){p(R)}},h=u=>{try{E(r.throw(u))}catch(R){p(R)}},E=u=>u.done?a(u.value):Promise.resolve(u.value).then(y,h);E((r=r.apply(e,n)).next())}),fe={};ee(fe,{analyzeMetafile:()=>$t,analyzeMetafileSync:()=>Ct,build:()=>Et,buildSync:()=>Tt,context:()=>kt,default:()=>Ut,formatMessages:()=>St,formatMessagesSync:()=>Ot,initialize:()=>At,stop:()=>Dt,transform:()=>jt,transformSync:()=>Pt,version:()=>_t}),Q.exports=ge(fe);function Oe(e){let n=a=>{if(a===null)r.write8(0);else if(typeof a=="boolean")r.write8(1),r.write8(+a);else if(typeof a=="number")r.write8(2),r.write32(a|0);else if(typeof a=="string")r.write8(3),r.write(se(a));else if(a instanceof Uint8Array)r.write8(4),r.write(a);else if(a instanceof Array){r.write8(5),r.write32(a.length);for(let p of a)n(p)}else{let p=Object.keys(a);r.write8(6),r.write32(p.length);for(let y of p)r.write(se(y)),n(a[y])}},r=new Ce;return r.write32(0),r.write32(e.id<<1|+!e.isRequest),n(e.value),X(r.buf,r.len-4,0),r.buf.subarray(0,r.len)}function We(e){let n=()=>{switch(r.read8()){case 0:return null;case 1:return!!r.read8();case 2:return r.read32();case 3:return ye(r.read());case 4:return r.read();case 5:{let h=r.read32(),E=[];for(let u=0;u<h;u++)E.push(n());return E}case 6:{let h=r.read32(),E={};for(let u=0;u<h;u++)E[ye(r.read())]=n();return E}default:throw new Error("Invalid packet")}},r=new Ce(e),a=r.read32(),p=(a&1)===0;a>>>=1;let y=n();if(r.ptr!==e.length)throw new Error("Invalid packet");return{id:a,isRequest:p,value:y}}var Ce=class{constructor(e=new Uint8Array(1024)){this.buf=e,this.len=0,this.ptr=0}_write(e){if(this.len+e>this.buf.length){let n=new Uint8Array((this.len+e)*2);n.set(this.buf),this.buf=n}return this.len+=e,this.len-e}write8(e){let n=this._write(1);this.buf[n]=e}write32(e){let n=this._write(4);X(this.buf,e,n)}write(e){let n=this._write(4+e.length);X(this.buf,e.length,n),this.buf.set(e,n+4)}_read(e){if(this.ptr+e>this.buf.length)throw new Error("Invalid packet");return this.ptr+=e,this.ptr-e}read8(){return this.buf[this._read(1)]}read32(){return W(this.buf,this._read(4))}read(){let e=this.read32(),n=new Uint8Array(e),r=this._read(n.length);return n.set(this.buf.subarray(r,r+e)),n}},se,ye,De;if(typeof TextEncoder<"u"&&typeof TextDecoder<"u"){let e=new TextEncoder,n=new TextDecoder;se=r=>e.encode(r),ye=r=>n.decode(r),De='new TextEncoder().encode("")'}else if(typeof Buffer<"u")se=e=>Buffer.from(e),ye=e=>{let{buffer:n,byteOffset:r,byteLength:a}=e;return Buffer.from(n,r,a).toString()},De='Buffer.from("")';else throw new Error("No UTF-8 codec found");if(!(se("")instanceof Uint8Array))throw new Error(`Invariant violation: "${De} instanceof Uint8Array" is incorrectly false

This indicates that your JavaScript environment is broken. You cannot use
esbuild in this environment because esbuild relies on this invariant. This
is not a problem with esbuild. You need to fix your environment instead.
`);function W(e,n){return e[n++]|e[n++]<<8|e[n++]<<16|e[n++]<<24}function X(e,n,r){e[r++]=n,e[r++]=n>>8,e[r++]=n>>16,e[r++]=n>>24}var O=JSON.stringify,le="warning",de="silent";function Z(e,n){const r=[];for(const a of e){if(ne(a,n),a.indexOf(",")>=0)throw new Error(`Invalid ${n}: ${a}`);r.push(a)}return r.join(",")}var we=()=>null,I=e=>typeof e=="boolean"?null:"a boolean",S=e=>typeof e=="string"?null:"a string",me=e=>e instanceof RegExp?null:"a RegExp object",ke=e=>typeof e=="number"&&e===(e|0)?null:"an integer",ct=e=>typeof e=="number"&&e===(e|0)&&e>=0&&e<=65535?null:"a valid port number",Ye=e=>typeof e=="function"?null:"a function",ve=e=>Array.isArray(e)?null:"an array",te=e=>Array.isArray(e)&&e.every(n=>typeof n=="string")?null:"an array of strings",ie=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?null:"an object",ut=e=>typeof e=="object"&&e!==null?null:"an array or an object",ft=e=>e instanceof WebAssembly.Module?null:"a WebAssembly.Module",He=e=>typeof e=="object"&&!Array.isArray(e)?null:"an object or null",Qe=e=>typeof e=="string"||typeof e=="boolean"?null:"a string or a boolean",dt=e=>typeof e=="string"||typeof e=="object"&&e!==null&&!Array.isArray(e)?null:"a string or an object",Xe=e=>typeof e=="string"||Array.isArray(e)&&e.every(n=>typeof n=="string")?null:"a string or an array of strings",Ze=e=>typeof e=="string"||e instanceof Uint8Array?null:"a string or a Uint8Array",ht=e=>typeof e=="string"||e instanceof URL?null:"a string or a URL";function i(e,n,r,a){let p=e[r];if(n[r+""]=!0,p===void 0)return;let y=a(p);if(y!==null)throw new Error(`${O(r)} must be ${y}`);return p}function q(e,n,r){for(let a in e)if(!(a in n))throw new Error(`Invalid option ${r}: ${O(a)}`)}function mt(e){let n=Object.create(null),r=i(e,n,"wasmURL",ht),a=i(e,n,"wasmModule",ft),p=i(e,n,"worker",I);return q(e,n,"in initialize() call"),{wasmURL:r,wasmModule:a,worker:p}}function Ke(e){let n;if(e!==void 0){n=Object.create(null);for(let r in e){let a=e[r];if(typeof a=="string"||a===!1)n[r]=a;else throw new Error(`Expected ${O(r)} in mangle cache to map to either a string or false`)}}return n}function Ie(e,n,r,a,p){let y=i(n,r,"color",I),h=i(n,r,"logLevel",S),E=i(n,r,"logLimit",ke);y!==void 0?e.push(`--color=${y}`):a&&e.push("--color=true"),e.push(`--log-level=${h||p}`),e.push(`--log-limit=${E||0}`)}function ne(e,n,r){if(typeof e!="string")throw new Error(`Expected value for ${n}${r!==void 0?" "+O(r):""} to be a string, got ${typeof e} instead`);return e}function et(e,n,r){let a=i(n,r,"legalComments",S),p=i(n,r,"sourceRoot",S),y=i(n,r,"sourcesContent",I),h=i(n,r,"target",Xe),E=i(n,r,"format",S),u=i(n,r,"globalName",S),R=i(n,r,"mangleProps",me),U=i(n,r,"reserveProps",me),C=i(n,r,"mangleQuoted",I),B=i(n,r,"minify",I),D=i(n,r,"minifySyntax",I),N=i(n,r,"minifyWhitespace",I),V=i(n,r,"minifyIdentifiers",I),T=i(n,r,"lineLimit",ke),G=i(n,r,"drop",te),j=i(n,r,"dropLabels",te),k=i(n,r,"charset",S),g=i(n,r,"treeShaking",I),f=i(n,r,"ignoreAnnotations",I),s=i(n,r,"jsx",S),o=i(n,r,"jsxFactory",S),d=i(n,r,"jsxFragment",S),b=i(n,r,"jsxImportSource",S),x=i(n,r,"jsxDev",I),c=i(n,r,"jsxSideEffects",I),m=i(n,r,"define",ie),t=i(n,r,"logOverride",ie),l=i(n,r,"supported",ie),w=i(n,r,"pure",te),v=i(n,r,"keepNames",I),$=i(n,r,"platform",S),A=i(n,r,"tsconfigRaw",dt),z=i(n,r,"absPaths",te);if(a&&e.push(`--legal-comments=${a}`),p!==void 0&&e.push(`--source-root=${p}`),y!==void 0&&e.push(`--sources-content=${y}`),h&&e.push(`--target=${Z(Array.isArray(h)?h:[h],"target")}`),E&&e.push(`--format=${E}`),u&&e.push(`--global-name=${u}`),$&&e.push(`--platform=${$}`),A&&e.push(`--tsconfig-raw=${typeof A=="string"?A:JSON.stringify(A)}`),B&&e.push("--minify"),D&&e.push("--minify-syntax"),N&&e.push("--minify-whitespace"),V&&e.push("--minify-identifiers"),T&&e.push(`--line-limit=${T}`),k&&e.push(`--charset=${k}`),g!==void 0&&e.push(`--tree-shaking=${g}`),f&&e.push("--ignore-annotations"),G)for(let _ of G)e.push(`--drop:${ne(_,"drop")}`);if(j&&e.push(`--drop-labels=${Z(j,"drop label")}`),z&&e.push(`--abs-paths=${Z(z,"abs paths")}`),R&&e.push(`--mangle-props=${Ne(R)}`),U&&e.push(`--reserve-props=${Ne(U)}`),C!==void 0&&e.push(`--mangle-quoted=${C}`),s&&e.push(`--jsx=${s}`),o&&e.push(`--jsx-factory=${o}`),d&&e.push(`--jsx-fragment=${d}`),b&&e.push(`--jsx-import-source=${b}`),x&&e.push("--jsx-dev"),c&&e.push("--jsx-side-effects"),m)for(let _ in m){if(_.indexOf("=")>=0)throw new Error(`Invalid define: ${_}`);e.push(`--define:${_}=${ne(m[_],"define",_)}`)}if(t)for(let _ in t){if(_.indexOf("=")>=0)throw new Error(`Invalid log override: ${_}`);e.push(`--log-override:${_}=${ne(t[_],"log override",_)}`)}if(l)for(let _ in l){if(_.indexOf("=")>=0)throw new Error(`Invalid supported: ${_}`);const L=l[_];if(typeof L!="boolean")throw new Error(`Expected value for supported ${O(_)} to be a boolean, got ${typeof L} instead`);e.push(`--supported:${_}=${L}`)}if(w)for(let _ of w)e.push(`--pure:${ne(_,"pure")}`);v&&e.push("--keep-names")}function pt(e,n,r,a,p){var y;let h=[],E=[],u=Object.create(null),R=null,U=null;Ie(h,n,u,r,a),et(h,n,u);let C=i(n,u,"sourcemap",Qe),B=i(n,u,"bundle",I),D=i(n,u,"splitting",I),N=i(n,u,"preserveSymlinks",I),V=i(n,u,"metafile",I),T=i(n,u,"outfile",S),G=i(n,u,"outdir",S),j=i(n,u,"outbase",S),k=i(n,u,"tsconfig",S),g=i(n,u,"resolveExtensions",te),f=i(n,u,"nodePaths",te),s=i(n,u,"mainFields",te),o=i(n,u,"conditions",te),d=i(n,u,"external",te),b=i(n,u,"packages",S),x=i(n,u,"alias",ie),c=i(n,u,"loader",ie),m=i(n,u,"outExtension",ie),t=i(n,u,"publicPath",S),l=i(n,u,"entryNames",S),w=i(n,u,"chunkNames",S),v=i(n,u,"assetNames",S),$=i(n,u,"inject",te),A=i(n,u,"banner",ie),z=i(n,u,"footer",ie),_=i(n,u,"entryPoints",ut),L=i(n,u,"absWorkingDir",S),F=i(n,u,"stdin",ie),M=(y=i(n,u,"write",I))!=null?y:p,re=i(n,u,"allowOverwrite",I),Y=i(n,u,"mangleCache",ie);if(u.plugins=!0,q(n,u,`in ${e}() call`),C&&h.push(`--sourcemap${C===!0?"":`=${C}`}`),B&&h.push("--bundle"),re&&h.push("--allow-overwrite"),D&&h.push("--splitting"),N&&h.push("--preserve-symlinks"),V&&h.push("--metafile"),T&&h.push(`--outfile=${T}`),G&&h.push(`--outdir=${G}`),j&&h.push(`--outbase=${j}`),k&&h.push(`--tsconfig=${k}`),b&&h.push(`--packages=${b}`),g&&h.push(`--resolve-extensions=${Z(g,"resolve extension")}`),t&&h.push(`--public-path=${t}`),l&&h.push(`--entry-names=${l}`),w&&h.push(`--chunk-names=${w}`),v&&h.push(`--asset-names=${v}`),s&&h.push(`--main-fields=${Z(s,"main field")}`),o&&h.push(`--conditions=${Z(o,"condition")}`),d)for(let P of d)h.push(`--external:${ne(P,"external")}`);if(x)for(let P in x){if(P.indexOf("=")>=0)throw new Error(`Invalid package name in alias: ${P}`);h.push(`--alias:${P}=${ne(x[P],"alias",P)}`)}if(A)for(let P in A){if(P.indexOf("=")>=0)throw new Error(`Invalid banner file type: ${P}`);h.push(`--banner:${P}=${ne(A[P],"banner",P)}`)}if(z)for(let P in z){if(P.indexOf("=")>=0)throw new Error(`Invalid footer file type: ${P}`);h.push(`--footer:${P}=${ne(z[P],"footer",P)}`)}if($)for(let P of $)h.push(`--inject:${ne(P,"inject")}`);if(c)for(let P in c){if(P.indexOf("=")>=0)throw new Error(`Invalid loader extension: ${P}`);h.push(`--loader:${P}=${ne(c[P],"loader",P)}`)}if(m)for(let P in m){if(P.indexOf("=")>=0)throw new Error(`Invalid out extension: ${P}`);h.push(`--out-extension:${P}=${ne(m[P],"out extension",P)}`)}if(_)if(Array.isArray(_))for(let P=0,_e=_.length;P<_e;P++){let oe=_[P];if(typeof oe=="object"&&oe!==null){let pe=Object.create(null),Ee=i(oe,pe,"in",S),ae=i(oe,pe,"out",S);if(q(oe,pe,"in entry point at index "+P),Ee===void 0)throw new Error('Missing property "in" for entry point at index '+P);if(ae===void 0)throw new Error('Missing property "out" for entry point at index '+P);E.push([ae,Ee])}else E.push(["",ne(oe,"entry point at index "+P)])}else for(let P in _)E.push([P,ne(_[P],"entry point",P)]);if(F){let P=Object.create(null),_e=i(F,P,"contents",Ze),oe=i(F,P,"resolveDir",S),pe=i(F,P,"sourcefile",S),Ee=i(F,P,"loader",S);q(F,P,'in "stdin" object'),pe&&h.push(`--sourcefile=${pe}`),Ee&&h.push(`--loader=${Ee}`),oe&&(U=oe),typeof _e=="string"?R=se(_e):_e instanceof Uint8Array&&(R=_e)}let xe=[];if(f)for(let P of f)P+="",xe.push(P);return{entries:E,flags:h,write:M,stdinContents:R,stdinResolveDir:U,absWorkingDir:L,nodePaths:xe,mangleCache:Ke(Y)}}function gt(e,n,r,a){let p=[],y=Object.create(null);Ie(p,n,y,r,a),et(p,n,y);let h=i(n,y,"sourcemap",Qe),E=i(n,y,"sourcefile",S),u=i(n,y,"loader",S),R=i(n,y,"banner",S),U=i(n,y,"footer",S),C=i(n,y,"mangleCache",ie);return q(n,y,`in ${e}() call`),h&&p.push(`--sourcemap=${h===!0?"external":h}`),E&&p.push(`--sourcefile=${E}`),u&&p.push(`--loader=${u}`),R&&p.push(`--banner=${R}`),U&&p.push(`--footer=${U}`),{flags:p,mangleCache:Ke(C)}}function yt(e){const n={},r={didClose:!1,reason:""};let a={},p=0,y=0,h=new Uint8Array(16*1024),E=0,u=k=>{let g=E+k.length;if(g>h.length){let s=new Uint8Array(g*2);s.set(h),h=s}h.set(k,E),E+=k.length;let f=0;for(;f+4<=E;){let s=W(h,f);if(f+4+s>E)break;f+=4,N(h.subarray(f,f+s)),f+=s}f>0&&(h.copyWithin(0,f,E),E-=f)},R=k=>{r.didClose=!0,k&&(r.reason=": "+(k.message||k));const g="The service was stopped"+r.reason;for(let f in a)a[f](g,null);a={}},U=(k,g,f)=>{if(r.didClose)return f("The service is no longer running"+r.reason,null);let s=p++;a[s]=(o,d)=>{try{f(o,d)}finally{k&&k.unref()}},k&&k.ref(),e.writeToStdin(Oe({id:s,isRequest:!0,value:g}))},C=(k,g)=>{if(r.didClose)throw new Error("The service is no longer running"+r.reason);e.writeToStdin(Oe({id:k,isRequest:!1,value:g}))},B=(k,g)=>K(null,null,function*(){try{if(g.command==="ping"){C(k,{});return}if(typeof g.key=="number"){const f=n[g.key];if(!f)return;const s=f[g.command];if(s){yield s(k,g);return}}throw new Error("Invalid command: "+g.command)}catch(f){const s=[je(f,e,null,void 0,"")];try{C(k,{errors:s})}catch{}}}),D=!0,N=k=>{if(D){D=!1;let f=String.fromCharCode(...k);if(f!=="0.25.9")throw new Error(`Cannot start service: Host version "0.25.9" does not match binary version ${O(f)}`);return}let g=We(k);if(g.isRequest)B(g.id,g.value);else{let f=a[g.id];delete a[g.id],g.value.error?f(g.value.error,{}):f(null,g.value)}};return{readFromStdout:u,afterClose:R,service:{buildOrContext:({callName:k,refs:g,options:f,isTTY:s,defaultWD:o,callback:d})=>{let b=0;const x=y++,c={},m={ref(){++b===1&&g&&g.ref()},unref(){--b===0&&(delete n[x],g&&g.unref())}};n[x]=c,m.ref(),wt(k,x,U,C,m,e,c,f,s,o,(t,l)=>{try{d(t,l)}finally{m.unref()}})},transform:({callName:k,refs:g,input:f,options:s,isTTY:o,fs:d,callback:b})=>{const x=tt();let c=m=>{try{if(typeof f!="string"&&!(f instanceof Uint8Array))throw new Error('The input to "transform" must be a string or a Uint8Array');let{flags:t,mangleCache:l}=gt(k,s,o,de),w={command:"transform",flags:t,inputFS:m!==null,input:m!==null?se(m):typeof f=="string"?se(f):f};l&&(w.mangleCache=l),U(g,w,(v,$)=>{if(v)return b(new Error(v),null);let A=Te($.errors,x),z=Te($.warnings,x),_=1,L=()=>{if(--_===0){let F={warnings:z,code:$.code,map:$.map,mangleCache:void 0,legalComments:void 0};"legalComments"in $&&(F.legalComments=$?.legalComments),$.mangleCache&&(F.mangleCache=$?.mangleCache),b(null,F)}};if(A.length>0)return b(Ae("Transform failed",A,z),null);$.codeFS&&(_++,d.readFile($.code,(F,M)=>{F!==null?b(F,null):($.code=M,L())})),$.mapFS&&(_++,d.readFile($.map,(F,M)=>{F!==null?b(F,null):($.map=M,L())})),L()})}catch(t){let l=[];try{Ie(l,s,{},o,de)}catch{}const w=je(t,e,x,void 0,"");U(g,{command:"error",flags:l,error:w},()=>{w.detail=x.load(w.detail),b(Ae("Transform failed",[w],[]),null)})}};if((typeof f=="string"||f instanceof Uint8Array)&&f.length>1024*1024){let m=c;c=()=>d.writeFile(f,m)}c(null)},formatMessages:({callName:k,refs:g,messages:f,options:s,callback:o})=>{if(!s)throw new Error(`Missing second argument in ${k}() call`);let d={},b=i(s,d,"kind",S),x=i(s,d,"color",I),c=i(s,d,"terminalWidth",ke);if(q(s,d,`in ${k}() call`),b===void 0)throw new Error(`Missing "kind" in ${k}() call`);if(b!=="error"&&b!=="warning")throw new Error(`Expected "kind" to be "error" or "warning" in ${k}() call`);let m={command:"format-msgs",messages:be(f,"messages",null,"",c),isWarning:b==="warning"};x!==void 0&&(m.color=x),c!==void 0&&(m.terminalWidth=c),U(g,m,(t,l)=>{if(t)return o(new Error(t),null);o(null,l.messages)})},analyzeMetafile:({callName:k,refs:g,metafile:f,options:s,callback:o})=>{s===void 0&&(s={});let d={},b=i(s,d,"color",I),x=i(s,d,"verbose",I);q(s,d,`in ${k}() call`);let c={command:"analyze-metafile",metafile:f};b!==void 0&&(c.color=b),x!==void 0&&(c.verbose=x),U(g,c,(m,t)=>{if(m)return o(new Error(m),null);o(null,t.result)})}}}}function wt(e,n,r,a,p,y,h,E,u,R,U){const C=tt(),B=e==="context",D=(T,G)=>{const j=[];try{Ie(j,E,{},u,le)}catch{}const k=je(T,y,C,void 0,G);r(p,{command:"error",flags:j,error:k},()=>{k.detail=C.load(k.detail),U(Ae(B?"Context failed":"Build failed",[k],[]),null)})};let N;if(typeof E=="object"){const T=E.plugins;if(T!==void 0){if(!Array.isArray(T))return D(new Error('"plugins" must be an array'),"");N=T}}if(N&&N.length>0){if(y.isSync)return D(new Error("Cannot use plugins in synchronous API calls"),"");vt(n,r,a,p,y,h,E,N,C).then(T=>{if(!T.ok)return D(T.error,T.pluginName);try{V(T.requestPlugins,T.runOnEndCallbacks,T.scheduleOnDisposeCallbacks)}catch(G){D(G,"")}},T=>D(T,""));return}try{V(null,(T,G)=>G([],[]),()=>{})}catch(T){D(T,"")}function V(T,G,j){const k=y.hasFS,{entries:g,flags:f,write:s,stdinContents:o,stdinResolveDir:d,absWorkingDir:b,nodePaths:x,mangleCache:c}=pt(e,E,u,le,k);if(s&&!y.hasFS)throw new Error('The "write" option is unavailable in this environment');const m={command:"build",key:n,entries:g,flags:f,write:s,stdinContents:o,stdinResolveDir:d,absWorkingDir:b||R,nodePaths:x,context:B};T&&(m.plugins=T),c&&(m.mangleCache=c);const t=(v,$)=>{const A={errors:Te(v.errors,C),warnings:Te(v.warnings,C),outputFiles:void 0,metafile:void 0,mangleCache:void 0},z=A.errors.slice(),_=A.warnings.slice();v.outputFiles&&(A.outputFiles=v.outputFiles.map(xt)),v.metafile&&(A.metafile=JSON.parse(v.metafile)),v.mangleCache&&(A.mangleCache=v.mangleCache),v.writeToStdout!==void 0&&console.log(ye(v.writeToStdout).replace(/\n$/,"")),G(A,(L,F)=>{if(z.length>0||L.length>0){const M=Ae("Build failed",z.concat(L),_.concat(F));return $(M,null,L,F)}$(null,A,L,F)})};let l,w;B&&(h["on-end"]=(v,$)=>new Promise(A=>{t($,(z,_,L,F)=>{const M={errors:L,warnings:F};w&&w(z,_),l=void 0,w=void 0,a(v,M),A()})})),r(p,m,(v,$)=>{if(v)return U(new Error(v),null);if(!B)return t($,(_,L)=>(j(),U(_,L)));if($.errors.length>0)return U(Ae("Context failed",$.errors,$.warnings),null);let A=!1;const z={rebuild:()=>(l||(l=new Promise((_,L)=>{let F;w=(re,Y)=>{F||(F=()=>re?L(re):_(Y))};const M=()=>{r(p,{command:"rebuild",key:n},(Y,xe)=>{Y?L(new Error(Y)):F?F():M()})};M()})),l),watch:(_={})=>new Promise((L,F)=>{if(!y.hasFS)throw new Error('Cannot use the "watch" API in this environment');const M={},re=i(_,M,"delay",ke);q(_,M,"in watch() call");const Y={command:"watch",key:n};re&&(Y.delay=re),r(p,Y,xe=>{xe?F(new Error(xe)):L(void 0)})}),serve:(_={})=>new Promise((L,F)=>{if(!y.hasFS)throw new Error('Cannot use the "serve" API in this environment');const M={},re=i(_,M,"port",ct),Y=i(_,M,"host",S),xe=i(_,M,"servedir",S),P=i(_,M,"keyfile",S),_e=i(_,M,"certfile",S),oe=i(_,M,"fallback",S),pe=i(_,M,"cors",ie),Ee=i(_,M,"onRequest",Ye);q(_,M,"in serve() call");const ae={command:"serve",key:n,onRequest:!!Ee};if(re!==void 0&&(ae.port=re),Y!==void 0&&(ae.host=Y),xe!==void 0&&(ae.servedir=xe),P!==void 0&&(ae.keyfile=P),_e!==void 0&&(ae.certfile=_e),oe!==void 0&&(ae.fallback=oe),pe){const Ue={},Pe=i(pe,Ue,"origin",Xe);q(pe,Ue,'on "cors" object'),Array.isArray(Pe)?ae.corsOrigin=Pe:Pe!==void 0&&(ae.corsOrigin=[Pe])}r(p,ae,(Ue,Pe)=>{if(Ue)return F(new Error(Ue));Ee&&(h["serve-request"]=(It,Mt)=>{Ee(Mt.args),a(It,{})}),L(Pe)})}),cancel:()=>new Promise(_=>{if(A)return _();r(p,{command:"cancel",key:n},()=>{_()})}),dispose:()=>new Promise(_=>{if(A)return _();A=!0,r(p,{command:"dispose",key:n},()=>{_(),j(),p.unref()})})};p.ref(),U(null,z)})}}var vt=(e,n,r,a,p,y,h,E,u)=>K(null,null,function*(){let R=[],U=[],C={},B={},D=[],N=0,V=0,T=[],G=!1;E=[...E];for(let g of E){let f={};if(typeof g!="object")throw new Error(`Plugin at index ${V} must be an object`);const s=i(g,f,"name",S);if(typeof s!="string"||s==="")throw new Error(`Plugin at index ${V} is missing a name`);try{let o=i(g,f,"setup",Ye);if(typeof o!="function")throw new Error("Plugin is missing a setup function");q(g,f,`on plugin ${O(s)}`);let d={name:s,onStart:!1,onEnd:!1,onResolve:[],onLoad:[]};V++;let x=o({initialOptions:h,resolve:(c,m={})=>{if(!G)throw new Error('Cannot call "resolve" before plugin setup has completed');if(typeof c!="string")throw new Error("The path to resolve must be a string");let t=Object.create(null),l=i(m,t,"pluginName",S),w=i(m,t,"importer",S),v=i(m,t,"namespace",S),$=i(m,t,"resolveDir",S),A=i(m,t,"kind",S),z=i(m,t,"pluginData",we),_=i(m,t,"with",ie);return q(m,t,"in resolve() call"),new Promise((L,F)=>{const M={command:"resolve",path:c,key:e,pluginName:s};if(l!=null&&(M.pluginName=l),w!=null&&(M.importer=w),v!=null&&(M.namespace=v),$!=null&&(M.resolveDir=$),A!=null)M.kind=A;else throw new Error('Must specify "kind" when calling "resolve"');z!=null&&(M.pluginData=u.store(z)),_!=null&&(M.with=bt(_,"with")),n(a,M,(re,Y)=>{re!==null?F(new Error(re)):L({errors:Te(Y.errors,u),warnings:Te(Y.warnings,u),path:Y.path,external:Y.external,sideEffects:Y.sideEffects,namespace:Y.namespace,suffix:Y.suffix,pluginData:u.load(Y.pluginData)})})})},onStart(c){let m='This error came from the "onStart" callback registered here:',t=Me(new Error(m),p,"onStart");R.push({name:s,callback:c,note:t}),d.onStart=!0},onEnd(c){let m='This error came from the "onEnd" callback registered here:',t=Me(new Error(m),p,"onEnd");U.push({name:s,callback:c,note:t}),d.onEnd=!0},onResolve(c,m){let t='This error came from the "onResolve" callback registered here:',l=Me(new Error(t),p,"onResolve"),w={},v=i(c,w,"filter",me),$=i(c,w,"namespace",S);if(q(c,w,`in onResolve() call for plugin ${O(s)}`),v==null)throw new Error("onResolve() call is missing a filter");let A=N++;C[A]={name:s,callback:m,note:l},d.onResolve.push({id:A,filter:Ne(v),namespace:$||""})},onLoad(c,m){let t='This error came from the "onLoad" callback registered here:',l=Me(new Error(t),p,"onLoad"),w={},v=i(c,w,"filter",me),$=i(c,w,"namespace",S);if(q(c,w,`in onLoad() call for plugin ${O(s)}`),v==null)throw new Error("onLoad() call is missing a filter");let A=N++;B[A]={name:s,callback:m,note:l},d.onLoad.push({id:A,filter:Ne(v),namespace:$||""})},onDispose(c){D.push(c)},esbuild:p.esbuild});x&&(yield x),T.push(d)}catch(o){return{ok:!1,error:o,pluginName:s}}}y["on-start"]=(g,f)=>K(null,null,function*(){u.clear();let s={errors:[],warnings:[]};yield Promise.all(R.map(o=>K(null,[o],function*({name:d,callback:b,note:x}){try{let c=yield b();if(c!=null){if(typeof c!="object")throw new Error(`Expected onStart() callback in plugin ${O(d)} to return an object`);let m={},t=i(c,m,"errors",ve),l=i(c,m,"warnings",ve);q(c,m,`from onStart() callback in plugin ${O(d)}`),t!=null&&s.errors.push(...be(t,"errors",u,d,void 0)),l!=null&&s.warnings.push(...be(l,"warnings",u,d,void 0))}}catch(c){s.errors.push(je(c,p,u,x&&x(),d))}}))),r(g,s)}),y["on-resolve"]=(g,f)=>K(null,null,function*(){let s={},o="",d,b;for(let x of f.ids)try{({name:o,callback:d,note:b}=C[x]);let c=yield d({path:f.path,importer:f.importer,namespace:f.namespace,resolveDir:f.resolveDir,kind:f.kind,pluginData:u.load(f.pluginData),with:f.with});if(c!=null){if(typeof c!="object")throw new Error(`Expected onResolve() callback in plugin ${O(o)} to return an object`);let m={},t=i(c,m,"pluginName",S),l=i(c,m,"path",S),w=i(c,m,"namespace",S),v=i(c,m,"suffix",S),$=i(c,m,"external",I),A=i(c,m,"sideEffects",I),z=i(c,m,"pluginData",we),_=i(c,m,"errors",ve),L=i(c,m,"warnings",ve),F=i(c,m,"watchFiles",te),M=i(c,m,"watchDirs",te);q(c,m,`from onResolve() callback in plugin ${O(o)}`),s.id=x,t!=null&&(s.pluginName=t),l!=null&&(s.path=l),w!=null&&(s.namespace=w),v!=null&&(s.suffix=v),$!=null&&(s.external=$),A!=null&&(s.sideEffects=A),z!=null&&(s.pluginData=u.store(z)),_!=null&&(s.errors=be(_,"errors",u,o,void 0)),L!=null&&(s.warnings=be(L,"warnings",u,o,void 0)),F!=null&&(s.watchFiles=Fe(F,"watchFiles")),M!=null&&(s.watchDirs=Fe(M,"watchDirs"));break}}catch(c){s={id:x,errors:[je(c,p,u,b&&b(),o)]};break}r(g,s)}),y["on-load"]=(g,f)=>K(null,null,function*(){let s={},o="",d,b;for(let x of f.ids)try{({name:o,callback:d,note:b}=B[x]);let c=yield d({path:f.path,namespace:f.namespace,suffix:f.suffix,pluginData:u.load(f.pluginData),with:f.with});if(c!=null){if(typeof c!="object")throw new Error(`Expected onLoad() callback in plugin ${O(o)} to return an object`);let m={},t=i(c,m,"pluginName",S),l=i(c,m,"contents",Ze),w=i(c,m,"resolveDir",S),v=i(c,m,"pluginData",we),$=i(c,m,"loader",S),A=i(c,m,"errors",ve),z=i(c,m,"warnings",ve),_=i(c,m,"watchFiles",te),L=i(c,m,"watchDirs",te);q(c,m,`from onLoad() callback in plugin ${O(o)}`),s.id=x,t!=null&&(s.pluginName=t),l instanceof Uint8Array?s.contents=l:l!=null&&(s.contents=se(l)),w!=null&&(s.resolveDir=w),v!=null&&(s.pluginData=u.store(v)),$!=null&&(s.loader=$),A!=null&&(s.errors=be(A,"errors",u,o,void 0)),z!=null&&(s.warnings=be(z,"warnings",u,o,void 0)),_!=null&&(s.watchFiles=Fe(_,"watchFiles")),L!=null&&(s.watchDirs=Fe(L,"watchDirs"));break}}catch(c){s={id:x,errors:[je(c,p,u,b&&b(),o)]};break}r(g,s)});let j=(g,f)=>f([],[]);U.length>0&&(j=(g,f)=>{K(null,null,function*(){const s=[],o=[];for(const{name:d,callback:b,note:x}of U){let c,m;try{const t=yield b(g);if(t!=null){if(typeof t!="object")throw new Error(`Expected onEnd() callback in plugin ${O(d)} to return an object`);let l={},w=i(t,l,"errors",ve),v=i(t,l,"warnings",ve);q(t,l,`from onEnd() callback in plugin ${O(d)}`),w!=null&&(c=be(w,"errors",u,d,void 0)),v!=null&&(m=be(v,"warnings",u,d,void 0))}}catch(t){c=[je(t,p,u,x&&x(),d)]}if(c){s.push(...c);try{g.errors.push(...c)}catch{}}if(m){o.push(...m);try{g.warnings.push(...m)}catch{}}}f(s,o)})});let k=()=>{for(const g of D)setTimeout(()=>g(),0)};return G=!0,{ok:!0,requestPlugins:T,runOnEndCallbacks:j,scheduleOnDisposeCallbacks:k}});function tt(){const e=new Map;let n=0;return{clear(){e.clear()},load(r){return e.get(r)},store(r){if(r===void 0)return-1;const a=n++;return e.set(a,r),a}}}function Me(e,n,r){let a,p=!1;return()=>{if(p)return a;p=!0;try{let y=(e.stack+"").split(`
`);y.splice(1,1);let h=nt(n,y,r);if(h)return a={text:e.message,location:h},a}catch{}}}function je(e,n,r,a,p){let y="Internal error",h=null;try{y=(e&&e.message||e)+""}catch{}try{h=nt(n,(e.stack+"").split(`
`),"")}catch{}return{id:"",pluginName:p,text:y,location:h,notes:a?[a]:[],detail:r?r.store(e):-1}}function nt(e,n,r){let a="    at ";if(e.readFileSync&&!n[0].startsWith(a)&&n[1].startsWith(a))for(let p=1;p<n.length;p++){let y=n[p];if(y.startsWith(a))for(y=y.slice(a.length);;){let h=/^(?:new |async )?\S+ \((.*)\)$/.exec(y);if(h){y=h[1];continue}if(h=/^eval at \S+ \((.*)\)(?:, \S+:\d+:\d+)?$/.exec(y),h){y=h[1];continue}if(h=/^(\S+):(\d+):(\d+)$/.exec(y),h){let E;try{E=e.readFileSync(h[1],"utf8")}catch{break}let u=E.split(/\r\n|\r|\n|\u2028|\u2029/)[+h[2]-1]||"",R=+h[3]-1,U=u.slice(R,R+r.length)===r?r.length:0;return{file:h[1],namespace:"file",line:+h[2],column:se(u.slice(0,R)).length,length:se(u.slice(R,R+U)).length,lineText:u+`
`+n.slice(1).join(`
`),suggestion:""}}break}}return null}function Ae(e,n,r){let a=5;e+=n.length<1?"":` with ${n.length} error${n.length<2?"":"s"}:`+n.slice(0,a+1).map((y,h)=>{if(h===a)return`
...`;if(!y.location)return`
error: ${y.text}`;let{file:E,line:u,column:R}=y.location,U=y.pluginName?`[plugin: ${y.pluginName}] `:"";return`
${E}:${u}:${R}: ERROR: ${U}${y.text}`}).join("");let p=new Error(e);for(const[y,h]of[["errors",n],["warnings",r]])Object.defineProperty(p,y,{configurable:!0,enumerable:!0,get:()=>h,set:E=>Object.defineProperty(p,y,{configurable:!0,enumerable:!0,value:E})});return p}function Te(e,n){for(const r of e)r.detail=n.load(r.detail);return e}function rt(e,n,r){if(e==null)return null;let a={},p=i(e,a,"file",S),y=i(e,a,"namespace",S),h=i(e,a,"line",ke),E=i(e,a,"column",ke),u=i(e,a,"length",ke),R=i(e,a,"lineText",S),U=i(e,a,"suggestion",S);if(q(e,a,n),R){const C=R.slice(0,(E&&E>0?E:0)+(u&&u>0?u:0)+(r&&r>0?r:80));!/[\x7F-\uFFFF]/.test(C)&&!/\n/.test(R)&&(R=C)}return{file:p||"",namespace:y||"",line:h||0,column:E||0,length:u||0,lineText:R||"",suggestion:U||""}}function be(e,n,r,a,p){let y=[],h=0;for(const E of e){let u={},R=i(E,u,"id",S),U=i(E,u,"pluginName",S),C=i(E,u,"text",S),B=i(E,u,"location",He),D=i(E,u,"notes",ve),N=i(E,u,"detail",we),V=`in element ${h} of "${n}"`;q(E,u,V);let T=[];if(D)for(const G of D){let j={},k=i(G,j,"text",S),g=i(G,j,"location",He);q(G,j,V),T.push({text:k||"",location:rt(g,V,p)})}y.push({id:R||"",pluginName:U||a,text:C||"",location:rt(B,V,p),notes:T,detail:r?r.store(N):-1}),h++}return y}function Fe(e,n){const r=[];for(const a of e){if(typeof a!="string")throw new Error(`${O(n)} must be an array of strings`);r.push(a)}return r}function bt(e,n){const r=Object.create(null);for(const a in e){const p=e[a];if(typeof p!="string")throw new Error(`key ${O(a)} in object ${O(n)} must be a string`);r[a]=p}return r}function xt({path:e,contents:n,hash:r}){let a=null;return{path:e,contents:n,hash:r,get text(){const p=this.contents;return(a===null||p!==n)&&(n=p,a=ye(p)),a}}}function Ne(e){let n=e.source;return e.flags&&(n=`(?${e.flags})${n}`),n}var _t="0.25.9",Et=e=>Re().build(e),kt=e=>Re().context(e),jt=(e,n)=>Re().transform(e,n),St=(e,n)=>Re().formatMessages(e,n),$t=(e,n)=>Re().analyzeMetafile(e,n),Tt=()=>{throw new Error('The "buildSync" API only works in node')},Pt=()=>{throw new Error('The "transformSync" API only works in node')},Ot=()=>{throw new Error('The "formatMessagesSync" API only works in node')},Ct=()=>{throw new Error('The "analyzeMetafileSync" API only works in node')},Dt=()=>(Ve&&Ve(),Promise.resolve()),Se,Ve,Le,Re=()=>{if(Le)return Le;throw Se?new Error('You need to wait for the promise returned from "initialize" to be resolved before calling this'):new Error('You need to call "initialize" before calling this')},At=e=>{e=mt(e||{});let n=e.wasmURL,r=e.wasmModule,a=e.worker!==!1;if(!n&&!r)throw new Error('Must provide either the "wasmURL" option or the "wasmModule" option');if(Se)throw new Error('Cannot call "initialize" more than once');return Se=Rt(n||"",r,a),Se.catch(()=>{Se=void 0}),Se},Rt=(e,n,r)=>K(null,null,function*(){let a,p;const y=new Promise(C=>p=C);if(r){let C=new Blob([`onmessage=((postMessage) => {
      // Copyright 2018 The Go Authors. All rights reserved.
      // Use of this source code is governed by a BSD-style
      // license that can be found in the LICENSE file.
      var __async = (__this, __arguments, generator) => {
        return new Promise((resolve, reject) => {
          var fulfilled = (value) => {
            try {
              step(generator.next(value));
            } catch (e) {
              reject(e);
            }
          };
          var rejected = (value) => {
            try {
              step(generator.throw(value));
            } catch (e) {
              reject(e);
            }
          };
          var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
          step((generator = generator.apply(__this, __arguments)).next());
        });
      };
      let onmessage;
      let globalThis = {};
      for (let o = self; o; o = Object.getPrototypeOf(o))
        for (let k of Object.getOwnPropertyNames(o))
          if (!(k in globalThis))
            Object.defineProperty(globalThis, k, { get: () => self[k] });
      "use strict";
      (() => {
        const enosys = () => {
          const err = new Error("not implemented");
          err.code = "ENOSYS";
          return err;
        };
        if (!globalThis.fs) {
          let outputBuf = "";
          globalThis.fs = {
            constants: { O_WRONLY: -1, O_RDWR: -1, O_CREAT: -1, O_TRUNC: -1, O_APPEND: -1, O_EXCL: -1 },
            // unused
            writeSync(fd, buf) {
              outputBuf += decoder.decode(buf);
              const nl = outputBuf.lastIndexOf("\\n");
              if (nl != -1) {
                console.log(outputBuf.substring(0, nl));
                outputBuf = outputBuf.substring(nl + 1);
              }
              return buf.length;
            },
            write(fd, buf, offset, length, position, callback) {
              if (offset !== 0 || length !== buf.length || position !== null) {
                callback(enosys());
                return;
              }
              const n = this.writeSync(fd, buf);
              callback(null, n);
            },
            chmod(path, mode, callback) {
              callback(enosys());
            },
            chown(path, uid, gid, callback) {
              callback(enosys());
            },
            close(fd, callback) {
              callback(enosys());
            },
            fchmod(fd, mode, callback) {
              callback(enosys());
            },
            fchown(fd, uid, gid, callback) {
              callback(enosys());
            },
            fstat(fd, callback) {
              callback(enosys());
            },
            fsync(fd, callback) {
              callback(null);
            },
            ftruncate(fd, length, callback) {
              callback(enosys());
            },
            lchown(path, uid, gid, callback) {
              callback(enosys());
            },
            link(path, link, callback) {
              callback(enosys());
            },
            lstat(path, callback) {
              callback(enosys());
            },
            mkdir(path, perm, callback) {
              callback(enosys());
            },
            open(path, flags, mode, callback) {
              callback(enosys());
            },
            read(fd, buffer, offset, length, position, callback) {
              callback(enosys());
            },
            readdir(path, callback) {
              callback(enosys());
            },
            readlink(path, callback) {
              callback(enosys());
            },
            rename(from, to, callback) {
              callback(enosys());
            },
            rmdir(path, callback) {
              callback(enosys());
            },
            stat(path, callback) {
              callback(enosys());
            },
            symlink(path, link, callback) {
              callback(enosys());
            },
            truncate(path, length, callback) {
              callback(enosys());
            },
            unlink(path, callback) {
              callback(enosys());
            },
            utimes(path, atime, mtime, callback) {
              callback(enosys());
            }
          };
        }
        if (!globalThis.process) {
          globalThis.process = {
            getuid() {
              return -1;
            },
            getgid() {
              return -1;
            },
            geteuid() {
              return -1;
            },
            getegid() {
              return -1;
            },
            getgroups() {
              throw enosys();
            },
            pid: -1,
            ppid: -1,
            umask() {
              throw enosys();
            },
            cwd() {
              throw enosys();
            },
            chdir() {
              throw enosys();
            }
          };
        }
        if (!globalThis.crypto) {
          throw new Error("globalThis.crypto is not available, polyfill required (crypto.getRandomValues only)");
        }
        if (!globalThis.performance) {
          throw new Error("globalThis.performance is not available, polyfill required (performance.now only)");
        }
        if (!globalThis.TextEncoder) {
          throw new Error("globalThis.TextEncoder is not available, polyfill required");
        }
        if (!globalThis.TextDecoder) {
          throw new Error("globalThis.TextDecoder is not available, polyfill required");
        }
        const encoder = new TextEncoder("utf-8");
        const decoder = new TextDecoder("utf-8");
        globalThis.Go = class {
          constructor() {
            this.argv = ["js"];
            this.env = {};
            this.exit = (code) => {
              if (code !== 0) {
                console.warn("exit code:", code);
              }
            };
            this._exitPromise = new Promise((resolve) => {
              this._resolveExitPromise = resolve;
            });
            this._pendingEvent = null;
            this._scheduledTimeouts = /* @__PURE__ */ new Map();
            this._nextCallbackTimeoutID = 1;
            const setInt64 = (addr, v) => {
              this.mem.setUint32(addr + 0, v, true);
              this.mem.setUint32(addr + 4, Math.floor(v / 4294967296), true);
            };
            const setInt32 = (addr, v) => {
              this.mem.setUint32(addr + 0, v, true);
            };
            const getInt64 = (addr) => {
              const low = this.mem.getUint32(addr + 0, true);
              const high = this.mem.getInt32(addr + 4, true);
              return low + high * 4294967296;
            };
            const loadValue = (addr) => {
              const f = this.mem.getFloat64(addr, true);
              if (f === 0) {
                return void 0;
              }
              if (!isNaN(f)) {
                return f;
              }
              const id = this.mem.getUint32(addr, true);
              return this._values[id];
            };
            const storeValue = (addr, v) => {
              const nanHead = 2146959360;
              if (typeof v === "number" && v !== 0) {
                if (isNaN(v)) {
                  this.mem.setUint32(addr + 4, nanHead, true);
                  this.mem.setUint32(addr, 0, true);
                  return;
                }
                this.mem.setFloat64(addr, v, true);
                return;
              }
              if (v === void 0) {
                this.mem.setFloat64(addr, 0, true);
                return;
              }
              let id = this._ids.get(v);
              if (id === void 0) {
                id = this._idPool.pop();
                if (id === void 0) {
                  id = this._values.length;
                }
                this._values[id] = v;
                this._goRefCounts[id] = 0;
                this._ids.set(v, id);
              }
              this._goRefCounts[id]++;
              let typeFlag = 0;
              switch (typeof v) {
                case "object":
                  if (v !== null) {
                    typeFlag = 1;
                  }
                  break;
                case "string":
                  typeFlag = 2;
                  break;
                case "symbol":
                  typeFlag = 3;
                  break;
                case "function":
                  typeFlag = 4;
                  break;
              }
              this.mem.setUint32(addr + 4, nanHead | typeFlag, true);
              this.mem.setUint32(addr, id, true);
            };
            const loadSlice = (addr) => {
              const array = getInt64(addr + 0);
              const len = getInt64(addr + 8);
              return new Uint8Array(this._inst.exports.mem.buffer, array, len);
            };
            const loadSliceOfValues = (addr) => {
              const array = getInt64(addr + 0);
              const len = getInt64(addr + 8);
              const a = new Array(len);
              for (let i = 0; i < len; i++) {
                a[i] = loadValue(array + i * 8);
              }
              return a;
            };
            const loadString = (addr) => {
              const saddr = getInt64(addr + 0);
              const len = getInt64(addr + 8);
              return decoder.decode(new DataView(this._inst.exports.mem.buffer, saddr, len));
            };
            const timeOrigin = Date.now() - performance.now();
            this.importObject = {
              _gotest: {
                add: (a, b) => a + b
              },
              gojs: {
                // Go's SP does not change as long as no Go code is running. Some operations (e.g. calls, getters and setters)
                // may synchronously trigger a Go event handler. This makes Go code get executed in the middle of the imported
                // function. A goroutine can switch to a new stack if the current stack is too small (see morestack function).
                // This changes the SP, thus we have to update the SP used by the imported function.
                // func wasmExit(code int32)
                "runtime.wasmExit": (sp) => {
                  sp >>>= 0;
                  const code = this.mem.getInt32(sp + 8, true);
                  this.exited = true;
                  delete this._inst;
                  delete this._values;
                  delete this._goRefCounts;
                  delete this._ids;
                  delete this._idPool;
                  this.exit(code);
                },
                // func wasmWrite(fd uintptr, p unsafe.Pointer, n int32)
                "runtime.wasmWrite": (sp) => {
                  sp >>>= 0;
                  const fd = getInt64(sp + 8);
                  const p = getInt64(sp + 16);
                  const n = this.mem.getInt32(sp + 24, true);
                  globalThis.fs.writeSync(fd, new Uint8Array(this._inst.exports.mem.buffer, p, n));
                },
                // func resetMemoryDataView()
                "runtime.resetMemoryDataView": (sp) => {
                  sp >>>= 0;
                  this.mem = new DataView(this._inst.exports.mem.buffer);
                },
                // func nanotime1() int64
                "runtime.nanotime1": (sp) => {
                  sp >>>= 0;
                  setInt64(sp + 8, (timeOrigin + performance.now()) * 1e6);
                },
                // func walltime() (sec int64, nsec int32)
                "runtime.walltime": (sp) => {
                  sp >>>= 0;
                  const msec = (/* @__PURE__ */ new Date()).getTime();
                  setInt64(sp + 8, msec / 1e3);
                  this.mem.setInt32(sp + 16, msec % 1e3 * 1e6, true);
                },
                // func scheduleTimeoutEvent(delay int64) int32
                "runtime.scheduleTimeoutEvent": (sp) => {
                  sp >>>= 0;
                  const id = this._nextCallbackTimeoutID;
                  this._nextCallbackTimeoutID++;
                  this._scheduledTimeouts.set(id, setTimeout(
                    () => {
                      this._resume();
                      while (this._scheduledTimeouts.has(id)) {
                        console.warn("scheduleTimeoutEvent: missed timeout event");
                        this._resume();
                      }
                    },
                    getInt64(sp + 8)
                  ));
                  this.mem.setInt32(sp + 16, id, true);
                },
                // func clearTimeoutEvent(id int32)
                "runtime.clearTimeoutEvent": (sp) => {
                  sp >>>= 0;
                  const id = this.mem.getInt32(sp + 8, true);
                  clearTimeout(this._scheduledTimeouts.get(id));
                  this._scheduledTimeouts.delete(id);
                },
                // func getRandomData(r []byte)
                "runtime.getRandomData": (sp) => {
                  sp >>>= 0;
                  crypto.getRandomValues(loadSlice(sp + 8));
                },
                // func finalizeRef(v ref)
                "syscall/js.finalizeRef": (sp) => {
                  sp >>>= 0;
                  const id = this.mem.getUint32(sp + 8, true);
                  this._goRefCounts[id]--;
                  if (this._goRefCounts[id] === 0) {
                    const v = this._values[id];
                    this._values[id] = null;
                    this._ids.delete(v);
                    this._idPool.push(id);
                  }
                },
                // func stringVal(value string) ref
                "syscall/js.stringVal": (sp) => {
                  sp >>>= 0;
                  storeValue(sp + 24, loadString(sp + 8));
                },
                // func valueGet(v ref, p string) ref
                "syscall/js.valueGet": (sp) => {
                  sp >>>= 0;
                  const result = Reflect.get(loadValue(sp + 8), loadString(sp + 16));
                  sp = this._inst.exports.getsp() >>> 0;
                  storeValue(sp + 32, result);
                },
                // func valueSet(v ref, p string, x ref)
                "syscall/js.valueSet": (sp) => {
                  sp >>>= 0;
                  Reflect.set(loadValue(sp + 8), loadString(sp + 16), loadValue(sp + 32));
                },
                // func valueDelete(v ref, p string)
                "syscall/js.valueDelete": (sp) => {
                  sp >>>= 0;
                  Reflect.deleteProperty(loadValue(sp + 8), loadString(sp + 16));
                },
                // func valueIndex(v ref, i int) ref
                "syscall/js.valueIndex": (sp) => {
                  sp >>>= 0;
                  storeValue(sp + 24, Reflect.get(loadValue(sp + 8), getInt64(sp + 16)));
                },
                // valueSetIndex(v ref, i int, x ref)
                "syscall/js.valueSetIndex": (sp) => {
                  sp >>>= 0;
                  Reflect.set(loadValue(sp + 8), getInt64(sp + 16), loadValue(sp + 24));
                },
                // func valueCall(v ref, m string, args []ref) (ref, bool)
                "syscall/js.valueCall": (sp) => {
                  sp >>>= 0;
                  try {
                    const v = loadValue(sp + 8);
                    const m = Reflect.get(v, loadString(sp + 16));
                    const args = loadSliceOfValues(sp + 32);
                    const result = Reflect.apply(m, v, args);
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 56, result);
                    this.mem.setUint8(sp + 64, 1);
                  } catch (err) {
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 56, err);
                    this.mem.setUint8(sp + 64, 0);
                  }
                },
                // func valueInvoke(v ref, args []ref) (ref, bool)
                "syscall/js.valueInvoke": (sp) => {
                  sp >>>= 0;
                  try {
                    const v = loadValue(sp + 8);
                    const args = loadSliceOfValues(sp + 16);
                    const result = Reflect.apply(v, void 0, args);
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 40, result);
                    this.mem.setUint8(sp + 48, 1);
                  } catch (err) {
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 40, err);
                    this.mem.setUint8(sp + 48, 0);
                  }
                },
                // func valueNew(v ref, args []ref) (ref, bool)
                "syscall/js.valueNew": (sp) => {
                  sp >>>= 0;
                  try {
                    const v = loadValue(sp + 8);
                    const args = loadSliceOfValues(sp + 16);
                    const result = Reflect.construct(v, args);
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 40, result);
                    this.mem.setUint8(sp + 48, 1);
                  } catch (err) {
                    sp = this._inst.exports.getsp() >>> 0;
                    storeValue(sp + 40, err);
                    this.mem.setUint8(sp + 48, 0);
                  }
                },
                // func valueLength(v ref) int
                "syscall/js.valueLength": (sp) => {
                  sp >>>= 0;
                  setInt64(sp + 16, parseInt(loadValue(sp + 8).length));
                },
                // valuePrepareString(v ref) (ref, int)
                "syscall/js.valuePrepareString": (sp) => {
                  sp >>>= 0;
                  const str = encoder.encode(String(loadValue(sp + 8)));
                  storeValue(sp + 16, str);
                  setInt64(sp + 24, str.length);
                },
                // valueLoadString(v ref, b []byte)
                "syscall/js.valueLoadString": (sp) => {
                  sp >>>= 0;
                  const str = loadValue(sp + 8);
                  loadSlice(sp + 16).set(str);
                },
                // func valueInstanceOf(v ref, t ref) bool
                "syscall/js.valueInstanceOf": (sp) => {
                  sp >>>= 0;
                  this.mem.setUint8(sp + 24, loadValue(sp + 8) instanceof loadValue(sp + 16) ? 1 : 0);
                },
                // func copyBytesToGo(dst []byte, src ref) (int, bool)
                "syscall/js.copyBytesToGo": (sp) => {
                  sp >>>= 0;
                  const dst = loadSlice(sp + 8);
                  const src = loadValue(sp + 32);
                  if (!(src instanceof Uint8Array || src instanceof Uint8ClampedArray)) {
                    this.mem.setUint8(sp + 48, 0);
                    return;
                  }
                  const toCopy = src.subarray(0, dst.length);
                  dst.set(toCopy);
                  setInt64(sp + 40, toCopy.length);
                  this.mem.setUint8(sp + 48, 1);
                },
                // func copyBytesToJS(dst ref, src []byte) (int, bool)
                "syscall/js.copyBytesToJS": (sp) => {
                  sp >>>= 0;
                  const dst = loadValue(sp + 8);
                  const src = loadSlice(sp + 16);
                  if (!(dst instanceof Uint8Array || dst instanceof Uint8ClampedArray)) {
                    this.mem.setUint8(sp + 48, 0);
                    return;
                  }
                  const toCopy = src.subarray(0, dst.length);
                  dst.set(toCopy);
                  setInt64(sp + 40, toCopy.length);
                  this.mem.setUint8(sp + 48, 1);
                },
                "debug": (value) => {
                  console.log(value);
                }
              }
            };
          }
          run(instance) {
            return __async(this, null, function* () {
              if (!(instance instanceof WebAssembly.Instance)) {
                throw new Error("Go.run: WebAssembly.Instance expected");
              }
              this._inst = instance;
              this.mem = new DataView(this._inst.exports.mem.buffer);
              this._values = [
                // JS values that Go currently has references to, indexed by reference id
                NaN,
                0,
                null,
                true,
                false,
                globalThis,
                this
              ];
              this._goRefCounts = new Array(this._values.length).fill(Infinity);
              this._ids = /* @__PURE__ */ new Map([
                // mapping from JS values to reference ids
                [0, 1],
                [null, 2],
                [true, 3],
                [false, 4],
                [globalThis, 5],
                [this, 6]
              ]);
              this._idPool = [];
              this.exited = false;
              let offset = 4096;
              const strPtr = (str) => {
                const ptr = offset;
                const bytes = encoder.encode(str + "\\0");
                new Uint8Array(this.mem.buffer, offset, bytes.length).set(bytes);
                offset += bytes.length;
                if (offset % 8 !== 0) {
                  offset += 8 - offset % 8;
                }
                return ptr;
              };
              const argc = this.argv.length;
              const argvPtrs = [];
              this.argv.forEach((arg) => {
                argvPtrs.push(strPtr(arg));
              });
              argvPtrs.push(0);
              const keys = Object.keys(this.env).sort();
              keys.forEach((key) => {
                argvPtrs.push(strPtr(\`\${key}=\${this.env[key]}\`));
              });
              argvPtrs.push(0);
              const argv = offset;
              argvPtrs.forEach((ptr) => {
                this.mem.setUint32(offset, ptr, true);
                this.mem.setUint32(offset + 4, 0, true);
                offset += 8;
              });
              const wasmMinDataAddr = 4096 + 8192;
              if (offset >= wasmMinDataAddr) {
                throw new Error("total length of command line and environment variables exceeds limit");
              }
              this._inst.exports.run(argc, argv);
              if (this.exited) {
                this._resolveExitPromise();
              }
              yield this._exitPromise;
            });
          }
          _resume() {
            if (this.exited) {
              throw new Error("Go program has already exited");
            }
            this._inst.exports.resume();
            if (this.exited) {
              this._resolveExitPromise();
            }
          }
          _makeFuncWrapper(id) {
            const go = this;
            return function() {
              const event = { id, this: this, args: arguments };
              go._pendingEvent = event;
              go._resume();
              return event.result;
            };
          }
        };
      })();
      onmessage = ({ data: wasm }) => {
        let decoder = new TextDecoder();
        let fs = globalThis.fs;
        let stderr = "";
        fs.writeSync = (fd, buffer) => {
          if (fd === 1) {
            postMessage(buffer);
          } else if (fd === 2) {
            stderr += decoder.decode(buffer);
            let parts = stderr.split("\\n");
            if (parts.length > 1) console.log(parts.slice(0, -1).join("\\n"));
            stderr = parts[parts.length - 1];
          } else {
            throw new Error("Bad write");
          }
          return buffer.length;
        };
        let stdin = [];
        let resumeStdin;
        let stdinPos = 0;
        onmessage = ({ data }) => {
          if (data.length > 0) {
            stdin.push(data);
            if (resumeStdin) resumeStdin();
          }
          return go;
        };
        fs.read = (fd, buffer, offset, length, position, callback) => {
          if (fd !== 0 || offset !== 0 || length !== buffer.length || position !== null) {
            throw new Error("Bad read");
          }
          if (stdin.length === 0) {
            resumeStdin = () => fs.read(fd, buffer, offset, length, position, callback);
            return;
          }
          let first = stdin[0];
          let count = Math.max(0, Math.min(length, first.length - stdinPos));
          buffer.set(first.subarray(stdinPos, stdinPos + count), offset);
          stdinPos += count;
          if (stdinPos === first.length) {
            stdin.shift();
            stdinPos = 0;
          }
          callback(null, count);
        };
        let go = new globalThis.Go();
        go.argv = ["", \`--service=\${"0.25.9"}\`];
        tryToInstantiateModule(wasm, go).then(
          (instance) => {
            postMessage(null);
            go.run(instance);
          },
          (error) => {
            postMessage(error);
          }
        );
        return go;
      };
      function tryToInstantiateModule(wasm, go) {
        return __async(this, null, function* () {
          if (wasm instanceof WebAssembly.Module) {
            return WebAssembly.instantiate(wasm, go.importObject);
          }
          const res = yield fetch(wasm);
          if (!res.ok) throw new Error(\`Failed to download \${JSON.stringify(wasm)}\`);
          if ("instantiateStreaming" in WebAssembly && /^application\\/wasm($|;)/i.test(res.headers.get("Content-Type") || "")) {
            const result2 = yield WebAssembly.instantiateStreaming(res, go.importObject);
            return result2.instance;
          }
          const bytes = yield res.arrayBuffer();
          const result = yield WebAssembly.instantiate(bytes, go.importObject);
          return result.instance;
        });
      }
      return (m) => onmessage(m);
    })(postMessage)`],{type:"text/javascript"});a=new Worker(URL.createObjectURL(C))}else{let C=(D=>{var N=(j,k,g)=>new Promise((f,s)=>{var o=x=>{try{b(g.next(x))}catch(c){s(c)}},d=x=>{try{b(g.throw(x))}catch(c){s(c)}},b=x=>x.done?f(x.value):Promise.resolve(x.value).then(o,d);b((g=g.apply(j,k)).next())});let V,T={};for(let j=self;j;j=Object.getPrototypeOf(j))for(let k of Object.getOwnPropertyNames(j))k in T||Object.defineProperty(T,k,{get:()=>self[k]});(()=>{const j=()=>{const f=new Error("not implemented");return f.code="ENOSYS",f};if(!T.fs){let f="";T.fs={constants:{O_WRONLY:-1,O_RDWR:-1,O_CREAT:-1,O_TRUNC:-1,O_APPEND:-1,O_EXCL:-1},writeSync(s,o){f+=g.decode(o);const d=f.lastIndexOf(`
`);return d!=-1&&(console.log(f.substring(0,d)),f=f.substring(d+1)),o.length},write(s,o,d,b,x,c){if(d!==0||b!==o.length||x!==null){c(j());return}const m=this.writeSync(s,o);c(null,m)},chmod(s,o,d){d(j())},chown(s,o,d,b){b(j())},close(s,o){o(j())},fchmod(s,o,d){d(j())},fchown(s,o,d,b){b(j())},fstat(s,o){o(j())},fsync(s,o){o(null)},ftruncate(s,o,d){d(j())},lchown(s,o,d,b){b(j())},link(s,o,d){d(j())},lstat(s,o){o(j())},mkdir(s,o,d){d(j())},open(s,o,d,b){b(j())},read(s,o,d,b,x,c){c(j())},readdir(s,o){o(j())},readlink(s,o){o(j())},rename(s,o,d){d(j())},rmdir(s,o){o(j())},stat(s,o){o(j())},symlink(s,o,d){d(j())},truncate(s,o,d){d(j())},unlink(s,o){o(j())},utimes(s,o,d,b){b(j())}}}if(T.process||(T.process={getuid(){return-1},getgid(){return-1},geteuid(){return-1},getegid(){return-1},getgroups(){throw j()},pid:-1,ppid:-1,umask(){throw j()},cwd(){throw j()},chdir(){throw j()}}),!T.crypto)throw new Error("globalThis.crypto is not available, polyfill required (crypto.getRandomValues only)");if(!T.performance)throw new Error("globalThis.performance is not available, polyfill required (performance.now only)");if(!T.TextEncoder)throw new Error("globalThis.TextEncoder is not available, polyfill required");if(!T.TextDecoder)throw new Error("globalThis.TextDecoder is not available, polyfill required");const k=new TextEncoder("utf-8"),g=new TextDecoder("utf-8");T.Go=class{constructor(){this.argv=["js"],this.env={},this.exit=t=>{t!==0&&console.warn("exit code:",t)},this._exitPromise=new Promise(t=>{this._resolveExitPromise=t}),this._pendingEvent=null,this._scheduledTimeouts=new Map,this._nextCallbackTimeoutID=1;const f=(t,l)=>{this.mem.setUint32(t+0,l,!0),this.mem.setUint32(t+4,Math.floor(l/4294967296),!0)},s=t=>{const l=this.mem.getUint32(t+0,!0),w=this.mem.getInt32(t+4,!0);return l+w*4294967296},o=t=>{const l=this.mem.getFloat64(t,!0);if(l===0)return;if(!isNaN(l))return l;const w=this.mem.getUint32(t,!0);return this._values[w]},d=(t,l)=>{if(typeof l=="number"&&l!==0){if(isNaN(l)){this.mem.setUint32(t+4,2146959360,!0),this.mem.setUint32(t,0,!0);return}this.mem.setFloat64(t,l,!0);return}if(l===void 0){this.mem.setFloat64(t,0,!0);return}let v=this._ids.get(l);v===void 0&&(v=this._idPool.pop(),v===void 0&&(v=this._values.length),this._values[v]=l,this._goRefCounts[v]=0,this._ids.set(l,v)),this._goRefCounts[v]++;let $=0;switch(typeof l){case"object":l!==null&&($=1);break;case"string":$=2;break;case"symbol":$=3;break;case"function":$=4;break}this.mem.setUint32(t+4,2146959360|$,!0),this.mem.setUint32(t,v,!0)},b=t=>{const l=s(t+0),w=s(t+8);return new Uint8Array(this._inst.exports.mem.buffer,l,w)},x=t=>{const l=s(t+0),w=s(t+8),v=new Array(w);for(let $=0;$<w;$++)v[$]=o(l+$*8);return v},c=t=>{const l=s(t+0),w=s(t+8);return g.decode(new DataView(this._inst.exports.mem.buffer,l,w))},m=Date.now()-performance.now();this.importObject={_gotest:{add:(t,l)=>t+l},gojs:{"runtime.wasmExit":t=>{t>>>=0;const l=this.mem.getInt32(t+8,!0);this.exited=!0,delete this._inst,delete this._values,delete this._goRefCounts,delete this._ids,delete this._idPool,this.exit(l)},"runtime.wasmWrite":t=>{t>>>=0;const l=s(t+8),w=s(t+16),v=this.mem.getInt32(t+24,!0);T.fs.writeSync(l,new Uint8Array(this._inst.exports.mem.buffer,w,v))},"runtime.resetMemoryDataView":t=>{this.mem=new DataView(this._inst.exports.mem.buffer)},"runtime.nanotime1":t=>{t>>>=0,f(t+8,(m+performance.now())*1e6)},"runtime.walltime":t=>{t>>>=0;const l=new Date().getTime();f(t+8,l/1e3),this.mem.setInt32(t+16,l%1e3*1e6,!0)},"runtime.scheduleTimeoutEvent":t=>{t>>>=0;const l=this._nextCallbackTimeoutID;this._nextCallbackTimeoutID++,this._scheduledTimeouts.set(l,setTimeout(()=>{for(this._resume();this._scheduledTimeouts.has(l);)console.warn("scheduleTimeoutEvent: missed timeout event"),this._resume()},s(t+8))),this.mem.setInt32(t+16,l,!0)},"runtime.clearTimeoutEvent":t=>{t>>>=0;const l=this.mem.getInt32(t+8,!0);clearTimeout(this._scheduledTimeouts.get(l)),this._scheduledTimeouts.delete(l)},"runtime.getRandomData":t=>{t>>>=0,crypto.getRandomValues(b(t+8))},"syscall/js.finalizeRef":t=>{t>>>=0;const l=this.mem.getUint32(t+8,!0);if(this._goRefCounts[l]--,this._goRefCounts[l]===0){const w=this._values[l];this._values[l]=null,this._ids.delete(w),this._idPool.push(l)}},"syscall/js.stringVal":t=>{t>>>=0,d(t+24,c(t+8))},"syscall/js.valueGet":t=>{t>>>=0;const l=Reflect.get(o(t+8),c(t+16));t=this._inst.exports.getsp()>>>0,d(t+32,l)},"syscall/js.valueSet":t=>{t>>>=0,Reflect.set(o(t+8),c(t+16),o(t+32))},"syscall/js.valueDelete":t=>{t>>>=0,Reflect.deleteProperty(o(t+8),c(t+16))},"syscall/js.valueIndex":t=>{t>>>=0,d(t+24,Reflect.get(o(t+8),s(t+16)))},"syscall/js.valueSetIndex":t=>{t>>>=0,Reflect.set(o(t+8),s(t+16),o(t+24))},"syscall/js.valueCall":t=>{t>>>=0;try{const l=o(t+8),w=Reflect.get(l,c(t+16)),v=x(t+32),$=Reflect.apply(w,l,v);t=this._inst.exports.getsp()>>>0,d(t+56,$),this.mem.setUint8(t+64,1)}catch(l){t=this._inst.exports.getsp()>>>0,d(t+56,l),this.mem.setUint8(t+64,0)}},"syscall/js.valueInvoke":t=>{t>>>=0;try{const l=o(t+8),w=x(t+16),v=Reflect.apply(l,void 0,w);t=this._inst.exports.getsp()>>>0,d(t+40,v),this.mem.setUint8(t+48,1)}catch(l){t=this._inst.exports.getsp()>>>0,d(t+40,l),this.mem.setUint8(t+48,0)}},"syscall/js.valueNew":t=>{t>>>=0;try{const l=o(t+8),w=x(t+16),v=Reflect.construct(l,w);t=this._inst.exports.getsp()>>>0,d(t+40,v),this.mem.setUint8(t+48,1)}catch(l){t=this._inst.exports.getsp()>>>0,d(t+40,l),this.mem.setUint8(t+48,0)}},"syscall/js.valueLength":t=>{t>>>=0,f(t+16,parseInt(o(t+8).length))},"syscall/js.valuePrepareString":t=>{t>>>=0;const l=k.encode(String(o(t+8)));d(t+16,l),f(t+24,l.length)},"syscall/js.valueLoadString":t=>{t>>>=0;const l=o(t+8);b(t+16).set(l)},"syscall/js.valueInstanceOf":t=>{t>>>=0,this.mem.setUint8(t+24,o(t+8)instanceof o(t+16)?1:0)},"syscall/js.copyBytesToGo":t=>{t>>>=0;const l=b(t+8),w=o(t+32);if(!(w instanceof Uint8Array||w instanceof Uint8ClampedArray)){this.mem.setUint8(t+48,0);return}const v=w.subarray(0,l.length);l.set(v),f(t+40,v.length),this.mem.setUint8(t+48,1)},"syscall/js.copyBytesToJS":t=>{t>>>=0;const l=o(t+8),w=b(t+16);if(!(l instanceof Uint8Array||l instanceof Uint8ClampedArray)){this.mem.setUint8(t+48,0);return}const v=w.subarray(0,l.length);l.set(v),f(t+40,v.length),this.mem.setUint8(t+48,1)},debug:t=>{console.log(t)}}}}run(f){return N(this,null,function*(){if(!(f instanceof WebAssembly.Instance))throw new Error("Go.run: WebAssembly.Instance expected");this._inst=f,this.mem=new DataView(this._inst.exports.mem.buffer),this._values=[NaN,0,null,!0,!1,T,this],this._goRefCounts=new Array(this._values.length).fill(1/0),this._ids=new Map([[0,1],[null,2],[!0,3],[!1,4],[T,5],[this,6]]),this._idPool=[],this.exited=!1;let s=4096;const o=t=>{const l=s,w=k.encode(t+"\0");return new Uint8Array(this.mem.buffer,s,w.length).set(w),s+=w.length,s%8!==0&&(s+=8-s%8),l},d=this.argv.length,b=[];this.argv.forEach(t=>{b.push(o(t))}),b.push(0),Object.keys(this.env).sort().forEach(t=>{b.push(o(`${t}=${this.env[t]}`))}),b.push(0);const c=s;if(b.forEach(t=>{this.mem.setUint32(s,t,!0),this.mem.setUint32(s+4,0,!0),s+=8}),s>=12288)throw new Error("total length of command line and environment variables exceeds limit");this._inst.exports.run(d,c),this.exited&&this._resolveExitPromise(),yield this._exitPromise})}_resume(){if(this.exited)throw new Error("Go program has already exited");this._inst.exports.resume(),this.exited&&this._resolveExitPromise()}_makeFuncWrapper(f){const s=this;return function(){const o={id:f,this:this,args:arguments};return s._pendingEvent=o,s._resume(),o.result}}}})(),V=({data:j})=>{let k=new TextDecoder,g=T.fs,f="";g.writeSync=(x,c)=>{if(x===1)D(c);else if(x===2){f+=k.decode(c);let m=f.split(`
`);m.length>1&&console.log(m.slice(0,-1).join(`
`)),f=m[m.length-1]}else throw new Error("Bad write");return c.length};let s=[],o,d=0;V=({data:x})=>(x.length>0&&(s.push(x),o&&o()),b),g.read=(x,c,m,t,l,w)=>{if(x!==0||m!==0||t!==c.length||l!==null)throw new Error("Bad read");if(s.length===0){o=()=>g.read(x,c,m,t,l,w);return}let v=s[0],$=Math.max(0,Math.min(t,v.length-d));c.set(v.subarray(d,d+$),m),d+=$,d===v.length&&(s.shift(),d=0),w(null,$)};let b=new T.Go;return b.argv=["","--service=0.25.9"],G(j,b).then(x=>{D(null),b.run(x)},x=>{D(x)}),b};function G(j,k){return N(this,null,function*(){if(j instanceof WebAssembly.Module)return WebAssembly.instantiate(j,k.importObject);const g=yield fetch(j);if(!g.ok)throw new Error(`Failed to download ${JSON.stringify(j)}`);if("instantiateStreaming"in WebAssembly&&/^application\/wasm($|;)/i.test(g.headers.get("Content-Type")||""))return(yield WebAssembly.instantiateStreaming(g,k.importObject)).instance;const f=yield g.arrayBuffer();return(yield WebAssembly.instantiate(f,k.importObject)).instance})}return j=>V(j)})(D=>a.onmessage({data:D})),B;a={onmessage:null,postMessage:D=>setTimeout(()=>{try{B=C({data:D})}catch(N){p(N)}}),terminate(){if(B)for(let D of B._scheduledTimeouts.values())clearTimeout(D)}}}let h,E;const u=new Promise((C,B)=>{h=C,E=B});a.onmessage=({data:C})=>{a.onmessage=({data:B})=>R(B),C?E(C):h()},a.postMessage(n||new URL(e,location.href).toString());let{readFromStdout:R,service:U}=yt({writeToStdin(C){a.postMessage(C)},isSync:!1,hasFS:!1,esbuild:fe});yield u,Ve=()=>{a.terminate(),Se=void 0,Ve=void 0,Le=void 0},Le={build:C=>new Promise((B,D)=>{y.then(D),U.buildOrContext({callName:"build",refs:null,options:C,isTTY:!1,defaultWD:"/",callback:(N,V)=>N?D(N):B(V)})}),context:C=>new Promise((B,D)=>{y.then(D),U.buildOrContext({callName:"context",refs:null,options:C,isTTY:!1,defaultWD:"/",callback:(N,V)=>N?D(N):B(V)})}),transform:(C,B)=>new Promise((D,N)=>{y.then(N),U.transform({callName:"transform",refs:null,input:C,options:B||{},isTTY:!1,fs:{readFile(V,T){T(new Error("Internal error"),null)},writeFile(V,T){T(null)}},callback:(V,T)=>V?N(V):D(T)})}),formatMessages:(C,B)=>new Promise((D,N)=>{y.then(N),U.formatMessages({callName:"formatMessages",refs:null,messages:C,options:B,callback:(V,T)=>V?N(V):D(T)})}),analyzeMetafile:(C,B)=>new Promise((D,N)=>{y.then(N),U.analyzeMetafile({callName:"analyzeMetafile",refs:null,metafile:typeof C=="string"?C:JSON.stringify(C),options:B,callback:(V,T)=>V?N(V):D(T)})})}}),Ut=fe})(J)})(ze)),ze.exports}var it=Gt();const Jt=""+new URL("esbuild-BxANhyB7.wasm",import.meta.url).href;function qt(J,Q,H,ce){const he=JSON.stringify("./"+Q),ue=H!=="default"?`import { ${H} as Demo } from ${he}`:`import Demo from ${he}`,ee=ce?ue+`
import `+JSON.stringify("./"+ce):ue;return{vue:`import { createApp } from 'vue'
${ee}

createApp(Demo).mount('#app')
`,react:`import { createRoot } from 'react-dom/client'
${ee}

createRoot(document.querySelector('#app')!).render(<Demo />)
`,angular:`import '@angular/compiler'
import { provideZonelessChangeDetection, reflectComponentType } from '@angular/core'
import { createApplication } from '@angular/platform-browser'
${ee}

if (!reflectComponentType(Demo)?.isStandalone) throw new Error('Angular 入口必须是 standalone 组件。')
const app = await createApplication({ providers: [provideZonelessChangeDetection()] })
app.bootstrap(Demo, '#app')
`}[J]}const Ge=new Map;function Yt(J,Q){const H=Nt("vue","vue",J,Q);if(!H)throw new Vt("编译 .vue 文件需要 import-map.json 中的 vue 指向受支持来源的固定版本。");return H}function Ht(J){if(J==="3.5.41")return at(()=>import("./index.browser-uafhoF7o.js").then(H=>H.d),[],import.meta.url);let Q=Ge.get(J);return Q||(Q=import(`https://cdn.jsdelivr.net/npm/@vue/compiler-sfc@${J}/dist/compiler-sfc.esm-browser.js`).catch(()=>{throw Ge.delete(J),new Error(`无法加载 Vue ${J} 的 SFC 编译器。`)}),Ge.set(J,Q)),Q}async function Qt(J){const Q=await at(()=>import("./core-DpVsmwUB.js").then(ce=>ce.c),__vite__mapDeps([0,1,2,3]),import.meta.url),H=J?Ft(await Ht(Yt(J.runtime,J.base))):void 0;return async(ce,he)=>{const ue=new Q.File(ce,he),ee=Q.useStore({compiler:H});ee.errors=[];const ge=[...await Q.compileFile(ee,ue),...ee.errors];return ge.length?{errors:ge.map(K=>{const fe=typeof K=="object"?K.loc?.start:void 0;return{text:String(K),location:{file:ce,line:fe?.line??0,column:fe?fe.column-1:0}}})}:{js:ue.compiled.js,css:ue.compiled.css}}}const lt={css:"css",html:"text",js:"js",jsx:"jsx",json:"json",ts:"ts",tsx:"tsx",svg:"dataurl"},Je="https://playground.invalid",Xt="playground:component-entry",Be="playground:vue-style:",ot=/\.(?:vue|[jt]sx)$/;let qe;async function Kt({framework:J,entry:Q,componentExport:H,stylesheet:ce,files:he},ue){const ee=Lt(he[Bt],ue,J),$e=Wt(ee);qe??=it.initialize({wasmURL:Jt}).catch(W=>{throw qe=void 0,W}),await qe;const ge=new Map(Object.entries(he).map(([W,X])=>["/"+W,X])),K=new Map,fe=J==="vue"?Object.keys(he):[],Oe=fe.some(W=>ot.test(W))?await Qt(fe.some(W=>W.endsWith(".vue"))?{runtime:ee.vue,base:ue}:void 0):void 0,We={name:"playground-files",setup({onResolve:W,onLoad:X}){H&&(W({filter:/^playground:component-entry$/},({kind:O})=>O==="entry-point"?{path:"/preview",namespace:"bootstrap"}:void 0),X({filter:/.*/,namespace:"bootstrap"},()=>({contents:qt(J,Q,H,ce),loader:J==="react"?"tsx":"ts"}))),W({filter:/^playground:vue-style:/},({path:O,importer:le})=>O===Be+le&&K.has(O)?{path:O,namespace:"vue-style"}:{errors:[{text:"找不到 Vue 组件的编译样式。"}]}),X({filter:/.*/,namespace:"vue-style"},({path:O})=>({contents:K.get(O),loader:"css"})),X({filter:/.*/,namespace:"external-style"},({path:O})=>({contents:`@import ${JSON.stringify(O)};`,loader:"css"})),X({filter:/.*/,namespace:"raw"},({path:O})=>({contents:ge.get(O),loader:"text"})),W({filter:/.*/},({path:O,importer:le,kind:de})=>{const Z=$e(O);if(de==="import-statement"&&Z&&Object.hasOwn(ee,O)&&new URL(Z).pathname.endsWith(".css"))return{path:Z,namespace:"external-style"};if((de==="import-statement"||de==="dynamic-import")&&Z)return{path:O,external:!0};if(de==="import-rule"&&O.startsWith("https://")&&URL.canParse(O)){const me=new URL(O);if(!me.username&&!me.password)return{path:me.href,external:!0}}if(de!=="entry-point"&&!O.startsWith("."))return{errors:[{text:`此用例不支持导入 ${O}`}]};const we=le.startsWith(Be)?le.slice(Be.length):le,I=new URL(O,Je+(we||"/"));if(I.origin===Je&&I.search==="?raw"&&ge.has(I.pathname))return{path:I.pathname,namespace:"raw"};const S=[I.pathname,I.pathname+".ts",I.pathname+".tsx",I.pathname+".js",I.pathname+".jsx",I.pathname+"/index.ts",I.pathname+"/index.js"].find(me=>I.origin===Je&&ge.has(me));return S?{path:S,namespace:"example"}:{errors:[{text:`找不到 ${O}（${le}）`}]}}),X({filter:/.*/,namespace:"example"},async({path:O})=>{const le=ge.get(O);if(Oe&&ot.test(O)){const Z=await Oe(O,le);if(Z.errors)return{errors:Z.errors};if(!O.endsWith(".vue"))return{contents:Z.js,loader:"js"};const we=Be+O;return K.set(we,Z.css),{contents:`import ${JSON.stringify(we)}
${Z.js}`,loader:"js"}}const de=zt(O);return Object.hasOwn(lt,de)?{contents:le,loader:lt[de]}:{errors:[{text:`此用例不支持编辑 ${O}`}]}})}},{outputFiles:Ce,metafile:se}=await it.build({entryPoints:[H?Xt:"./"+Q],bundle:!0,format:"esm",target:"es2022",jsx:"automatic",tsconfigRaw:{compilerOptions:{experimentalDecorators:!0}},outdir:"/",write:!1,logLevel:"silent",metafile:!0,plugins:[We]}),ye=Object.values(se.outputs).flatMap(({imports:W})=>W.filter(({external:X})=>X)),De=ye.flatMap(({path:W,kind:X})=>{if(X!=="import-statement"&&X!=="dynamic-import")return[];const O=$e(W);return O?[{name:W,url:O,staticImport:X==="import-statement"}]:[]});return{js:Ce.find(({path:W})=>W.endsWith(".js")).text,css:Ce.find(({path:W})=>W.endsWith(".css"))?.text??"",imports:ee,dependencies:De,stylesheets:ye.filter(({kind:W})=>W==="import-rule").map(({path:W})=>W)}}export{Kt as compileExample};
