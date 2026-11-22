(()=>{var g="magio.sdk",E=1;var Qe=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --mg-scrollbar-thumb: color-mix(in srgb, var(--mg-muted, currentColor) 18%, transparent);
  --mg-scrollbar-thumb-hover: color-mix(in srgb, var(--mg-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-mg-scrolling] {
  scrollbar-color: var(--mg-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-mg-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-mg-scrolling]::-webkit-scrollbar-thumb { background: var(--mg-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--mg-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-mg-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function Ye(e){let o=e.documentElement;if(o.hasAttribute("data-mg-scrollbar-activity"))return;o.setAttribute("data-mg-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(S)=>{let c=S.target===e?o:S.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-mg-scrolling"))c.setAttribute("data-mg-scrolling","");let m=n.get(c);if(m!==void 0)clearTimeout(m);n.set(c,setTimeout(()=>{n.delete(c),c.removeAttribute("data-mg-scrolling")},1000))},{capture:!0,passive:!0})}var Br=`(${Ye.toString()})(document);`;var Ze=128,et=65536;var be=128;var Ae=65536;var tt=8000,rt=192000,ot=120000;var Jt=(e)=>{let o=[],n=0,S=0;return{push:(c)=>{o.push(c),S+=c.length;while(S-n>e&&o.length>1){let m=o.shift();S-=m?.length??0,n=0}},pull:(c)=>{let m=0;while(m<c.length&&o.length>0){let x=o[0],A=Math.min(c.length-m,x.length-n);if(c.set(x.subarray(n,n+A),m),m+=A,n+=A,n>=x.length)o.shift(),S-=x.length,n=0}c.fill(0,m)},clear:()=>{o.length=0,n=0,S=0},get size(){return S-n}}};var er=/^[a-z][a-z0-9-]{0,39}$/;var Qt=(e)=>Object(e)===e&&!Array.isArray(e),st=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),Yt=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Zt=(e)=>String(e)===e&&e.length>=1&&e.length<=80,tr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!Qt(n)||!er.test(n.id)||!Yt(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!st(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!st(n,["kind","id","label","value","options","disabled"]))return!1;if(!Zt(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let S=new Set;for(let c of n.options){if(!Qt(c)||!st(c,["value","label"])||!Zt(c.value)||!Yt(c.label)||S.has(c.value))return!1;S.add(c.value)}if(!S.has(n.value))return!1}return!0};var rr=["{id}","{segment}","{segments+}"];var fo=new Set(rr);var or=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ho=new Set(or);var Oe=20000000,xe=256;var nt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,sr=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var nr=/^[A-Za-z0-9_-]{1,80}$/;var ir=["left","right","top","bottom"];var ar=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let S=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of S)if(!ar(c,o+1,n))return!1;return!0},it=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(it);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(it)}return String(e)===e||Number.isFinite(e)},at=(e)=>{try{if(String(e.id)!==e.id||!nr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ir.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ar(e.data)||!it(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var lr=/^[0-9a-f]{7,64}$/i,ur=(e)=>lr.test(e),lt=255,cr=(e,o,n)=>({openCommit:(S)=>ur(S)?e({channel:g,v:E,type:"open-commit",id:o(),payload:{sha:S}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:S})=>{let c=S.trim();if(!c||c.length>lt)return n(`Base must contain 1 to ${lt} characters.`);return e({channel:g,v:E,type:"open-walkthrough",id:o(),payload:{base:c}})}});var ct=2000;var dr=["file","directory","other","missing"],pt=(e)=>Boolean(e&&"sessionId"in e),dt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ce=500,ke=32000,Sr=16000,gr=128,Er=200,mr=2000,_r=16000,Tr=80,Rr=200,fr=16000;var yr=2000;var St=20000,Ie=1024,Me=2000000;var Pe=64000,Ge=8000,gt=4000;var Et=960000;var hr=999,vr=1e4,Se=500,br=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ar=["stopped","starting","ready","failed"],Xr=new Set(br),Or=(e)=>Xr.has(e),xr=(e)=>e&&Or(e)?e:"HOST_REJECTED",te=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(te);if(Object(e)===e)return Object.values(e).every(te);return!1},Cr=(e)=>te(e)&&JSON.stringify(e).length<=fr,pr=(e)=>e?.trim().slice(0,Rr)??"",re=(e)=>{let o=e.id.trim().slice(0,gr),n=e.title.trim().slice(0,Er),S=e.url.trim().slice(0,mr),c=e.text?.trim().slice(0,_r),m=e.author?.trim().slice(0,Tr),x=e.kind==="pull"?"pull":"issue",A={providerId:e.providerId.trim(),id:o,title:n||o,url:S,kind:x};if(c)A.text=c;if(m)A.author=m;if(x==="pull"){let P=pr(e.branches?.head),X=pr(e.branches?.base);if(P&&X)A.branches={head:P,base:X}}if(Cr(e.data))A.data=e.data;return A},mt=(e)=>{let o=re(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},_t=(e)=>{let o={text:e.text.trim().slice(0,Sr)};if(e.send)o.send=!0;return o},Tt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(hr,Math.max(0,Math.round(e)))},Rt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(vr,Math.max(0,Math.ceil(e)))};var oe=(e)=>e.length>0&&e.length<=Ie&&!e.includes("\x00")&&!e.includes("\\");var Ue=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>yr)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},$r=new Set(Ar),ft=(e)=>Boolean(e&&"status"in e&&$r.has(String(e.status))&&!("body"in e)),we=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),yt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ht=(e)=>Boolean(e&&"written"in e&&e.written===!0),vt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),qr=new Set(dr),bt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&qr.has(String(e.kind))&&Number.isFinite(e.size)),At=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Kr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),jr=(e)=>Object(e)===e?e:null,ut=(e)=>String(e)===e&&e.length>0,zr=(e)=>{if(!ut(e.id))return null;if(e.ok===!0){let o={channel:g,v:E,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&ut(e.error))return{channel:g,v:E,type:"result",id:e.id,ok:!1,error:e.error,code:xr(ut(e.code)?e.code:void 0)};return null},Ot=(e)=>{let o=jr(e);if(!o||o.channel!==g||o.v!==E)return null;if(o.type==="result")return zr(o);if(!Kr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var kr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Jr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class l extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Ir=()=>Promise.reject(new l("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ne=()=>Promise.reject(new l("BAD_PATH",`File path must be 1 to ${Ie} characters without NUL or backslash.`)),Le=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new l("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},d=(e)=>(e.value+=1,`mg-${e.value}`),xt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new l("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),S=e.requestTimeoutMs??St,c=new Set,m=new Set,x=new Set,A=new Set,P=new Set,X=new Set,ie=new Set,Ee=new Set,me=new Set,_e=new Set,Te=new Set,J=new Set,$e=[],ae=null,le=null,Re=new Set,fe=new Set,ue=null,ce=null,qe=!1,Q=new Map,Y=new Map,Z=new Map,D=!1,p={value:0},u=null,V=null,pe=!1,de=!1,Dt=null,w=null,Ht=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},G=(t)=>{o.parent.postMessage(t,"*")},Ft=()=>{if(D||o.parent===o||J.size===0||u?.features?.lateGenerateResults!==!0)return;G({channel:g,v:E,type:"generate-late-listen"})},R=(t,r)=>{for(let a of t)try{a(r)}catch(i){console.error(i)}},Vt=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Ot(t.data);if(!r)return;if(r.type==="workspace"){let i=Y.get(r.payload.subscriptionId);if(i)R([i],r.payload.snapshot);return}if(r.type==="shells"){let i=Z.get(r.payload.subscriptionId);if(i)R([i],r.payload.snapshot);return}if(r.type==="microphone-audio"){w?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let i=w;if(!i)return;w=null,i.release(),R(i.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(u=r.payload,V=Ht(r.payload.session),R(c,r.payload),R(m,r.payload.directory),R(x,r.payload.session),V)R(A,V);if(R(P,r.payload.connection),R(X,r.payload.settings),R(ie,r.payload.item),r.payload.block)R(Ee,r.payload.block);Ft();return}if(r.type==="service-event"){R(me,r.payload);return}if(r.type==="generate-late"){if(J.size===0)$e.push(r.payload);else R(J,r.payload);return}if(r.type==="directory"){if(u)u={...u,directory:r.payload.directory};R(m,r.payload.directory);return}if(r.type==="session"){if(u)u={...u,session:r.payload.session};if(!r.payload.session)V=null;else if(V?.sessionId!==r.payload.session.id)V=Ht(r.payload.session);R(x,r.payload.session);return}if(r.type==="session-lifecycle"){V=r.payload,R(A,r.payload);return}if(r.type==="connection"){if(u)u={...u,connection:r.payload.connection};R(P,r.payload.connection);return}if(r.type==="settings"){if(u)u={...u,settings:r.payload.settings};R(X,r.payload.settings);return}if(r.type==="item"){if(u)u={...u,item:r.payload.item};R(ie,r.payload.item);return}if(r.type==="status-control-event"){R(_e,r.payload);return}if(r.type==="popover-closed"){R(Te,r.payload);return}if(r.type==="action"){let i=(T)=>{if(!D)G({channel:g,v:E,type:"action-result",id:r.id,payload:T})},_=le;if(!_){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>_(r.payload)).then(()=>i({ok:!0}),(T)=>{let f=(T instanceof Error?T.message:String(T)).trim();i({ok:!1,error:(f||"Action failed.").slice(0,Se)})});return}if(r.type==="file-open"){let i=r.payload;if(ce&&sr(ce,i))return;ce=i,R(Re,r.payload);return}if(r.type==="file-saved"){R(fe,r.payload.version);return}if(r.type==="file-snapshot"){let i=(f)=>{if(!D)G({channel:g,v:E,type:"file-snapshot-result",id:r.id,payload:f})},_=(f)=>i({error:(f.trim()||"Could not read the edited file.").slice(0,Se)}),T=ue;if(!T){_("This extension does not edit files.");return}Promise.resolve().then(()=>T(r.payload.purpose)).then((f)=>{if(nt(f)>Oe){_(`The file is over ${Oe} ${"bytes"in f?"bytes":"characters"}.`);return}if(f.version.length>xe){_(`The snapshot version is over ${xe} characters.`);return}i({snapshot:"bytes"in f?{bytes:f.bytes,version:f.version}:{content:f.content,version:f.version}})},(f)=>_(f instanceof Error?f.message:String(f)));return}if(r.type==="resolve"){let i=(T)=>{G({channel:g,v:E,type:"resolve-result",id:r.id,payload:T})},_=ae;if(!_){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>_(r.payload)).then((T)=>i({item:T?re(T):null}),(T)=>{let f=(T instanceof Error?T.message:String(T)).trim();i({error:(f||"Command failed.").slice(0,Se)})});return}let a=Q.get(r.id);if(!a)return;if(clearTimeout(a.timer),Q.delete(r.id),r.ok){a.resolve(r.payload);return}a.reject(new l(r.code,r.error))};o.addEventListener("message",Vt),G({channel:g,v:E,type:"hello"});let C=(t,r=S)=>{if(D||o.parent===o)return Promise.reject(new l("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((a,i)=>{let _=setTimeout(()=>{Q.delete(t.id),i(new l("HOST_TIMEOUT","Host did not answer in time."))},r);Q.set(t.id,{resolve:a,reject:i,timer:_}),G(t)})},O=(t)=>C(t).then(()=>{return}),h={channel:g,v:E},Ke=(t)=>{if(!D&&o.parent!==o)G(t)},Bt=()=>Ke({...h,type:"file-save"}),je=()=>{if(!D&&o.parent!==o)G({...h,type:"microphone-close",id:d(p)})},Fr=async()=>{if(w)throw new l("HOST_REJECTED","The microphone is already open in this frame.");if(u?.features?.microphone!==!0)throw new l("UNSUPPORTED","This Magio cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new l("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<tt||r.sampleRate>rt)throw r.close().catch(()=>{return}),new l("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let a=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,i=Jt(Math.round(r.sampleRate/4)),_=r.createScriptProcessor(1024,1,1);_.onaudioprocess=(L)=>i.pull(L.outputBuffer.getChannelData(0));let T=r.createMediaStreamDestination();_.connect(T);let f=new Set,ee={queue:i,endedListeners:f,release:()=>{_.onaudioprocess=null,_.disconnect(),i.clear();for(let L of T.stream.getTracks())L.stop();r.close().catch(()=>{return})}};w=ee;try{let L=await C({...h,type:"microphone-open",id:d(p),payload:{sampleRate:r.sampleRate}},ot);if(!L||!("opened"in L)||L.opened!==!0)throw new l("HOST_REJECTED","Host did not open the microphone.");if(await a,w!==ee)throw new l("DISCONNECTED","The microphone closed while it was opening.")}catch(L){if(w===ee)w=null;throw ee.release(),je(),L}return{stream:T.stream,close:()=>{if(w!==ee)return;w=null,ee.release(),je()},onEnded:(L)=>(f.add(L),()=>{f.delete(L)})}},Wt=(t)=>{if(!kr(t)||!Jr(t))return;t.preventDefault(),Bt()},Xt=(t)=>{if(!kr(t)||t.key!=="Escape"||u?.surface!=="popover"||!u.popover)return;t.preventDefault(),jt(u.popover.id,"escape").catch(()=>{return})},ye=()=>{let t=u?.surface==="popover"?u.popover:void 0;if(!t)return;let r=pe||de;if(Dt===r)return;Dt=r,zt(t.id,r).catch(()=>{return})},he=()=>{if(u?.surface!=="popover"||pe)return;pe=!0,ye()},$t=(t)=>{if(u?.surface!=="popover"||t.relatedTarget!==null||!pe)return;pe=!1,ye()},qt=()=>{if(u?.surface!=="popover"||de)return;de=!0,ye()},Kt=()=>{if(u?.surface!=="popover"||!de)return;de=!1,ye()},H=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new l("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},ze=async(t)=>{if(t.kind!=="projects")H(t.projectId);let r=await C({...h,type:"workspace-read",id:d(p),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new l("HOST_REJECTED","Host did not return workspace data.");return r},Je=async(t,r)=>{if(t.kind!=="projects")H(t.projectId);let a=d(p);Y.set(a,r);try{await O({...h,type:"workspace-subscribe",id:d(p),payload:{subscriptionId:a,query:t}})}catch(i){if(Y.delete(a),!D)G({...h,type:"workspace-unsubscribe",id:d(p),payload:{subscriptionId:a}});throw i}return()=>{if(!Y.delete(a)||D)return;G({...h,type:"workspace-unsubscribe",id:d(p),payload:{subscriptionId:a}})}},Vr=async(t,r)=>{if(t.kind==="session")H(t.sessionId);if(t.kind==="project")H(t.projectId);let a=d(p);Z.set(a,r);try{await O({...h,type:"shells-subscribe",id:d(p),payload:{subscriptionId:a,scope:t}})}catch(i){if(Z.delete(a),!D)G({...h,type:"shells-unsubscribe",id:d(p),payload:{subscriptionId:a}});throw i}return()=>{if(!Z.delete(a)||D)return;G({...h,type:"shells-unsubscribe",id:d(p),payload:{subscriptionId:a}})}},ve=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Ze))throw new l("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!te(t.value))throw new l("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>et)throw new l("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&u?.features?.deviceStorage!==!0)throw new l("UNSUPPORTED","This host does not support device storage.");let r=await C({...h,type:"storage",id:d(p),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new l("HOST_REJECTED","Host did not return storage data.");return r},jt=(t,r)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):O({...h,type:"popover-close",id:d(p),payload:r?{id:t,reason:r}:{id:t}}),zt=(t,r)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):O({...h,type:"popover-anchor",id:d(p),payload:{id:t,active:r}});return o.addEventListener("keydown",Xt,!0),o.addEventListener("pointerover",he),o.addEventListener("pointermove",he),o.addEventListener("pointerout",$t),o.addEventListener("focus",qt),o.addEventListener("blur",Kt),{onAction:(t)=>(le=t,()=>{if(le===t)le=null}),listProjects:async()=>{let t=await ze({kind:"projects"});if(t.kind!=="projects")throw new l("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await ze({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new l("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await ze({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new l("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>Je({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>Je({kind:"worktrees",projectId:t},(a)=>{if(a.kind==="worktrees")r(a)}),onSessions:(t,r)=>Je({kind:"sessions",projectId:t},(a)=>{if(a.kind==="sessions")r(a)}),onRunningShells:(t,r)=>Vr(t,r),readShellOutput:async(t,r)=>{H(t,be);let a=r?.cursor;if(a!==void 0&&(!Number.isInteger(a)||a<0))throw new l("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=r?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>Ae))throw new l("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ae}.`);let T=await C({...h,type:"shell-output",id:d(p),payload:{shellId:t,cursor:a,tailBytes:i}});if(!T||typeof T.output!=="string"||!Number.isFinite(T.cursor))throw new l("HOST_REJECTED","Host did not return shell output.");return T},stopShell:async(t)=>{if(H(t,be),(await C({...h,type:"shell-stop",id:d(p),payload:{shellId:t}}))?.stopped!==!0)throw new l("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{H(t),await O({...h,type:"open-session",id:d(p),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let a=Le(r),i={op:"get",key:t};if(a)i.scope=a;let _=await ve(i);return _.op==="get"&&_.found?_.value:void 0},set:async(t,r,a)=>{let i=Le(a),_={op:"set",key:t,value:r};if(i)_.scope=i;await ve(_)},delete:async(t,r)=>{let a=Le(r),i={op:"delete",key:t};if(a)i.scope=a;await ve(i)},keys:async(t)=>{let r=Le(t),a={op:"keys"};if(r)a.scope=r;let i=await ve(a);if(i.op!=="keys")throw new l("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:(t)=>{if(c.add(t),u)t(u);return()=>{c.delete(t)}},onDirectory:(t)=>{if(m.add(t),u)t(u.directory);return()=>{m.delete(t)}},onSession:(t)=>{if(x.add(t),u)t(u.session);return()=>{x.delete(t)}},onSessionLifecycle:(t)=>{if(A.add(t),V)t(V);return()=>{A.delete(t)}},onConnection:(t)=>{if(P.add(t),u)t(u.connection);return()=>{P.delete(t)}},onSettings:(t)=>{if(X.add(t),u)t(u.settings);return()=>{X.delete(t)}},onItem:(t)=>{if(ie.add(t),u)t(u.item);return()=>{ie.delete(t)}},onBlock:(t)=>{if(Ee.add(t),u?.block)t(u.block);return()=>{Ee.delete(t)}},onServiceEvent:(t)=>(me.add(t),()=>{me.delete(t)}),onStatusControl:(t)=>(_e.add(t),()=>{_e.delete(t)}),onPopoverClosed:(t)=>(Te.add(t),()=>{Te.delete(t)}),setStatusControls:(t)=>{if(u?.features?.statusControls!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support status controls."));if(!tr(t))return Promise.reject(new l("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return O({...h,type:"status-controls",id:d(p),payload:{controls:t}})},openPopover:(t)=>{if(u?.features?.popovers!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support popovers."));if(!at(t))return Promise.reject(new l("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return O({...h,type:"popover-open",id:d(p),payload:t})},closePopover:jt,setPopoverAnchorActive:zt,onResolve:(t)=>(ae=t,()=>{if(ae===t)ae=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ce)return Promise.reject(new l("HOST_REJECTED",`Toast message must contain 1 to ${Ce} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>ke))return Promise.reject(new l("HOST_REJECTED",`Toast copy text must contain 1 to ${ke} characters.`));return O({channel:g,v:E,type:"toast",id:d(p),payload:{...t,message:r}})},openUrl:(t)=>O({channel:g,v:E,type:"open-url",id:d(p),payload:{url:t}}),...cr(O,()=>d(p),(t)=>Promise.reject(new l("HOST_REJECTED",t))),answerBlock:(t)=>O({channel:g,v:E,type:"block-answer",id:d(p),payload:{text:t.trim().slice(0,ct)}}),openSurface:(t)=>O({channel:g,v:E,type:"open-surface",id:d(p),payload:{surfaceId:t}}),writeClipboard:(t)=>O({channel:g,v:E,type:"clipboard-write",id:d(p),payload:{text:t}}),compose:(t)=>O({channel:g,v:E,type:"compose",id:d(p),payload:t}),attach:(t)=>O({channel:g,v:E,type:"attach",id:d(p),payload:re(t)}),startSession:async(t)=>{if(t.projectId!==void 0)H(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")H(r.directory);else{if(r.name!==void 0)H(r.name,200);if(r.baseBranch!==void 0)H(r.baseBranch,200)}let a=await C({channel:g,v:E,type:"start-session",id:d(p),payload:mt(t)},e.requestTimeoutMs??180000);if(!pt(a))throw new l("HOST_REJECTED","Host did not return a session.");return a},prompt:(t)=>C({channel:g,v:E,type:"prompt",id:d(p),payload:_t(t)}).then((r)=>{if(!dt(r))throw new l("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>O({channel:g,v:E,type:"session-link",id:d(p),payload:re(t)}),close:()=>O({channel:g,v:E,type:"close",id:d(p)}),oauthStart:()=>O({channel:g,v:E,type:"oauth-start",id:d(p)}),oauthDisconnect:()=>O({channel:g,v:E,type:"oauth-disconnect",id:d(p)}),request:(t)=>(Ue(t.path)?C({channel:g,v:E,type:"request",id:d(p),payload:t}):Ir()).then((r)=>{if(!we(r))throw new l("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ue(t.path)?C({channel:g,v:E,type:"service-request",id:d(p),payload:t}):Ir()).then((r)=>{if(!we(r))throw new l("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>C({channel:g,v:E,type:"service-status",id:d(p)}).then((t)=>{if(!ft(t))throw new l("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(oe(t)?C({channel:g,v:E,type:"file-read",id:d(p),payload:{path:t}}):Ne()).then((r)=>{if(!yt(r))throw new l("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!oe(t))return Ne();if(r.length>Me)return Promise.reject(new l("FILE_TOO_LARGE",`Content is over ${Me} characters.`));return C({channel:g,v:E,type:"file-write",id:d(p),payload:{path:t,content:r}}).then((a)=>{if(!ht(a))throw new l("HOST_REJECTED","Host did not confirm the write.");return a})},listDir:(t)=>(oe(t)?C({channel:g,v:E,type:"file-list",id:d(p),payload:{path:t}}):Ne()).then((r)=>{if(!vt(r))throw new l("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(oe(t)?C({channel:g,v:E,type:"file-stat",id:d(p),payload:{path:t}}):Ne()).then((r)=>{if(!bt(r))throw new l("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),a=t.system?.trim();if(r.length===0||r.length>Pe)return Promise.reject(new l("HOST_REJECTED",`Prompt must be 1 to ${Pe} characters.`));if(a!==void 0&&(a.length===0||a.length>Ge))return Promise.reject(new l("HOST_REJECTED",`System prompt must be 1 to ${Ge} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(gt,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new l("HOST_REJECTED","maxOutputTokens must be a number."));let _={prompt:r};if(a!==void 0)_.system=a;if(i!==void 0)_.maxOutputTokens=i;return C({channel:g,v:E,type:"generate",id:d(p),payload:_},e.requestTimeoutMs??Et).then((T)=>{if(!At(T))throw new l("HOST_REJECTED","Host did not return generated text.");return T})},onLateGenerateResult:(t)=>{J.add(t);for(let r of $e.splice(0))R([t],r);return Ft(),()=>{J.delete(t)}},openMicrophone:Fr,setBadge:(t)=>O({channel:g,v:E,type:"badge",id:d(p),payload:{count:Tt(t)}}),setHeight:(t)=>O({channel:g,v:E,type:"resize",id:d(p),payload:{height:Rt(t)}}),onFileOpen:(t)=>{if(Re.add(t),!qe)qe=!0,o.addEventListener("keydown",Wt,!0);if(ce)t(ce);return()=>{Re.delete(t)}},onFileSnapshot:(t)=>(ue=t,()=>{if(ue===t)ue=null}),onFileSaved:(t)=>(fe.add(t),()=>{fe.delete(t)}),reportFileChange:(t)=>Ke({...h,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Bt,reportFileUnsupported:()=>Ke({...h,type:"file-unsupported"}),dispose:()=>{for(let t of Y.keys())G({...h,type:"workspace-unsubscribe",id:d(p),payload:{subscriptionId:t}});Y.clear();for(let t of Z.keys())G({...h,type:"shells-unsubscribe",id:d(p),payload:{subscriptionId:t}});if(Z.clear(),w)je(),w.release(),w=null;if(D=!0,ae=null,le=null,ue=null,Re.clear(),fe.clear(),qe)o.removeEventListener("keydown",Wt,!0);o.removeEventListener("message",Vt),o.removeEventListener("keydown",Xt,!0),o.removeEventListener("pointerover",he),o.removeEventListener("pointermove",he),o.removeEventListener("pointerout",$t),o.removeEventListener("focus",qt),o.removeEventListener("blur",Kt);for(let t of Q.values())clearTimeout(t.timer),t.reject(new l("HOST_UNAVAILABLE","Host client was disposed."));Q.clear(),c.clear(),m.clear(),x.clear(),A.clear(),P.clear(),X.clear(),ie.clear(),Ee.clear(),me.clear(),_e.clear(),Te.clear(),J.clear(),$e.length=0}}};var Mr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Bo=new Set(Mr);var Pr=["none","agent","user"];var Xo=new Set(Pr);var Qr=[["--mg-bg","background"],["--mg-elevated","elevated"],["--mg-fg","foreground"],["--mg-muted","muted"],["--mg-subtle","subtle"],["--mg-border","border"],["--mg-hover","hover"],["--mg-selection","selection"],["--mg-focus","focus"],["--mg-primary","primary"],["--mg-muted-surface","mutedSurface"],["--mg-elevated-fg","elevatedForeground"],["--mg-active","active"],["--mg-selection-fg","selectionForeground"],["--mg-primary-fg","primaryForeground"],["--mg-primary-text","primaryText"],["--mg-success-text","successText"],["--mg-warning-text","warningText"],["--mg-error-text","errorText"],["--mg-info-text","infoText"],["--mg-success","success"],["--mg-warning","warning"],["--mg-error","error"],["--mg-info","info"],["--mg-font","font"],["--mg-mono","mono"],["--mg-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Yr=[["--mg-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--mg-syntax-string","--syntax-string","syntaxString"],["--mg-syntax-number","--syntax-number","syntaxNumber"],["--mg-syntax-function","--syntax-function","syntaxFunction"],["--mg-syntax-type","--syntax-type","syntaxType"],["--mg-syntax-comment","--syntax-comment","syntaxComment"],["--mg-syntax-variable","--syntax-variable","syntaxVariable"],["--mg-syntax-operator","--syntax-operator","syntaxOperator"]],Gr=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,S]of Qr)o.style.setProperty(n,e.tokens[S]);for(let[n,S,c]of Yr){let m=e.tokens[c]??"";o.style.setProperty(n,m),o.style.setProperty(S,m)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Ct=(e,o)=>{if(Gr(e.theme,o),o.dataset)o.dataset.mgSurface=e.surface,o.dataset.mgTheme=e.theme.mode};var Zr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},y=(e,o)=>`var(--${e}, var(--mg-${Zr[e]}, ${o}))`,W=y("surface-background","transparent"),He=y("surface-elevated","transparent"),se=y("surface-elevated-foreground","inherit"),N=y("surface-foreground","inherit"),v=y("surface-muted-foreground","gray"),eo=y("surface-muted","transparent"),K=y("interactive-border","currentColor"),U=y("interactive-hover","transparent"),j=y("interactive-active","transparent"),kt=y("interactive-selection","transparent"),It=y("interactive-selection-foreground","inherit"),B=y("primary","currentColor"),Mt=y("primary-text","inherit"),Pt=y("error-text","inherit"),to=y("font-sans","inherit"),Gt=y("font-mono","monospace"),Lr=y("radius","9px"),Ut=`calc(${Lr} - 2px)`,Ur=`calc(${Lr} - 4px)`,b=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,wr=`background-image: linear-gradient(${U}, ${U});`,wt=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--mg-sdk-field-lift);`,Nt="border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);",Nr="box-shadow: var(--mg-sdk-lit);",Lt=`inset 0 0.5px 0 0 ${b(N,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,ro=`
:root {
  --mg-sdk-edge: ${b(N,16)};
  --mg-sdk-field-bg: ${He};
  --mg-sdk-raised-bg: ${W};
  --mg-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --mg-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --mg-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --mg-sdk-float-edge: rgb(0 0 0 / 0.14);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-mg-theme="dark"] {
  --mg-sdk-edge: ${b(N,14)};
  --mg-sdk-field-bg: ${b(W,50,He)};
  --mg-sdk-raised-bg: ${He};
  --mg-sdk-field-lift: ${Lt};
  --mg-sdk-raised-lift: ${Lt};
  --mg-sdk-lit: ${Lt};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,De=(e)=>{let o=y(`status-${e}`,"currentColor");return`
.mg-sdk[data-tone="${e}"], .mg-sdk [data-tone="${e}"] { --mg-sdk-tone: ${o}; --mg-sdk-tone-text: ${y(`${e}-text`,"inherit")}; }`},s=(e)=>`calc(${e}rem / 14)`,oo=`
.mg-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.mg-sdk *, .mg-sdk *::before, .mg-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.mg-sdk) :where(button, input, textarea), :where(button.mg-sdk, input.mg-sdk, textarea.mg-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.mg-sdk) :where(button), :where(button.mg-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.mg-sdk button:disabled, button.mg-sdk:disabled, .mg-sdk[aria-disabled="true"], .mg-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.mg-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${s(8)}; height: ${s(32)}; padding: 0 ${s(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.mg-sdk-btn[data-size="sm"] { gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; font-size: 0.8125rem; }
.mg-sdk-btn[data-size="xs"] { gap: ${s(4)}; height: ${s(24)}; padding: 0 ${s(8)}; font-size: 0.75rem; }
.mg-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.mg-sdk-btn > .mg-sdk-spinner-ring { width: ${s(14)}; height: ${s(14)}; }

.mg-sdk-field { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.mg-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.mg-sdk-field-note { font-size: 0.75rem; }
.mg-sdk-input { display: block; width: 100%; min-width: 0; height: ${s(32)}; padding: 0 ${s(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.mg-sdk-input { height: auto; padding: ${s(8)} ${s(10)}; resize: vertical; }

.mg-sdk-search { position: relative; min-width: 0; }
.mg-sdk-search .mg-sdk-input { padding-left: ${s(34)}; padding-right: ${s(34)}; }
.mg-sdk-search-icon { position: absolute; left: ${s(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.mg-sdk-search-clear { position: absolute; right: ${s(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${s(24)}; height: ${s(24)}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-clear { display: inline-flex; }

.mg-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.mg-sdk-trigger { display: inline-flex; align-items: center; gap: ${s(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.mg-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-trigger-chevron { flex: 0 0 auto; }
.mg-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${s(2)}; min-width: ${s(160)}; max-width: calc(100vw - ${s(16)}); max-height: min(${s(320)}, calc(100vh - ${s(16)})); overflow: auto; padding: ${s(4)}; border: 1px solid transparent; }
.mg-sdk-popup-search { flex: 0 0 auto; padding: ${s(2)} ${s(2)} ${s(4)}; }
.mg-sdk-popup-search .mg-sdk-input { height: ${s(28)}; font-size: 0.8125rem; }
.mg-sdk-option { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; font-size: 0.8125rem; text-align: left; }
.mg-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.mg-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${s(14)}; visibility: hidden; }
.mg-sdk-option[aria-selected="true"] > .mg-sdk-option-check { visibility: visible; }
.mg-sdk-popup-empty { padding: ${s(8)}; font-size: 0.8125rem; }

.mg-sdk-check { display: inline-flex; align-items: flex-start; gap: ${s(8)}; width: 100%; text-align: left; }
.mg-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${s(14)}; height: ${s(14)}; margin-top: ${s(3)}; border: 1px solid transparent; }
.mg-sdk-check-box > svg { display: none; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box > svg { display: block; }
.mg-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${s(36)}; height: ${s(20)}; --mg-sdk-thumb-travel: ${s(16)}; }
.mg-sdk-check-thumb::after { content: ""; position: absolute; top: ${s(2)}; left: ${s(2)}; width: ${s(16)}; height: ${s(16)}; }
.mg-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.mg-sdk-check-label { font-size: 0.875rem; }
.mg-sdk-check-desc { font-size: 0.75rem; }

.mg-sdk-tabs { display: inline-flex; gap: ${s(2)}; padding: ${s(2)}; max-width: 100%; overflow: auto; }
.mg-sdk-tab { display: inline-flex; align-items: center; gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.mg-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.mg-sdk-badge { display: inline-flex; align-items: center; padding: ${s(1)} ${s(6)}; font-size: ${s(11)}; font-weight: 500; line-height: ${s(16)}; white-space: nowrap; }

.mg-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.mg-sdk-row { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; text-align: left; }
.mg-sdk-row-lead { flex: 0 0 auto; width: ${s(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.mg-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.mg-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.mg-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.mg-sdk-list-empty { padding: ${s(16)} ${s(8)}; text-align: center; font-size: 0.8125rem; }

.mg-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${s(4)}; padding: ${s(40)} ${s(16)}; text-align: center; }
.mg-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.mg-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.mg-sdk-empty-action { margin-top: ${s(12)}; }

@keyframes mg-sdk-spin { to { transform: rotate(360deg); } }
.mg-sdk-spinner { display: inline-flex; align-items: center; gap: ${s(8)}; font-size: 0.8125rem; }
.mg-sdk-spinner-ring { width: ${s(16)}; height: ${s(16)}; border: 2px solid transparent; animation: mg-sdk-spin .8s linear infinite; }
.mg-sdk-spinner[data-size="sm"] .mg-sdk-spinner-ring { width: ${s(12)}; height: ${s(12)}; }

.mg-sdk-banner { display: flex; align-items: flex-start; gap: ${s(12)}; padding: ${s(8)} ${s(12)}; border: 1px solid transparent; }
.mg-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${s(2)}; }
.mg-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.mg-sdk-banner-body { font-size: 0.8125rem; }
.mg-sdk-banner-action { flex: 0 0 auto; }

.mg-sdk-separator { display: flex; align-items: center; gap: ${s(8)}; width: 100%; margin: ${s(8)} 0; font-size: 0.75rem; }
.mg-sdk-separator::before, .mg-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.mg-sdk-separator[data-labeled="false"]::after { display: none; }
.mg-sdk-popup > .mg-sdk-separator { margin: ${s(4)} 0; }

.mg-sdk-progress { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.mg-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.mg-sdk-progress-track { height: ${s(6)}; overflow: hidden; }
.mg-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.mg-sdk-progress-value { display: inline-flex; align-items: center; gap: ${s(2)}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { font-weight: 600; }

.mg-sdk-menu { position: relative; display: inline-flex; }

.mg-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.mg-sdk-text img { display: block; max-width: 100%; margin: ${s(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .mg-sdk-btn, .mg-sdk-input { height: ${s(40)}; }
  .mg-sdk-btn[data-size="sm"], .mg-sdk-btn[data-size="xs"], .mg-sdk-trigger, .mg-sdk-tab, .mg-sdk-popup-search .mg-sdk-input { height: ${s(36)}; }
  .mg-sdk-input, .mg-sdk-popup-search .mg-sdk-input { font-size: max(16px, 0.875rem); }
  .mg-sdk-search-clear { width: ${s(36)}; height: ${s(36)}; right: 0; }
  .mg-sdk-row, .mg-sdk-option { min-height: ${s(44)}; }
  .mg-sdk-check { min-height: ${s(36)}; padding: ${s(8)} 0; }
}
`,Dr=`${ro}
.mg-sdk { color: ${N}; font-family: ${to}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${wr} }
.mg-sdk-mono { font-family: ${Gt}; }
.mg-sdk-muted { color: ${v}; }
${De("success")}${De("warning")}${De("error")}${De("info")}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${B}; --mg-sdk-tone-text: ${Mt}; }

.mg-sdk-btn { border-radius: ${Ut}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${Ur}; }
.mg-sdk-btn[data-variant="default"] { color: ${Mt}; background: ${b(B,10,W)}; border-color: ${b(B,12)}; ${Nr} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${b(B,16,W)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${b(B,22,W)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${eo}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${j}, ${j}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${se}; ${Nt} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${j}, ${j}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${U}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${j}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${y("status-error","red")}; color: ${Pt}; background: ${b("var(--mg-sdk-tone)",7,W)}; border-color: ${b("var(--mg-sdk-tone)",12)}; ${Nr} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${b("var(--mg-sdk-tone)",9,W)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${b("var(--mg-sdk-tone)",11,W)}; box-shadow: none; }

.mg-sdk-field-note { color: ${v}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${Pt}; }
.mg-sdk-input { border-radius: ${Ut}; background: var(--mg-sdk-field-bg); color: ${se}; ${wt("var(--mg-sdk-edge)")} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${v}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${wt(b(N,26),"1px")} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${wt(y("status-error","red"),"1px")} }
.mg-sdk-input[data-mono="true"] { font-family: ${Gt}; }

.mg-sdk-search-icon { color: ${v}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${B}; }
.mg-sdk-search-clear { border-radius: ${Ur}; color: ${v}; }
.mg-sdk-search-clear:hover { background: ${U}; color: ${N}; }

.mg-sdk-trigger { border-radius: ${Ut}; background: var(--mg-sdk-raised-bg); color: ${se}; ${Nt} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${j}, ${j}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${v}; }
.mg-sdk-trigger-chevron { color: ${v}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${se}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${He}; background-clip: padding-box; color: ${se}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${U}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${kt}; color: ${It}; }
.mg-sdk-option-check { color: ${N}; }
.mg-sdk-option[data-destructive="true"] { color: ${Pt}; }
.mg-sdk-option[data-destructive="true"][data-active="true"] { background: ${b(y("status-error","red"),10)}; }
.mg-sdk-option-hint { color: ${v}; }
.mg-sdk-popup-empty { color: ${v}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.mg-sdk-check-box { border-color: ${K}; border-radius: 4px; color: ${N}; transition: border-color 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box { border-color: ${b(N,60,K)}; }
.mg-sdk-check-thumb { border-radius: 9999px; background: ${K}; transition: background 150ms ease-out; }
.mg-sdk-check-thumb::after { border-radius: 9999px; background: ${W}; transition: transform 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb { background: ${B}; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb::after { transform: translateX(var(--mg-sdk-thumb-travel, 16px)); }
.mg-sdk-check:focus-visible { box-shadow: none; }
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${wr} }
.mg-sdk-check-desc { color: ${v}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${b(N,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${v}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${N}; }
.mg-sdk-tab[aria-selected="true"] { color: ${It}; background: ${kt}; border-color: ${K}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${se}; background: var(--mg-sdk-raised-bg); ${Nt} }
.mg-sdk-tab-count { color: ${v}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${b(N,6)}; color: ${v}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${b("var(--mg-sdk-tone)",15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${U}; }
.mg-sdk-row[aria-selected="true"] { background: ${kt}; color: ${It}; }
.mg-sdk-row-lead { font-family: ${Gt}; color: ${v}; }
.mg-sdk-row-sub { color: ${v}; }
.mg-sdk-row-meta { color: ${v}; }
.mg-sdk-row[aria-selected="true"] .mg-sdk-row-lead, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-sub, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-meta { color: inherit; opacity: .75; }
.mg-sdk-list-empty { color: ${v}; }

.mg-sdk-empty-body { color: ${v}; }

.mg-sdk-spinner { color: ${v}; }
.mg-sdk-spinner-ring { border-color: ${K}; border-top-color: ${B}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.mg-sdk-banner { border-color: transparent; border-radius: 8px; background: ${b("var(--mg-sdk-tone)",10)}; }
.mg-sdk-banner-title { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); }
.mg-sdk-banner-body { color: ${v}; }

.mg-sdk-separator { color: ${v}; }
.mg-sdk-separator::before, .mg-sdk-separator::after { background: ${b(K,40)}; }

.mg-sdk-progress-label { color: ${v}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.mg-sdk-progress-track { border-radius: 9999px; background: ${b(N,6)}; }
.mg-sdk-progress-fill { border-radius: 9999px; background: var(--mg-sdk-tone, ${B}); }
.mg-sdk-progress-track[aria-valuenow="100"] > .mg-sdk-progress-fill:not([data-tone]) { background: ${y("status-success","currentColor")}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { color: ${y("success-text","inherit")}; }

.mg-sdk-text a { color: ${Mt}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${b(K,60)}; }
`,k=`
${Qe}
${oo}
${Dr}`;var Hr="mg-sdk-ui-style";var I=(e)=>{let o=document.getElementById(Hr);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}Ye(document);let n=document.createElement("style");n.id=Hr,n.textContent=e,document.head.appendChild(n)},M=(e,o)=>{let n=document.createElement(e);if(o)n.className=o;return n},q=(e)=>{let o=M("button",e);return o.type="button",o},F=(e,o)=>{let n=o??"";if(e.textContent!==n)e.textContent=n};var so=()=>{let e=document.createElement("span");return e.className="mg-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ne=(e,o)=>{I(k);let n=o,S=q("mg-sdk mg-sdk-btn"),c=so(),m=document.createElement("span");S.append(m),e.append(S);let x=()=>{if(S.dataset.variant=n.variant??"default",S.dataset.size=n.size??"default",S.disabled=Boolean(n.disabled)||Boolean(n.loading),S.dataset.loading=n.loading?"true":"false",S.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&c.parentNode!==S)S.prepend(c);else if(!n.loading&&c.parentNode===S)c.remove();F(m,n.label)},A=()=>{if(n.disabled||n.loading)return;n.onClick()};return S.addEventListener("click",A),x(),{update:(P)=>{n={...n,...P},x()},dispose:()=>{S.removeEventListener("click",A),S.remove()}}};var Xe=xt(),z=document.querySelector("#root");if(!z)throw Error("DeskChart: missing root");z.style.padding="12px";Xe.onReady((e)=>Ct(e,document.documentElement));Xe.onBlock(({args:e,answered:o})=>{let n=(e.values??"").split(",").map(Number).filter(Number.isFinite),S=Math.max(1,...n);z.replaceChildren();let c=document.createElement("div");c.textContent=e.title??"",c.style.font="600 13px var(--mg-font, system-ui)";let m=document.createElement("div");m.style.cssText="display:flex;align-items:flex-end;gap:6px;height:96px;margin-top:8px";for(let A of n){let P=document.createElement("div");P.style.cssText=`flex:1;height:${A/S*100}%;background:currentColor;opacity:.6;border-radius:3px 3px 0 0`,P.title=String(A),m.append(P)}z.append(c,m);let x=document.createElement("div");x.style.marginTop="10px",z.append(x),ne(x,{label:o??"Explain this",variant:"outline",size:"sm",disabled:o!==null,onClick:()=>{Xe.answerBlock("Explain this chart")}})});new ResizeObserver(()=>{Xe.setHeight(Math.ceil(z.getBoundingClientRect().height))}).observe(z);})();
