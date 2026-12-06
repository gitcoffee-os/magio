(()=>{var E="magio.sdk",m=1;var Qe=`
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
`;function Ye(e){let o=e.documentElement;if(o.hasAttribute("data-mg-scrollbar-activity"))return;o.setAttribute("data-mg-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",(i)=>{let u=i.target===e?o:i.target;if(!(u instanceof Element))return;if(!u.hasAttribute("data-mg-scrolling"))u.setAttribute("data-mg-scrolling","");let T=s.get(u);if(T!==void 0)clearTimeout(T);s.set(u,setTimeout(()=>{s.delete(u),u.removeAttribute("data-mg-scrolling")},1000))},{capture:!0,passive:!0})}var Xr=`(${Ye.toString()})(document);`;var Ze=128,et=65536;var Ae=128;var be=65536;var tt=8000,rt=192000,ot=120000;var Jt=(e)=>{let o=[],s=0,i=0;return{push:(u)=>{o.push(u),i+=u.length;while(i-s>e&&o.length>1){let T=o.shift();i-=T?.length??0,s=0}},pull:(u)=>{let T=0;while(T<u.length&&o.length>0){let _=o[0],d=Math.min(u.length-T,_.length-s);if(u.set(_.subarray(s,s+d),T),T+=d,s+=d,s>=_.length)o.shift(),i-=_.length,s=0}u.fill(0,T)},clear:()=>{o.length=0,s=0,i=0},get size(){return i-s}}};var er=/^[a-z][a-z0-9-]{0,39}$/;var Qt=(e)=>Object(e)===e&&!Array.isArray(e),st=(e,o)=>Object.keys(e).every((s)=>o.includes(s)),Yt=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Zt=(e)=>String(e)===e&&e.length>=1&&e.length<=80,tr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let s of e){if(!Qt(s)||!er.test(s.id)||!Yt(s.label))return!1;if(s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1)return!1;if(o.has(s.id))return!1;if(o.add(s.id),s.kind==="button"){if(!st(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!st(s,["kind","id","label","value","options","disabled"]))return!1;if(!Zt(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let i=new Set;for(let u of s.options){if(!Qt(u)||!st(u,["value","label"])||!Zt(u.value)||!Yt(u.label)||i.has(u.value))return!1;i.add(u.value)}if(!i.has(s.value))return!1}return!0};var rr=["{id}","{segment}","{segments+}"];var Po=new Set(rr);var or=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var No=new Set(or);var Oe=20000000,xe=256;var nt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,sr=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==o.bytes[s])return!1;return!0};var nr=/^[A-Za-z0-9_-]{1,80}$/;var ir=["left","right","top","bottom"];var ar=(e,o=0,s={remaining:16000})=>{if(--s.remaining<0||o>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let u of i)if(!ar(u,o+1,s))return!1;return!0},it=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(it);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(it)}return String(e)===e||Number.isFinite(e)},at=(e)=>{try{if(String(e.id)!==e.id||!nr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ir.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ar(e.data)||!it(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var ur=/^[0-9a-f]{7,64}$/i,lr=(e)=>ur.test(e),ut=255,cr=(e,o,s)=>({openSurface:(i,u)=>e({channel:E,v:m,type:"open-surface",id:o(),payload:u===void 0?{surfaceId:i}:{surfaceId:i,options:u}}),openCommit:(i)=>lr(i)?e({channel:E,v:m,type:"open-commit",id:o(),payload:{sha:i}}):s("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:i})=>{let u=i.trim();if(!u||u.length>ut)return s(`Base must contain 1 to ${ut} characters.`);return e({channel:E,v:m,type:"open-walkthrough",id:o(),payload:{base:u}})}});var ct=2000;var dr=["file","directory","other","missing"],pt=(e)=>Boolean(e&&"sessionId"in e),dt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ce=500,ke=32000,Sr=16000,gr=128,Er=200,Ie=2000,mr=16000,_r=80,Tr=200,Rr=16000;var fr=2000;var St=20000,Pe=1024,Ge=2000000;var Me=64000,Ue=8000,gt=4000;var Et=960000;var yr=999,hr=1e4,Se=500,vr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ar=["stopped","starting","ready","failed"],eo=new Set(vr),br=(e)=>eo.has(e),Or=(e)=>e&&br(e)?e:"HOST_REJECTED",re=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(re);if(Object(e)===e)return Object.values(e).every(re);return!1},xr=(e)=>re(e)&&JSON.stringify(e).length<=Rr,pr=(e)=>e?.trim().slice(0,Tr)??"",K=(e)=>{let o=e.id.trim().slice(0,gr),s=e.title.trim().slice(0,Er),i=e.url.trim().slice(0,Ie),u=e.text?.trim().slice(0,mr),T=e.author?.trim().slice(0,_r),_=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:o,title:s||o,url:i,kind:_};if(u)d.text=u;if(T)d.author=T;if(_==="pull"){let C=pr(e.branches?.head),D=pr(e.branches?.base);if(C&&D)d.branches={head:C,base:D}}if(xr(e.data))d.data=e.data;return d},mt=(e)=>{let o=K(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},_t=(e)=>{let o={text:e.text.trim().slice(0,Sr)};if(e.send)o.send=!0;return o},Tt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(yr,Math.max(0,Math.round(e)))},Rt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(hr,Math.max(0,Math.ceil(e)))};var oe=(e)=>e.length>0&&e.length<=Pe&&!e.includes("\x00")&&!e.includes("\\");var we=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>fr)return!1;return!e.split("/").some((s)=>s==="."||s==="..")},to=new Set(Ar),ft=(e)=>Boolean(e&&"status"in e&&to.has(String(e.status))&&!("body"in e)),Ne=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),yt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ht=(e)=>Boolean(e&&"written"in e&&e.written===!0),vt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),ro=new Set(dr),At=(e)=>Boolean(e&&"kind"in e&&"size"in e&&ro.has(String(e.kind))&&Number.isFinite(e.size)),bt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),oo=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),so=(e)=>Object(e)===e?e:null,lt=(e)=>String(e)===e&&e.length>0,no=(e)=>{if(!lt(e.id))return null;if(e.ok===!0){let o={channel:E,v:m,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&lt(e.error))return{channel:E,v:m,type:"result",id:e.id,ok:!1,error:e.error,code:Or(lt(e.code)?e.code:void 0)};return null},Ot=(e)=>{let o=so(e);if(!o||o.channel!==E||o.v!==m)return null;if(o.type==="result")return no(o);if(!oo.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Cr=(e,o,s,i)=>{let u={channel:E,v:m},T=(d)=>d!==void 0&&(!d.trim()||d.length>1024),_=()=>s("UNSUPPORTED","This Magio cannot target a session or remove a link.");return{sessionLink:(d)=>{if(T(d.sessionId))return s("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!i())return _();return e({...u,type:"session-link",id:o(),payload:{...K(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:C})=>{if(T(C))return s("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!i())return _();let D=d.trim().slice(0,Ie);if(!D)return s("BAD_PATH","A link URL is required.");return e({...u,type:"session-unlink",id:o(),payload:{url:D,sessionId:C}})}}};var kr=(e)=>{if(!e||Object(e)!==e)return!1;let o=e;if(o.kind==="image"){let s=String(o.mime),i=String(o.dataUrl),u=o.background===null?null:String(o.background);return s===o.mime&&s.length>0&&i===o.dataUrl&&i.startsWith("data:")&&(u===null||u===o.background)}if(o.kind==="symbol"){let s=String(o.symbol),i=o.color===null?null:String(o.color);return s===o.symbol&&s.length>0&&(i===null||i===o.color)}return!1};var Ir=(e,o,s,i)=>{let u={channel:E,v:m},T=async(_)=>{if(_.kind!=="projects")s(_.projectId);let d=await e({...u,type:"workspace-read",id:o(),payload:_});if(!d||!("kind"in d)||!("state"in d)||d.kind!==_.kind)return i("Host did not return workspace data.");return d};return{listProjects:async()=>{let _=await T({kind:"projects"});if(_.kind!=="projects")return i("Expected projects.");return _},getProjectIcon:async(_)=>{s(_);let d=await e({...u,type:"project-icon",id:o(),payload:{projectId:_}});if(!kr(d))return i("Host did not return a project icon.");return d},listWorktrees:async(_)=>{let d=await T({kind:"worktrees",projectId:_});if(d.kind!=="worktrees")return i("Expected worktrees.");return d},listSessions:async(_)=>{let d=await T({kind:"sessions",projectId:_});if(d.kind!=="sessions")return i("Expected sessions.");return d}}};var Pr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),io=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class c extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Gr=()=>Promise.reject(new c("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Le=()=>Promise.reject(new c("BAD_PATH",`File path must be 1 to ${Pe} characters without NUL or backslash.`)),De=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new c("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},g=(e)=>(e.value+=1,`mg-${e.value}`),xt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new c("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??((t)=>t===o.parent),i=e.requestTimeoutMs??St,u=new Set,T=new Set,_=new Set,d=new Set,C=new Set,D=new Set,ie=new Set,Ee=new Set,me=new Set,_e=new Set,Te=new Set,Q=new Set,qe=[],ae=null,ue=null,Re=new Set,fe=new Set,le=null,ce=null,Ke=!1,Y=new Map,Z=new Map,ee=new Map,H=!1,S={value:0},p=null,V=null,pe=!1,de=!1,Dt=null,w=null,Ht=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},M=(t)=>{o.parent.postMessage(t,"*")},Ft=()=>{if(H||o.parent===o||Q.size===0||p?.features?.lateGenerateResults!==!0)return;M({channel:E,v:m,type:"generate-late-listen"})},y=(t,r)=>{for(let l of t)try{l(r)}catch(a){console.error(a)}},Bt=(t)=>{if(!(t instanceof MessageEvent))return;if(!s(t.source))return;let r=Ot(t.data);if(!r)return;if(r.type==="workspace"){let a=Z.get(r.payload.subscriptionId);if(a)y([a],r.payload.snapshot);return}if(r.type==="shells"){let a=ee.get(r.payload.subscriptionId);if(a)y([a],r.payload.snapshot);return}if(r.type==="microphone-audio"){w?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let a=w;if(!a)return;w=null,a.release(),y(a.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(p=r.payload,V=Ht(r.payload.session),y(u,r.payload),y(T,r.payload.directory),y(_,r.payload.session),V)y(d,V);if(y(C,r.payload.connection),y(D,r.payload.settings),y(ie,r.payload.item),r.payload.block)y(Ee,r.payload.block);Ft();return}if(r.type==="service-event"){y(me,r.payload);return}if(r.type==="generate-late"){if(Q.size===0)qe.push(r.payload);else y(Q,r.payload);return}if(r.type==="directory"){if(p)p={...p,directory:r.payload.directory};y(T,r.payload.directory);return}if(r.type==="session"){if(p)p={...p,session:r.payload.session};if(!r.payload.session)V=null;else if(V?.sessionId!==r.payload.session.id)V=Ht(r.payload.session);y(_,r.payload.session);return}if(r.type==="session-lifecycle"){V=r.payload,y(d,r.payload);return}if(r.type==="connection"){if(p)p={...p,connection:r.payload.connection};y(C,r.payload.connection);return}if(r.type==="settings"){if(p)p={...p,settings:r.payload.settings};y(D,r.payload.settings);return}if(r.type==="item"){if(p)p={...p,item:r.payload.item};y(ie,r.payload.item);let a=t.ports[0];a?.postMessage(null),a?.close();return}if(r.type==="status-control-event"){y(_e,r.payload);return}if(r.type==="popover-closed"){y(Te,r.payload);return}if(r.type==="action"){let a=(f)=>{if(!H)M({channel:E,v:m,type:"action-result",id:r.id,payload:f})},R=ue;if(!R){a({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>R(r.payload)).then(()=>a({ok:!0}),(f)=>{let h=(f instanceof Error?f.message:String(f)).trim();a({ok:!1,error:(h||"Action failed.").slice(0,Se)})});return}if(r.type==="file-open"){let a=r.payload;if(ce&&sr(ce,a))return;ce=a,y(Re,r.payload);return}if(r.type==="file-saved"){y(fe,r.payload.version);return}if(r.type==="file-snapshot"){let a=(h)=>{if(!H)M({channel:E,v:m,type:"file-snapshot-result",id:r.id,payload:h})},R=(h)=>a({error:(h.trim()||"Could not read the edited file.").slice(0,Se)}),f=le;if(!f){R("This extension does not edit files.");return}Promise.resolve().then(()=>f(r.payload.purpose)).then((h)=>{if(nt(h)>Oe){R(`The file is over ${Oe} ${"bytes"in h?"bytes":"characters"}.`);return}if(h.version.length>xe){R(`The snapshot version is over ${xe} characters.`);return}a({snapshot:"bytes"in h?{bytes:h.bytes,version:h.version}:{content:h.content,version:h.version}})},(h)=>R(h instanceof Error?h.message:String(h)));return}if(r.type==="resolve"){let a=(f)=>{M({channel:E,v:m,type:"resolve-result",id:r.id,payload:f})},R=ae;if(!R){a({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>R(r.payload)).then((f)=>a({item:f?K(f):null}),(f)=>{let h=(f instanceof Error?f.message:String(f)).trim();a({error:(h||"Command failed.").slice(0,Se)})});return}let l=Y.get(r.id);if(!l)return;if(clearTimeout(l.timer),Y.delete(r.id),r.ok){l.resolve(r.payload);return}l.reject(new c(r.code,r.error))};o.addEventListener("message",Bt),M({channel:E,v:m,type:"hello"});let k=(t,r=i)=>{if(H||o.parent===o)return Promise.reject(new c("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((l,a)=>{let R=setTimeout(()=>{Y.delete(t.id),a(new c("HOST_TIMEOUT","Host did not answer in time."))},r);Y.set(t.id,{resolve:l,reject:a,timer:R}),M(t)})},x=(t)=>k(t).then(()=>{return}),O={channel:E,v:m},je=(t)=>{if(!H&&o.parent!==o)M(t)},Vt=()=>je({...O,type:"file-save"}),ze=()=>{if(!H&&o.parent!==o)M({...O,type:"microphone-close",id:g(S)})},Vr=async()=>{if(w)throw new c("HOST_REJECTED","The microphone is already open in this frame.");if(p?.features?.microphone!==!0)throw new c("UNSUPPORTED","This Magio cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new c("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<tt||r.sampleRate>rt)throw r.close().catch(()=>{return}),new c("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let l=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,a=Jt(Math.round(r.sampleRate/4)),R=r.createScriptProcessor(1024,1,1);R.onaudioprocess=(L)=>a.pull(L.outputBuffer.getChannelData(0));let f=r.createMediaStreamDestination();R.connect(f);let h=new Set,te={queue:a,endedListeners:h,release:()=>{R.onaudioprocess=null,R.disconnect(),a.clear();for(let L of f.stream.getTracks())L.stop();r.close().catch(()=>{return})}};w=te;try{let L=await k({...O,type:"microphone-open",id:g(S),payload:{sampleRate:r.sampleRate}},ot);if(!L||!("opened"in L)||L.opened!==!0)throw new c("HOST_REJECTED","Host did not open the microphone.");if(await l,w!==te)throw new c("DISCONNECTED","The microphone closed while it was opening.")}catch(L){if(w===te)w=null;throw te.release(),ze(),L}return{stream:f.stream,close:()=>{if(w!==te)return;w=null,te.release(),ze()},onEnded:(L)=>(h.add(L),()=>{h.delete(L)})}},Wt=(t)=>{if(!Pr(t)||!io(t))return;t.preventDefault(),Vt()},Xt=(t)=>{if(!Pr(t)||t.key!=="Escape"||p?.surface!=="popover"||!p.popover)return;t.preventDefault(),jt(p.popover.id,"escape").catch(()=>{return})},ye=()=>{let t=p?.surface==="popover"?p.popover:void 0;if(!t)return;let r=pe||de;if(Dt===r)return;Dt=r,zt(t.id,r).catch(()=>{return})},he=()=>{if(p?.surface!=="popover"||pe)return;pe=!0,ye()},$t=(t)=>{if(p?.surface!=="popover"||t.relatedTarget!==null||!pe)return;pe=!1,ye()},qt=()=>{if(p?.surface!=="popover"||de)return;de=!0,ye()},Kt=()=>{if(p?.surface!=="popover"||!de)return;de=!1,ye()},F=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new c("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},Je=async(t,r)=>{if(t.kind!=="projects")F(t.projectId);let l=g(S);Z.set(l,r);try{await x({...O,type:"workspace-subscribe",id:g(S),payload:{subscriptionId:l,query:t}})}catch(a){if(Z.delete(l),!H)M({...O,type:"workspace-unsubscribe",id:g(S),payload:{subscriptionId:l}});throw a}return()=>{if(!Z.delete(l)||H)return;M({...O,type:"workspace-unsubscribe",id:g(S),payload:{subscriptionId:l}})}},Wr=async(t,r)=>{if(t.kind==="session")F(t.sessionId);if(t.kind==="project")F(t.projectId);let l=g(S);ee.set(l,r);try{await x({...O,type:"shells-subscribe",id:g(S),payload:{subscriptionId:l,scope:t}})}catch(a){if(ee.delete(l),!H)M({...O,type:"shells-unsubscribe",id:g(S),payload:{subscriptionId:l}});throw a}return()=>{if(!ee.delete(l)||H)return;M({...O,type:"shells-unsubscribe",id:g(S),payload:{subscriptionId:l}})}},ve=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Ze))throw new c("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!re(t.value))throw new c("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>et)throw new c("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&p?.features?.deviceStorage!==!0)throw new c("UNSUPPORTED","This host does not support device storage.");let r=await k({...O,type:"storage",id:g(S),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new c("HOST_REJECTED","Host did not return storage data.");return r},jt=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new c("UNSUPPORTED","This host does not support popovers.")):x({...O,type:"popover-close",id:g(S),payload:r?{id:t,reason:r}:{id:t}}),zt=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new c("UNSUPPORTED","This host does not support popovers.")):x({...O,type:"popover-anchor",id:g(S),payload:{id:t,active:r}});return o.addEventListener("keydown",Xt,!0),o.addEventListener("pointerover",he),o.addEventListener("pointermove",he),o.addEventListener("pointerout",$t),o.addEventListener("focus",qt),o.addEventListener("blur",Kt),{onAction:(t)=>(ue=t,()=>{if(ue===t)ue=null}),...Ir(k,()=>g(S),F,(t)=>Promise.reject(new c("HOST_REJECTED",t))),onProjects:(t)=>Je({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>Je({kind:"worktrees",projectId:t},(l)=>{if(l.kind==="worktrees")r(l)}),onSessions:(t,r)=>Je({kind:"sessions",projectId:t},(l)=>{if(l.kind==="sessions")r(l)}),onRunningShells:(t,r)=>Wr(t,r),readShellOutput:async(t,r)=>{F(t,Ae);let l=r?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new c("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let a=r?.tailBytes;if(a!==void 0&&(!Number.isInteger(a)||a<1||a>be))throw new c("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${be}.`);let f=await k({...O,type:"shell-output",id:g(S),payload:{shellId:t,cursor:l,tailBytes:a}});if(!f||typeof f.output!=="string"||!Number.isFinite(f.cursor))throw new c("HOST_REJECTED","Host did not return shell output.");return f},stopShell:async(t)=>{if(F(t,Ae),(await k({...O,type:"shell-stop",id:g(S),payload:{shellId:t}}))?.stopped!==!0)throw new c("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t,r)=>{F(t),await x({...O,type:"open-session",id:g(S),payload:{sessionId:t,messageId:r?.messageId}})},storage:{get:async(t,r)=>{let l=De(r),a={op:"get",key:t};if(l)a.scope=l;let R=await ve(a);return R.op==="get"&&R.found?R.value:void 0},set:async(t,r,l)=>{let a=De(l),R={op:"set",key:t,value:r};if(a)R.scope=a;await ve(R)},delete:async(t,r)=>{let l=De(r),a={op:"delete",key:t};if(l)a.scope=l;await ve(a)},keys:async(t)=>{let r=De(t),l={op:"keys"};if(r)l.scope=r;let a=await ve(l);if(a.op!=="keys")throw new c("HOST_REJECTED","Expected storage keys.");return a.keys}},onReady:(t)=>{if(u.add(t),p)t(p);return()=>{u.delete(t)}},onDirectory:(t)=>{if(T.add(t),p)t(p.directory);return()=>{T.delete(t)}},onSession:(t)=>{if(_.add(t),p)t(p.session);return()=>{_.delete(t)}},onSessionLifecycle:(t)=>{if(d.add(t),V)t(V);return()=>{d.delete(t)}},onConnection:(t)=>{if(C.add(t),p)t(p.connection);return()=>{C.delete(t)}},onSettings:(t)=>{if(D.add(t),p)t(p.settings);return()=>{D.delete(t)}},onItem:(t)=>{if(ie.add(t),p)t(p.item);return()=>{ie.delete(t)}},onBlock:(t)=>{if(Ee.add(t),p?.block)t(p.block);return()=>{Ee.delete(t)}},onServiceEvent:(t)=>(me.add(t),()=>{me.delete(t)}),onStatusControl:(t)=>(_e.add(t),()=>{_e.delete(t)}),onPopoverClosed:(t)=>(Te.add(t),()=>{Te.delete(t)}),setStatusControls:(t)=>{if(p?.features?.statusControls!==!0)return Promise.reject(new c("UNSUPPORTED","This host does not support status controls."));if(!tr(t))return Promise.reject(new c("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return x({...O,type:"status-controls",id:g(S),payload:{controls:t}})},openPopover:(t)=>{if(p?.features?.popovers!==!0)return Promise.reject(new c("UNSUPPORTED","This host does not support popovers."));if(!at(t))return Promise.reject(new c("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return x({...O,type:"popover-open",id:g(S),payload:t})},closePopover:jt,setPopoverAnchorActive:zt,onResolve:(t)=>(ae=t,()=>{if(ae===t)ae=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ce)return Promise.reject(new c("HOST_REJECTED",`Toast message must contain 1 to ${Ce} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>ke))return Promise.reject(new c("HOST_REJECTED",`Toast copy text must contain 1 to ${ke} characters.`));return x({channel:E,v:m,type:"toast",id:g(S),payload:{...t,message:r}})},openUrl:(t)=>x({channel:E,v:m,type:"open-url",id:g(S),payload:{url:t}}),...cr(x,()=>g(S),(t)=>Promise.reject(new c("HOST_REJECTED",t))),answerBlock:(t)=>x({channel:E,v:m,type:"block-answer",id:g(S),payload:{text:t.trim().slice(0,ct)}}),writeClipboard:(t)=>x({channel:E,v:m,type:"clipboard-write",id:g(S),payload:{text:t}}),compose:(t)=>x({channel:E,v:m,type:"compose",id:g(S),payload:t}),attach:(t)=>x({channel:E,v:m,type:"attach",id:g(S),payload:K(t)}),startSession:async(t)=>{if(t.projectId!==void 0)F(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")F(r.directory);else{if(r.name!==void 0)F(r.name,200);if(r.baseBranch!==void 0)F(r.baseBranch,200)}let l=await k({channel:E,v:m,type:"start-session",id:g(S),payload:mt(t)},e.requestTimeoutMs??180000);if(!pt(l))throw new c("HOST_REJECTED","Host did not return a session.");return l},prompt:(t)=>k({channel:E,v:m,type:"prompt",id:g(S),payload:_t(t)}).then((r)=>{if(!dt(r))throw new c("HOST_REJECTED","Host did not return a prompt result.");return r}),...Cr(x,()=>g(S),(t,r)=>Promise.reject(new c(t,r)),()=>p?.features?.sessionLinks===!0),close:()=>x({channel:E,v:m,type:"close",id:g(S)}),oauthStart:()=>x({channel:E,v:m,type:"oauth-start",id:g(S)}),oauthDisconnect:()=>x({channel:E,v:m,type:"oauth-disconnect",id:g(S)}),request:(t)=>(we(t.path)?k({channel:E,v:m,type:"request",id:g(S),payload:t}):Gr()).then((r)=>{if(!Ne(r))throw new c("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(we(t.path)?k({channel:E,v:m,type:"service-request",id:g(S),payload:t}):Gr()).then((r)=>{if(!Ne(r))throw new c("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>k({channel:E,v:m,type:"service-status",id:g(S)}).then((t)=>{if(!ft(t))throw new c("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(oe(t)?k({channel:E,v:m,type:"file-read",id:g(S),payload:{path:t}}):Le()).then((r)=>{if(!yt(r))throw new c("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!oe(t))return Le();if(r.length>Ge)return Promise.reject(new c("FILE_TOO_LARGE",`Content is over ${Ge} characters.`));return k({channel:E,v:m,type:"file-write",id:g(S),payload:{path:t,content:r}}).then((l)=>{if(!ht(l))throw new c("HOST_REJECTED","Host did not confirm the write.");return l})},listDir:(t)=>(oe(t)?k({channel:E,v:m,type:"file-list",id:g(S),payload:{path:t}}):Le()).then((r)=>{if(!vt(r))throw new c("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(oe(t)?k({channel:E,v:m,type:"file-stat",id:g(S),payload:{path:t}}):Le()).then((r)=>{if(!At(r))throw new c("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),l=t.system?.trim();if(r.length===0||r.length>Me)return Promise.reject(new c("HOST_REJECTED",`Prompt must be 1 to ${Me} characters.`));if(l!==void 0&&(l.length===0||l.length>Ue))return Promise.reject(new c("HOST_REJECTED",`System prompt must be 1 to ${Ue} characters.`));let a=t.maxOutputTokens===void 0?void 0:Math.min(gt,Math.max(1,Math.floor(t.maxOutputTokens)));if(a!==void 0&&!Number.isFinite(a))return Promise.reject(new c("HOST_REJECTED","maxOutputTokens must be a number."));let R={prompt:r};if(l!==void 0)R.system=l;if(a!==void 0)R.maxOutputTokens=a;return k({channel:E,v:m,type:"generate",id:g(S),payload:R},e.requestTimeoutMs??Et).then((f)=>{if(!bt(f))throw new c("HOST_REJECTED","Host did not return generated text.");return f})},onLateGenerateResult:(t)=>{Q.add(t);for(let r of qe.splice(0))y([t],r);return Ft(),()=>{Q.delete(t)}},openMicrophone:Vr,setBadge:(t)=>x({channel:E,v:m,type:"badge",id:g(S),payload:{count:Tt(t)}}),setHeight:(t)=>x({channel:E,v:m,type:"resize",id:g(S),payload:{height:Rt(t)}}),onFileOpen:(t)=>{if(Re.add(t),!Ke)Ke=!0,o.addEventListener("keydown",Wt,!0);if(ce)t(ce);return()=>{Re.delete(t)}},onFileSnapshot:(t)=>(le=t,()=>{if(le===t)le=null}),onFileSaved:(t)=>(fe.add(t),()=>{fe.delete(t)}),reportFileChange:(t)=>je({...O,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Vt,reportFileUnsupported:()=>je({...O,type:"file-unsupported"}),dispose:()=>{for(let t of Z.keys())M({...O,type:"workspace-unsubscribe",id:g(S),payload:{subscriptionId:t}});Z.clear();for(let t of ee.keys())M({...O,type:"shells-unsubscribe",id:g(S),payload:{subscriptionId:t}});if(ee.clear(),w)ze(),w.release(),w=null;if(H=!0,ae=null,ue=null,le=null,Re.clear(),fe.clear(),Ke)o.removeEventListener("keydown",Wt,!0);o.removeEventListener("message",Bt),o.removeEventListener("keydown",Xt,!0),o.removeEventListener("pointerover",he),o.removeEventListener("pointermove",he),o.removeEventListener("pointerout",$t),o.removeEventListener("focus",qt),o.removeEventListener("blur",Kt);for(let t of Y.values())clearTimeout(t.timer),t.reject(new c("HOST_UNAVAILABLE","Host client was disposed."));Y.clear(),u.clear(),T.clear(),_.clear(),d.clear(),C.clear(),D.clear(),ie.clear(),Ee.clear(),me.clear(),_e.clear(),Te.clear(),Q.clear(),qe.length=0}}};var Mr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ps=new Set(Mr);var Ur=["none","agent","user"];var Ss=new Set(Ur);var ao=[["--mg-bg","background"],["--mg-elevated","elevated"],["--mg-fg","foreground"],["--mg-muted","muted"],["--mg-subtle","subtle"],["--mg-border","border"],["--mg-hover","hover"],["--mg-selection","selection"],["--mg-focus","focus"],["--mg-primary","primary"],["--mg-muted-surface","mutedSurface"],["--mg-elevated-fg","elevatedForeground"],["--mg-active","active"],["--mg-selection-fg","selectionForeground"],["--mg-primary-fg","primaryForeground"],["--mg-primary-text","primaryText"],["--mg-success-text","successText"],["--mg-warning-text","warningText"],["--mg-error-text","errorText"],["--mg-info-text","infoText"],["--mg-success","success"],["--mg-warning","warning"],["--mg-error","error"],["--mg-info","info"],["--mg-font","font"],["--mg-mono","mono"],["--mg-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],uo=[["--mg-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--mg-syntax-string","--syntax-string","syntaxString"],["--mg-syntax-number","--syntax-number","syntaxNumber"],["--mg-syntax-function","--syntax-function","syntaxFunction"],["--mg-syntax-type","--syntax-type","syntaxType"],["--mg-syntax-comment","--syntax-comment","syntaxComment"],["--mg-syntax-variable","--syntax-variable","syntaxVariable"],["--mg-syntax-operator","--syntax-operator","syntaxOperator"]],wr=(e,o)=>{o.style.colorScheme=e.mode;for(let[s,i]of ao)o.style.setProperty(s,e.tokens[i]);for(let[s,i,u]of uo){let T=e.tokens[u]??"";o.style.setProperty(s,T),o.style.setProperty(i,T)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Ct=(e,o)=>{if(wr(e.theme,o),o.dataset)o.dataset.mgSurface=e.surface,o.dataset.mgTheme=e.theme.mode};var lo={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},v=(e,o)=>`var(--${e}, var(--mg-${lo[e]}, ${o}))`,X=v("surface-background","transparent"),Fe=v("surface-elevated","transparent"),se=v("surface-elevated-foreground","inherit"),N=v("surface-foreground","inherit"),A=v("surface-muted-foreground","gray"),co=v("surface-muted","transparent"),j=v("interactive-border","currentColor"),U=v("interactive-hover","transparent"),z=v("interactive-active","transparent"),kt=v("interactive-selection","transparent"),It=v("interactive-selection-foreground","inherit"),W=v("primary","currentColor"),Pt=v("primary-text","inherit"),Gt=v("error-text","inherit"),po=v("font-sans","inherit"),Mt=v("font-mono","monospace"),Hr=v("radius","9px"),Ut=`calc(${Hr} - 2px)`,Nr=`calc(${Hr} - 4px)`,b=(e,o,s="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${s})`,Lr=`background-image: linear-gradient(${U}, ${U});`,wt=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--mg-sdk-field-lift);`,Nt="border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);",Dr="box-shadow: var(--mg-sdk-lit);",Lt=`inset 0 0.5px 0 0 ${b(N,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,So=`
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
  --mg-sdk-field-lift: ${Lt};
  --mg-sdk-raised-lift: ${Lt};
  --mg-sdk-lit: ${Lt};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,He=(e)=>{let o=v(`status-${e}`,"currentColor");return`
.mg-sdk[data-tone="${e}"], .mg-sdk [data-tone="${e}"] { --mg-sdk-tone: ${o}; --mg-sdk-tone-text: ${v(`${e}-text`,"inherit")}; }`},n=(e)=>`calc(${e}rem / 14)`,go=`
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
`,Fr=`${So}
.mg-sdk { color: ${N}; font-family: ${po}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${Lr} }
.mg-sdk-mono { font-family: ${Mt}; }
.mg-sdk-muted { color: ${A}; }
${He("success")}${He("warning")}${He("error")}${He("info")}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${W}; --mg-sdk-tone-text: ${Pt}; }

.mg-sdk-btn { border-radius: ${Ut}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${Nr}; }
.mg-sdk-btn[data-variant="default"] { color: ${Pt}; background: ${b(W,10,X)}; border-color: ${b(W,12)}; ${Dr} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${b(W,16,X)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${b(W,22,X)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${co}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${z}, ${z}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${se}; ${Nt} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${z}, ${z}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${U}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${z}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${v("status-error","red")}; color: ${Gt}; background: ${b("var(--mg-sdk-tone)",7,X)}; border-color: ${b("var(--mg-sdk-tone)",12)}; ${Dr} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${b("var(--mg-sdk-tone)",9,X)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${b("var(--mg-sdk-tone)",11,X)}; box-shadow: none; }

.mg-sdk-field-note { color: ${A}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${Gt}; }
.mg-sdk-input { border-radius: ${Ut}; background: var(--mg-sdk-field-bg); color: ${se}; ${wt("var(--mg-sdk-edge)")} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${A}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${wt(b(N,26),"1px")} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${wt(v("status-error","red"),"1px")} }
.mg-sdk-input[data-mono="true"] { font-family: ${Mt}; }

.mg-sdk-search-icon { color: ${A}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${W}; }
.mg-sdk-search-clear { border-radius: ${Nr}; color: ${A}; }
.mg-sdk-search-clear:hover { background: ${U}; color: ${N}; }

.mg-sdk-trigger { border-radius: ${Ut}; background: var(--mg-sdk-raised-bg); color: ${se}; ${Nt} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${U}, ${U}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${z}, ${z}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.mg-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${se}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${Fe}; background-clip: padding-box; color: ${se}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${U}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${kt}; color: ${It}; }
.mg-sdk-option-check { color: ${N}; }
.mg-sdk-option[data-destructive="true"] { color: ${Gt}; }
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
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${Lr} }
.mg-sdk-check-desc { color: ${A}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${b(N,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${N}; }
.mg-sdk-tab[aria-selected="true"] { color: ${It}; background: ${kt}; border-color: ${j}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${se}; background: var(--mg-sdk-raised-bg); ${Nt} }
.mg-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${b(N,6)}; color: ${A}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${b("var(--mg-sdk-tone)",15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${U}; }
.mg-sdk-row[aria-selected="true"] { background: ${kt}; color: ${It}; }
.mg-sdk-row-lead { font-family: ${Mt}; color: ${A}; }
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

.mg-sdk-text a { color: ${Pt}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${b(j,60)}; }
`,I=`
${Qe}
${go}
${Fr}`;var Br="mg-sdk-ui-style";var P=(e)=>{let o=document.getElementById(Br);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}Ye(document);let s=document.createElement("style");s.id=Br,s.textContent=e,document.head.appendChild(s)},G=(e,o)=>{let s=document.createElement(e);if(o)s.className=o;return s},q=(e)=>{let o=G("button",e);return o.type="button",o},B=(e,o)=>{let s=o??"";if(e.textContent!==s)e.textContent=s};var Eo=()=>{let e=document.createElement("span");return e.className="mg-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ne=(e,o)=>{P(I);let s=o,i=q("mg-sdk mg-sdk-btn"),u=Eo(),T=document.createElement("span");i.append(T),e.append(i);let _=()=>{if(i.dataset.variant=s.variant??"default",i.dataset.size=s.size??"default",i.disabled=Boolean(s.disabled)||Boolean(s.loading),i.dataset.loading=s.loading?"true":"false",i.setAttribute("aria-busy",s.loading?"true":"false"),s.loading&&u.parentNode!==i)i.prepend(u);else if(!s.loading&&u.parentNode===i)u.remove();B(T,s.label)},d=()=>{if(s.disabled||s.loading)return;s.onClick()};return i.addEventListener("click",d),_(),{update:(C)=>{s={...s,...C},_()},dispose:()=>{i.removeEventListener("click",d),i.remove()}}};var $e=xt(),J=document.querySelector("#root");if(!J)throw Error("DeskChart: missing root");J.style.padding="12px";$e.onReady((e)=>Ct(e,document.documentElement));$e.onBlock(({args:e,answered:o})=>{let s=(e.values??"").split(",").map(Number).filter(Number.isFinite),i=Math.max(1,...s);J.replaceChildren();let u=document.createElement("div");u.textContent=e.title??"",u.style.font="600 13px var(--mg-font, system-ui)";let T=document.createElement("div");T.style.cssText="display:flex;align-items:flex-end;gap:6px;height:96px;margin-top:8px";for(let d of s){let C=document.createElement("div");C.style.cssText=`flex:1;height:${d/i*100}%;background:currentColor;opacity:.6;border-radius:3px 3px 0 0`,C.title=String(d),T.append(C)}J.append(u,T);let _=document.createElement("div");_.style.marginTop="10px",J.append(_),ne(_,{label:o??"Explain this",variant:"outline",size:"sm",disabled:o!==null,onClick:()=>{$e.answerBlock("Explain this chart")}})});new ResizeObserver(()=>{$e.setHeight(Math.ceil(J.getBoundingClientRect().height))}).observe(J);})();
