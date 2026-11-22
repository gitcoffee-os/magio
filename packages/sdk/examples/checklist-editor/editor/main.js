(()=>{var m="magio.sdk",E=1;var rt=`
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
`;function ot(e){let o=e.documentElement;if(o.hasAttribute("data-mg-scrollbar-activity"))return;o.setAttribute("data-mg-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",(i)=>{let l=i.target===e?o:i.target;if(!(l instanceof Element))return;if(!l.hasAttribute("data-mg-scrolling"))l.setAttribute("data-mg-scrolling","");let S=s.get(l);if(S!==void 0)clearTimeout(S);s.set(l,setTimeout(()=>{s.delete(l),l.removeAttribute("data-mg-scrolling")},1000))},{capture:!0,passive:!0})}var to=`(${ot.toString()})(document);`;var st=128,nt=65536;var Oe=128;var Ce=65536;var it=8000,at=192000,lt=120000;var nr=(e)=>{let o=[],s=0,i=0;return{push:(l)=>{o.push(l),i+=l.length;while(i-s>e&&o.length>1){let S=o.shift();i-=S?.length??0,s=0}},pull:(l)=>{let S=0;while(S<l.length&&o.length>0){let T=o[0],_=Math.min(l.length-S,T.length-s);if(l.set(T.subarray(s,s+_),S),S+=_,s+=_,s>=T.length)o.shift(),i-=T.length,s=0}l.fill(0,S)},clear:()=>{o.length=0,s=0,i=0},get size(){return i-s}}};var ur=/^[a-z][a-z0-9-]{0,39}$/;var ir=(e)=>Object(e)===e&&!Array.isArray(e),ut=(e,o)=>Object.keys(e).every((s)=>o.includes(s)),ar=(e)=>String(e)===e&&e.length>=1&&e.length<=60,lr=(e)=>String(e)===e&&e.length>=1&&e.length<=80,cr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let s of e){if(!ir(s)||!ur.test(s.id)||!ar(s.label))return!1;if(s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1)return!1;if(o.has(s.id))return!1;if(o.add(s.id),s.kind==="button"){if(!ut(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!ut(s,["kind","id","label","value","options","disabled"]))return!1;if(!lr(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let i=new Set;for(let l of s.options){if(!ir(l)||!ut(l,["value","label"])||!lr(l.value)||!ar(l.label)||i.has(l.value))return!1;i.add(l.value)}if(!i.has(s.value))return!1}return!0};var pr=["{id}","{segment}","{segments+}"];var Uo=new Set(pr);var dr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var No=new Set(dr);var ke=20000000,Ie=256;var ct=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,gr=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==o.bytes[s])return!1;return!0},Me=(e)=>{let o=e,s=e;return{observe:(i)=>{let l=i!==s;return s=i,{edited:l,dirty:i!==o}},markSaved:(i)=>(o=i,s!==i)}};var Sr=/^[A-Za-z0-9_-]{1,80}$/;var mr=["left","right","top","bottom"];var Er=(e,o=0,s={remaining:16000})=>{if(--s.remaining<0||o>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let l of i)if(!Er(l,o+1,s))return!1;return!0},pt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(pt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(pt)}return String(e)===e||Number.isFinite(e)},dt=(e)=>{try{if(String(e.id)!==e.id||!Sr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!mr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Er(e.data)||!pt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var _r=/^[0-9a-f]{7,64}$/i,Tr=(e)=>_r.test(e),gt=255,fr=(e,o,s)=>({openCommit:(i)=>Tr(i)?e({channel:m,v:E,type:"open-commit",id:o(),payload:{sha:i}}):s("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:i})=>{let l=i.trim();if(!l||l.length>gt)return s(`Base must contain 1 to ${gt} characters.`);return e({channel:m,v:E,type:"open-walkthrough",id:o(),payload:{base:l}})}});var mt=2000;var hr=["file","directory","other","missing"],Et=(e)=>Boolean(e&&"sessionId"in e),_t=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Pe=500,Ge=32000,yr=16000,vr=128,br=200,Ar=2000,xr=16000,Or=80,Cr=200,kr=16000;var Ir=2000;var Tt=20000,Ue=1024,we=2000000;var Ne=64000,Le=8000,ft=4000;var Rt=960000;var Mr=999,Pr=1e4,Ee=500,Gr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ur=["stopped","starting","ready","failed"],oo=new Set(Gr),wr=(e)=>oo.has(e),Nr=(e)=>e&&wr(e)?e:"HOST_REJECTED",se=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(se);if(Object(e)===e)return Object.values(e).every(se);return!1},Lr=(e)=>se(e)&&JSON.stringify(e).length<=kr,Rr=(e)=>e?.trim().slice(0,Cr)??"",ne=(e)=>{let o=e.id.trim().slice(0,vr),s=e.title.trim().slice(0,br),i=e.url.trim().slice(0,Ar),l=e.text?.trim().slice(0,xr),S=e.author?.trim().slice(0,Or),T=e.kind==="pull"?"pull":"issue",_={providerId:e.providerId.trim(),id:o,title:s||o,url:i,kind:T};if(l)_.text=l;if(S)_.author=S;if(T==="pull"){let k=Rr(e.branches?.head),w=Rr(e.branches?.base);if(k&&w)_.branches={head:k,base:w}}if(Lr(e.data))_.data=e.data;return _},ht=(e)=>{let o=ne(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},yt=(e)=>{let o={text:e.text.trim().slice(0,yr)};if(e.send)o.send=!0;return o},vt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Mr,Math.max(0,Math.round(e)))},bt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Pr,Math.max(0,Math.ceil(e)))};var ie=(e)=>e.length>0&&e.length<=Ue&&!e.includes("\x00")&&!e.includes("\\");var De=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Ir)return!1;return!e.split("/").some((s)=>s==="."||s==="..")},so=new Set(Ur),At=(e)=>Boolean(e&&"status"in e&&so.has(String(e.status))&&!("body"in e)),He=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),xt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Ot=(e)=>Boolean(e&&"written"in e&&e.written===!0),Ct=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),no=new Set(hr),kt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&no.has(String(e.kind))&&Number.isFinite(e.size)),It=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),io=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),ao=(e)=>Object(e)===e?e:null,St=(e)=>String(e)===e&&e.length>0,lo=(e)=>{if(!St(e.id))return null;if(e.ok===!0){let o={channel:m,v:E,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&St(e.error))return{channel:m,v:E,type:"result",id:e.id,ok:!1,error:e.error,code:Nr(St(e.code)?e.code:void 0)};return null},Mt=(e)=>{let o=ao(e);if(!o||o.channel!==m||o.v!==E)return null;if(o.type==="result")return lo(o);if(!io.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Dr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),uo=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class c extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Hr=()=>Promise.reject(new c("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Fe=()=>Promise.reject(new c("BAD_PATH",`File path must be 1 to ${Ue} characters without NUL or backslash.`)),Ve=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new c("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},g=(e)=>(e.value+=1,`mg-${e.value}`),Pt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new c("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??((t)=>t===o.parent),i=e.requestTimeoutMs??Tt,l=new Set,S=new Set,T=new Set,_=new Set,k=new Set,w=new Set,ue=new Set,Te=new Set,fe=new Set,Re=new Set,he=new Set,Z=new Set,Je=[],ce=null,pe=null,ye=new Set,ve=new Set,de=null,ge=null,Qe=!1,ee=new Map,te=new Map,re=new Map,F=!1,d={value:0},p=null,B=null,Se=!1,me=!1,Kt=null,N=null,jt=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},G=(t)=>{o.parent.postMessage(t,"*")},zt=()=>{if(F||o.parent===o||Z.size===0||p?.features?.lateGenerateResults!==!0)return;G({channel:m,v:E,type:"generate-late-listen"})},h=(t,r)=>{for(let u of t)try{u(r)}catch(a){console.error(a)}},Jt=(t)=>{if(!(t instanceof MessageEvent))return;if(!s(t.source))return;let r=Mt(t.data);if(!r)return;if(r.type==="workspace"){let a=te.get(r.payload.subscriptionId);if(a)h([a],r.payload.snapshot);return}if(r.type==="shells"){let a=re.get(r.payload.subscriptionId);if(a)h([a],r.payload.snapshot);return}if(r.type==="microphone-audio"){N?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let a=N;if(!a)return;N=null,a.release(),h(a.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(p=r.payload,B=jt(r.payload.session),h(l,r.payload),h(S,r.payload.directory),h(T,r.payload.session),B)h(_,B);if(h(k,r.payload.connection),h(w,r.payload.settings),h(ue,r.payload.item),r.payload.block)h(Te,r.payload.block);zt();return}if(r.type==="service-event"){h(fe,r.payload);return}if(r.type==="generate-late"){if(Z.size===0)Je.push(r.payload);else h(Z,r.payload);return}if(r.type==="directory"){if(p)p={...p,directory:r.payload.directory};h(S,r.payload.directory);return}if(r.type==="session"){if(p)p={...p,session:r.payload.session};if(!r.payload.session)B=null;else if(B?.sessionId!==r.payload.session.id)B=jt(r.payload.session);h(T,r.payload.session);return}if(r.type==="session-lifecycle"){B=r.payload,h(_,r.payload);return}if(r.type==="connection"){if(p)p={...p,connection:r.payload.connection};h(k,r.payload.connection);return}if(r.type==="settings"){if(p)p={...p,settings:r.payload.settings};h(w,r.payload.settings);return}if(r.type==="item"){if(p)p={...p,item:r.payload.item};h(ue,r.payload.item);return}if(r.type==="status-control-event"){h(Re,r.payload);return}if(r.type==="popover-closed"){h(he,r.payload);return}if(r.type==="action"){let a=(R)=>{if(!F)G({channel:m,v:E,type:"action-result",id:r.id,payload:R})},f=pe;if(!f){a({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>f(r.payload)).then(()=>a({ok:!0}),(R)=>{let y=(R instanceof Error?R.message:String(R)).trim();a({ok:!1,error:(y||"Action failed.").slice(0,Ee)})});return}if(r.type==="file-open"){let a=r.payload;if(ge&&gr(ge,a))return;ge=a,h(ye,r.payload);return}if(r.type==="file-saved"){h(ve,r.payload.version);return}if(r.type==="file-snapshot"){let a=(y)=>{if(!F)G({channel:m,v:E,type:"file-snapshot-result",id:r.id,payload:y})},f=(y)=>a({error:(y.trim()||"Could not read the edited file.").slice(0,Ee)}),R=de;if(!R){f("This extension does not edit files.");return}Promise.resolve().then(()=>R(r.payload.purpose)).then((y)=>{if(ct(y)>ke){f(`The file is over ${ke} ${"bytes"in y?"bytes":"characters"}.`);return}if(y.version.length>Ie){f(`The snapshot version is over ${Ie} characters.`);return}a({snapshot:"bytes"in y?{bytes:y.bytes,version:y.version}:{content:y.content,version:y.version}})},(y)=>f(y instanceof Error?y.message:String(y)));return}if(r.type==="resolve"){let a=(R)=>{G({channel:m,v:E,type:"resolve-result",id:r.id,payload:R})},f=ce;if(!f){a({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>f(r.payload)).then((R)=>a({item:R?ne(R):null}),(R)=>{let y=(R instanceof Error?R.message:String(R)).trim();a({error:(y||"Command failed.").slice(0,Ee)})});return}let u=ee.get(r.id);if(!u)return;if(clearTimeout(u.timer),ee.delete(r.id),r.ok){u.resolve(r.payload);return}u.reject(new c(r.code,r.error))};o.addEventListener("message",Jt),G({channel:m,v:E,type:"hello"});let P=(t,r=i)=>{if(F||o.parent===o)return Promise.reject(new c("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((u,a)=>{let f=setTimeout(()=>{ee.delete(t.id),a(new c("HOST_TIMEOUT","Host did not answer in time."))},r);ee.set(t.id,{resolve:u,reject:a,timer:f}),G(t)})},O=(t)=>P(t).then(()=>{return}),b={channel:m,v:E},Ye=(t)=>{if(!F&&o.parent!==o)G(t)},Qt=()=>Ye({...b,type:"file-save"}),Ze=()=>{if(!F&&o.parent!==o)G({...b,type:"microphone-close",id:g(d)})},Zr=async()=>{if(N)throw new c("HOST_REJECTED","The microphone is already open in this frame.");if(p?.features?.microphone!==!0)throw new c("UNSUPPORTED","This Magio cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new c("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<it||r.sampleRate>at)throw r.close().catch(()=>{return}),new c("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let u=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,a=nr(Math.round(r.sampleRate/4)),f=r.createScriptProcessor(1024,1,1);f.onaudioprocess=(H)=>a.pull(H.outputBuffer.getChannelData(0));let R=r.createMediaStreamDestination();f.connect(R);let y=new Set,oe={queue:a,endedListeners:y,release:()=>{f.onaudioprocess=null,f.disconnect(),a.clear();for(let H of R.stream.getTracks())H.stop();r.close().catch(()=>{return})}};N=oe;try{let H=await P({...b,type:"microphone-open",id:g(d),payload:{sampleRate:r.sampleRate}},lt);if(!H||!("opened"in H)||H.opened!==!0)throw new c("HOST_REJECTED","Host did not open the microphone.");if(await u,N!==oe)throw new c("DISCONNECTED","The microphone closed while it was opening.")}catch(H){if(N===oe)N=null;throw oe.release(),Ze(),H}return{stream:R.stream,close:()=>{if(N!==oe)return;N=null,oe.release(),Ze()},onEnded:(H)=>(y.add(H),()=>{y.delete(H)})}},Yt=(t)=>{if(!Dr(t)||!uo(t))return;t.preventDefault(),Qt()},Zt=(t)=>{if(!Dr(t)||t.key!=="Escape"||p?.surface!=="popover"||!p.popover)return;t.preventDefault(),or(p.popover.id,"escape").catch(()=>{return})},be=()=>{let t=p?.surface==="popover"?p.popover:void 0;if(!t)return;let r=Se||me;if(Kt===r)return;Kt=r,sr(t.id,r).catch(()=>{return})},Ae=()=>{if(p?.surface!=="popover"||Se)return;Se=!0,be()},er=(t)=>{if(p?.surface!=="popover"||t.relatedTarget!==null||!Se)return;Se=!1,be()},tr=()=>{if(p?.surface!=="popover"||me)return;me=!0,be()},rr=()=>{if(p?.surface!=="popover"||!me)return;me=!1,be()},V=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new c("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},et=async(t)=>{if(t.kind!=="projects")V(t.projectId);let r=await P({...b,type:"workspace-read",id:g(d),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new c("HOST_REJECTED","Host did not return workspace data.");return r},tt=async(t,r)=>{if(t.kind!=="projects")V(t.projectId);let u=g(d);te.set(u,r);try{await O({...b,type:"workspace-subscribe",id:g(d),payload:{subscriptionId:u,query:t}})}catch(a){if(te.delete(u),!F)G({...b,type:"workspace-unsubscribe",id:g(d),payload:{subscriptionId:u}});throw a}return()=>{if(!te.delete(u)||F)return;G({...b,type:"workspace-unsubscribe",id:g(d),payload:{subscriptionId:u}})}},eo=async(t,r)=>{if(t.kind==="session")V(t.sessionId);if(t.kind==="project")V(t.projectId);let u=g(d);re.set(u,r);try{await O({...b,type:"shells-subscribe",id:g(d),payload:{subscriptionId:u,scope:t}})}catch(a){if(re.delete(u),!F)G({...b,type:"shells-unsubscribe",id:g(d),payload:{subscriptionId:u}});throw a}return()=>{if(!re.delete(u)||F)return;G({...b,type:"shells-unsubscribe",id:g(d),payload:{subscriptionId:u}})}},xe=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>st))throw new c("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!se(t.value))throw new c("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>nt)throw new c("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&p?.features?.deviceStorage!==!0)throw new c("UNSUPPORTED","This host does not support device storage.");let r=await P({...b,type:"storage",id:g(d),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new c("HOST_REJECTED","Host did not return storage data.");return r},or=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new c("UNSUPPORTED","This host does not support popovers.")):O({...b,type:"popover-close",id:g(d),payload:r?{id:t,reason:r}:{id:t}}),sr=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new c("UNSUPPORTED","This host does not support popovers.")):O({...b,type:"popover-anchor",id:g(d),payload:{id:t,active:r}});return o.addEventListener("keydown",Zt,!0),o.addEventListener("pointerover",Ae),o.addEventListener("pointermove",Ae),o.addEventListener("pointerout",er),o.addEventListener("focus",tr),o.addEventListener("blur",rr),{onAction:(t)=>(pe=t,()=>{if(pe===t)pe=null}),listProjects:async()=>{let t=await et({kind:"projects"});if(t.kind!=="projects")throw new c("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await et({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new c("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await et({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new c("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>tt({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>tt({kind:"worktrees",projectId:t},(u)=>{if(u.kind==="worktrees")r(u)}),onSessions:(t,r)=>tt({kind:"sessions",projectId:t},(u)=>{if(u.kind==="sessions")r(u)}),onRunningShells:(t,r)=>eo(t,r),readShellOutput:async(t,r)=>{V(t,Oe);let u=r?.cursor;if(u!==void 0&&(!Number.isInteger(u)||u<0))throw new c("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let a=r?.tailBytes;if(a!==void 0&&(!Number.isInteger(a)||a<1||a>Ce))throw new c("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ce}.`);let R=await P({...b,type:"shell-output",id:g(d),payload:{shellId:t,cursor:u,tailBytes:a}});if(!R||typeof R.output!=="string"||!Number.isFinite(R.cursor))throw new c("HOST_REJECTED","Host did not return shell output.");return R},stopShell:async(t)=>{if(V(t,Oe),(await P({...b,type:"shell-stop",id:g(d),payload:{shellId:t}}))?.stopped!==!0)throw new c("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{V(t),await O({...b,type:"open-session",id:g(d),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let u=Ve(r),a={op:"get",key:t};if(u)a.scope=u;let f=await xe(a);return f.op==="get"&&f.found?f.value:void 0},set:async(t,r,u)=>{let a=Ve(u),f={op:"set",key:t,value:r};if(a)f.scope=a;await xe(f)},delete:async(t,r)=>{let u=Ve(r),a={op:"delete",key:t};if(u)a.scope=u;await xe(a)},keys:async(t)=>{let r=Ve(t),u={op:"keys"};if(r)u.scope=r;let a=await xe(u);if(a.op!=="keys")throw new c("HOST_REJECTED","Expected storage keys.");return a.keys}},onReady:(t)=>{if(l.add(t),p)t(p);return()=>{l.delete(t)}},onDirectory:(t)=>{if(S.add(t),p)t(p.directory);return()=>{S.delete(t)}},onSession:(t)=>{if(T.add(t),p)t(p.session);return()=>{T.delete(t)}},onSessionLifecycle:(t)=>{if(_.add(t),B)t(B);return()=>{_.delete(t)}},onConnection:(t)=>{if(k.add(t),p)t(p.connection);return()=>{k.delete(t)}},onSettings:(t)=>{if(w.add(t),p)t(p.settings);return()=>{w.delete(t)}},onItem:(t)=>{if(ue.add(t),p)t(p.item);return()=>{ue.delete(t)}},onBlock:(t)=>{if(Te.add(t),p?.block)t(p.block);return()=>{Te.delete(t)}},onServiceEvent:(t)=>(fe.add(t),()=>{fe.delete(t)}),onStatusControl:(t)=>(Re.add(t),()=>{Re.delete(t)}),onPopoverClosed:(t)=>(he.add(t),()=>{he.delete(t)}),setStatusControls:(t)=>{if(p?.features?.statusControls!==!0)return Promise.reject(new c("UNSUPPORTED","This host does not support status controls."));if(!cr(t))return Promise.reject(new c("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return O({...b,type:"status-controls",id:g(d),payload:{controls:t}})},openPopover:(t)=>{if(p?.features?.popovers!==!0)return Promise.reject(new c("UNSUPPORTED","This host does not support popovers."));if(!dt(t))return Promise.reject(new c("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return O({...b,type:"popover-open",id:g(d),payload:t})},closePopover:or,setPopoverAnchorActive:sr,onResolve:(t)=>(ce=t,()=>{if(ce===t)ce=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Pe)return Promise.reject(new c("HOST_REJECTED",`Toast message must contain 1 to ${Pe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ge))return Promise.reject(new c("HOST_REJECTED",`Toast copy text must contain 1 to ${Ge} characters.`));return O({channel:m,v:E,type:"toast",id:g(d),payload:{...t,message:r}})},openUrl:(t)=>O({channel:m,v:E,type:"open-url",id:g(d),payload:{url:t}}),...fr(O,()=>g(d),(t)=>Promise.reject(new c("HOST_REJECTED",t))),answerBlock:(t)=>O({channel:m,v:E,type:"block-answer",id:g(d),payload:{text:t.trim().slice(0,mt)}}),openSurface:(t)=>O({channel:m,v:E,type:"open-surface",id:g(d),payload:{surfaceId:t}}),writeClipboard:(t)=>O({channel:m,v:E,type:"clipboard-write",id:g(d),payload:{text:t}}),compose:(t)=>O({channel:m,v:E,type:"compose",id:g(d),payload:t}),attach:(t)=>O({channel:m,v:E,type:"attach",id:g(d),payload:ne(t)}),startSession:async(t)=>{if(t.projectId!==void 0)V(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")V(r.directory);else{if(r.name!==void 0)V(r.name,200);if(r.baseBranch!==void 0)V(r.baseBranch,200)}let u=await P({channel:m,v:E,type:"start-session",id:g(d),payload:ht(t)},e.requestTimeoutMs??180000);if(!Et(u))throw new c("HOST_REJECTED","Host did not return a session.");return u},prompt:(t)=>P({channel:m,v:E,type:"prompt",id:g(d),payload:yt(t)}).then((r)=>{if(!_t(r))throw new c("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>O({channel:m,v:E,type:"session-link",id:g(d),payload:ne(t)}),close:()=>O({channel:m,v:E,type:"close",id:g(d)}),oauthStart:()=>O({channel:m,v:E,type:"oauth-start",id:g(d)}),oauthDisconnect:()=>O({channel:m,v:E,type:"oauth-disconnect",id:g(d)}),request:(t)=>(De(t.path)?P({channel:m,v:E,type:"request",id:g(d),payload:t}):Hr()).then((r)=>{if(!He(r))throw new c("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(De(t.path)?P({channel:m,v:E,type:"service-request",id:g(d),payload:t}):Hr()).then((r)=>{if(!He(r))throw new c("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>P({channel:m,v:E,type:"service-status",id:g(d)}).then((t)=>{if(!At(t))throw new c("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(ie(t)?P({channel:m,v:E,type:"file-read",id:g(d),payload:{path:t}}):Fe()).then((r)=>{if(!xt(r))throw new c("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!ie(t))return Fe();if(r.length>we)return Promise.reject(new c("FILE_TOO_LARGE",`Content is over ${we} characters.`));return P({channel:m,v:E,type:"file-write",id:g(d),payload:{path:t,content:r}}).then((u)=>{if(!Ot(u))throw new c("HOST_REJECTED","Host did not confirm the write.");return u})},listDir:(t)=>(ie(t)?P({channel:m,v:E,type:"file-list",id:g(d),payload:{path:t}}):Fe()).then((r)=>{if(!Ct(r))throw new c("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(ie(t)?P({channel:m,v:E,type:"file-stat",id:g(d),payload:{path:t}}):Fe()).then((r)=>{if(!kt(r))throw new c("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),u=t.system?.trim();if(r.length===0||r.length>Ne)return Promise.reject(new c("HOST_REJECTED",`Prompt must be 1 to ${Ne} characters.`));if(u!==void 0&&(u.length===0||u.length>Le))return Promise.reject(new c("HOST_REJECTED",`System prompt must be 1 to ${Le} characters.`));let a=t.maxOutputTokens===void 0?void 0:Math.min(ft,Math.max(1,Math.floor(t.maxOutputTokens)));if(a!==void 0&&!Number.isFinite(a))return Promise.reject(new c("HOST_REJECTED","maxOutputTokens must be a number."));let f={prompt:r};if(u!==void 0)f.system=u;if(a!==void 0)f.maxOutputTokens=a;return P({channel:m,v:E,type:"generate",id:g(d),payload:f},e.requestTimeoutMs??Rt).then((R)=>{if(!It(R))throw new c("HOST_REJECTED","Host did not return generated text.");return R})},onLateGenerateResult:(t)=>{Z.add(t);for(let r of Je.splice(0))h([t],r);return zt(),()=>{Z.delete(t)}},openMicrophone:Zr,setBadge:(t)=>O({channel:m,v:E,type:"badge",id:g(d),payload:{count:vt(t)}}),setHeight:(t)=>O({channel:m,v:E,type:"resize",id:g(d),payload:{height:bt(t)}}),onFileOpen:(t)=>{if(ye.add(t),!Qe)Qe=!0,o.addEventListener("keydown",Yt,!0);if(ge)t(ge);return()=>{ye.delete(t)}},onFileSnapshot:(t)=>(de=t,()=>{if(de===t)de=null}),onFileSaved:(t)=>(ve.add(t),()=>{ve.delete(t)}),reportFileChange:(t)=>Ye({...b,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Qt,reportFileUnsupported:()=>Ye({...b,type:"file-unsupported"}),dispose:()=>{for(let t of te.keys())G({...b,type:"workspace-unsubscribe",id:g(d),payload:{subscriptionId:t}});te.clear();for(let t of re.keys())G({...b,type:"shells-unsubscribe",id:g(d),payload:{subscriptionId:t}});if(re.clear(),N)Ze(),N.release(),N=null;if(F=!0,ce=null,pe=null,de=null,ye.clear(),ve.clear(),Qe)o.removeEventListener("keydown",Yt,!0);o.removeEventListener("message",Jt),o.removeEventListener("keydown",Zt,!0),o.removeEventListener("pointerover",Ae),o.removeEventListener("pointermove",Ae),o.removeEventListener("pointerout",er),o.removeEventListener("focus",tr),o.removeEventListener("blur",rr);for(let t of ee.values())clearTimeout(t.timer),t.reject(new c("HOST_UNAVAILABLE","Host client was disposed."));ee.clear(),l.clear(),S.clear(),T.clear(),_.clear(),k.clear(),w.clear(),ue.clear(),Te.clear(),fe.clear(),Re.clear(),he.clear(),Z.clear(),Je.length=0}}};var Fr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var rs=new Set(Fr);var Vr=["none","agent","user"];var ss=new Set(Vr);var co=[["--mg-bg","background"],["--mg-elevated","elevated"],["--mg-fg","foreground"],["--mg-muted","muted"],["--mg-subtle","subtle"],["--mg-border","border"],["--mg-hover","hover"],["--mg-selection","selection"],["--mg-focus","focus"],["--mg-primary","primary"],["--mg-muted-surface","mutedSurface"],["--mg-elevated-fg","elevatedForeground"],["--mg-active","active"],["--mg-selection-fg","selectionForeground"],["--mg-primary-fg","primaryForeground"],["--mg-primary-text","primaryText"],["--mg-success-text","successText"],["--mg-warning-text","warningText"],["--mg-error-text","errorText"],["--mg-info-text","infoText"],["--mg-success","success"],["--mg-warning","warning"],["--mg-error","error"],["--mg-info","info"],["--mg-font","font"],["--mg-mono","mono"],["--mg-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],po=[["--mg-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--mg-syntax-string","--syntax-string","syntaxString"],["--mg-syntax-number","--syntax-number","syntaxNumber"],["--mg-syntax-function","--syntax-function","syntaxFunction"],["--mg-syntax-type","--syntax-type","syntaxType"],["--mg-syntax-comment","--syntax-comment","syntaxComment"],["--mg-syntax-variable","--syntax-variable","syntaxVariable"],["--mg-syntax-operator","--syntax-operator","syntaxOperator"]],Br=(e,o)=>{o.style.colorScheme=e.mode;for(let[s,i]of co)o.style.setProperty(s,e.tokens[i]);for(let[s,i,l]of po){let S=e.tokens[l]??"";o.style.setProperty(s,S),o.style.setProperty(i,S)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Gt=(e,o)=>{if(Br(e.theme,o),o.dataset)o.dataset.mgSurface=e.surface,o.dataset.mgTheme=e.theme.mode};var go={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},v=(e,o)=>`var(--${e}, var(--mg-${go[e]}, ${o}))`,X=v("surface-background","transparent"),We=v("surface-elevated","transparent"),ae=v("surface-elevated-foreground","inherit"),L=v("surface-foreground","inherit"),A=v("surface-muted-foreground","gray"),So=v("surface-muted","transparent"),z=v("interactive-border","currentColor"),U=v("interactive-hover","transparent"),J=v("interactive-active","transparent"),Ut=v("interactive-selection","transparent"),wt=v("interactive-selection-foreground","inherit"),W=v("primary","currentColor"),Nt=v("primary-text","inherit"),Lt=v("error-text","inherit"),mo=v("font-sans","inherit"),Dt=v("font-mono","monospace"),qr=v("radius","9px"),Ht=`calc(${qr} - 2px)`,Wr=`calc(${qr} - 4px)`,x=(e,o,s="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${s})`,Xr=`background-image: linear-gradient(${U}, ${U});`,Ft=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--mg-sdk-field-lift);`,Vt="border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);",$r="box-shadow: var(--mg-sdk-lit);",Bt=`inset 0 0.5px 0 0 ${x(L,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Eo=`
:root {
  --mg-sdk-edge: ${x(L,16)};
  --mg-sdk-field-bg: ${We};
  --mg-sdk-raised-bg: ${X};
  --mg-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --mg-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --mg-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --mg-sdk-float-edge: rgb(0 0 0 / 0.14);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-mg-theme="dark"] {
  --mg-sdk-edge: ${x(L,14)};
  --mg-sdk-field-bg: ${x(X,50,We)};
  --mg-sdk-raised-bg: ${We};
  --mg-sdk-field-lift: ${Bt};
  --mg-sdk-raised-lift: ${Bt};
  --mg-sdk-lit: ${Bt};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Be=(e)=>{let o=v(`status-${e}`,"currentColor");return`
.mg-sdk[data-tone="${e}"], .mg-sdk [data-tone="${e}"] { --mg-sdk-tone: ${o}; --mg-sdk-tone-text: ${v(`${e}-text`,"inherit")}; }`},n=(e)=>`calc(${e}rem / 14)`,_o=`
.mg-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.mg-sdk *, .mg-sdk *::before, .mg-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.mg-sdk) :where(button, input, textarea), :where(button.mg-sdk, input.mg-sdk, textarea.mg-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.mg-sdk) :where(button), :where(button.mg-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.mg-sdk button:disabled, button.mg-sdk:disabled, .mg-sdk[aria-disabled="true"], .mg-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.mg-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${n(8)}; height: ${n(32)}; padding: 0 ${n(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.mg-sdk-btn[data-size="sm"] { gap: ${n(6)}; height: ${n(28)}; padding: 0 ${n(10)}; font-size: 0.8125rem; }
.mg-sdk-btn[data-size="xs"] { gap: ${n(4)}; height: ${n(24)}; padding: 0 ${n(8)}; font-size: 0.75rem; }
.mg-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.mg-sdk-btn > .mg-sdk-spinner-ring { width: ${n(14)}; height: ${n(14)}; }

.mg-sdk-field { display: flex; flex-direction: column; gap: ${n(4)}; min-width: 0; }
.mg-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.mg-sdk-field-note { font-size: 0.75rem; }
.mg-sdk-input { display: block; width: 100%; min-width: 0; height: ${n(32)}; padding: 0 ${n(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.mg-sdk-input { height: auto; padding: ${n(8)} ${n(10)}; resize: vertical; }

.mg-sdk-search { position: relative; min-width: 0; }
.mg-sdk-search .mg-sdk-input { padding-left: ${n(34)}; padding-right: ${n(34)}; }
.mg-sdk-search-icon { position: absolute; left: ${n(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.mg-sdk-search-clear { position: absolute; right: ${n(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${n(24)}; height: ${n(24)}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-clear { display: inline-flex; }

.mg-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${n(4)}; min-width: 0; }
.mg-sdk-trigger { display: inline-flex; align-items: center; gap: ${n(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${n(28)}; padding: 0 ${n(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.mg-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-trigger-chevron { flex: 0 0 auto; }
.mg-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${n(2)}; min-width: ${n(160)}; max-width: calc(100vw - ${n(16)}); max-height: min(${n(320)}, calc(100vh - ${n(16)})); overflow: auto; padding: ${n(4)}; border: 1px solid transparent; }
.mg-sdk-popup-search { flex: 0 0 auto; padding: ${n(2)} ${n(2)} ${n(4)}; }
.mg-sdk-popup-search .mg-sdk-input { height: ${n(28)}; font-size: 0.8125rem; }
.mg-sdk-option { display: flex; align-items: center; gap: ${n(8)}; width: 100%; padding: ${n(6)} ${n(8)}; font-size: 0.8125rem; text-align: left; }
.mg-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.mg-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${n(14)}; visibility: hidden; }
.mg-sdk-option[aria-selected="true"] > .mg-sdk-option-check { visibility: visible; }
.mg-sdk-popup-empty { padding: ${n(8)}; font-size: 0.8125rem; }

.mg-sdk-check { display: inline-flex; align-items: flex-start; gap: ${n(8)}; width: 100%; text-align: left; }
.mg-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${n(14)}; height: ${n(14)}; margin-top: ${n(3)}; border: 1px solid transparent; }
.mg-sdk-check-box > svg { display: none; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box > svg { display: block; }
.mg-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${n(36)}; height: ${n(20)}; --mg-sdk-thumb-travel: ${n(16)}; }
.mg-sdk-check-thumb::after { content: ""; position: absolute; top: ${n(2)}; left: ${n(2)}; width: ${n(16)}; height: ${n(16)}; }
.mg-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.mg-sdk-check-label { font-size: 0.875rem; }
.mg-sdk-check-desc { font-size: 0.75rem; }

.mg-sdk-tabs { display: inline-flex; gap: ${n(2)}; padding: ${n(2)}; max-width: 100%; overflow: auto; }
.mg-sdk-tab { display: inline-flex; align-items: center; gap: ${n(6)}; height: ${n(28)}; padding: 0 ${n(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.mg-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.mg-sdk-badge { display: inline-flex; align-items: center; padding: ${n(1)} ${n(6)}; font-size: ${n(11)}; font-weight: 500; line-height: ${n(16)}; white-space: nowrap; }

.mg-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.mg-sdk-row { display: flex; align-items: center; gap: ${n(8)}; width: 100%; padding: ${n(6)} ${n(8)}; text-align: left; }
.mg-sdk-row-lead { flex: 0 0 auto; width: ${n(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.mg-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.mg-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.mg-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.mg-sdk-list-empty { padding: ${n(16)} ${n(8)}; text-align: center; font-size: 0.8125rem; }

.mg-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${n(4)}; padding: ${n(40)} ${n(16)}; text-align: center; }
.mg-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.mg-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.mg-sdk-empty-action { margin-top: ${n(12)}; }

@keyframes mg-sdk-spin { to { transform: rotate(360deg); } }
.mg-sdk-spinner { display: inline-flex; align-items: center; gap: ${n(8)}; font-size: 0.8125rem; }
.mg-sdk-spinner-ring { width: ${n(16)}; height: ${n(16)}; border: 2px solid transparent; animation: mg-sdk-spin .8s linear infinite; }
.mg-sdk-spinner[data-size="sm"] .mg-sdk-spinner-ring { width: ${n(12)}; height: ${n(12)}; }

.mg-sdk-banner { display: flex; align-items: flex-start; gap: ${n(12)}; padding: ${n(8)} ${n(12)}; border: 1px solid transparent; }
.mg-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${n(2)}; }
.mg-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.mg-sdk-banner-body { font-size: 0.8125rem; }
.mg-sdk-banner-action { flex: 0 0 auto; }

.mg-sdk-separator { display: flex; align-items: center; gap: ${n(8)}; width: 100%; margin: ${n(8)} 0; font-size: 0.75rem; }
.mg-sdk-separator::before, .mg-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.mg-sdk-separator[data-labeled="false"]::after { display: none; }
.mg-sdk-popup > .mg-sdk-separator { margin: ${n(4)} 0; }

.mg-sdk-progress { display: flex; flex-direction: column; gap: ${n(4)}; min-width: 0; }
.mg-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.mg-sdk-progress-track { height: ${n(6)}; overflow: hidden; }
.mg-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.mg-sdk-progress-value { display: inline-flex; align-items: center; gap: ${n(2)}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { font-weight: 600; }

.mg-sdk-menu { position: relative; display: inline-flex; }

.mg-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.mg-sdk-text img { display: block; max-width: 100%; margin: ${n(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .mg-sdk-btn, .mg-sdk-input { height: ${n(40)}; }
  .mg-sdk-btn[data-size="sm"], .mg-sdk-btn[data-size="xs"], .mg-sdk-trigger, .mg-sdk-tab, .mg-sdk-popup-search .mg-sdk-input { height: ${n(36)}; }
  .mg-sdk-input, .mg-sdk-popup-search .mg-sdk-input { font-size: max(16px, 0.875rem); }
  .mg-sdk-search-clear { width: ${n(36)}; height: ${n(36)}; right: 0; }
  .mg-sdk-row, .mg-sdk-option { min-height: ${n(44)}; }
  .mg-sdk-check { min-height: ${n(36)}; padding: ${n(8)} 0; }
}
`,Kr=`${Eo}
.mg-sdk { color: ${L}; font-family: ${mo}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${Xr} }
.mg-sdk-mono { font-family: ${Dt}; }
.mg-sdk-muted { color: ${A}; }
${Be("success")}${Be("warning")}${Be("error")}${Be("info")}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${W}; --mg-sdk-tone-text: ${Nt}; }

.mg-sdk-btn { border-radius: ${Ht}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${Wr}; }
.mg-sdk-btn[data-variant="default"] { color: ${Nt}; background: ${x(W,10,X)}; border-color: ${x(W,12)}; ${$r} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${x(W,16,X)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${x(W,22,X)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${So}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${J}, ${J}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${ae}; ${Vt} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${J}, ${J}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${U}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${J}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${v("status-error","red")}; color: ${Lt}; background: ${x("var(--mg-sdk-tone)",7,X)}; border-color: ${x("var(--mg-sdk-tone)",12)}; ${$r} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${x("var(--mg-sdk-tone)",9,X)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${x("var(--mg-sdk-tone)",11,X)}; box-shadow: none; }

.mg-sdk-field-note { color: ${A}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${Lt}; }
.mg-sdk-input { border-radius: ${Ht}; background: var(--mg-sdk-field-bg); color: ${ae}; ${Ft("var(--mg-sdk-edge)")} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${A}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${Ft(x(L,26),"1px")} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${Ft(v("status-error","red"),"1px")} }
.mg-sdk-input[data-mono="true"] { font-family: ${Dt}; }

.mg-sdk-search-icon { color: ${A}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${W}; }
.mg-sdk-search-clear { border-radius: ${Wr}; color: ${A}; }
.mg-sdk-search-clear:hover { background: ${U}; color: ${L}; }

.mg-sdk-trigger { border-radius: ${Ht}; background: var(--mg-sdk-raised-bg); color: ${ae}; ${Vt} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${J}, ${J}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.mg-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${ae}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${We}; background-clip: padding-box; color: ${ae}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${U}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ut}; color: ${wt}; }
.mg-sdk-option-check { color: ${L}; }
.mg-sdk-option[data-destructive="true"] { color: ${Lt}; }
.mg-sdk-option[data-destructive="true"][data-active="true"] { background: ${x(v("status-error","red"),10)}; }
.mg-sdk-option-hint { color: ${A}; }
.mg-sdk-popup-empty { color: ${A}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.mg-sdk-check-box { border-color: ${z}; border-radius: 4px; color: ${L}; transition: border-color 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box { border-color: ${x(L,60,z)}; }
.mg-sdk-check-thumb { border-radius: 9999px; background: ${z}; transition: background 150ms ease-out; }
.mg-sdk-check-thumb::after { border-radius: 9999px; background: ${X}; transition: transform 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb { background: ${W}; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb::after { transform: translateX(var(--mg-sdk-thumb-travel, 16px)); }
.mg-sdk-check:focus-visible { box-shadow: none; }
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${Xr} }
.mg-sdk-check-desc { color: ${A}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${x(L,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${L}; }
.mg-sdk-tab[aria-selected="true"] { color: ${wt}; background: ${Ut}; border-color: ${z}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${ae}; background: var(--mg-sdk-raised-bg); ${Vt} }
.mg-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${x(L,6)}; color: ${A}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${x("var(--mg-sdk-tone)",15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${U}; }
.mg-sdk-row[aria-selected="true"] { background: ${Ut}; color: ${wt}; }
.mg-sdk-row-lead { font-family: ${Dt}; color: ${A}; }
.mg-sdk-row-sub { color: ${A}; }
.mg-sdk-row-meta { color: ${A}; }
.mg-sdk-row[aria-selected="true"] .mg-sdk-row-lead, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-sub, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-meta { color: inherit; opacity: .75; }
.mg-sdk-list-empty { color: ${A}; }

.mg-sdk-empty-body { color: ${A}; }

.mg-sdk-spinner { color: ${A}; }
.mg-sdk-spinner-ring { border-color: ${z}; border-top-color: ${W}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.mg-sdk-banner { border-color: transparent; border-radius: 8px; background: ${x("var(--mg-sdk-tone)",10)}; }
.mg-sdk-banner-title { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); }
.mg-sdk-banner-body { color: ${A}; }

.mg-sdk-separator { color: ${A}; }
.mg-sdk-separator::before, .mg-sdk-separator::after { background: ${x(z,40)}; }

.mg-sdk-progress-label { color: ${A}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.mg-sdk-progress-track { border-radius: 9999px; background: ${x(L,6)}; }
.mg-sdk-progress-fill { border-radius: 9999px; background: var(--mg-sdk-tone, ${W}); }
.mg-sdk-progress-track[aria-valuenow="100"] > .mg-sdk-progress-fill:not([data-tone]) { background: ${v("status-success","currentColor")}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { color: ${v("success-text","inherit")}; }

.mg-sdk-text a { color: ${Nt}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${x(z,60)}; }
`,I=`
${rt}
${_o}
${Kr}`;var jr="mg-sdk-ui-style";var M=(e)=>{let o=document.getElementById(jr);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}ot(document);let s=document.createElement("style");s.id=jr,s.textContent=e,document.head.appendChild(s)},C=(e,o)=>{let s=document.createElement(e);if(o)s.className=o;return s},q=(e)=>{let o=C("button",e);return o.type="button",o},D=(e,o)=>{let s=o??"";if(e.textContent!==s)e.textContent=s};var To=()=>{let e=document.createElement("span");return e.className="mg-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},K=(e,o)=>{M(I);let s=o,i=q("mg-sdk mg-sdk-btn"),l=To(),S=document.createElement("span");i.append(S),e.append(i);let T=()=>{if(i.dataset.variant=s.variant??"default",i.dataset.size=s.size??"default",i.disabled=Boolean(s.disabled)||Boolean(s.loading),i.dataset.loading=s.loading?"true":"false",i.setAttribute("aria-busy",s.loading?"true":"false"),s.loading&&l.parentNode!==i)i.prepend(l);else if(!s.loading&&l.parentNode===i)l.remove();D(S,s.label)},_=()=>{if(s.disabled||s.loading)return;s.onClick()};return i.addEventListener("click",_),T(),{update:(k)=>{s={...s,...k},T()},dispose:()=>{i.removeEventListener("click",_),i.remove()}}};var Wt=(e,o)=>{M(I);let s=o,i=C("div","mg-sdk mg-sdk-empty"),l=C("h2","mg-sdk-empty-title"),S=C("p","mg-sdk-empty-body"),T=C("div","mg-sdk-empty-action");i.append(l,S,T),e.append(i);let _=null,k=()=>{if(D(l,s.title),D(S,s.body),S.hidden=!s.body,T.hidden=!s.action,!s.action){_?.dispose(),_=null;return}let w={label:s.action.label,onClick:s.action.onClick};if(_)_.update(w);else _=K(T,{...w,variant:"outline",size:"sm"})};return k(),{update:(w)=>{s={...s,...w},k()},dispose:()=>{_?.dispose(),_=null,i.remove()}}};var vo=/^(\s*[-*+] )\[( |x|X)\] ?(.*)$/,zr=(e)=>e.split(`
`).map((o)=>{let s=vo.exec(o);return s?{kind:"item",prefix:s[1]??"- ",done:s[2]!==" ",text:s[3]??""}:{kind:"text",text:o}}),Jr=(e)=>e.map((o)=>o.kind==="text"?o.text:`${o.prefix}[${o.done?"x":" "}] ${o.text}`).join(`
`),je=(e)=>{let o=2166136261;for(let s=0;s<e.length;s+=1)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return`${e.length}:${(o>>>0).toString(16)}`},Qr=(e,o)=>{let s=-1,i="- ";e.forEach((_,k)=>{if(_.kind!=="item")return;s=k,i=_.prefix});let l={kind:"item",prefix:i,done:!1,text:o};if(s>=0)return[...e.slice(0,s+1),l,...e.slice(s+1)];return[...e.at(-1)?.kind==="text"&&e.at(-1)?.text===""?e.slice(0,-1):[...e],l,{kind:"text",text:""}]};var Y=Pt(),Q=document.querySelector("#root");if(!Q)throw Error("Missing root");var Yr=document.createElement("style");Yr.textContent=`
  html, body { margin: 0; height: 100%; background: var(--mg-bg); color: var(--mg-fg); font-family: var(--mg-font); font-size: 13px; }
  #root { box-sizing: border-box; height: 100%; overflow: auto; padding: 16px 20px; }
  .note { margin: 2px 0; color: var(--mg-muted); white-space: pre-wrap; min-height: 1em; }
  .item { display: flex; align-items: center; gap: 8px; margin: 2px 0; }
  .item input[type="checkbox"] { width: 16px; height: 16px; margin: 0; accent-color: var(--mg-primary); }
  .item input[type="text"] { flex: 1; min-width: 0; border: 1px solid transparent; border-radius: var(--mg-radius); padding: 4px 6px;
    background: transparent; color: inherit; font: inherit; }
  .item input[type="text"]:hover { border-color: var(--mg-border); }
  .item input[type="text"]:focus { outline: none; border-color: var(--mg-focus); background: var(--mg-elevated); }
  .item.done input[type="text"] { color: var(--mg-muted); text-decoration: line-through; }
  .item .remove { visibility: hidden; }
  .item:hover .remove, .item:focus-within .remove { visibility: visible; }
  .actions { margin-top: 12px; }
`;document.head.append(Yr);Y.onReady((e)=>Gt(e,document.documentElement));var j=[],le=!1,$t=Me(null),qt=()=>Jr(j),ze=()=>{Y.reportFileChange($t.observe(je(qt())))},Xt=()=>{if(Q.replaceChildren(),!j.some((o)=>o.kind==="item")&&le){Wt(Q,{title:"No items",body:"This checklist is empty."});return}if(j.forEach((o,s)=>{if(o.kind==="text"){let T=document.createElement("p");T.className="note",T.textContent=o.text,Q.append(T);return}let i=document.createElement("div");i.className=o.done?"item done":"item";let l=document.createElement("input");l.type="checkbox",l.checked=o.done,l.disabled=le,l.addEventListener("change",()=>{o.done=l.checked,i.className=o.done?"item done":"item",ze()});let S=document.createElement("input");if(S.type="text",S.value=o.text,S.readOnly=le,S.setAttribute("aria-label","Item"),S.addEventListener("input",()=>{o.text=S.value,ze()}),i.append(l,S),!le){let T=document.createElement("span");T.className="remove",K(T,{label:"Remove",variant:"ghost",size:"xs",onClick:()=>{j=j.filter((_,k)=>k!==s),ze(),Xt()}}),i.append(T)}Q.append(i)}),le)return;let e=document.createElement("div");e.className="actions",K(e,{label:"Add item",variant:"secondary",size:"sm",onClick:()=>{j=Qr(j,""),ze(),Xt();let o=Q.querySelectorAll('.item input[type="text"]');o.item(o.length-1)?.focus()}}),Q.append(e)};Y.onFileOpen((e)=>{if(e.encoding!=="text"){Y.reportFileUnsupported();return}j=zr(e.content),le=e.readOnly,$t=Me(je(qt())),Xt()});Y.onFileSnapshot(()=>{let e=qt();return{content:e,version:je(e)}});Y.onFileSaved((e)=>{Y.reportFileChange({dirty:$t.markSaved(e),edited:!1})});})();
