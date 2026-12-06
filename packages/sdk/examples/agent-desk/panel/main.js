(()=>{var m="magio.sdk",_=1;var Je=`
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
`;function Qe(e){let o=e.documentElement;if(o.hasAttribute("data-mg-scrollbar-activity"))return;o.setAttribute("data-mg-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",(i)=>{let a=i.target===e?o:i.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-mg-scrolling"))a.setAttribute("data-mg-scrolling","");let T=s.get(a);if(T!==void 0)clearTimeout(T);s.set(a,setTimeout(()=>{s.delete(a),a.removeAttribute("data-mg-scrolling")},1000))},{capture:!0,passive:!0})}var zr=`(${Qe.toString()})(document);`;var Ye=128,Ze=65536;var Ae=128;var be=65536;var et=8000,tt=192000,rt=120000;var Yt=(e)=>{let o=[],s=0,i=0;return{push:(a)=>{o.push(a),i+=a.length;while(i-s>e&&o.length>1){let T=o.shift();i-=T?.length??0,s=0}},pull:(a)=>{let T=0;while(T<a.length&&o.length>0){let d=o[0],l=Math.min(a.length-T,d.length-s);if(a.set(d.subarray(s,s+l),T),T+=l,s+=l,s>=d.length)o.shift(),i-=d.length,s=0}a.fill(0,T)},clear:()=>{o.length=0,s=0,i=0},get size(){return i-s}}};var rr=/^[a-z][a-z0-9-]{0,39}$/;var Zt=(e)=>Object(e)===e&&!Array.isArray(e),ot=(e,o)=>Object.keys(e).every((s)=>o.includes(s)),er=(e)=>String(e)===e&&e.length>=1&&e.length<=60,tr=(e)=>String(e)===e&&e.length>=1&&e.length<=80,or=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let s of e){if(!Zt(s)||!rr.test(s.id)||!er(s.label))return!1;if(s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1)return!1;if(o.has(s.id))return!1;if(o.add(s.id),s.kind==="button"){if(!ot(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!ot(s,["kind","id","label","value","options","disabled"]))return!1;if(!tr(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let i=new Set;for(let a of s.options){if(!Zt(a)||!ot(a,["value","label"])||!tr(a.value)||!er(a.label)||i.has(a.value))return!1;i.add(a.value)}if(!i.has(s.value))return!1}return!0};var sr=["{id}","{segment}","{segments+}"];var Do=new Set(sr);var nr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Wo=new Set(nr);var Oe=20000000,xe=256;var st=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,ir=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==o.bytes[s])return!1;return!0};var ar=/^[A-Za-z0-9_-]{1,80}$/;var ur=["left","right","top","bottom"];var lr=(e,o=0,s={remaining:16000})=>{if(--s.remaining<0||o>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of i)if(!lr(a,o+1,s))return!1;return!0},nt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(nt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(nt)}return String(e)===e||Number.isFinite(e)},it=(e)=>{try{if(String(e.id)!==e.id||!ar.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ur.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!lr(e.data)||!nt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var cr=/^[0-9a-f]{7,64}$/i,pr=(e)=>cr.test(e),at=255,dr=(e,o,s)=>({openSurface:(i,a)=>e({channel:m,v:_,type:"open-surface",id:o(),payload:a===void 0?{surfaceId:i}:{surfaceId:i,options:a}}),openCommit:(i)=>pr(i)?e({channel:m,v:_,type:"open-commit",id:o(),payload:{sha:i}}):s("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:i})=>{let a=i.trim();if(!a||a.length>at)return s(`Base must contain 1 to ${at} characters.`);return e({channel:m,v:_,type:"open-walkthrough",id:o(),payload:{base:a}})}});var lt=2000;var gr=["file","directory","other","missing"],ct=(e)=>Boolean(e&&"sessionId"in e),pt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ce=500,ke=32000,Er=16000,mr=128,_r=200,Ie=2000,Tr=16000,Rr=80,fr=200,yr=16000;var hr=2000;var dt=20000,Pe=1024,Ge=2000000;var Me=64000,Ue=8000,St=4000;var gt=960000;var vr=999,Ar=1e4,Se=500,br=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Or=["stopped","starting","ready","failed"],no=new Set(br),xr=(e)=>no.has(e),Cr=(e)=>e&&xr(e)?e:"HOST_REJECTED",te=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(te);if(Object(e)===e)return Object.values(e).every(te);return!1},kr=(e)=>te(e)&&JSON.stringify(e).length<=yr,Sr=(e)=>e?.trim().slice(0,fr)??"",K=(e)=>{let o=e.id.trim().slice(0,mr),s=e.title.trim().slice(0,_r),i=e.url.trim().slice(0,Ie),a=e.text?.trim().slice(0,Tr),T=e.author?.trim().slice(0,Rr),d=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:o,title:s||o,url:i,kind:d};if(a)l.text=a;if(T)l.author=T;if(d==="pull"){let U=Sr(e.branches?.head),D=Sr(e.branches?.base);if(U&&D)l.branches={head:U,base:D}}if(kr(e.data))l.data=e.data;return l},Et=(e)=>{let o=K(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},mt=(e)=>{let o={text:e.text.trim().slice(0,Er)};if(e.send)o.send=!0;return o},_t=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(vr,Math.max(0,Math.round(e)))},Tt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Ar,Math.max(0,Math.ceil(e)))};var re=(e)=>e.length>0&&e.length<=Pe&&!e.includes("\x00")&&!e.includes("\\");var we=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>hr)return!1;return!e.split("/").some((s)=>s==="."||s==="..")},io=new Set(Or),Rt=(e)=>Boolean(e&&"status"in e&&io.has(String(e.status))&&!("body"in e)),Ne=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),ft=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),yt=(e)=>Boolean(e&&"written"in e&&e.written===!0),ht=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),ao=new Set(gr),vt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&ao.has(String(e.kind))&&Number.isFinite(e.size)),At=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),uo=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),lo=(e)=>Object(e)===e?e:null,ut=(e)=>String(e)===e&&e.length>0,co=(e)=>{if(!ut(e.id))return null;if(e.ok===!0){let o={channel:m,v:_,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&ut(e.error))return{channel:m,v:_,type:"result",id:e.id,ok:!1,error:e.error,code:Cr(ut(e.code)?e.code:void 0)};return null},bt=(e)=>{let o=lo(e);if(!o||o.channel!==m||o.v!==_)return null;if(o.type==="result")return co(o);if(!uo.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Ir=(e,o,s,i)=>{let a={channel:m,v:_},T=(l)=>l!==void 0&&(!l.trim()||l.length>1024),d=()=>s("UNSUPPORTED","This Magio cannot target a session or remove a link.");return{sessionLink:(l)=>{if(T(l.sessionId))return s("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(l.sessionId!==void 0&&!i())return d();return e({...a,type:"session-link",id:o(),payload:{...K(l),sessionId:l.sessionId}})},sessionUnlink:({url:l,sessionId:U})=>{if(T(U))return s("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!i())return d();let D=l.trim().slice(0,Ie);if(!D)return s("BAD_PATH","A link URL is required.");return e({...a,type:"session-unlink",id:o(),payload:{url:D,sessionId:U}})}}};var Pr=(e)=>{if(!e||Object(e)!==e)return!1;let o=e;if(o.kind==="image"){let s=String(o.mime),i=String(o.dataUrl),a=o.background===null?null:String(o.background);return s===o.mime&&s.length>0&&i===o.dataUrl&&i.startsWith("data:")&&(a===null||a===o.background)}if(o.kind==="symbol"){let s=String(o.symbol),i=o.color===null?null:String(o.color);return s===o.symbol&&s.length>0&&(i===null||i===o.color)}return!1};var Gr=(e,o,s,i)=>{let a={channel:m,v:_},T=async(d)=>{if(d.kind!=="projects")s(d.projectId);let l=await e({...a,type:"workspace-read",id:o(),payload:d});if(!l||!("kind"in l)||!("state"in l)||l.kind!==d.kind)return i("Host did not return workspace data.");return l};return{listProjects:async()=>{let d=await T({kind:"projects"});if(d.kind!=="projects")return i("Expected projects.");return d},getProjectIcon:async(d)=>{s(d);let l=await e({...a,type:"project-icon",id:o(),payload:{projectId:d}});if(!Pr(l))return i("Host did not return a project icon.");return l},listWorktrees:async(d)=>{let l=await T({kind:"worktrees",projectId:d});if(l.kind!=="worktrees")return i("Expected worktrees.");return l},listSessions:async(d)=>{let l=await T({kind:"sessions",projectId:d});if(l.kind!=="sessions")return i("Expected sessions.");return l}}};var Mr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),po=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class p extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Ur=()=>Promise.reject(new p("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Le=()=>Promise.reject(new p("BAD_PATH",`File path must be 1 to ${Pe} characters without NUL or backslash.`)),De=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new p("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},E=(e)=>(e.value+=1,`mg-${e.value}`),Ot=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new p("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??((t)=>t===o.parent),i=e.requestTimeoutMs??dt,a=new Set,T=new Set,d=new Set,l=new Set,U=new Set,D=new Set,ie=new Set,Ee=new Set,me=new Set,_e=new Set,Te=new Set,J=new Set,$e=[],ae=null,ue=null,Re=new Set,fe=new Set,le=null,ce=null,qe=!1,Q=new Map,Y=new Map,Z=new Map,H=!1,g={value:0},S=null,V=null,pe=!1,de=!1,Ft=null,w=null,Bt=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},G=(t)=>{o.parent.postMessage(t,"*")},Vt=()=>{if(H||o.parent===o||J.size===0||S?.features?.lateGenerateResults!==!0)return;G({channel:m,v:_,type:"generate-late-listen"})},y=(t,r)=>{for(let c of t)try{c(r)}catch(u){console.error(u)}},Wt=(t)=>{if(!(t instanceof MessageEvent))return;if(!s(t.source))return;let r=bt(t.data);if(!r)return;if(r.type==="workspace"){let u=Y.get(r.payload.subscriptionId);if(u)y([u],r.payload.snapshot);return}if(r.type==="shells"){let u=Z.get(r.payload.subscriptionId);if(u)y([u],r.payload.snapshot);return}if(r.type==="microphone-audio"){w?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let u=w;if(!u)return;w=null,u.release(),y(u.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(S=r.payload,V=Bt(r.payload.session),y(a,r.payload),y(T,r.payload.directory),y(d,r.payload.session),V)y(l,V);if(y(U,r.payload.connection),y(D,r.payload.settings),y(ie,r.payload.item),r.payload.block)y(Ee,r.payload.block);Vt();return}if(r.type==="service-event"){y(me,r.payload);return}if(r.type==="generate-late"){if(J.size===0)$e.push(r.payload);else y(J,r.payload);return}if(r.type==="directory"){if(S)S={...S,directory:r.payload.directory};y(T,r.payload.directory);return}if(r.type==="session"){if(S)S={...S,session:r.payload.session};if(!r.payload.session)V=null;else if(V?.sessionId!==r.payload.session.id)V=Bt(r.payload.session);y(d,r.payload.session);return}if(r.type==="session-lifecycle"){V=r.payload,y(l,r.payload);return}if(r.type==="connection"){if(S)S={...S,connection:r.payload.connection};y(U,r.payload.connection);return}if(r.type==="settings"){if(S)S={...S,settings:r.payload.settings};y(D,r.payload.settings);return}if(r.type==="item"){if(S)S={...S,item:r.payload.item};y(ie,r.payload.item);let u=t.ports[0];u?.postMessage(null),u?.close();return}if(r.type==="status-control-event"){y(_e,r.payload);return}if(r.type==="popover-closed"){y(Te,r.payload);return}if(r.type==="action"){let u=(f)=>{if(!H)G({channel:m,v:_,type:"action-result",id:r.id,payload:f})},R=ue;if(!R){u({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>R(r.payload)).then(()=>u({ok:!0}),(f)=>{let h=(f instanceof Error?f.message:String(f)).trim();u({ok:!1,error:(h||"Action failed.").slice(0,Se)})});return}if(r.type==="file-open"){let u=r.payload;if(ce&&ir(ce,u))return;ce=u,y(Re,r.payload);return}if(r.type==="file-saved"){y(fe,r.payload.version);return}if(r.type==="file-snapshot"){let u=(h)=>{if(!H)G({channel:m,v:_,type:"file-snapshot-result",id:r.id,payload:h})},R=(h)=>u({error:(h.trim()||"Could not read the edited file.").slice(0,Se)}),f=le;if(!f){R("This extension does not edit files.");return}Promise.resolve().then(()=>f(r.payload.purpose)).then((h)=>{if(st(h)>Oe){R(`The file is over ${Oe} ${"bytes"in h?"bytes":"characters"}.`);return}if(h.version.length>xe){R(`The snapshot version is over ${xe} characters.`);return}u({snapshot:"bytes"in h?{bytes:h.bytes,version:h.version}:{content:h.content,version:h.version}})},(h)=>R(h instanceof Error?h.message:String(h)));return}if(r.type==="resolve"){let u=(f)=>{G({channel:m,v:_,type:"resolve-result",id:r.id,payload:f})},R=ae;if(!R){u({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>R(r.payload)).then((f)=>u({item:f?K(f):null}),(f)=>{let h=(f instanceof Error?f.message:String(f)).trim();u({error:(h||"Command failed.").slice(0,Se)})});return}let c=Q.get(r.id);if(!c)return;if(clearTimeout(c.timer),Q.delete(r.id),r.ok){c.resolve(r.payload);return}c.reject(new p(r.code,r.error))};o.addEventListener("message",Wt),G({channel:m,v:_,type:"hello"});let P=(t,r=i)=>{if(H||o.parent===o)return Promise.reject(new p("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((c,u)=>{let R=setTimeout(()=>{Q.delete(t.id),u(new p("HOST_TIMEOUT","Host did not answer in time."))},r);Q.set(t.id,{resolve:c,reject:u,timer:R}),G(t)})},x=(t)=>P(t).then(()=>{return}),O={channel:m,v:_},Ke=(t)=>{if(!H&&o.parent!==o)G(t)},Xt=()=>Ke({...O,type:"file-save"}),je=()=>{if(!H&&o.parent!==o)G({...O,type:"microphone-close",id:E(g)})},Kr=async()=>{if(w)throw new p("HOST_REJECTED","The microphone is already open in this frame.");if(S?.features?.microphone!==!0)throw new p("UNSUPPORTED","This Magio cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new p("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<et||r.sampleRate>tt)throw r.close().catch(()=>{return}),new p("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let c=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,u=Yt(Math.round(r.sampleRate/4)),R=r.createScriptProcessor(1024,1,1);R.onaudioprocess=(L)=>u.pull(L.outputBuffer.getChannelData(0));let f=r.createMediaStreamDestination();R.connect(f);let h=new Set,ee={queue:u,endedListeners:h,release:()=>{R.onaudioprocess=null,R.disconnect(),u.clear();for(let L of f.stream.getTracks())L.stop();r.close().catch(()=>{return})}};w=ee;try{let L=await P({...O,type:"microphone-open",id:E(g),payload:{sampleRate:r.sampleRate}},rt);if(!L||!("opened"in L)||L.opened!==!0)throw new p("HOST_REJECTED","Host did not open the microphone.");if(await c,w!==ee)throw new p("DISCONNECTED","The microphone closed while it was opening.")}catch(L){if(w===ee)w=null;throw ee.release(),je(),L}return{stream:f.stream,close:()=>{if(w!==ee)return;w=null,ee.release(),je()},onEnded:(L)=>(h.add(L),()=>{h.delete(L)})}},$t=(t)=>{if(!Mr(t)||!po(t))return;t.preventDefault(),Xt()},qt=(t)=>{if(!Mr(t)||t.key!=="Escape"||S?.surface!=="popover"||!S.popover)return;t.preventDefault(),Jt(S.popover.id,"escape").catch(()=>{return})},ye=()=>{let t=S?.surface==="popover"?S.popover:void 0;if(!t)return;let r=pe||de;if(Ft===r)return;Ft=r,Qt(t.id,r).catch(()=>{return})},he=()=>{if(S?.surface!=="popover"||pe)return;pe=!0,ye()},Kt=(t)=>{if(S?.surface!=="popover"||t.relatedTarget!==null||!pe)return;pe=!1,ye()},jt=()=>{if(S?.surface!=="popover"||de)return;de=!0,ye()},zt=()=>{if(S?.surface!=="popover"||!de)return;de=!1,ye()},F=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new p("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},ze=async(t,r)=>{if(t.kind!=="projects")F(t.projectId);let c=E(g);Y.set(c,r);try{await x({...O,type:"workspace-subscribe",id:E(g),payload:{subscriptionId:c,query:t}})}catch(u){if(Y.delete(c),!H)G({...O,type:"workspace-unsubscribe",id:E(g),payload:{subscriptionId:c}});throw u}return()=>{if(!Y.delete(c)||H)return;G({...O,type:"workspace-unsubscribe",id:E(g),payload:{subscriptionId:c}})}},jr=async(t,r)=>{if(t.kind==="session")F(t.sessionId);if(t.kind==="project")F(t.projectId);let c=E(g);Z.set(c,r);try{await x({...O,type:"shells-subscribe",id:E(g),payload:{subscriptionId:c,scope:t}})}catch(u){if(Z.delete(c),!H)G({...O,type:"shells-unsubscribe",id:E(g),payload:{subscriptionId:c}});throw u}return()=>{if(!Z.delete(c)||H)return;G({...O,type:"shells-unsubscribe",id:E(g),payload:{subscriptionId:c}})}},ve=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Ye))throw new p("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!te(t.value))throw new p("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Ze)throw new p("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&S?.features?.deviceStorage!==!0)throw new p("UNSUPPORTED","This host does not support device storage.");let r=await P({...O,type:"storage",id:E(g),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new p("HOST_REJECTED","Host did not return storage data.");return r},Jt=(t,r)=>S?.features?.popovers!==!0&&!(S?.surface==="popover"&&S.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):x({...O,type:"popover-close",id:E(g),payload:r?{id:t,reason:r}:{id:t}}),Qt=(t,r)=>S?.features?.popovers!==!0&&!(S?.surface==="popover"&&S.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):x({...O,type:"popover-anchor",id:E(g),payload:{id:t,active:r}});return o.addEventListener("keydown",qt,!0),o.addEventListener("pointerover",he),o.addEventListener("pointermove",he),o.addEventListener("pointerout",Kt),o.addEventListener("focus",jt),o.addEventListener("blur",zt),{onAction:(t)=>(ue=t,()=>{if(ue===t)ue=null}),...Gr(P,()=>E(g),F,(t)=>Promise.reject(new p("HOST_REJECTED",t))),onProjects:(t)=>ze({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>ze({kind:"worktrees",projectId:t},(c)=>{if(c.kind==="worktrees")r(c)}),onSessions:(t,r)=>ze({kind:"sessions",projectId:t},(c)=>{if(c.kind==="sessions")r(c)}),onRunningShells:(t,r)=>jr(t,r),readShellOutput:async(t,r)=>{F(t,Ae);let c=r?.cursor;if(c!==void 0&&(!Number.isInteger(c)||c<0))throw new p("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let u=r?.tailBytes;if(u!==void 0&&(!Number.isInteger(u)||u<1||u>be))throw new p("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${be}.`);let f=await P({...O,type:"shell-output",id:E(g),payload:{shellId:t,cursor:c,tailBytes:u}});if(!f||typeof f.output!=="string"||!Number.isFinite(f.cursor))throw new p("HOST_REJECTED","Host did not return shell output.");return f},stopShell:async(t)=>{if(F(t,Ae),(await P({...O,type:"shell-stop",id:E(g),payload:{shellId:t}}))?.stopped!==!0)throw new p("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t,r)=>{F(t),await x({...O,type:"open-session",id:E(g),payload:{sessionId:t,messageId:r?.messageId}})},storage:{get:async(t,r)=>{let c=De(r),u={op:"get",key:t};if(c)u.scope=c;let R=await ve(u);return R.op==="get"&&R.found?R.value:void 0},set:async(t,r,c)=>{let u=De(c),R={op:"set",key:t,value:r};if(u)R.scope=u;await ve(R)},delete:async(t,r)=>{let c=De(r),u={op:"delete",key:t};if(c)u.scope=c;await ve(u)},keys:async(t)=>{let r=De(t),c={op:"keys"};if(r)c.scope=r;let u=await ve(c);if(u.op!=="keys")throw new p("HOST_REJECTED","Expected storage keys.");return u.keys}},onReady:(t)=>{if(a.add(t),S)t(S);return()=>{a.delete(t)}},onDirectory:(t)=>{if(T.add(t),S)t(S.directory);return()=>{T.delete(t)}},onSession:(t)=>{if(d.add(t),S)t(S.session);return()=>{d.delete(t)}},onSessionLifecycle:(t)=>{if(l.add(t),V)t(V);return()=>{l.delete(t)}},onConnection:(t)=>{if(U.add(t),S)t(S.connection);return()=>{U.delete(t)}},onSettings:(t)=>{if(D.add(t),S)t(S.settings);return()=>{D.delete(t)}},onItem:(t)=>{if(ie.add(t),S)t(S.item);return()=>{ie.delete(t)}},onBlock:(t)=>{if(Ee.add(t),S?.block)t(S.block);return()=>{Ee.delete(t)}},onServiceEvent:(t)=>(me.add(t),()=>{me.delete(t)}),onStatusControl:(t)=>(_e.add(t),()=>{_e.delete(t)}),onPopoverClosed:(t)=>(Te.add(t),()=>{Te.delete(t)}),setStatusControls:(t)=>{if(S?.features?.statusControls!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support status controls."));if(!or(t))return Promise.reject(new p("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return x({...O,type:"status-controls",id:E(g),payload:{controls:t}})},openPopover:(t)=>{if(S?.features?.popovers!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support popovers."));if(!it(t))return Promise.reject(new p("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return x({...O,type:"popover-open",id:E(g),payload:t})},closePopover:Jt,setPopoverAnchorActive:Qt,onResolve:(t)=>(ae=t,()=>{if(ae===t)ae=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ce)return Promise.reject(new p("HOST_REJECTED",`Toast message must contain 1 to ${Ce} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>ke))return Promise.reject(new p("HOST_REJECTED",`Toast copy text must contain 1 to ${ke} characters.`));return x({channel:m,v:_,type:"toast",id:E(g),payload:{...t,message:r}})},openUrl:(t)=>x({channel:m,v:_,type:"open-url",id:E(g),payload:{url:t}}),...dr(x,()=>E(g),(t)=>Promise.reject(new p("HOST_REJECTED",t))),answerBlock:(t)=>x({channel:m,v:_,type:"block-answer",id:E(g),payload:{text:t.trim().slice(0,lt)}}),writeClipboard:(t)=>x({channel:m,v:_,type:"clipboard-write",id:E(g),payload:{text:t}}),compose:(t)=>x({channel:m,v:_,type:"compose",id:E(g),payload:t}),attach:(t)=>x({channel:m,v:_,type:"attach",id:E(g),payload:K(t)}),startSession:async(t)=>{if(t.projectId!==void 0)F(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")F(r.directory);else{if(r.name!==void 0)F(r.name,200);if(r.baseBranch!==void 0)F(r.baseBranch,200)}let c=await P({channel:m,v:_,type:"start-session",id:E(g),payload:Et(t)},e.requestTimeoutMs??180000);if(!ct(c))throw new p("HOST_REJECTED","Host did not return a session.");return c},prompt:(t)=>P({channel:m,v:_,type:"prompt",id:E(g),payload:mt(t)}).then((r)=>{if(!pt(r))throw new p("HOST_REJECTED","Host did not return a prompt result.");return r}),...Ir(x,()=>E(g),(t,r)=>Promise.reject(new p(t,r)),()=>S?.features?.sessionLinks===!0),close:()=>x({channel:m,v:_,type:"close",id:E(g)}),oauthStart:()=>x({channel:m,v:_,type:"oauth-start",id:E(g)}),oauthDisconnect:()=>x({channel:m,v:_,type:"oauth-disconnect",id:E(g)}),request:(t)=>(we(t.path)?P({channel:m,v:_,type:"request",id:E(g),payload:t}):Ur()).then((r)=>{if(!Ne(r))throw new p("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(we(t.path)?P({channel:m,v:_,type:"service-request",id:E(g),payload:t}):Ur()).then((r)=>{if(!Ne(r))throw new p("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>P({channel:m,v:_,type:"service-status",id:E(g)}).then((t)=>{if(!Rt(t))throw new p("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(re(t)?P({channel:m,v:_,type:"file-read",id:E(g),payload:{path:t}}):Le()).then((r)=>{if(!ft(r))throw new p("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!re(t))return Le();if(r.length>Ge)return Promise.reject(new p("FILE_TOO_LARGE",`Content is over ${Ge} characters.`));return P({channel:m,v:_,type:"file-write",id:E(g),payload:{path:t,content:r}}).then((c)=>{if(!yt(c))throw new p("HOST_REJECTED","Host did not confirm the write.");return c})},listDir:(t)=>(re(t)?P({channel:m,v:_,type:"file-list",id:E(g),payload:{path:t}}):Le()).then((r)=>{if(!ht(r))throw new p("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(re(t)?P({channel:m,v:_,type:"file-stat",id:E(g),payload:{path:t}}):Le()).then((r)=>{if(!vt(r))throw new p("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),c=t.system?.trim();if(r.length===0||r.length>Me)return Promise.reject(new p("HOST_REJECTED",`Prompt must be 1 to ${Me} characters.`));if(c!==void 0&&(c.length===0||c.length>Ue))return Promise.reject(new p("HOST_REJECTED",`System prompt must be 1 to ${Ue} characters.`));let u=t.maxOutputTokens===void 0?void 0:Math.min(St,Math.max(1,Math.floor(t.maxOutputTokens)));if(u!==void 0&&!Number.isFinite(u))return Promise.reject(new p("HOST_REJECTED","maxOutputTokens must be a number."));let R={prompt:r};if(c!==void 0)R.system=c;if(u!==void 0)R.maxOutputTokens=u;return P({channel:m,v:_,type:"generate",id:E(g),payload:R},e.requestTimeoutMs??gt).then((f)=>{if(!At(f))throw new p("HOST_REJECTED","Host did not return generated text.");return f})},onLateGenerateResult:(t)=>{J.add(t);for(let r of $e.splice(0))y([t],r);return Vt(),()=>{J.delete(t)}},openMicrophone:Kr,setBadge:(t)=>x({channel:m,v:_,type:"badge",id:E(g),payload:{count:_t(t)}}),setHeight:(t)=>x({channel:m,v:_,type:"resize",id:E(g),payload:{height:Tt(t)}}),onFileOpen:(t)=>{if(Re.add(t),!qe)qe=!0,o.addEventListener("keydown",$t,!0);if(ce)t(ce);return()=>{Re.delete(t)}},onFileSnapshot:(t)=>(le=t,()=>{if(le===t)le=null}),onFileSaved:(t)=>(fe.add(t),()=>{fe.delete(t)}),reportFileChange:(t)=>Ke({...O,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Xt,reportFileUnsupported:()=>Ke({...O,type:"file-unsupported"}),dispose:()=>{for(let t of Y.keys())G({...O,type:"workspace-unsubscribe",id:E(g),payload:{subscriptionId:t}});Y.clear();for(let t of Z.keys())G({...O,type:"shells-unsubscribe",id:E(g),payload:{subscriptionId:t}});if(Z.clear(),w)je(),w.release(),w=null;if(H=!0,ae=null,ue=null,le=null,Re.clear(),fe.clear(),qe)o.removeEventListener("keydown",$t,!0);o.removeEventListener("message",Wt),o.removeEventListener("keydown",qt,!0),o.removeEventListener("pointerover",he),o.removeEventListener("pointermove",he),o.removeEventListener("pointerout",Kt),o.removeEventListener("focus",jt),o.removeEventListener("blur",zt);for(let t of Q.values())clearTimeout(t.timer),t.reject(new p("HOST_UNAVAILABLE","Host client was disposed."));Q.clear(),a.clear(),T.clear(),d.clear(),l.clear(),U.clear(),D.clear(),ie.clear(),Ee.clear(),me.clear(),_e.clear(),Te.clear(),J.clear(),$e.length=0}}};var wr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ts=new Set(wr);var Nr=["none","agent","user"];var fs=new Set(Nr);var So=[["--mg-bg","background"],["--mg-elevated","elevated"],["--mg-fg","foreground"],["--mg-muted","muted"],["--mg-subtle","subtle"],["--mg-border","border"],["--mg-hover","hover"],["--mg-selection","selection"],["--mg-focus","focus"],["--mg-primary","primary"],["--mg-muted-surface","mutedSurface"],["--mg-elevated-fg","elevatedForeground"],["--mg-active","active"],["--mg-selection-fg","selectionForeground"],["--mg-primary-fg","primaryForeground"],["--mg-primary-text","primaryText"],["--mg-success-text","successText"],["--mg-warning-text","warningText"],["--mg-error-text","errorText"],["--mg-info-text","infoText"],["--mg-success","success"],["--mg-warning","warning"],["--mg-error","error"],["--mg-info","info"],["--mg-font","font"],["--mg-mono","mono"],["--mg-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],go=[["--mg-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--mg-syntax-string","--syntax-string","syntaxString"],["--mg-syntax-number","--syntax-number","syntaxNumber"],["--mg-syntax-function","--syntax-function","syntaxFunction"],["--mg-syntax-type","--syntax-type","syntaxType"],["--mg-syntax-comment","--syntax-comment","syntaxComment"],["--mg-syntax-variable","--syntax-variable","syntaxVariable"],["--mg-syntax-operator","--syntax-operator","syntaxOperator"]],Lr=(e,o)=>{o.style.colorScheme=e.mode;for(let[s,i]of So)o.style.setProperty(s,e.tokens[i]);for(let[s,i,a]of go){let T=e.tokens[a]??"";o.style.setProperty(s,T),o.style.setProperty(i,T)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},xt=(e,o)=>{if(Lr(e.theme,o),o.dataset)o.dataset.mgSurface=e.surface,o.dataset.mgTheme=e.theme.mode};var Eo={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},v=(e,o)=>`var(--${e}, var(--mg-${Eo[e]}, ${o}))`,X=v("surface-background","transparent"),Fe=v("surface-elevated","transparent"),oe=v("surface-elevated-foreground","inherit"),N=v("surface-foreground","inherit"),A=v("surface-muted-foreground","gray"),mo=v("surface-muted","transparent"),j=v("interactive-border","currentColor"),M=v("interactive-hover","transparent"),z=v("interactive-active","transparent"),Ct=v("interactive-selection","transparent"),kt=v("interactive-selection-foreground","inherit"),W=v("primary","currentColor"),It=v("primary-text","inherit"),Pt=v("error-text","inherit"),_o=v("font-sans","inherit"),Gt=v("font-mono","monospace"),Br=v("radius","9px"),Mt=`calc(${Br} - 2px)`,Dr=`calc(${Br} - 4px)`,b=(e,o,s="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${s})`,Hr=`background-image: linear-gradient(${M}, ${M});`,Ut=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--mg-sdk-field-lift);`,wt="border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);",Fr="box-shadow: var(--mg-sdk-lit);",Nt=`inset 0 0.5px 0 0 ${b(N,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,To=`
:root {
  --mg-sdk-edge: ${b(N,16)};
  --mg-sdk-field-bg: ${Fe};
  --mg-sdk-raised-bg: ${X};
  --mg-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --mg-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --mg-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --mg-sdk-float-edge: rgb(0 0 0 / 0.14);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-mg-theme="dark"] {
  --mg-sdk-edge: ${b(N,14)};
  --mg-sdk-field-bg: ${b(X,50,Fe)};
  --mg-sdk-raised-bg: ${Fe};
  --mg-sdk-field-lift: ${Nt};
  --mg-sdk-raised-lift: ${Nt};
  --mg-sdk-lit: ${Nt};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,He=(e)=>{let o=v(`status-${e}`,"currentColor");return`
.mg-sdk[data-tone="${e}"], .mg-sdk [data-tone="${e}"] { --mg-sdk-tone: ${o}; --mg-sdk-tone-text: ${v(`${e}-text`,"inherit")}; }`},n=(e)=>`calc(${e}rem / 14)`,Ro=`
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
`,Vr=`${To}
.mg-sdk { color: ${N}; font-family: ${_o}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${Hr} }
.mg-sdk-mono { font-family: ${Gt}; }
.mg-sdk-muted { color: ${A}; }
${He("success")}${He("warning")}${He("error")}${He("info")}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${W}; --mg-sdk-tone-text: ${It}; }

.mg-sdk-btn { border-radius: ${Mt}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${Dr}; }
.mg-sdk-btn[data-variant="default"] { color: ${It}; background: ${b(W,10,X)}; border-color: ${b(W,12)}; ${Fr} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${b(W,16,X)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${b(W,22,X)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${mo}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${M}, ${M}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${z}, ${z}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${oe}; ${wt} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${M}, ${M}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${z}, ${z}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${M}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${z}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${v("status-error","red")}; color: ${Pt}; background: ${b("var(--mg-sdk-tone)",7,X)}; border-color: ${b("var(--mg-sdk-tone)",12)}; ${Fr} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${b("var(--mg-sdk-tone)",9,X)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${b("var(--mg-sdk-tone)",11,X)}; box-shadow: none; }

.mg-sdk-field-note { color: ${A}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${Pt}; }
.mg-sdk-input { border-radius: ${Mt}; background: var(--mg-sdk-field-bg); color: ${oe}; ${Ut("var(--mg-sdk-edge)")} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${A}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${M}, ${M}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${Ut(b(N,26),"1px")} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${Ut(v("status-error","red"),"1px")} }
.mg-sdk-input[data-mono="true"] { font-family: ${Gt}; }

.mg-sdk-search-icon { color: ${A}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${W}; }
.mg-sdk-search-clear { border-radius: ${Dr}; color: ${A}; }
.mg-sdk-search-clear:hover { background: ${M}; color: ${N}; }

.mg-sdk-trigger { border-radius: ${Mt}; background: var(--mg-sdk-raised-bg); color: ${oe}; ${wt} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${M}, ${M}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${z}, ${z}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.mg-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${oe}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${Fe}; background-clip: padding-box; color: ${oe}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${M}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ct}; color: ${kt}; }
.mg-sdk-option-check { color: ${N}; }
.mg-sdk-option[data-destructive="true"] { color: ${Pt}; }
.mg-sdk-option[data-destructive="true"][data-active="true"] { background: ${b(v("status-error","red"),10)}; }
.mg-sdk-option-hint { color: ${A}; }
.mg-sdk-popup-empty { color: ${A}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.mg-sdk-check-box { border-color: ${j}; border-radius: 4px; color: ${N}; transition: border-color 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box { border-color: ${b(N,60,j)}; }
.mg-sdk-check-thumb { border-radius: 9999px; background: ${j}; transition: background 150ms ease-out; }
.mg-sdk-check-thumb::after { border-radius: 9999px; background: ${X}; transition: transform 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb { background: ${W}; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb::after { transform: translateX(var(--mg-sdk-thumb-travel, 16px)); }
.mg-sdk-check:focus-visible { box-shadow: none; }
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${Hr} }
.mg-sdk-check-desc { color: ${A}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${b(N,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${N}; }
.mg-sdk-tab[aria-selected="true"] { color: ${kt}; background: ${Ct}; border-color: ${j}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${oe}; background: var(--mg-sdk-raised-bg); ${wt} }
.mg-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${b(N,6)}; color: ${A}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${b("var(--mg-sdk-tone)",15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${M}; }
.mg-sdk-row[aria-selected="true"] { background: ${Ct}; color: ${kt}; }
.mg-sdk-row-lead { font-family: ${Gt}; color: ${A}; }
.mg-sdk-row-sub { color: ${A}; }
.mg-sdk-row-meta { color: ${A}; }
.mg-sdk-row[aria-selected="true"] .mg-sdk-row-lead, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-sub, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-meta { color: inherit; opacity: .75; }
.mg-sdk-list-empty { color: ${A}; }

.mg-sdk-empty-body { color: ${A}; }

.mg-sdk-spinner { color: ${A}; }
.mg-sdk-spinner-ring { border-color: ${j}; border-top-color: ${W}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.mg-sdk-banner { border-color: transparent; border-radius: 8px; background: ${b("var(--mg-sdk-tone)",10)}; }
.mg-sdk-banner-title { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); }
.mg-sdk-banner-body { color: ${A}; }

.mg-sdk-separator { color: ${A}; }
.mg-sdk-separator::before, .mg-sdk-separator::after { background: ${b(j,40)}; }

.mg-sdk-progress-label { color: ${A}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.mg-sdk-progress-track { border-radius: 9999px; background: ${b(N,6)}; }
.mg-sdk-progress-fill { border-radius: 9999px; background: var(--mg-sdk-tone, ${W}); }
.mg-sdk-progress-track[aria-valuenow="100"] > .mg-sdk-progress-fill:not([data-tone]) { background: ${v("status-success","currentColor")}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { color: ${v("success-text","inherit")}; }

.mg-sdk-text a { color: ${It}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${b(j,60)}; }
`,k=`
${Je}
${Ro}
${Vr}`;var Wr="mg-sdk-ui-style",se=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},I=(e)=>{let o=document.getElementById(Wr);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}Qe(document);let s=document.createElement("style");s.id=Wr,s.textContent=e,document.head.appendChild(s)},C=(e,o)=>{let s=document.createElement(e);if(o)s.className=o;return s},q=(e)=>{let o=C("button",e);return o.type="button",o},B=(e,o)=>{let s=o??"";if(e.textContent!==s)e.textContent=s};var fo=()=>{let e=document.createElement("span");return e.className="mg-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ne=(e,o)=>{I(k);let s=o,i=q("mg-sdk mg-sdk-btn"),a=fo(),T=document.createElement("span");i.append(T),e.append(i);let d=()=>{if(i.dataset.variant=s.variant??"default",i.dataset.size=s.size??"default",i.disabled=Boolean(s.disabled)||Boolean(s.loading),i.dataset.loading=s.loading?"true":"false",i.setAttribute("aria-busy",s.loading?"true":"false"),s.loading&&a.parentNode!==i)i.prepend(a);else if(!s.loading&&a.parentNode===i)a.remove();B(T,s.label)},l=()=>{if(s.disabled||s.loading)return;s.onClick()};return i.addEventListener("click",l),d(),{update:(U)=>{s={...s,...U},d()},dispose:()=>{i.removeEventListener("click",l),i.remove()}}};var bo=/(!?)\[([^[\]]*)\]\((https?:\/\/[^()\s]+)\)/g,Oo=(e)=>{try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}},Xr=(e)=>{let o=[],s=0;for(let i of e.matchAll(bo)){let a=i.index??0;if(a>s)o.push({kind:"text",text:e.slice(s,a)});let T=i[1]??"",d=(i[2]??"").trim(),l=i[3]??"";if(!Oo(l))o.push({kind:"text",text:i[0]});else if(T==="!")o.push({kind:"image",src:l,alt:d});else o.push({kind:"link",href:l,label:d||l});s=a+i[0].length}if(s<e.length)o.push({kind:"text",text:e.slice(s)});return o},Lt=(e,o)=>{I(k);let s=o,i=C("div","mg-sdk mg-sdk-text");e.append(i);let a=(d)=>{if(!(d.target instanceof HTMLAnchorElement)||!s.onOpenUrl)return;d.preventDefault(),s.onOpenUrl(d.target.href)},T=()=>{se(i);for(let d of Xr(s.text))if(d.kind==="text")i.append(document.createTextNode(d.text));else if(d.kind==="link"){let l=C("a");l.href=d.href,l.rel="noopener noreferrer",l.target="_blank",l.textContent=d.label,i.append(l)}else{let l=C("img");l.src=d.src,l.alt=d.alt,l.loading="lazy",l.referrerPolicy="no-referrer",i.append(l)}};return i.addEventListener("click",a),T(),{update:(d)=>{s={...s,...d},T()},dispose:()=>{i.removeEventListener("click",a),i.remove()}}};var Dt=Ot(),Xe=document.querySelector("#root");if(!Xe)throw Error("Agent Desk: missing root");var qr=document.createElement("div"),Ht=(e)=>{let o=document.createElement("div");o.textContent=e,qr.prepend(o)},$r=!1;Dt.onReady((e)=>{if(xt(e,document.documentElement),$r)return;$r=!0,Lt(Xe,{text:"Agent Desk"}),ne(Xe,{label:"Start a session",onClick:()=>{Dt.serviceRequest({method:"POST",path:"/start",body:JSON.stringify({directory:e.directory})}).then((o)=>Ht(o.body)).catch(()=>Ht("The service did not answer."))}}),Xe.append(qr)});Dt.onServiceEvent(({topic:e,data:o})=>Ht(`${e}: ${JSON.stringify(o)}`));})();
