(()=>{var g="magio.sdk",E=1;var Je=`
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
`;function Qe(e){let o=e.documentElement;if(o.hasAttribute("data-mg-scrollbar-activity"))return;o.setAttribute("data-mg-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",(a)=>{let c=a.target===e?o:a.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-mg-scrolling"))c.setAttribute("data-mg-scrolling","");let T=s.get(c);if(T!==void 0)clearTimeout(T);s.set(c,setTimeout(()=>{s.delete(c),c.removeAttribute("data-mg-scrolling")},1000))},{capture:!0,passive:!0})}var Kr=`(${Qe.toString()})(document);`;var Ye=128,Ze=65536;var be=128;var Ae=65536;var et=8000,tt=192000,rt=120000;var Yt=(e)=>{let o=[],s=0,a=0;return{push:(c)=>{o.push(c),a+=c.length;while(a-s>e&&o.length>1){let T=o.shift();a-=T?.length??0,s=0}},pull:(c)=>{let T=0;while(T<c.length&&o.length>0){let _=o[0],m=Math.min(c.length-T,_.length-s);if(c.set(_.subarray(s,s+m),T),T+=m,s+=m,s>=_.length)o.shift(),a-=_.length,s=0}c.fill(0,T)},clear:()=>{o.length=0,s=0,a=0},get size(){return a-s}}};var rr=/^[a-z][a-z0-9-]{0,39}$/;var Zt=(e)=>Object(e)===e&&!Array.isArray(e),ot=(e,o)=>Object.keys(e).every((s)=>o.includes(s)),er=(e)=>String(e)===e&&e.length>=1&&e.length<=60,tr=(e)=>String(e)===e&&e.length>=1&&e.length<=80,or=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let s of e){if(!Zt(s)||!rr.test(s.id)||!er(s.label))return!1;if(s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1)return!1;if(o.has(s.id))return!1;if(o.add(s.id),s.kind==="button"){if(!ot(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!ot(s,["kind","id","label","value","options","disabled"]))return!1;if(!tr(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let a=new Set;for(let c of s.options){if(!Zt(c)||!ot(c,["value","label"])||!tr(c.value)||!er(c.label)||a.has(c.value))return!1;a.add(c.value)}if(!a.has(s.value))return!1}return!0};var sr=["{id}","{segment}","{segments+}"];var xo=new Set(sr);var nr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ko=new Set(nr);var Oe=20000000,xe=256;var st=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,ir=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==o.bytes[s])return!1;return!0};var ar=/^[A-Za-z0-9_-]{1,80}$/;var lr=["left","right","top","bottom"];var ur=(e,o=0,s={remaining:16000})=>{if(--s.remaining<0||o>=32)return!1;if(e===null)return!0;let a=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of a)if(!ur(c,o+1,s))return!1;return!0},nt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(nt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(nt)}return String(e)===e||Number.isFinite(e)},it=(e)=>{try{if(String(e.id)!==e.id||!ar.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!lr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ur(e.data)||!nt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var cr=/^[0-9a-f]{7,64}$/i,pr=(e)=>cr.test(e),at=255,dr=(e,o,s)=>({openCommit:(a)=>pr(a)?e({channel:g,v:E,type:"open-commit",id:o(),payload:{sha:a}}):s("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:a})=>{let c=a.trim();if(!c||c.length>at)return s(`Base must contain 1 to ${at} characters.`);return e({channel:g,v:E,type:"open-walkthrough",id:o(),payload:{base:c}})}});var ut=2000;var gr=["file","directory","other","missing"],ct=(e)=>Boolean(e&&"sessionId"in e),pt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ce=500,ke=32000,Er=16000,mr=128,_r=200,Tr=2000,Rr=16000,fr=80,yr=200,hr=16000;var vr=2000;var dt=20000,Ie=1024,Me=2000000;var Pe=64000,Ge=8000,St=4000;var gt=960000;var br=999,Ar=1e4,Se=500,Or=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],xr=["stopped","starting","ready","failed"],zr=new Set(Or),Cr=(e)=>zr.has(e),kr=(e)=>e&&Cr(e)?e:"HOST_REJECTED",ee=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ee);if(Object(e)===e)return Object.values(e).every(ee);return!1},Ir=(e)=>ee(e)&&JSON.stringify(e).length<=hr,Sr=(e)=>e?.trim().slice(0,yr)??"",te=(e)=>{let o=e.id.trim().slice(0,mr),s=e.title.trim().slice(0,_r),a=e.url.trim().slice(0,Tr),c=e.text?.trim().slice(0,Rr),T=e.author?.trim().slice(0,fr),_=e.kind==="pull"?"pull":"issue",m={providerId:e.providerId.trim(),id:o,title:s||o,url:a,kind:_};if(c)m.text=c;if(T)m.author=T;if(_==="pull"){let F=Sr(e.branches?.head),X=Sr(e.branches?.base);if(F&&X)m.branches={head:F,base:X}}if(Ir(e.data))m.data=e.data;return m},Et=(e)=>{let o=te(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},mt=(e)=>{let o={text:e.text.trim().slice(0,Er)};if(e.send)o.send=!0;return o},_t=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(br,Math.max(0,Math.round(e)))},Tt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Ar,Math.max(0,Math.ceil(e)))};var re=(e)=>e.length>0&&e.length<=Ie&&!e.includes("\x00")&&!e.includes("\\");var Ue=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>vr)return!1;return!e.split("/").some((s)=>s==="."||s==="..")},Jr=new Set(xr),Rt=(e)=>Boolean(e&&"status"in e&&Jr.has(String(e.status))&&!("body"in e)),we=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),ft=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),yt=(e)=>Boolean(e&&"written"in e&&e.written===!0),ht=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Qr=new Set(gr),vt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Qr.has(String(e.kind))&&Number.isFinite(e.size)),bt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Yr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Zr=(e)=>Object(e)===e?e:null,lt=(e)=>String(e)===e&&e.length>0,eo=(e)=>{if(!lt(e.id))return null;if(e.ok===!0){let o={channel:g,v:E,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&lt(e.error))return{channel:g,v:E,type:"result",id:e.id,ok:!1,error:e.error,code:kr(lt(e.code)?e.code:void 0)};return null},At=(e)=>{let o=Zr(e);if(!o||o.channel!==g||o.v!==E)return null;if(o.type==="result")return eo(o);if(!Yr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Mr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),to=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class u extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Pr=()=>Promise.reject(new u("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ne=()=>Promise.reject(new u("BAD_PATH",`File path must be 1 to ${Ie} characters without NUL or backslash.`)),Le=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new u("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},S=(e)=>(e.value+=1,`mg-${e.value}`),Ot=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new u("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??((t)=>t===o.parent),a=e.requestTimeoutMs??dt,c=new Set,T=new Set,_=new Set,m=new Set,F=new Set,X=new Set,ie=new Set,Ee=new Set,me=new Set,_e=new Set,Te=new Set,z=new Set,Xe=[],ae=null,le=null,Re=new Set,fe=new Set,ue=null,ce=null,$e=!1,J=new Map,Q=new Map,Y=new Map,L=!1,d={value:0},p=null,V=null,pe=!1,de=!1,Ft=null,U=null,Vt=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},P=(t)=>{o.parent.postMessage(t,"*")},Bt=()=>{if(L||o.parent===o||z.size===0||p?.features?.lateGenerateResults!==!0)return;P({channel:g,v:E,type:"generate-late-listen"})},y=(t,r)=>{for(let l of t)try{l(r)}catch(i){console.error(i)}},Wt=(t)=>{if(!(t instanceof MessageEvent))return;if(!s(t.source))return;let r=At(t.data);if(!r)return;if(r.type==="workspace"){let i=Q.get(r.payload.subscriptionId);if(i)y([i],r.payload.snapshot);return}if(r.type==="shells"){let i=Y.get(r.payload.subscriptionId);if(i)y([i],r.payload.snapshot);return}if(r.type==="microphone-audio"){U?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let i=U;if(!i)return;U=null,i.release(),y(i.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(p=r.payload,V=Vt(r.payload.session),y(c,r.payload),y(T,r.payload.directory),y(_,r.payload.session),V)y(m,V);if(y(F,r.payload.connection),y(X,r.payload.settings),y(ie,r.payload.item),r.payload.block)y(Ee,r.payload.block);Bt();return}if(r.type==="service-event"){y(me,r.payload);return}if(r.type==="generate-late"){if(z.size===0)Xe.push(r.payload);else y(z,r.payload);return}if(r.type==="directory"){if(p)p={...p,directory:r.payload.directory};y(T,r.payload.directory);return}if(r.type==="session"){if(p)p={...p,session:r.payload.session};if(!r.payload.session)V=null;else if(V?.sessionId!==r.payload.session.id)V=Vt(r.payload.session);y(_,r.payload.session);return}if(r.type==="session-lifecycle"){V=r.payload,y(m,r.payload);return}if(r.type==="connection"){if(p)p={...p,connection:r.payload.connection};y(F,r.payload.connection);return}if(r.type==="settings"){if(p)p={...p,settings:r.payload.settings};y(X,r.payload.settings);return}if(r.type==="item"){if(p)p={...p,item:r.payload.item};y(ie,r.payload.item);return}if(r.type==="status-control-event"){y(_e,r.payload);return}if(r.type==="popover-closed"){y(Te,r.payload);return}if(r.type==="action"){let i=(f)=>{if(!L)P({channel:g,v:E,type:"action-result",id:r.id,payload:f})},R=le;if(!R){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>R(r.payload)).then(()=>i({ok:!0}),(f)=>{let h=(f instanceof Error?f.message:String(f)).trim();i({ok:!1,error:(h||"Action failed.").slice(0,Se)})});return}if(r.type==="file-open"){let i=r.payload;if(ce&&ir(ce,i))return;ce=i,y(Re,r.payload);return}if(r.type==="file-saved"){y(fe,r.payload.version);return}if(r.type==="file-snapshot"){let i=(h)=>{if(!L)P({channel:g,v:E,type:"file-snapshot-result",id:r.id,payload:h})},R=(h)=>i({error:(h.trim()||"Could not read the edited file.").slice(0,Se)}),f=ue;if(!f){R("This extension does not edit files.");return}Promise.resolve().then(()=>f(r.payload.purpose)).then((h)=>{if(st(h)>Oe){R(`The file is over ${Oe} ${"bytes"in h?"bytes":"characters"}.`);return}if(h.version.length>xe){R(`The snapshot version is over ${xe} characters.`);return}i({snapshot:"bytes"in h?{bytes:h.bytes,version:h.version}:{content:h.content,version:h.version}})},(h)=>R(h instanceof Error?h.message:String(h)));return}if(r.type==="resolve"){let i=(f)=>{P({channel:g,v:E,type:"resolve-result",id:r.id,payload:f})},R=ae;if(!R){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>R(r.payload)).then((f)=>i({item:f?te(f):null}),(f)=>{let h=(f instanceof Error?f.message:String(f)).trim();i({error:(h||"Command failed.").slice(0,Se)})});return}let l=J.get(r.id);if(!l)return;if(clearTimeout(l.timer),J.delete(r.id),r.ok){l.resolve(r.payload);return}l.reject(new u(r.code,r.error))};o.addEventListener("message",Wt),P({channel:g,v:E,type:"hello"});let M=(t,r=a)=>{if(L||o.parent===o)return Promise.reject(new u("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((l,i)=>{let R=setTimeout(()=>{J.delete(t.id),i(new u("HOST_TIMEOUT","Host did not answer in time."))},r);J.set(t.id,{resolve:l,reject:i,timer:R}),P(t)})},x=(t)=>M(t).then(()=>{return}),b={channel:g,v:E},qe=(t)=>{if(!L&&o.parent!==o)P(t)},Xt=()=>qe({...b,type:"file-save"}),Ke=()=>{if(!L&&o.parent!==o)P({...b,type:"microphone-close",id:S(d)})},$r=async()=>{if(U)throw new u("HOST_REJECTED","The microphone is already open in this frame.");if(p?.features?.microphone!==!0)throw new u("UNSUPPORTED","This Magio cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new u("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<et||r.sampleRate>tt)throw r.close().catch(()=>{return}),new u("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let l=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,i=Yt(Math.round(r.sampleRate/4)),R=r.createScriptProcessor(1024,1,1);R.onaudioprocess=(N)=>i.pull(N.outputBuffer.getChannelData(0));let f=r.createMediaStreamDestination();R.connect(f);let h=new Set,Z={queue:i,endedListeners:h,release:()=>{R.onaudioprocess=null,R.disconnect(),i.clear();for(let N of f.stream.getTracks())N.stop();r.close().catch(()=>{return})}};U=Z;try{let N=await M({...b,type:"microphone-open",id:S(d),payload:{sampleRate:r.sampleRate}},rt);if(!N||!("opened"in N)||N.opened!==!0)throw new u("HOST_REJECTED","Host did not open the microphone.");if(await l,U!==Z)throw new u("DISCONNECTED","The microphone closed while it was opening.")}catch(N){if(U===Z)U=null;throw Z.release(),Ke(),N}return{stream:f.stream,close:()=>{if(U!==Z)return;U=null,Z.release(),Ke()},onEnded:(N)=>(h.add(N),()=>{h.delete(N)})}},$t=(t)=>{if(!Mr(t)||!to(t))return;t.preventDefault(),Xt()},qt=(t)=>{if(!Mr(t)||t.key!=="Escape"||p?.surface!=="popover"||!p.popover)return;t.preventDefault(),Jt(p.popover.id,"escape").catch(()=>{return})},ye=()=>{let t=p?.surface==="popover"?p.popover:void 0;if(!t)return;let r=pe||de;if(Ft===r)return;Ft=r,Qt(t.id,r).catch(()=>{return})},he=()=>{if(p?.surface!=="popover"||pe)return;pe=!0,ye()},Kt=(t)=>{if(p?.surface!=="popover"||t.relatedTarget!==null||!pe)return;pe=!1,ye()},jt=()=>{if(p?.surface!=="popover"||de)return;de=!0,ye()},zt=()=>{if(p?.surface!=="popover"||!de)return;de=!1,ye()},D=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new u("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},je=async(t)=>{if(t.kind!=="projects")D(t.projectId);let r=await M({...b,type:"workspace-read",id:S(d),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new u("HOST_REJECTED","Host did not return workspace data.");return r},ze=async(t,r)=>{if(t.kind!=="projects")D(t.projectId);let l=S(d);Q.set(l,r);try{await x({...b,type:"workspace-subscribe",id:S(d),payload:{subscriptionId:l,query:t}})}catch(i){if(Q.delete(l),!L)P({...b,type:"workspace-unsubscribe",id:S(d),payload:{subscriptionId:l}});throw i}return()=>{if(!Q.delete(l)||L)return;P({...b,type:"workspace-unsubscribe",id:S(d),payload:{subscriptionId:l}})}},qr=async(t,r)=>{if(t.kind==="session")D(t.sessionId);if(t.kind==="project")D(t.projectId);let l=S(d);Y.set(l,r);try{await x({...b,type:"shells-subscribe",id:S(d),payload:{subscriptionId:l,scope:t}})}catch(i){if(Y.delete(l),!L)P({...b,type:"shells-unsubscribe",id:S(d),payload:{subscriptionId:l}});throw i}return()=>{if(!Y.delete(l)||L)return;P({...b,type:"shells-unsubscribe",id:S(d),payload:{subscriptionId:l}})}},ve=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Ye))throw new u("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!ee(t.value))throw new u("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Ze)throw new u("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&p?.features?.deviceStorage!==!0)throw new u("UNSUPPORTED","This host does not support device storage.");let r=await M({...b,type:"storage",id:S(d),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new u("HOST_REJECTED","Host did not return storage data.");return r},Jt=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new u("UNSUPPORTED","This host does not support popovers.")):x({...b,type:"popover-close",id:S(d),payload:r?{id:t,reason:r}:{id:t}}),Qt=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new u("UNSUPPORTED","This host does not support popovers.")):x({...b,type:"popover-anchor",id:S(d),payload:{id:t,active:r}});return o.addEventListener("keydown",qt,!0),o.addEventListener("pointerover",he),o.addEventListener("pointermove",he),o.addEventListener("pointerout",Kt),o.addEventListener("focus",jt),o.addEventListener("blur",zt),{onAction:(t)=>(le=t,()=>{if(le===t)le=null}),listProjects:async()=>{let t=await je({kind:"projects"});if(t.kind!=="projects")throw new u("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await je({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new u("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await je({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new u("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>ze({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>ze({kind:"worktrees",projectId:t},(l)=>{if(l.kind==="worktrees")r(l)}),onSessions:(t,r)=>ze({kind:"sessions",projectId:t},(l)=>{if(l.kind==="sessions")r(l)}),onRunningShells:(t,r)=>qr(t,r),readShellOutput:async(t,r)=>{D(t,be);let l=r?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new u("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=r?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>Ae))throw new u("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ae}.`);let f=await M({...b,type:"shell-output",id:S(d),payload:{shellId:t,cursor:l,tailBytes:i}});if(!f||typeof f.output!=="string"||!Number.isFinite(f.cursor))throw new u("HOST_REJECTED","Host did not return shell output.");return f},stopShell:async(t)=>{if(D(t,be),(await M({...b,type:"shell-stop",id:S(d),payload:{shellId:t}}))?.stopped!==!0)throw new u("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{D(t),await x({...b,type:"open-session",id:S(d),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let l=Le(r),i={op:"get",key:t};if(l)i.scope=l;let R=await ve(i);return R.op==="get"&&R.found?R.value:void 0},set:async(t,r,l)=>{let i=Le(l),R={op:"set",key:t,value:r};if(i)R.scope=i;await ve(R)},delete:async(t,r)=>{let l=Le(r),i={op:"delete",key:t};if(l)i.scope=l;await ve(i)},keys:async(t)=>{let r=Le(t),l={op:"keys"};if(r)l.scope=r;let i=await ve(l);if(i.op!=="keys")throw new u("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:(t)=>{if(c.add(t),p)t(p);return()=>{c.delete(t)}},onDirectory:(t)=>{if(T.add(t),p)t(p.directory);return()=>{T.delete(t)}},onSession:(t)=>{if(_.add(t),p)t(p.session);return()=>{_.delete(t)}},onSessionLifecycle:(t)=>{if(m.add(t),V)t(V);return()=>{m.delete(t)}},onConnection:(t)=>{if(F.add(t),p)t(p.connection);return()=>{F.delete(t)}},onSettings:(t)=>{if(X.add(t),p)t(p.settings);return()=>{X.delete(t)}},onItem:(t)=>{if(ie.add(t),p)t(p.item);return()=>{ie.delete(t)}},onBlock:(t)=>{if(Ee.add(t),p?.block)t(p.block);return()=>{Ee.delete(t)}},onServiceEvent:(t)=>(me.add(t),()=>{me.delete(t)}),onStatusControl:(t)=>(_e.add(t),()=>{_e.delete(t)}),onPopoverClosed:(t)=>(Te.add(t),()=>{Te.delete(t)}),setStatusControls:(t)=>{if(p?.features?.statusControls!==!0)return Promise.reject(new u("UNSUPPORTED","This host does not support status controls."));if(!or(t))return Promise.reject(new u("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return x({...b,type:"status-controls",id:S(d),payload:{controls:t}})},openPopover:(t)=>{if(p?.features?.popovers!==!0)return Promise.reject(new u("UNSUPPORTED","This host does not support popovers."));if(!it(t))return Promise.reject(new u("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return x({...b,type:"popover-open",id:S(d),payload:t})},closePopover:Jt,setPopoverAnchorActive:Qt,onResolve:(t)=>(ae=t,()=>{if(ae===t)ae=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ce)return Promise.reject(new u("HOST_REJECTED",`Toast message must contain 1 to ${Ce} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>ke))return Promise.reject(new u("HOST_REJECTED",`Toast copy text must contain 1 to ${ke} characters.`));return x({channel:g,v:E,type:"toast",id:S(d),payload:{...t,message:r}})},openUrl:(t)=>x({channel:g,v:E,type:"open-url",id:S(d),payload:{url:t}}),...dr(x,()=>S(d),(t)=>Promise.reject(new u("HOST_REJECTED",t))),answerBlock:(t)=>x({channel:g,v:E,type:"block-answer",id:S(d),payload:{text:t.trim().slice(0,ut)}}),openSurface:(t)=>x({channel:g,v:E,type:"open-surface",id:S(d),payload:{surfaceId:t}}),writeClipboard:(t)=>x({channel:g,v:E,type:"clipboard-write",id:S(d),payload:{text:t}}),compose:(t)=>x({channel:g,v:E,type:"compose",id:S(d),payload:t}),attach:(t)=>x({channel:g,v:E,type:"attach",id:S(d),payload:te(t)}),startSession:async(t)=>{if(t.projectId!==void 0)D(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")D(r.directory);else{if(r.name!==void 0)D(r.name,200);if(r.baseBranch!==void 0)D(r.baseBranch,200)}let l=await M({channel:g,v:E,type:"start-session",id:S(d),payload:Et(t)},e.requestTimeoutMs??180000);if(!ct(l))throw new u("HOST_REJECTED","Host did not return a session.");return l},prompt:(t)=>M({channel:g,v:E,type:"prompt",id:S(d),payload:mt(t)}).then((r)=>{if(!pt(r))throw new u("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>x({channel:g,v:E,type:"session-link",id:S(d),payload:te(t)}),close:()=>x({channel:g,v:E,type:"close",id:S(d)}),oauthStart:()=>x({channel:g,v:E,type:"oauth-start",id:S(d)}),oauthDisconnect:()=>x({channel:g,v:E,type:"oauth-disconnect",id:S(d)}),request:(t)=>(Ue(t.path)?M({channel:g,v:E,type:"request",id:S(d),payload:t}):Pr()).then((r)=>{if(!we(r))throw new u("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ue(t.path)?M({channel:g,v:E,type:"service-request",id:S(d),payload:t}):Pr()).then((r)=>{if(!we(r))throw new u("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>M({channel:g,v:E,type:"service-status",id:S(d)}).then((t)=>{if(!Rt(t))throw new u("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(re(t)?M({channel:g,v:E,type:"file-read",id:S(d),payload:{path:t}}):Ne()).then((r)=>{if(!ft(r))throw new u("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!re(t))return Ne();if(r.length>Me)return Promise.reject(new u("FILE_TOO_LARGE",`Content is over ${Me} characters.`));return M({channel:g,v:E,type:"file-write",id:S(d),payload:{path:t,content:r}}).then((l)=>{if(!yt(l))throw new u("HOST_REJECTED","Host did not confirm the write.");return l})},listDir:(t)=>(re(t)?M({channel:g,v:E,type:"file-list",id:S(d),payload:{path:t}}):Ne()).then((r)=>{if(!ht(r))throw new u("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(re(t)?M({channel:g,v:E,type:"file-stat",id:S(d),payload:{path:t}}):Ne()).then((r)=>{if(!vt(r))throw new u("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),l=t.system?.trim();if(r.length===0||r.length>Pe)return Promise.reject(new u("HOST_REJECTED",`Prompt must be 1 to ${Pe} characters.`));if(l!==void 0&&(l.length===0||l.length>Ge))return Promise.reject(new u("HOST_REJECTED",`System prompt must be 1 to ${Ge} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(St,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new u("HOST_REJECTED","maxOutputTokens must be a number."));let R={prompt:r};if(l!==void 0)R.system=l;if(i!==void 0)R.maxOutputTokens=i;return M({channel:g,v:E,type:"generate",id:S(d),payload:R},e.requestTimeoutMs??gt).then((f)=>{if(!bt(f))throw new u("HOST_REJECTED","Host did not return generated text.");return f})},onLateGenerateResult:(t)=>{z.add(t);for(let r of Xe.splice(0))y([t],r);return Bt(),()=>{z.delete(t)}},openMicrophone:$r,setBadge:(t)=>x({channel:g,v:E,type:"badge",id:S(d),payload:{count:_t(t)}}),setHeight:(t)=>x({channel:g,v:E,type:"resize",id:S(d),payload:{height:Tt(t)}}),onFileOpen:(t)=>{if(Re.add(t),!$e)$e=!0,o.addEventListener("keydown",$t,!0);if(ce)t(ce);return()=>{Re.delete(t)}},onFileSnapshot:(t)=>(ue=t,()=>{if(ue===t)ue=null}),onFileSaved:(t)=>(fe.add(t),()=>{fe.delete(t)}),reportFileChange:(t)=>qe({...b,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Xt,reportFileUnsupported:()=>qe({...b,type:"file-unsupported"}),dispose:()=>{for(let t of Q.keys())P({...b,type:"workspace-unsubscribe",id:S(d),payload:{subscriptionId:t}});Q.clear();for(let t of Y.keys())P({...b,type:"shells-unsubscribe",id:S(d),payload:{subscriptionId:t}});if(Y.clear(),U)Ke(),U.release(),U=null;if(L=!0,ae=null,le=null,ue=null,Re.clear(),fe.clear(),$e)o.removeEventListener("keydown",$t,!0);o.removeEventListener("message",Wt),o.removeEventListener("keydown",qt,!0),o.removeEventListener("pointerover",he),o.removeEventListener("pointermove",he),o.removeEventListener("pointerout",Kt),o.removeEventListener("focus",jt),o.removeEventListener("blur",zt);for(let t of J.values())clearTimeout(t.timer),t.reject(new u("HOST_UNAVAILABLE","Host client was disposed."));J.clear(),c.clear(),T.clear(),_.clear(),m.clear(),F.clear(),X.clear(),ie.clear(),Ee.clear(),me.clear(),_e.clear(),Te.clear(),z.clear(),Xe.length=0}}};var Gr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var zo=new Set(Gr);var Ur=["none","agent","user"];var Qo=new Set(Ur);var ro=[["--mg-bg","background"],["--mg-elevated","elevated"],["--mg-fg","foreground"],["--mg-muted","muted"],["--mg-subtle","subtle"],["--mg-border","border"],["--mg-hover","hover"],["--mg-selection","selection"],["--mg-focus","focus"],["--mg-primary","primary"],["--mg-muted-surface","mutedSurface"],["--mg-elevated-fg","elevatedForeground"],["--mg-active","active"],["--mg-selection-fg","selectionForeground"],["--mg-primary-fg","primaryForeground"],["--mg-primary-text","primaryText"],["--mg-success-text","successText"],["--mg-warning-text","warningText"],["--mg-error-text","errorText"],["--mg-info-text","infoText"],["--mg-success","success"],["--mg-warning","warning"],["--mg-error","error"],["--mg-info","info"],["--mg-font","font"],["--mg-mono","mono"],["--mg-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],oo=[["--mg-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--mg-syntax-string","--syntax-string","syntaxString"],["--mg-syntax-number","--syntax-number","syntaxNumber"],["--mg-syntax-function","--syntax-function","syntaxFunction"],["--mg-syntax-type","--syntax-type","syntaxType"],["--mg-syntax-comment","--syntax-comment","syntaxComment"],["--mg-syntax-variable","--syntax-variable","syntaxVariable"],["--mg-syntax-operator","--syntax-operator","syntaxOperator"]],wr=(e,o)=>{o.style.colorScheme=e.mode;for(let[s,a]of ro)o.style.setProperty(s,e.tokens[a]);for(let[s,a,c]of oo){let T=e.tokens[c]??"";o.style.setProperty(s,T),o.style.setProperty(a,T)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},xt=(e,o)=>{if(wr(e.theme,o),o.dataset)o.dataset.mgSurface=e.surface,o.dataset.mgTheme=e.theme.mode};var so={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},v=(e,o)=>`var(--${e}, var(--mg-${so[e]}, ${o}))`,W=v("surface-background","transparent"),He=v("surface-elevated","transparent"),oe=v("surface-elevated-foreground","inherit"),w=v("surface-foreground","inherit"),A=v("surface-muted-foreground","gray"),no=v("surface-muted","transparent"),K=v("interactive-border","currentColor"),G=v("interactive-hover","transparent"),j=v("interactive-active","transparent"),Ct=v("interactive-selection","transparent"),kt=v("interactive-selection-foreground","inherit"),B=v("primary","currentColor"),It=v("primary-text","inherit"),Mt=v("error-text","inherit"),io=v("font-sans","inherit"),Pt=v("font-mono","monospace"),Hr=v("radius","9px"),Gt=`calc(${Hr} - 2px)`,Nr=`calc(${Hr} - 4px)`,O=(e,o,s="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${s})`,Lr=`background-image: linear-gradient(${G}, ${G});`,Ut=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--mg-sdk-field-lift);`,wt="border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);",Dr="box-shadow: var(--mg-sdk-lit);",Nt=`inset 0 0.5px 0 0 ${O(w,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,ao=`
:root {
  --mg-sdk-edge: ${O(w,16)};
  --mg-sdk-field-bg: ${He};
  --mg-sdk-raised-bg: ${W};
  --mg-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --mg-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --mg-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --mg-sdk-float-edge: rgb(0 0 0 / 0.14);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-mg-theme="dark"] {
  --mg-sdk-edge: ${O(w,14)};
  --mg-sdk-field-bg: ${O(W,50,He)};
  --mg-sdk-raised-bg: ${He};
  --mg-sdk-field-lift: ${Nt};
  --mg-sdk-raised-lift: ${Nt};
  --mg-sdk-lit: ${Nt};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,De=(e)=>{let o=v(`status-${e}`,"currentColor");return`
.mg-sdk[data-tone="${e}"], .mg-sdk [data-tone="${e}"] { --mg-sdk-tone: ${o}; --mg-sdk-tone-text: ${v(`${e}-text`,"inherit")}; }`},n=(e)=>`calc(${e}rem / 14)`,lo=`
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
`,Fr=`${ao}
.mg-sdk { color: ${w}; font-family: ${io}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${Lr} }
.mg-sdk-mono { font-family: ${Pt}; }
.mg-sdk-muted { color: ${A}; }
${De("success")}${De("warning")}${De("error")}${De("info")}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${B}; --mg-sdk-tone-text: ${It}; }

.mg-sdk-btn { border-radius: ${Gt}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${Nr}; }
.mg-sdk-btn[data-variant="default"] { color: ${It}; background: ${O(B,10,W)}; border-color: ${O(B,12)}; ${Dr} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${O(B,16,W)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${O(B,22,W)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${no}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${G}, ${G}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${j}, ${j}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${oe}; ${wt} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${G}, ${G}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${j}, ${j}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${G}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${j}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${v("status-error","red")}; color: ${Mt}; background: ${O("var(--mg-sdk-tone)",7,W)}; border-color: ${O("var(--mg-sdk-tone)",12)}; ${Dr} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${O("var(--mg-sdk-tone)",9,W)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${O("var(--mg-sdk-tone)",11,W)}; box-shadow: none; }

.mg-sdk-field-note { color: ${A}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${Mt}; }
.mg-sdk-input { border-radius: ${Gt}; background: var(--mg-sdk-field-bg); color: ${oe}; ${Ut("var(--mg-sdk-edge)")} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${A}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${G}, ${G}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${Ut(O(w,26),"1px")} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${Ut(v("status-error","red"),"1px")} }
.mg-sdk-input[data-mono="true"] { font-family: ${Pt}; }

.mg-sdk-search-icon { color: ${A}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${B}; }
.mg-sdk-search-clear { border-radius: ${Nr}; color: ${A}; }
.mg-sdk-search-clear:hover { background: ${G}; color: ${w}; }

.mg-sdk-trigger { border-radius: ${Gt}; background: var(--mg-sdk-raised-bg); color: ${oe}; ${wt} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${G}, ${G}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${j}, ${j}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.mg-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${oe}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${He}; background-clip: padding-box; color: ${oe}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${G}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ct}; color: ${kt}; }
.mg-sdk-option-check { color: ${w}; }
.mg-sdk-option[data-destructive="true"] { color: ${Mt}; }
.mg-sdk-option[data-destructive="true"][data-active="true"] { background: ${O(v("status-error","red"),10)}; }
.mg-sdk-option-hint { color: ${A}; }
.mg-sdk-popup-empty { color: ${A}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.mg-sdk-check-box { border-color: ${K}; border-radius: 4px; color: ${w}; transition: border-color 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box { border-color: ${O(w,60,K)}; }
.mg-sdk-check-thumb { border-radius: 9999px; background: ${K}; transition: background 150ms ease-out; }
.mg-sdk-check-thumb::after { border-radius: 9999px; background: ${W}; transition: transform 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb { background: ${B}; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb::after { transform: translateX(var(--mg-sdk-thumb-travel, 16px)); }
.mg-sdk-check:focus-visible { box-shadow: none; }
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${Lr} }
.mg-sdk-check-desc { color: ${A}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${O(w,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${w}; }
.mg-sdk-tab[aria-selected="true"] { color: ${kt}; background: ${Ct}; border-color: ${K}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${oe}; background: var(--mg-sdk-raised-bg); ${wt} }
.mg-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${O(w,6)}; color: ${A}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${O("var(--mg-sdk-tone)",15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${G}; }
.mg-sdk-row[aria-selected="true"] { background: ${Ct}; color: ${kt}; }
.mg-sdk-row-lead { font-family: ${Pt}; color: ${A}; }
.mg-sdk-row-sub { color: ${A}; }
.mg-sdk-row-meta { color: ${A}; }
.mg-sdk-row[aria-selected="true"] .mg-sdk-row-lead, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-sub, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-meta { color: inherit; opacity: .75; }
.mg-sdk-list-empty { color: ${A}; }

.mg-sdk-empty-body { color: ${A}; }

.mg-sdk-spinner { color: ${A}; }
.mg-sdk-spinner-ring { border-color: ${K}; border-top-color: ${B}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.mg-sdk-banner { border-color: transparent; border-radius: 8px; background: ${O("var(--mg-sdk-tone)",10)}; }
.mg-sdk-banner-title { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); }
.mg-sdk-banner-body { color: ${A}; }

.mg-sdk-separator { color: ${A}; }
.mg-sdk-separator::before, .mg-sdk-separator::after { background: ${O(K,40)}; }

.mg-sdk-progress-label { color: ${A}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.mg-sdk-progress-track { border-radius: 9999px; background: ${O(w,6)}; }
.mg-sdk-progress-fill { border-radius: 9999px; background: var(--mg-sdk-tone, ${B}); }
.mg-sdk-progress-track[aria-valuenow="100"] > .mg-sdk-progress-fill:not([data-tone]) { background: ${v("status-success","currentColor")}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { color: ${v("success-text","inherit")}; }

.mg-sdk-text a { color: ${It}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${O(K,60)}; }
`,k=`
${Je}
${lo}
${Fr}`;var Vr="mg-sdk-ui-style",se=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},I=(e)=>{let o=document.getElementById(Vr);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}Qe(document);let s=document.createElement("style");s.id=Vr,s.textContent=e,document.head.appendChild(s)},C=(e,o)=>{let s=document.createElement(e);if(o)s.className=o;return s},q=(e)=>{let o=C("button",e);return o.type="button",o},H=(e,o)=>{let s=o??"";if(e.textContent!==s)e.textContent=s};var uo=()=>{let e=document.createElement("span");return e.className="mg-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ne=(e,o)=>{I(k);let s=o,a=q("mg-sdk mg-sdk-btn"),c=uo(),T=document.createElement("span");a.append(T),e.append(a);let _=()=>{if(a.dataset.variant=s.variant??"default",a.dataset.size=s.size??"default",a.disabled=Boolean(s.disabled)||Boolean(s.loading),a.dataset.loading=s.loading?"true":"false",a.setAttribute("aria-busy",s.loading?"true":"false"),s.loading&&c.parentNode!==a)a.prepend(c);else if(!s.loading&&c.parentNode===a)c.remove();H(T,s.label)},m=()=>{if(s.disabled||s.loading)return;s.onClick()};return a.addEventListener("click",m),_(),{update:(F)=>{s={...s,...F},_()},dispose:()=>{a.removeEventListener("click",m),a.remove()}}};var Eo=/(!?)\[([^[\]]*)\]\((https?:\/\/[^()\s]+)\)/g,mo=(e)=>{try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}},Br=(e)=>{let o=[],s=0;for(let a of e.matchAll(Eo)){let c=a.index??0;if(c>s)o.push({kind:"text",text:e.slice(s,c)});let T=a[1]??"",_=(a[2]??"").trim(),m=a[3]??"";if(!mo(m))o.push({kind:"text",text:a[0]});else if(T==="!")o.push({kind:"image",src:m,alt:_});else o.push({kind:"link",href:m,label:_||m});s=c+a[0].length}if(s<e.length)o.push({kind:"text",text:e.slice(s)});return o},Lt=(e,o)=>{I(k);let s=o,a=C("div","mg-sdk mg-sdk-text");e.append(a);let c=(_)=>{if(!(_.target instanceof HTMLAnchorElement)||!s.onOpenUrl)return;_.preventDefault(),s.onOpenUrl(_.target.href)},T=()=>{se(a);for(let _ of Br(s.text))if(_.kind==="text")a.append(document.createTextNode(_.text));else if(_.kind==="link"){let m=C("a");m.href=_.href,m.rel="noopener noreferrer",m.target="_blank",m.textContent=_.label,a.append(m)}else{let m=C("img");m.src=_.src,m.alt=_.alt,m.loading="lazy",m.referrerPolicy="no-referrer",a.append(m)}};return a.addEventListener("click",c),T(),{update:(_)=>{s={...s,..._},T()},dispose:()=>{a.removeEventListener("click",c),a.remove()}}};var Dt=Ot(),We=document.querySelector("#root");if(!We)throw Error("Agent Desk: missing root");var Xr=document.createElement("div"),Ht=(e)=>{let o=document.createElement("div");o.textContent=e,Xr.prepend(o)},Wr=!1;Dt.onReady((e)=>{if(xt(e,document.documentElement),Wr)return;Wr=!0,Lt(We,{text:"Agent Desk"}),ne(We,{label:"Start a session",onClick:()=>{Dt.serviceRequest({method:"POST",path:"/start",body:JSON.stringify({directory:e.directory})}).then((o)=>Ht(o.body)).catch(()=>Ht("The service did not answer."))}}),We.append(Xr)});Dt.onServiceEvent(({topic:e,data:o})=>Ht(`${e}: ${JSON.stringify(o)}`));})();
