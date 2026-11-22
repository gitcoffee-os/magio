(()=>{var E="magio.sdk",m=1;var ze=`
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
`;function Je(e){let o=e.documentElement;if(o.hasAttribute("data-mg-scrollbar-activity"))return;o.setAttribute("data-mg-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",(u)=>{let c=u.target===e?o:u.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-mg-scrolling"))c.setAttribute("data-mg-scrolling","");let g=s.get(c);if(g!==void 0)clearTimeout(g);s.set(c,setTimeout(()=>{s.delete(c),c.removeAttribute("data-mg-scrolling")},1000))},{capture:!0,passive:!0})}var Xr=`(${Je.toString()})(document);`;var Qe=128,Ye=65536;var ve=128;var be=65536;var Ze=8000,et=192000,tt=120000;var Jt=(e)=>{let o=[],s=0,u=0;return{push:(c)=>{o.push(c),u+=c.length;while(u-s>e&&o.length>1){let g=o.shift();u-=g?.length??0,s=0}},pull:(c)=>{let g=0;while(g<c.length&&o.length>0){let f=o[0],R=Math.min(c.length-g,f.length-s);if(c.set(f.subarray(s,s+R),g),g+=R,s+=R,s>=f.length)o.shift(),u-=f.length,s=0}c.fill(0,g)},clear:()=>{o.length=0,s=0,u=0},get size(){return u-s}}};var er=/^[a-z][a-z0-9-]{0,39}$/;var Qt=(e)=>Object(e)===e&&!Array.isArray(e),rt=(e,o)=>Object.keys(e).every((s)=>o.includes(s)),Yt=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Zt=(e)=>String(e)===e&&e.length>=1&&e.length<=80,tr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let s of e){if(!Qt(s)||!er.test(s.id)||!Yt(s.label))return!1;if(s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1)return!1;if(o.has(s.id))return!1;if(o.add(s.id),s.kind==="button"){if(!rt(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!rt(s,["kind","id","label","value","options","disabled"]))return!1;if(!Zt(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let u=new Set;for(let c of s.options){if(!Qt(c)||!rt(c,["value","label"])||!Zt(c.value)||!Yt(c.label)||u.has(c.value))return!1;u.add(c.value)}if(!u.has(s.value))return!1}return!0};var rr=["{id}","{segment}","{segments+}"];var ho=new Set(rr);var or=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var bo=new Set(or);var Ae=20000000,Oe=256;var ot=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,sr=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==o.bytes[s])return!1;return!0};var nr=/^[A-Za-z0-9_-]{1,80}$/;var ir=["left","right","top","bottom"];var ar=(e,o=0,s={remaining:16000})=>{if(--s.remaining<0||o>=32)return!1;if(e===null)return!0;let u=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of u)if(!ar(c,o+1,s))return!1;return!0},st=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(st);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(st)}return String(e)===e||Number.isFinite(e)},nt=(e)=>{try{if(String(e.id)!==e.id||!nr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ir.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ar(e.data)||!st(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var lr=/^[0-9a-f]{7,64}$/i,ur=(e)=>lr.test(e),it=255,cr=(e,o,s)=>({openCommit:(u)=>ur(u)?e({channel:E,v:m,type:"open-commit",id:o(),payload:{sha:u}}):s("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:u})=>{let c=u.trim();if(!c||c.length>it)return s(`Base must contain 1 to ${it} characters.`);return e({channel:E,v:m,type:"open-walkthrough",id:o(),payload:{base:c}})}});var lt=2000;var dr=["file","directory","other","missing"],ut=(e)=>Boolean(e&&"sessionId"in e),ct=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var xe=500,Ce=32000,Sr=16000,gr=128,Er=200,mr=2000,_r=16000,Tr=80,Rr=200,fr=16000;var yr=2000;var pt=20000,ke=1024,Ie=2000000;var Me=64000,Pe=8000,dt=4000;var St=960000;var hr=999,vr=1e4,Se=500,br=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ar=["stopped","starting","ready","failed"],qr=new Set(br),Or=(e)=>qr.has(e),xr=(e)=>e&&Or(e)?e:"HOST_REJECTED",re=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(re);if(Object(e)===e)return Object.values(e).every(re);return!1},Cr=(e)=>re(e)&&JSON.stringify(e).length<=fr,pr=(e)=>e?.trim().slice(0,Rr)??"",oe=(e)=>{let o=e.id.trim().slice(0,gr),s=e.title.trim().slice(0,Er),u=e.url.trim().slice(0,mr),c=e.text?.trim().slice(0,_r),g=e.author?.trim().slice(0,Tr),f=e.kind==="pull"?"pull":"issue",R={providerId:e.providerId.trim(),id:o,title:s||o,url:u,kind:f};if(c)R.text=c;if(g)R.author=g;if(f==="pull"){let k=pr(e.branches?.head),w=pr(e.branches?.base);if(k&&w)R.branches={head:k,base:w}}if(Cr(e.data))R.data=e.data;return R},gt=(e)=>{let o=oe(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Et=(e)=>{let o={text:e.text.trim().slice(0,Sr)};if(e.send)o.send=!0;return o},mt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(hr,Math.max(0,Math.round(e)))},_t=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(vr,Math.max(0,Math.ceil(e)))};var se=(e)=>e.length>0&&e.length<=ke&&!e.includes("\x00")&&!e.includes("\\");var Ge=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>yr)return!1;return!e.split("/").some((s)=>s==="."||s==="..")},Kr=new Set(Ar),Tt=(e)=>Boolean(e&&"status"in e&&Kr.has(String(e.status))&&!("body"in e)),Ue=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Rt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ft=(e)=>Boolean(e&&"written"in e&&e.written===!0),yt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),jr=new Set(dr),ht=(e)=>Boolean(e&&"kind"in e&&"size"in e&&jr.has(String(e.kind))&&Number.isFinite(e.size)),vt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),zr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Jr=(e)=>Object(e)===e?e:null,at=(e)=>String(e)===e&&e.length>0,Qr=(e)=>{if(!at(e.id))return null;if(e.ok===!0){let o={channel:E,v:m,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&at(e.error))return{channel:E,v:m,type:"result",id:e.id,ok:!1,error:e.error,code:xr(at(e.code)?e.code:void 0)};return null},bt=(e)=>{let o=Jr(e);if(!o||o.channel!==E||o.v!==m)return null;if(o.type==="result")return Qr(o);if(!zr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var kr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Yr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class l extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Ir=()=>Promise.reject(new l("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),we=()=>Promise.reject(new l("BAD_PATH",`File path must be 1 to ${ke} characters without NUL or backslash.`)),Ne=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new l("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},S=(e)=>(e.value+=1,`mg-${e.value}`),At=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new l("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??((t)=>t===o.parent),u=e.requestTimeoutMs??pt,c=new Set,g=new Set,f=new Set,R=new Set,k=new Set,w=new Set,q=new Set,ge=new Set,Ee=new Set,me=new Set,_e=new Set,Q=new Set,We=[],ae=null,le=null,Te=new Set,Re=new Set,ue=null,ce=null,Xe=!1,Y=new Map,Z=new Map,ee=new Map,F=!1,d={value:0},p=null,B=null,pe=!1,de=!1,Dt=null,N=null,Ht=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},G=(t)=>{o.parent.postMessage(t,"*")},Ft=()=>{if(F||o.parent===o||Q.size===0||p?.features?.lateGenerateResults!==!0)return;G({channel:E,v:m,type:"generate-late-listen"})},y=(t,r)=>{for(let a of t)try{a(r)}catch(i){console.error(i)}},Vt=(t)=>{if(!(t instanceof MessageEvent))return;if(!s(t.source))return;let r=bt(t.data);if(!r)return;if(r.type==="workspace"){let i=Z.get(r.payload.subscriptionId);if(i)y([i],r.payload.snapshot);return}if(r.type==="shells"){let i=ee.get(r.payload.subscriptionId);if(i)y([i],r.payload.snapshot);return}if(r.type==="microphone-audio"){N?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let i=N;if(!i)return;N=null,i.release(),y(i.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(p=r.payload,B=Ht(r.payload.session),y(c,r.payload),y(g,r.payload.directory),y(f,r.payload.session),B)y(R,B);if(y(k,r.payload.connection),y(w,r.payload.settings),y(q,r.payload.item),r.payload.block)y(ge,r.payload.block);Ft();return}if(r.type==="service-event"){y(Ee,r.payload);return}if(r.type==="generate-late"){if(Q.size===0)We.push(r.payload);else y(Q,r.payload);return}if(r.type==="directory"){if(p)p={...p,directory:r.payload.directory};y(g,r.payload.directory);return}if(r.type==="session"){if(p)p={...p,session:r.payload.session};if(!r.payload.session)B=null;else if(B?.sessionId!==r.payload.session.id)B=Ht(r.payload.session);y(f,r.payload.session);return}if(r.type==="session-lifecycle"){B=r.payload,y(R,r.payload);return}if(r.type==="connection"){if(p)p={...p,connection:r.payload.connection};y(k,r.payload.connection);return}if(r.type==="settings"){if(p)p={...p,settings:r.payload.settings};y(w,r.payload.settings);return}if(r.type==="item"){if(p)p={...p,item:r.payload.item};y(q,r.payload.item);return}if(r.type==="status-control-event"){y(me,r.payload);return}if(r.type==="popover-closed"){y(_e,r.payload);return}if(r.type==="action"){let i=(T)=>{if(!F)G({channel:E,v:m,type:"action-result",id:r.id,payload:T})},_=le;if(!_){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>_(r.payload)).then(()=>i({ok:!0}),(T)=>{let h=(T instanceof Error?T.message:String(T)).trim();i({ok:!1,error:(h||"Action failed.").slice(0,Se)})});return}if(r.type==="file-open"){let i=r.payload;if(ce&&sr(ce,i))return;ce=i,y(Te,r.payload);return}if(r.type==="file-saved"){y(Re,r.payload.version);return}if(r.type==="file-snapshot"){let i=(h)=>{if(!F)G({channel:E,v:m,type:"file-snapshot-result",id:r.id,payload:h})},_=(h)=>i({error:(h.trim()||"Could not read the edited file.").slice(0,Se)}),T=ue;if(!T){_("This extension does not edit files.");return}Promise.resolve().then(()=>T(r.payload.purpose)).then((h)=>{if(ot(h)>Ae){_(`The file is over ${Ae} ${"bytes"in h?"bytes":"characters"}.`);return}if(h.version.length>Oe){_(`The snapshot version is over ${Oe} characters.`);return}i({snapshot:"bytes"in h?{bytes:h.bytes,version:h.version}:{content:h.content,version:h.version}})},(h)=>_(h instanceof Error?h.message:String(h)));return}if(r.type==="resolve"){let i=(T)=>{G({channel:E,v:m,type:"resolve-result",id:r.id,payload:T})},_=ae;if(!_){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>_(r.payload)).then((T)=>i({item:T?oe(T):null}),(T)=>{let h=(T instanceof Error?T.message:String(T)).trim();i({error:(h||"Command failed.").slice(0,Se)})});return}let a=Y.get(r.id);if(!a)return;if(clearTimeout(a.timer),Y.delete(r.id),r.ok){a.resolve(r.payload);return}a.reject(new l(r.code,r.error))};o.addEventListener("message",Vt),G({channel:E,v:m,type:"hello"});let P=(t,r=u)=>{if(F||o.parent===o)return Promise.reject(new l("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((a,i)=>{let _=setTimeout(()=>{Y.delete(t.id),i(new l("HOST_TIMEOUT","Host did not answer in time."))},r);Y.set(t.id,{resolve:a,reject:i,timer:_}),G(t)})},x=(t)=>P(t).then(()=>{return}),b={channel:E,v:m},$e=(t)=>{if(!F&&o.parent!==o)G(t)},Bt=()=>$e({...b,type:"file-save"}),qe=()=>{if(!F&&o.parent!==o)G({...b,type:"microphone-close",id:S(d)})},Br=async()=>{if(N)throw new l("HOST_REJECTED","The microphone is already open in this frame.");if(p?.features?.microphone!==!0)throw new l("UNSUPPORTED","This Magio cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new l("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<Ze||r.sampleRate>et)throw r.close().catch(()=>{return}),new l("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let a=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,i=Jt(Math.round(r.sampleRate/4)),_=r.createScriptProcessor(1024,1,1);_.onaudioprocess=(H)=>i.pull(H.outputBuffer.getChannelData(0));let T=r.createMediaStreamDestination();_.connect(T);let h=new Set,te={queue:i,endedListeners:h,release:()=>{_.onaudioprocess=null,_.disconnect(),i.clear();for(let H of T.stream.getTracks())H.stop();r.close().catch(()=>{return})}};N=te;try{let H=await P({...b,type:"microphone-open",id:S(d),payload:{sampleRate:r.sampleRate}},tt);if(!H||!("opened"in H)||H.opened!==!0)throw new l("HOST_REJECTED","Host did not open the microphone.");if(await a,N!==te)throw new l("DISCONNECTED","The microphone closed while it was opening.")}catch(H){if(N===te)N=null;throw te.release(),qe(),H}return{stream:T.stream,close:()=>{if(N!==te)return;N=null,te.release(),qe()},onEnded:(H)=>(h.add(H),()=>{h.delete(H)})}},Wt=(t)=>{if(!kr(t)||!Yr(t))return;t.preventDefault(),Bt()},Xt=(t)=>{if(!kr(t)||t.key!=="Escape"||p?.surface!=="popover"||!p.popover)return;t.preventDefault(),jt(p.popover.id,"escape").catch(()=>{return})},fe=()=>{let t=p?.surface==="popover"?p.popover:void 0;if(!t)return;let r=pe||de;if(Dt===r)return;Dt=r,zt(t.id,r).catch(()=>{return})},ye=()=>{if(p?.surface!=="popover"||pe)return;pe=!0,fe()},$t=(t)=>{if(p?.surface!=="popover"||t.relatedTarget!==null||!pe)return;pe=!1,fe()},qt=()=>{if(p?.surface!=="popover"||de)return;de=!0,fe()},Kt=()=>{if(p?.surface!=="popover"||!de)return;de=!1,fe()},V=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new l("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},Ke=async(t)=>{if(t.kind!=="projects")V(t.projectId);let r=await P({...b,type:"workspace-read",id:S(d),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new l("HOST_REJECTED","Host did not return workspace data.");return r},je=async(t,r)=>{if(t.kind!=="projects")V(t.projectId);let a=S(d);Z.set(a,r);try{await x({...b,type:"workspace-subscribe",id:S(d),payload:{subscriptionId:a,query:t}})}catch(i){if(Z.delete(a),!F)G({...b,type:"workspace-unsubscribe",id:S(d),payload:{subscriptionId:a}});throw i}return()=>{if(!Z.delete(a)||F)return;G({...b,type:"workspace-unsubscribe",id:S(d),payload:{subscriptionId:a}})}},Wr=async(t,r)=>{if(t.kind==="session")V(t.sessionId);if(t.kind==="project")V(t.projectId);let a=S(d);ee.set(a,r);try{await x({...b,type:"shells-subscribe",id:S(d),payload:{subscriptionId:a,scope:t}})}catch(i){if(ee.delete(a),!F)G({...b,type:"shells-unsubscribe",id:S(d),payload:{subscriptionId:a}});throw i}return()=>{if(!ee.delete(a)||F)return;G({...b,type:"shells-unsubscribe",id:S(d),payload:{subscriptionId:a}})}},he=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Qe))throw new l("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!re(t.value))throw new l("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Ye)throw new l("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&p?.features?.deviceStorage!==!0)throw new l("UNSUPPORTED","This host does not support device storage.");let r=await P({...b,type:"storage",id:S(d),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new l("HOST_REJECTED","Host did not return storage data.");return r},jt=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):x({...b,type:"popover-close",id:S(d),payload:r?{id:t,reason:r}:{id:t}}),zt=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new l("UNSUPPORTED","This host does not support popovers.")):x({...b,type:"popover-anchor",id:S(d),payload:{id:t,active:r}});return o.addEventListener("keydown",Xt,!0),o.addEventListener("pointerover",ye),o.addEventListener("pointermove",ye),o.addEventListener("pointerout",$t),o.addEventListener("focus",qt),o.addEventListener("blur",Kt),{onAction:(t)=>(le=t,()=>{if(le===t)le=null}),listProjects:async()=>{let t=await Ke({kind:"projects"});if(t.kind!=="projects")throw new l("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await Ke({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new l("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await Ke({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new l("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>je({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>je({kind:"worktrees",projectId:t},(a)=>{if(a.kind==="worktrees")r(a)}),onSessions:(t,r)=>je({kind:"sessions",projectId:t},(a)=>{if(a.kind==="sessions")r(a)}),onRunningShells:(t,r)=>Wr(t,r),readShellOutput:async(t,r)=>{V(t,ve);let a=r?.cursor;if(a!==void 0&&(!Number.isInteger(a)||a<0))throw new l("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=r?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>be))throw new l("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${be}.`);let T=await P({...b,type:"shell-output",id:S(d),payload:{shellId:t,cursor:a,tailBytes:i}});if(!T||typeof T.output!=="string"||!Number.isFinite(T.cursor))throw new l("HOST_REJECTED","Host did not return shell output.");return T},stopShell:async(t)=>{if(V(t,ve),(await P({...b,type:"shell-stop",id:S(d),payload:{shellId:t}}))?.stopped!==!0)throw new l("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{V(t),await x({...b,type:"open-session",id:S(d),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let a=Ne(r),i={op:"get",key:t};if(a)i.scope=a;let _=await he(i);return _.op==="get"&&_.found?_.value:void 0},set:async(t,r,a)=>{let i=Ne(a),_={op:"set",key:t,value:r};if(i)_.scope=i;await he(_)},delete:async(t,r)=>{let a=Ne(r),i={op:"delete",key:t};if(a)i.scope=a;await he(i)},keys:async(t)=>{let r=Ne(t),a={op:"keys"};if(r)a.scope=r;let i=await he(a);if(i.op!=="keys")throw new l("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:(t)=>{if(c.add(t),p)t(p);return()=>{c.delete(t)}},onDirectory:(t)=>{if(g.add(t),p)t(p.directory);return()=>{g.delete(t)}},onSession:(t)=>{if(f.add(t),p)t(p.session);return()=>{f.delete(t)}},onSessionLifecycle:(t)=>{if(R.add(t),B)t(B);return()=>{R.delete(t)}},onConnection:(t)=>{if(k.add(t),p)t(p.connection);return()=>{k.delete(t)}},onSettings:(t)=>{if(w.add(t),p)t(p.settings);return()=>{w.delete(t)}},onItem:(t)=>{if(q.add(t),p)t(p.item);return()=>{q.delete(t)}},onBlock:(t)=>{if(ge.add(t),p?.block)t(p.block);return()=>{ge.delete(t)}},onServiceEvent:(t)=>(Ee.add(t),()=>{Ee.delete(t)}),onStatusControl:(t)=>(me.add(t),()=>{me.delete(t)}),onPopoverClosed:(t)=>(_e.add(t),()=>{_e.delete(t)}),setStatusControls:(t)=>{if(p?.features?.statusControls!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support status controls."));if(!tr(t))return Promise.reject(new l("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return x({...b,type:"status-controls",id:S(d),payload:{controls:t}})},openPopover:(t)=>{if(p?.features?.popovers!==!0)return Promise.reject(new l("UNSUPPORTED","This host does not support popovers."));if(!nt(t))return Promise.reject(new l("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return x({...b,type:"popover-open",id:S(d),payload:t})},closePopover:jt,setPopoverAnchorActive:zt,onResolve:(t)=>(ae=t,()=>{if(ae===t)ae=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>xe)return Promise.reject(new l("HOST_REJECTED",`Toast message must contain 1 to ${xe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ce))return Promise.reject(new l("HOST_REJECTED",`Toast copy text must contain 1 to ${Ce} characters.`));return x({channel:E,v:m,type:"toast",id:S(d),payload:{...t,message:r}})},openUrl:(t)=>x({channel:E,v:m,type:"open-url",id:S(d),payload:{url:t}}),...cr(x,()=>S(d),(t)=>Promise.reject(new l("HOST_REJECTED",t))),answerBlock:(t)=>x({channel:E,v:m,type:"block-answer",id:S(d),payload:{text:t.trim().slice(0,lt)}}),openSurface:(t)=>x({channel:E,v:m,type:"open-surface",id:S(d),payload:{surfaceId:t}}),writeClipboard:(t)=>x({channel:E,v:m,type:"clipboard-write",id:S(d),payload:{text:t}}),compose:(t)=>x({channel:E,v:m,type:"compose",id:S(d),payload:t}),attach:(t)=>x({channel:E,v:m,type:"attach",id:S(d),payload:oe(t)}),startSession:async(t)=>{if(t.projectId!==void 0)V(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")V(r.directory);else{if(r.name!==void 0)V(r.name,200);if(r.baseBranch!==void 0)V(r.baseBranch,200)}let a=await P({channel:E,v:m,type:"start-session",id:S(d),payload:gt(t)},e.requestTimeoutMs??180000);if(!ut(a))throw new l("HOST_REJECTED","Host did not return a session.");return a},prompt:(t)=>P({channel:E,v:m,type:"prompt",id:S(d),payload:Et(t)}).then((r)=>{if(!ct(r))throw new l("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>x({channel:E,v:m,type:"session-link",id:S(d),payload:oe(t)}),close:()=>x({channel:E,v:m,type:"close",id:S(d)}),oauthStart:()=>x({channel:E,v:m,type:"oauth-start",id:S(d)}),oauthDisconnect:()=>x({channel:E,v:m,type:"oauth-disconnect",id:S(d)}),request:(t)=>(Ge(t.path)?P({channel:E,v:m,type:"request",id:S(d),payload:t}):Ir()).then((r)=>{if(!Ue(r))throw new l("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ge(t.path)?P({channel:E,v:m,type:"service-request",id:S(d),payload:t}):Ir()).then((r)=>{if(!Ue(r))throw new l("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>P({channel:E,v:m,type:"service-status",id:S(d)}).then((t)=>{if(!Tt(t))throw new l("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(se(t)?P({channel:E,v:m,type:"file-read",id:S(d),payload:{path:t}}):we()).then((r)=>{if(!Rt(r))throw new l("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!se(t))return we();if(r.length>Ie)return Promise.reject(new l("FILE_TOO_LARGE",`Content is over ${Ie} characters.`));return P({channel:E,v:m,type:"file-write",id:S(d),payload:{path:t,content:r}}).then((a)=>{if(!ft(a))throw new l("HOST_REJECTED","Host did not confirm the write.");return a})},listDir:(t)=>(se(t)?P({channel:E,v:m,type:"file-list",id:S(d),payload:{path:t}}):we()).then((r)=>{if(!yt(r))throw new l("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(se(t)?P({channel:E,v:m,type:"file-stat",id:S(d),payload:{path:t}}):we()).then((r)=>{if(!ht(r))throw new l("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),a=t.system?.trim();if(r.length===0||r.length>Me)return Promise.reject(new l("HOST_REJECTED",`Prompt must be 1 to ${Me} characters.`));if(a!==void 0&&(a.length===0||a.length>Pe))return Promise.reject(new l("HOST_REJECTED",`System prompt must be 1 to ${Pe} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(dt,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new l("HOST_REJECTED","maxOutputTokens must be a number."));let _={prompt:r};if(a!==void 0)_.system=a;if(i!==void 0)_.maxOutputTokens=i;return P({channel:E,v:m,type:"generate",id:S(d),payload:_},e.requestTimeoutMs??St).then((T)=>{if(!vt(T))throw new l("HOST_REJECTED","Host did not return generated text.");return T})},onLateGenerateResult:(t)=>{Q.add(t);for(let r of We.splice(0))y([t],r);return Ft(),()=>{Q.delete(t)}},openMicrophone:Br,setBadge:(t)=>x({channel:E,v:m,type:"badge",id:S(d),payload:{count:mt(t)}}),setHeight:(t)=>x({channel:E,v:m,type:"resize",id:S(d),payload:{height:_t(t)}}),onFileOpen:(t)=>{if(Te.add(t),!Xe)Xe=!0,o.addEventListener("keydown",Wt,!0);if(ce)t(ce);return()=>{Te.delete(t)}},onFileSnapshot:(t)=>(ue=t,()=>{if(ue===t)ue=null}),onFileSaved:(t)=>(Re.add(t),()=>{Re.delete(t)}),reportFileChange:(t)=>$e({...b,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Bt,reportFileUnsupported:()=>$e({...b,type:"file-unsupported"}),dispose:()=>{for(let t of Z.keys())G({...b,type:"workspace-unsubscribe",id:S(d),payload:{subscriptionId:t}});Z.clear();for(let t of ee.keys())G({...b,type:"shells-unsubscribe",id:S(d),payload:{subscriptionId:t}});if(ee.clear(),N)qe(),N.release(),N=null;if(F=!0,ae=null,le=null,ue=null,Te.clear(),Re.clear(),Xe)o.removeEventListener("keydown",Wt,!0);o.removeEventListener("message",Vt),o.removeEventListener("keydown",Xt,!0),o.removeEventListener("pointerover",ye),o.removeEventListener("pointermove",ye),o.removeEventListener("pointerout",$t),o.removeEventListener("focus",qt),o.removeEventListener("blur",Kt);for(let t of Y.values())clearTimeout(t.timer),t.reject(new l("HOST_UNAVAILABLE","Host client was disposed."));Y.clear(),c.clear(),g.clear(),f.clear(),R.clear(),k.clear(),w.clear(),q.clear(),ge.clear(),Ee.clear(),me.clear(),_e.clear(),Q.clear(),We.length=0}}};var Mr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Xo=new Set(Mr);var Pr=["none","agent","user"];var qo=new Set(Pr);var Zr=[["--mg-bg","background"],["--mg-elevated","elevated"],["--mg-fg","foreground"],["--mg-muted","muted"],["--mg-subtle","subtle"],["--mg-border","border"],["--mg-hover","hover"],["--mg-selection","selection"],["--mg-focus","focus"],["--mg-primary","primary"],["--mg-muted-surface","mutedSurface"],["--mg-elevated-fg","elevatedForeground"],["--mg-active","active"],["--mg-selection-fg","selectionForeground"],["--mg-primary-fg","primaryForeground"],["--mg-primary-text","primaryText"],["--mg-success-text","successText"],["--mg-warning-text","warningText"],["--mg-error-text","errorText"],["--mg-info-text","infoText"],["--mg-success","success"],["--mg-warning","warning"],["--mg-error","error"],["--mg-info","info"],["--mg-font","font"],["--mg-mono","mono"],["--mg-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],eo=[["--mg-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--mg-syntax-string","--syntax-string","syntaxString"],["--mg-syntax-number","--syntax-number","syntaxNumber"],["--mg-syntax-function","--syntax-function","syntaxFunction"],["--mg-syntax-type","--syntax-type","syntaxType"],["--mg-syntax-comment","--syntax-comment","syntaxComment"],["--mg-syntax-variable","--syntax-variable","syntaxVariable"],["--mg-syntax-operator","--syntax-operator","syntaxOperator"]],Gr=(e,o)=>{o.style.colorScheme=e.mode;for(let[s,u]of Zr)o.style.setProperty(s,e.tokens[u]);for(let[s,u,c]of eo){let g=e.tokens[c]??"";o.style.setProperty(s,g),o.style.setProperty(u,g)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Ot=(e,o)=>{if(Gr(e.theme,o),o.dataset)o.dataset.mgSurface=e.surface,o.dataset.mgTheme=e.theme.mode};var to={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},v=(e,o)=>`var(--${e}, var(--mg-${to[e]}, ${o}))`,X=v("surface-background","transparent"),De=v("surface-elevated","transparent"),ne=v("surface-elevated-foreground","inherit"),L=v("surface-foreground","inherit"),A=v("surface-muted-foreground","gray"),ro=v("surface-muted","transparent"),j=v("interactive-border","currentColor"),U=v("interactive-hover","transparent"),z=v("interactive-active","transparent"),xt=v("interactive-selection","transparent"),Ct=v("interactive-selection-foreground","inherit"),W=v("primary","currentColor"),kt=v("primary-text","inherit"),It=v("error-text","inherit"),oo=v("font-sans","inherit"),Mt=v("font-mono","monospace"),Lr=v("radius","9px"),Pt=`calc(${Lr} - 2px)`,Ur=`calc(${Lr} - 4px)`,O=(e,o,s="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${s})`,wr=`background-image: linear-gradient(${U}, ${U});`,Gt=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--mg-sdk-field-lift);`,Ut="border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);",Nr="box-shadow: var(--mg-sdk-lit);",wt=`inset 0 0.5px 0 0 ${O(L,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,so=`
:root {
  --mg-sdk-edge: ${O(L,16)};
  --mg-sdk-field-bg: ${De};
  --mg-sdk-raised-bg: ${X};
  --mg-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --mg-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --mg-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --mg-sdk-float-edge: rgb(0 0 0 / 0.14);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-mg-theme="dark"] {
  --mg-sdk-edge: ${O(L,14)};
  --mg-sdk-field-bg: ${O(X,50,De)};
  --mg-sdk-raised-bg: ${De};
  --mg-sdk-field-lift: ${wt};
  --mg-sdk-raised-lift: ${wt};
  --mg-sdk-lit: ${wt};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Le=(e)=>{let o=v(`status-${e}`,"currentColor");return`
.mg-sdk[data-tone="${e}"], .mg-sdk [data-tone="${e}"] { --mg-sdk-tone: ${o}; --mg-sdk-tone-text: ${v(`${e}-text`,"inherit")}; }`},n=(e)=>`calc(${e}rem / 14)`,no=`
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
`,Dr=`${so}
.mg-sdk { color: ${L}; font-family: ${oo}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${wr} }
.mg-sdk-mono { font-family: ${Mt}; }
.mg-sdk-muted { color: ${A}; }
${Le("success")}${Le("warning")}${Le("error")}${Le("info")}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${W}; --mg-sdk-tone-text: ${kt}; }

.mg-sdk-btn { border-radius: ${Pt}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${Ur}; }
.mg-sdk-btn[data-variant="default"] { color: ${kt}; background: ${O(W,10,X)}; border-color: ${O(W,12)}; ${Nr} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${O(W,16,X)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${O(W,22,X)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${ro}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${z}, ${z}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${ne}; ${Ut} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${z}, ${z}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${U}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${z}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${v("status-error","red")}; color: ${It}; background: ${O("var(--mg-sdk-tone)",7,X)}; border-color: ${O("var(--mg-sdk-tone)",12)}; ${Nr} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${O("var(--mg-sdk-tone)",9,X)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${O("var(--mg-sdk-tone)",11,X)}; box-shadow: none; }

.mg-sdk-field-note { color: ${A}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${It}; }
.mg-sdk-input { border-radius: ${Pt}; background: var(--mg-sdk-field-bg); color: ${ne}; ${Gt("var(--mg-sdk-edge)")} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${A}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${Gt(O(L,26),"1px")} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${Gt(v("status-error","red"),"1px")} }
.mg-sdk-input[data-mono="true"] { font-family: ${Mt}; }

.mg-sdk-search-icon { color: ${A}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${W}; }
.mg-sdk-search-clear { border-radius: ${Ur}; color: ${A}; }
.mg-sdk-search-clear:hover { background: ${U}; color: ${L}; }

.mg-sdk-trigger { border-radius: ${Pt}; background: var(--mg-sdk-raised-bg); color: ${ne}; ${Ut} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${z}, ${z}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.mg-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${ne}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${De}; background-clip: padding-box; color: ${ne}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${U}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${xt}; color: ${Ct}; }
.mg-sdk-option-check { color: ${L}; }
.mg-sdk-option[data-destructive="true"] { color: ${It}; }
.mg-sdk-option[data-destructive="true"][data-active="true"] { background: ${O(v("status-error","red"),10)}; }
.mg-sdk-option-hint { color: ${A}; }
.mg-sdk-popup-empty { color: ${A}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.mg-sdk-check-box { border-color: ${j}; border-radius: 4px; color: ${L}; transition: border-color 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box { border-color: ${O(L,60,j)}; }
.mg-sdk-check-thumb { border-radius: 9999px; background: ${j}; transition: background 150ms ease-out; }
.mg-sdk-check-thumb::after { border-radius: 9999px; background: ${X}; transition: transform 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb { background: ${W}; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb::after { transform: translateX(var(--mg-sdk-thumb-travel, 16px)); }
.mg-sdk-check:focus-visible { box-shadow: none; }
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${wr} }
.mg-sdk-check-desc { color: ${A}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${O(L,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${L}; }
.mg-sdk-tab[aria-selected="true"] { color: ${Ct}; background: ${xt}; border-color: ${j}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${ne}; background: var(--mg-sdk-raised-bg); ${Ut} }
.mg-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${O(L,6)}; color: ${A}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${O("var(--mg-sdk-tone)",15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${U}; }
.mg-sdk-row[aria-selected="true"] { background: ${xt}; color: ${Ct}; }
.mg-sdk-row-lead { font-family: ${Mt}; color: ${A}; }
.mg-sdk-row-sub { color: ${A}; }
.mg-sdk-row-meta { color: ${A}; }
.mg-sdk-row[aria-selected="true"] .mg-sdk-row-lead, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-sub, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-meta { color: inherit; opacity: .75; }
.mg-sdk-list-empty { color: ${A}; }

.mg-sdk-empty-body { color: ${A}; }

.mg-sdk-spinner { color: ${A}; }
.mg-sdk-spinner-ring { border-color: ${j}; border-top-color: ${W}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.mg-sdk-banner { border-color: transparent; border-radius: 8px; background: ${O("var(--mg-sdk-tone)",10)}; }
.mg-sdk-banner-title { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); }
.mg-sdk-banner-body { color: ${A}; }

.mg-sdk-separator { color: ${A}; }
.mg-sdk-separator::before, .mg-sdk-separator::after { background: ${O(j,40)}; }

.mg-sdk-progress-label { color: ${A}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.mg-sdk-progress-track { border-radius: 9999px; background: ${O(L,6)}; }
.mg-sdk-progress-fill { border-radius: 9999px; background: var(--mg-sdk-tone, ${W}); }
.mg-sdk-progress-track[aria-valuenow="100"] > .mg-sdk-progress-fill:not([data-tone]) { background: ${v("status-success","currentColor")}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { color: ${v("success-text","inherit")}; }

.mg-sdk-text a { color: ${kt}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${O(j,60)}; }
`,I=`
${ze}
${no}
${Dr}`;var Hr="mg-sdk-ui-style";var M=(e)=>{let o=document.getElementById(Hr);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}Je(document);let s=document.createElement("style");s.id=Hr,s.textContent=e,document.head.appendChild(s)},C=(e,o)=>{let s=document.createElement(e);if(o)s.className=o;return s},K=(e)=>{let o=C("button",e);return o.type="button",o},D=(e,o)=>{let s=o??"";if(e.textContent!==s)e.textContent=s},J=(e,o,s)=>{if(s===void 0||s===null||s==="")e.removeAttribute(o);else if(e.getAttribute(o)!==s)e.setAttribute(o,s)};var io=()=>{let e=document.createElement("span");return e.className="mg-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ie=(e,o)=>{M(I);let s=o,u=K("mg-sdk mg-sdk-btn"),c=io(),g=document.createElement("span");u.append(g),e.append(u);let f=()=>{if(u.dataset.variant=s.variant??"default",u.dataset.size=s.size??"default",u.disabled=Boolean(s.disabled)||Boolean(s.loading),u.dataset.loading=s.loading?"true":"false",u.setAttribute("aria-busy",s.loading?"true":"false"),s.loading&&c.parentNode!==u)u.prepend(c);else if(!s.loading&&c.parentNode===u)c.remove();D(g,s.label)},R=()=>{if(s.disabled||s.loading)return;s.onClick()};return u.addEventListener("click",R),f(),{update:(k)=>{s={...s,...k},f()},dispose:()=>{u.removeEventListener("click",R),u.remove()}}};var Nt=(e,o)=>{M(I);let s=o,u=C("label","mg-sdk mg-sdk-field"),c=C("span","mg-sdk-field-label"),g=s.multiline?C("textarea","mg-sdk-input"):C("input","mg-sdk-input"),f=C("span","mg-sdk-field-note");u.append(c,g,f),e.append(u);let R=()=>{if(D(c,s.label),c.hidden=!s.label,g instanceof HTMLInputElement)g.type=s.password?"password":"text";else g.rows=s.rows??3;if(g.value!==s.value)g.value=s.value;g.disabled=Boolean(s.disabled),J(g,"placeholder",s.placeholder),g.dataset.mono=s.mono?"true":"false";let w=Boolean(s.error);u.dataset.invalid=w?"true":"false",g.setAttribute("aria-invalid",w?"true":"false");let q=s.error??s.helper??"";D(f,q),f.hidden=q===""},k=()=>{s.onChange(g.value)};return g.addEventListener("input",k),R(),{update:(w)=>{s={...s,...w},R()},dispose:()=>{g.removeEventListener("input",k),u.remove()}}};var Lt=At(),Vr=document.querySelector("#root");if(!Vr)throw Error("Missing root");var Fr=!1;Lt.onReady((e)=>{if(Ot(e,document.documentElement),Fr)return;Fr=!0;let o=document.createElement("div");o.style.cssText="display:flex;align-items:center;gap:8px;height:100%;padding:0 8px;box-sizing:border-box;",Vr.append(o);let s="",u=document.createElement("div");u.style.flex="1",o.append(u);let c=Nt(u,{value:s,placeholder:"https://example.com",mono:!0,onChange:(R)=>{s=R,c.update({value:R})}}),g=ie(o,{label:"Go",size:"sm",onClick:()=>{if(!s.trim())return;g.update({loading:!0}),Lt.serviceRequest({method:"POST",path:"/navigate",body:JSON.stringify({url:s.trim()})}).then(()=>f()).finally(()=>g.update({loading:!1}))}}),f=async()=>{try{let R=await Lt.serviceRequest({method:"GET",path:"/state"}),k=JSON.parse(R.body);if(String(k.url)===k.url&&k.url!==s)s=k.url==="about:blank"?"":k.url,c.update({value:s})}catch{}};f(),setInterval(()=>{f()},2000)});})();
