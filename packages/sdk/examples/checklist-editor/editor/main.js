(()=>{var _="magio.sdk",T=1;var rt=`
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
`;function ot(e){let r=e.documentElement;if(r.hasAttribute("data-mg-scrollbar-activity"))return;r.setAttribute("data-mg-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",(i)=>{let a=i.target===e?r:i.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-mg-scrolling"))a.setAttribute("data-mg-scrolling","");let g=s.get(a);if(g!==void 0)clearTimeout(g);s.set(a,setTimeout(()=>{s.delete(a),a.removeAttribute("data-mg-scrolling")},1000))},{capture:!0,passive:!0})}var oo=`(${ot.toString()})(document);`;var st=128,nt=65536;var Oe=128;var ke=65536;var it=8000,at=192000,ut=120000;var nr=(e)=>{let r=[],s=0,i=0;return{push:(a)=>{r.push(a),i+=a.length;while(i-s>e&&r.length>1){let g=r.shift();i-=g?.length??0,s=0}},pull:(a)=>{let g=0;while(g<a.length&&r.length>0){let S=r[0],c=Math.min(a.length-g,S.length-s);if(a.set(S.subarray(s,s+c),g),g+=c,s+=c,s>=S.length)r.shift(),i-=S.length,s=0}a.fill(0,g)},clear:()=>{r.length=0,s=0,i=0},get size(){return i-s}}};var lr=/^[a-z][a-z0-9-]{0,39}$/;var ir=(e)=>Object(e)===e&&!Array.isArray(e),lt=(e,r)=>Object.keys(e).every((s)=>r.includes(s)),ar=(e)=>String(e)===e&&e.length>=1&&e.length<=60,ur=(e)=>String(e)===e&&e.length>=1&&e.length<=80,cr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let s of e){if(!ir(s)||!lr.test(s.id)||!ar(s.label))return!1;if(s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1)return!1;if(r.has(s.id))return!1;if(r.add(s.id),s.kind==="button"){if(!lt(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!lt(s,["kind","id","label","value","options","disabled"]))return!1;if(!ur(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let i=new Set;for(let a of s.options){if(!ir(a)||!lt(a,["value","label"])||!ur(a.value)||!ar(a.label)||i.has(a.value))return!1;i.add(a.value)}if(!i.has(s.value))return!1}return!0};var pr=["{id}","{segment}","{segments+}"];var $o=new Set(pr);var dr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Jo=new Set(dr);var Ce=20000000,Ie=256;var ct=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Sr=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==r.bytes[s])return!1;return!0},Pe=(e)=>{let r=e,s=e;return{observe:(i)=>{let a=i!==s;return s=i,{edited:a,dirty:i!==r}},markSaved:(i)=>(r=i,s!==i)}};var gr=/^[A-Za-z0-9_-]{1,80}$/;var mr=["left","right","top","bottom"];var Er=(e,r=0,s={remaining:16000})=>{if(--s.remaining<0||r>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of i)if(!Er(a,r+1,s))return!1;return!0},pt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(pt);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(pt)}return String(e)===e||Number.isFinite(e)},dt=(e)=>{try{if(String(e.id)!==e.id||!gr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!mr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Er(e.data)||!pt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var _r=/^[0-9a-f]{7,64}$/i,Tr=(e)=>_r.test(e),St=255,fr=(e,r,s)=>({openSurface:(i,a)=>e({channel:_,v:T,type:"open-surface",id:r(),payload:a===void 0?{surfaceId:i}:{surfaceId:i,options:a}}),openCommit:(i)=>Tr(i)?e({channel:_,v:T,type:"open-commit",id:r(),payload:{sha:i}}):s("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:i})=>{let a=i.trim();if(!a||a.length>St)return s(`Base must contain 1 to ${St} characters.`);return e({channel:_,v:T,type:"open-walkthrough",id:r(),payload:{base:a}})}});var mt=2000;var yr=["file","directory","other","missing"],Et=(e)=>Boolean(e&&"sessionId"in e),_t=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ge=500,Me=32000,hr=16000,vr=128,br=200,Ue=2000,Ar=16000,xr=80,Or=200,kr=16000;var Cr=2000;var Tt=20000,we=1024,Ne=2000000;var Le=64000,De=8000,ft=4000;var Rt=960000;var Ir=999,Pr=1e4,Ee=500,Gr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Mr=["stopped","starting","ready","failed"],go=new Set(Gr),Ur=(e)=>go.has(e),wr=(e)=>e&&Ur(e)?e:"HOST_REJECTED",ne=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ne);if(Object(e)===e)return Object.values(e).every(ne);return!1},Nr=(e)=>ne(e)&&JSON.stringify(e).length<=kr,Rr=(e)=>e?.trim().slice(0,Or)??"",z=(e)=>{let r=e.id.trim().slice(0,vr),s=e.title.trim().slice(0,br),i=e.url.trim().slice(0,Ue),a=e.text?.trim().slice(0,Ar),g=e.author?.trim().slice(0,xr),S=e.kind==="pull"?"pull":"issue",c={providerId:e.providerId.trim(),id:r,title:s||r,url:i,kind:S};if(a)c.text=a;if(g)c.author=g;if(S==="pull"){let O=Rr(e.branches?.head),G=Rr(e.branches?.base);if(O&&G)c.branches={head:O,base:G}}if(Nr(e.data))c.data=e.data;return c},yt=(e)=>{let r=z(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},ht=(e)=>{let r={text:e.text.trim().slice(0,hr)};if(e.send)r.send=!0;return r},vt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Ir,Math.max(0,Math.round(e)))},bt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Pr,Math.max(0,Math.ceil(e)))};var ie=(e)=>e.length>0&&e.length<=we&&!e.includes("\x00")&&!e.includes("\\");var He=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Cr)return!1;return!e.split("/").some((s)=>s==="."||s==="..")},mo=new Set(Mr),At=(e)=>Boolean(e&&"status"in e&&mo.has(String(e.status))&&!("body"in e)),Fe=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),xt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Ot=(e)=>Boolean(e&&"written"in e&&e.written===!0),kt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Eo=new Set(yr),Ct=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Eo.has(String(e.kind))&&Number.isFinite(e.size)),It=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),_o=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),To=(e)=>Object(e)===e?e:null,gt=(e)=>String(e)===e&&e.length>0,fo=(e)=>{if(!gt(e.id))return null;if(e.ok===!0){let r={channel:_,v:T,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&gt(e.error))return{channel:_,v:T,type:"result",id:e.id,ok:!1,error:e.error,code:wr(gt(e.code)?e.code:void 0)};return null},Pt=(e)=>{let r=To(e);if(!r||r.channel!==_||r.v!==T)return null;if(r.type==="result")return fo(r);if(!_o.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var Lr=(e,r,s,i)=>{let a={channel:_,v:T},g=(c)=>c!==void 0&&(!c.trim()||c.length>1024),S=()=>s("UNSUPPORTED","This Magio cannot target a session or remove a link.");return{sessionLink:(c)=>{if(g(c.sessionId))return s("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(c.sessionId!==void 0&&!i())return S();return e({...a,type:"session-link",id:r(),payload:{...z(c),sessionId:c.sessionId}})},sessionUnlink:({url:c,sessionId:O})=>{if(g(O))return s("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!i())return S();let G=c.trim().slice(0,Ue);if(!G)return s("BAD_PATH","A link URL is required.");return e({...a,type:"session-unlink",id:r(),payload:{url:G,sessionId:O}})}}};var Dr=(e)=>{if(!e||Object(e)!==e)return!1;let r=e;if(r.kind==="image"){let s=String(r.mime),i=String(r.dataUrl),a=r.background===null?null:String(r.background);return s===r.mime&&s.length>0&&i===r.dataUrl&&i.startsWith("data:")&&(a===null||a===r.background)}if(r.kind==="symbol"){let s=String(r.symbol),i=r.color===null?null:String(r.color);return s===r.symbol&&s.length>0&&(i===null||i===r.color)}return!1};var Hr=(e,r,s,i)=>{let a={channel:_,v:T},g=async(S)=>{if(S.kind!=="projects")s(S.projectId);let c=await e({...a,type:"workspace-read",id:r(),payload:S});if(!c||!("kind"in c)||!("state"in c)||c.kind!==S.kind)return i("Host did not return workspace data.");return c};return{listProjects:async()=>{let S=await g({kind:"projects"});if(S.kind!=="projects")return i("Expected projects.");return S},getProjectIcon:async(S)=>{s(S);let c=await e({...a,type:"project-icon",id:r(),payload:{projectId:S}});if(!Dr(c))return i("Host did not return a project icon.");return c},listWorktrees:async(S)=>{let c=await g({kind:"worktrees",projectId:S});if(c.kind!=="worktrees")return i("Expected worktrees.");return c},listSessions:async(S)=>{let c=await g({kind:"sessions",projectId:S});if(c.kind!=="sessions")return i("Expected sessions.");return c}}};var Fr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ro=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class p extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var Vr=()=>Promise.reject(new p("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ve=()=>Promise.reject(new p("BAD_PATH",`File path must be 1 to ${we} characters without NUL or backslash.`)),Be=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new p("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},E=(e)=>(e.value+=1,`mg-${e.value}`),Gt=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new p("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??((t)=>t===r.parent),i=e.requestTimeoutMs??Tt,a=new Set,g=new Set,S=new Set,c=new Set,O=new Set,G=new Set,le=new Set,Te=new Set,fe=new Set,Re=new Set,ye=new Set,ee=new Set,Qe=[],ce=null,pe=null,he=new Set,ve=new Set,de=null,Se=null,Ye=!1,te=new Map,re=new Map,oe=new Map,F=!1,m={value:0},d=null,B=null,ge=!1,me=!1,Kt=null,N=null,jt=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},U=(t)=>{r.parent.postMessage(t,"*")},zt=()=>{if(F||r.parent===r||ee.size===0||d?.features?.lateGenerateResults!==!0)return;U({channel:_,v:T,type:"generate-late-listen"})},y=(t,o)=>{for(let l of t)try{l(o)}catch(u){console.error(u)}},Jt=(t)=>{if(!(t instanceof MessageEvent))return;if(!s(t.source))return;let o=Pt(t.data);if(!o)return;if(o.type==="workspace"){let u=re.get(o.payload.subscriptionId);if(u)y([u],o.payload.snapshot);return}if(o.type==="shells"){let u=oe.get(o.payload.subscriptionId);if(u)y([u],o.payload.snapshot);return}if(o.type==="microphone-audio"){N?.queue.push(o.payload.samples);return}if(o.type==="microphone-ended"){let u=N;if(!u)return;N=null,u.release(),y(u.endedListeners,o.payload.reason);return}if(o.type==="ready"){if(d=o.payload,B=jt(o.payload.session),y(a,o.payload),y(g,o.payload.directory),y(S,o.payload.session),B)y(c,B);if(y(O,o.payload.connection),y(G,o.payload.settings),y(le,o.payload.item),o.payload.block)y(Te,o.payload.block);zt();return}if(o.type==="service-event"){y(fe,o.payload);return}if(o.type==="generate-late"){if(ee.size===0)Qe.push(o.payload);else y(ee,o.payload);return}if(o.type==="directory"){if(d)d={...d,directory:o.payload.directory};y(g,o.payload.directory);return}if(o.type==="session"){if(d)d={...d,session:o.payload.session};if(!o.payload.session)B=null;else if(B?.sessionId!==o.payload.session.id)B=jt(o.payload.session);y(S,o.payload.session);return}if(o.type==="session-lifecycle"){B=o.payload,y(c,o.payload);return}if(o.type==="connection"){if(d)d={...d,connection:o.payload.connection};y(O,o.payload.connection);return}if(o.type==="settings"){if(d)d={...d,settings:o.payload.settings};y(G,o.payload.settings);return}if(o.type==="item"){if(d)d={...d,item:o.payload.item};y(le,o.payload.item);let u=t.ports[0];u?.postMessage(null),u?.close();return}if(o.type==="status-control-event"){y(Re,o.payload);return}if(o.type==="popover-closed"){y(ye,o.payload);return}if(o.type==="action"){let u=(R)=>{if(!F)U({channel:_,v:T,type:"action-result",id:o.id,payload:R})},f=pe;if(!f){u({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>f(o.payload)).then(()=>u({ok:!0}),(R)=>{let h=(R instanceof Error?R.message:String(R)).trim();u({ok:!1,error:(h||"Action failed.").slice(0,Ee)})});return}if(o.type==="file-open"){let u=o.payload;if(Se&&Sr(Se,u))return;Se=u,y(he,o.payload);return}if(o.type==="file-saved"){y(ve,o.payload.version);return}if(o.type==="file-snapshot"){let u=(h)=>{if(!F)U({channel:_,v:T,type:"file-snapshot-result",id:o.id,payload:h})},f=(h)=>u({error:(h.trim()||"Could not read the edited file.").slice(0,Ee)}),R=de;if(!R){f("This extension does not edit files.");return}Promise.resolve().then(()=>R(o.payload.purpose)).then((h)=>{if(ct(h)>Ce){f(`The file is over ${Ce} ${"bytes"in h?"bytes":"characters"}.`);return}if(h.version.length>Ie){f(`The snapshot version is over ${Ie} characters.`);return}u({snapshot:"bytes"in h?{bytes:h.bytes,version:h.version}:{content:h.content,version:h.version}})},(h)=>f(h instanceof Error?h.message:String(h)));return}if(o.type==="resolve"){let u=(R)=>{U({channel:_,v:T,type:"resolve-result",id:o.id,payload:R})},f=ce;if(!f){u({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>f(o.payload)).then((R)=>u({item:R?z(R):null}),(R)=>{let h=(R instanceof Error?R.message:String(R)).trim();u({error:(h||"Command failed.").slice(0,Ee)})});return}let l=te.get(o.id);if(!l)return;if(clearTimeout(l.timer),te.delete(o.id),o.ok){l.resolve(o.payload);return}l.reject(new p(o.code,o.error))};r.addEventListener("message",Jt),U({channel:_,v:T,type:"hello"});let M=(t,o=i)=>{if(F||r.parent===r)return Promise.reject(new p("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((l,u)=>{let f=setTimeout(()=>{te.delete(t.id),u(new p("HOST_TIMEOUT","Host did not answer in time."))},o);te.set(t.id,{resolve:l,reject:u,timer:f}),U(t)})},k=(t)=>M(t).then(()=>{return}),x={channel:_,v:T},Ze=(t)=>{if(!F&&r.parent!==r)U(t)},Qt=()=>Ze({...x,type:"file-save"}),et=()=>{if(!F&&r.parent!==r)U({...x,type:"microphone-close",id:E(m)})},to=async()=>{if(N)throw new p("HOST_REJECTED","The microphone is already open in this frame.");if(d?.features?.microphone!==!0)throw new p("UNSUPPORTED","This Magio cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new p("UNSUPPORTED","This frame has no Web Audio.");let o=new t;if(o.sampleRate<it||o.sampleRate>at)throw o.close().catch(()=>{return}),new p("UNSUPPORTED",`Audio at ${o.sampleRate} Hz is not supported.`);let l=o.state==="suspended"?o.resume().catch(()=>{return}):void 0,u=nr(Math.round(o.sampleRate/4)),f=o.createScriptProcessor(1024,1,1);f.onaudioprocess=(H)=>u.pull(H.outputBuffer.getChannelData(0));let R=o.createMediaStreamDestination();f.connect(R);let h=new Set,se={queue:u,endedListeners:h,release:()=>{f.onaudioprocess=null,f.disconnect(),u.clear();for(let H of R.stream.getTracks())H.stop();o.close().catch(()=>{return})}};N=se;try{let H=await M({...x,type:"microphone-open",id:E(m),payload:{sampleRate:o.sampleRate}},ut);if(!H||!("opened"in H)||H.opened!==!0)throw new p("HOST_REJECTED","Host did not open the microphone.");if(await l,N!==se)throw new p("DISCONNECTED","The microphone closed while it was opening.")}catch(H){if(N===se)N=null;throw se.release(),et(),H}return{stream:R.stream,close:()=>{if(N!==se)return;N=null,se.release(),et()},onEnded:(H)=>(h.add(H),()=>{h.delete(H)})}},Yt=(t)=>{if(!Fr(t)||!Ro(t))return;t.preventDefault(),Qt()},Zt=(t)=>{if(!Fr(t)||t.key!=="Escape"||d?.surface!=="popover"||!d.popover)return;t.preventDefault(),or(d.popover.id,"escape").catch(()=>{return})},be=()=>{let t=d?.surface==="popover"?d.popover:void 0;if(!t)return;let o=ge||me;if(Kt===o)return;Kt=o,sr(t.id,o).catch(()=>{return})},Ae=()=>{if(d?.surface!=="popover"||ge)return;ge=!0,be()},er=(t)=>{if(d?.surface!=="popover"||t.relatedTarget!==null||!ge)return;ge=!1,be()},tr=()=>{if(d?.surface!=="popover"||me)return;me=!0,be()},rr=()=>{if(d?.surface!=="popover"||!me)return;me=!1,be()},V=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new p("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},tt=async(t,o)=>{if(t.kind!=="projects")V(t.projectId);let l=E(m);re.set(l,o);try{await k({...x,type:"workspace-subscribe",id:E(m),payload:{subscriptionId:l,query:t}})}catch(u){if(re.delete(l),!F)U({...x,type:"workspace-unsubscribe",id:E(m),payload:{subscriptionId:l}});throw u}return()=>{if(!re.delete(l)||F)return;U({...x,type:"workspace-unsubscribe",id:E(m),payload:{subscriptionId:l}})}},ro=async(t,o)=>{if(t.kind==="session")V(t.sessionId);if(t.kind==="project")V(t.projectId);let l=E(m);oe.set(l,o);try{await k({...x,type:"shells-subscribe",id:E(m),payload:{subscriptionId:l,scope:t}})}catch(u){if(oe.delete(l),!F)U({...x,type:"shells-unsubscribe",id:E(m),payload:{subscriptionId:l}});throw u}return()=>{if(!oe.delete(l)||F)return;U({...x,type:"shells-unsubscribe",id:E(m),payload:{subscriptionId:l}})}},xe=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>st))throw new p("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!ne(t.value))throw new p("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>nt)throw new p("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&d?.features?.deviceStorage!==!0)throw new p("UNSUPPORTED","This host does not support device storage.");let o=await M({...x,type:"storage",id:E(m),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new p("HOST_REJECTED","Host did not return storage data.");return o},or=(t,o)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):k({...x,type:"popover-close",id:E(m),payload:o?{id:t,reason:o}:{id:t}}),sr=(t,o)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):k({...x,type:"popover-anchor",id:E(m),payload:{id:t,active:o}});return r.addEventListener("keydown",Zt,!0),r.addEventListener("pointerover",Ae),r.addEventListener("pointermove",Ae),r.addEventListener("pointerout",er),r.addEventListener("focus",tr),r.addEventListener("blur",rr),{onAction:(t)=>(pe=t,()=>{if(pe===t)pe=null}),...Hr(M,()=>E(m),V,(t)=>Promise.reject(new p("HOST_REJECTED",t))),onProjects:(t)=>tt({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>tt({kind:"worktrees",projectId:t},(l)=>{if(l.kind==="worktrees")o(l)}),onSessions:(t,o)=>tt({kind:"sessions",projectId:t},(l)=>{if(l.kind==="sessions")o(l)}),onRunningShells:(t,o)=>ro(t,o),readShellOutput:async(t,o)=>{V(t,Oe);let l=o?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new p("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let u=o?.tailBytes;if(u!==void 0&&(!Number.isInteger(u)||u<1||u>ke))throw new p("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ke}.`);let R=await M({...x,type:"shell-output",id:E(m),payload:{shellId:t,cursor:l,tailBytes:u}});if(!R||typeof R.output!=="string"||!Number.isFinite(R.cursor))throw new p("HOST_REJECTED","Host did not return shell output.");return R},stopShell:async(t)=>{if(V(t,Oe),(await M({...x,type:"shell-stop",id:E(m),payload:{shellId:t}}))?.stopped!==!0)throw new p("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t,o)=>{V(t),await k({...x,type:"open-session",id:E(m),payload:{sessionId:t,messageId:o?.messageId}})},storage:{get:async(t,o)=>{let l=Be(o),u={op:"get",key:t};if(l)u.scope=l;let f=await xe(u);return f.op==="get"&&f.found?f.value:void 0},set:async(t,o,l)=>{let u=Be(l),f={op:"set",key:t,value:o};if(u)f.scope=u;await xe(f)},delete:async(t,o)=>{let l=Be(o),u={op:"delete",key:t};if(l)u.scope=l;await xe(u)},keys:async(t)=>{let o=Be(t),l={op:"keys"};if(o)l.scope=o;let u=await xe(l);if(u.op!=="keys")throw new p("HOST_REJECTED","Expected storage keys.");return u.keys}},onReady:(t)=>{if(a.add(t),d)t(d);return()=>{a.delete(t)}},onDirectory:(t)=>{if(g.add(t),d)t(d.directory);return()=>{g.delete(t)}},onSession:(t)=>{if(S.add(t),d)t(d.session);return()=>{S.delete(t)}},onSessionLifecycle:(t)=>{if(c.add(t),B)t(B);return()=>{c.delete(t)}},onConnection:(t)=>{if(O.add(t),d)t(d.connection);return()=>{O.delete(t)}},onSettings:(t)=>{if(G.add(t),d)t(d.settings);return()=>{G.delete(t)}},onItem:(t)=>{if(le.add(t),d)t(d.item);return()=>{le.delete(t)}},onBlock:(t)=>{if(Te.add(t),d?.block)t(d.block);return()=>{Te.delete(t)}},onServiceEvent:(t)=>(fe.add(t),()=>{fe.delete(t)}),onStatusControl:(t)=>(Re.add(t),()=>{Re.delete(t)}),onPopoverClosed:(t)=>(ye.add(t),()=>{ye.delete(t)}),setStatusControls:(t)=>{if(d?.features?.statusControls!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support status controls."));if(!cr(t))return Promise.reject(new p("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return k({...x,type:"status-controls",id:E(m),payload:{controls:t}})},openPopover:(t)=>{if(d?.features?.popovers!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support popovers."));if(!dt(t))return Promise.reject(new p("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return k({...x,type:"popover-open",id:E(m),payload:t})},closePopover:or,setPopoverAnchorActive:sr,onResolve:(t)=>(ce=t,()=>{if(ce===t)ce=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Ge)return Promise.reject(new p("HOST_REJECTED",`Toast message must contain 1 to ${Ge} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Me))return Promise.reject(new p("HOST_REJECTED",`Toast copy text must contain 1 to ${Me} characters.`));return k({channel:_,v:T,type:"toast",id:E(m),payload:{...t,message:o}})},openUrl:(t)=>k({channel:_,v:T,type:"open-url",id:E(m),payload:{url:t}}),...fr(k,()=>E(m),(t)=>Promise.reject(new p("HOST_REJECTED",t))),answerBlock:(t)=>k({channel:_,v:T,type:"block-answer",id:E(m),payload:{text:t.trim().slice(0,mt)}}),writeClipboard:(t)=>k({channel:_,v:T,type:"clipboard-write",id:E(m),payload:{text:t}}),compose:(t)=>k({channel:_,v:T,type:"compose",id:E(m),payload:t}),attach:(t)=>k({channel:_,v:T,type:"attach",id:E(m),payload:z(t)}),startSession:async(t)=>{if(t.projectId!==void 0)V(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")V(o.directory);else{if(o.name!==void 0)V(o.name,200);if(o.baseBranch!==void 0)V(o.baseBranch,200)}let l=await M({channel:_,v:T,type:"start-session",id:E(m),payload:yt(t)},e.requestTimeoutMs??180000);if(!Et(l))throw new p("HOST_REJECTED","Host did not return a session.");return l},prompt:(t)=>M({channel:_,v:T,type:"prompt",id:E(m),payload:ht(t)}).then((o)=>{if(!_t(o))throw new p("HOST_REJECTED","Host did not return a prompt result.");return o}),...Lr(k,()=>E(m),(t,o)=>Promise.reject(new p(t,o)),()=>d?.features?.sessionLinks===!0),close:()=>k({channel:_,v:T,type:"close",id:E(m)}),oauthStart:()=>k({channel:_,v:T,type:"oauth-start",id:E(m)}),oauthDisconnect:()=>k({channel:_,v:T,type:"oauth-disconnect",id:E(m)}),request:(t)=>(He(t.path)?M({channel:_,v:T,type:"request",id:E(m),payload:t}):Vr()).then((o)=>{if(!Fe(o))throw new p("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(He(t.path)?M({channel:_,v:T,type:"service-request",id:E(m),payload:t}):Vr()).then((o)=>{if(!Fe(o))throw new p("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>M({channel:_,v:T,type:"service-status",id:E(m)}).then((t)=>{if(!At(t))throw new p("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(ie(t)?M({channel:_,v:T,type:"file-read",id:E(m),payload:{path:t}}):Ve()).then((o)=>{if(!xt(o))throw new p("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!ie(t))return Ve();if(o.length>Ne)return Promise.reject(new p("FILE_TOO_LARGE",`Content is over ${Ne} characters.`));return M({channel:_,v:T,type:"file-write",id:E(m),payload:{path:t,content:o}}).then((l)=>{if(!Ot(l))throw new p("HOST_REJECTED","Host did not confirm the write.");return l})},listDir:(t)=>(ie(t)?M({channel:_,v:T,type:"file-list",id:E(m),payload:{path:t}}):Ve()).then((o)=>{if(!kt(o))throw new p("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(ie(t)?M({channel:_,v:T,type:"file-stat",id:E(m),payload:{path:t}}):Ve()).then((o)=>{if(!Ct(o))throw new p("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),l=t.system?.trim();if(o.length===0||o.length>Le)return Promise.reject(new p("HOST_REJECTED",`Prompt must be 1 to ${Le} characters.`));if(l!==void 0&&(l.length===0||l.length>De))return Promise.reject(new p("HOST_REJECTED",`System prompt must be 1 to ${De} characters.`));let u=t.maxOutputTokens===void 0?void 0:Math.min(ft,Math.max(1,Math.floor(t.maxOutputTokens)));if(u!==void 0&&!Number.isFinite(u))return Promise.reject(new p("HOST_REJECTED","maxOutputTokens must be a number."));let f={prompt:o};if(l!==void 0)f.system=l;if(u!==void 0)f.maxOutputTokens=u;return M({channel:_,v:T,type:"generate",id:E(m),payload:f},e.requestTimeoutMs??Rt).then((R)=>{if(!It(R))throw new p("HOST_REJECTED","Host did not return generated text.");return R})},onLateGenerateResult:(t)=>{ee.add(t);for(let o of Qe.splice(0))y([t],o);return zt(),()=>{ee.delete(t)}},openMicrophone:to,setBadge:(t)=>k({channel:_,v:T,type:"badge",id:E(m),payload:{count:vt(t)}}),setHeight:(t)=>k({channel:_,v:T,type:"resize",id:E(m),payload:{height:bt(t)}}),onFileOpen:(t)=>{if(he.add(t),!Ye)Ye=!0,r.addEventListener("keydown",Yt,!0);if(Se)t(Se);return()=>{he.delete(t)}},onFileSnapshot:(t)=>(de=t,()=>{if(de===t)de=null}),onFileSaved:(t)=>(ve.add(t),()=>{ve.delete(t)}),reportFileChange:(t)=>Ze({...x,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Qt,reportFileUnsupported:()=>Ze({...x,type:"file-unsupported"}),dispose:()=>{for(let t of re.keys())U({...x,type:"workspace-unsubscribe",id:E(m),payload:{subscriptionId:t}});re.clear();for(let t of oe.keys())U({...x,type:"shells-unsubscribe",id:E(m),payload:{subscriptionId:t}});if(oe.clear(),N)et(),N.release(),N=null;if(F=!0,ce=null,pe=null,de=null,he.clear(),ve.clear(),Ye)r.removeEventListener("keydown",Yt,!0);r.removeEventListener("message",Jt),r.removeEventListener("keydown",Zt,!0),r.removeEventListener("pointerover",Ae),r.removeEventListener("pointermove",Ae),r.removeEventListener("pointerout",er),r.removeEventListener("focus",tr),r.removeEventListener("blur",rr);for(let t of te.values())clearTimeout(t.timer),t.reject(new p("HOST_UNAVAILABLE","Host client was disposed."));te.clear(),a.clear(),g.clear(),S.clear(),c.clear(),O.clear(),G.clear(),le.clear(),Te.clear(),fe.clear(),Re.clear(),ye.clear(),ee.clear(),Qe.length=0}}};var Br=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var As=new Set(Br);var Wr=["none","agent","user"];var Os=new Set(Wr);var yo=[["--mg-bg","background"],["--mg-elevated","elevated"],["--mg-fg","foreground"],["--mg-muted","muted"],["--mg-subtle","subtle"],["--mg-border","border"],["--mg-hover","hover"],["--mg-selection","selection"],["--mg-focus","focus"],["--mg-primary","primary"],["--mg-muted-surface","mutedSurface"],["--mg-elevated-fg","elevatedForeground"],["--mg-active","active"],["--mg-selection-fg","selectionForeground"],["--mg-primary-fg","primaryForeground"],["--mg-primary-text","primaryText"],["--mg-success-text","successText"],["--mg-warning-text","warningText"],["--mg-error-text","errorText"],["--mg-info-text","infoText"],["--mg-success","success"],["--mg-warning","warning"],["--mg-error","error"],["--mg-info","info"],["--mg-font","font"],["--mg-mono","mono"],["--mg-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],ho=[["--mg-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--mg-syntax-string","--syntax-string","syntaxString"],["--mg-syntax-number","--syntax-number","syntaxNumber"],["--mg-syntax-function","--syntax-function","syntaxFunction"],["--mg-syntax-type","--syntax-type","syntaxType"],["--mg-syntax-comment","--syntax-comment","syntaxComment"],["--mg-syntax-variable","--syntax-variable","syntaxVariable"],["--mg-syntax-operator","--syntax-operator","syntaxOperator"]],Xr=(e,r)=>{r.style.colorScheme=e.mode;for(let[s,i]of yo)r.style.setProperty(s,e.tokens[i]);for(let[s,i,a]of ho){let g=e.tokens[a]??"";r.style.setProperty(s,g),r.style.setProperty(i,g)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},Mt=(e,r)=>{if(Xr(e.theme,r),r.dataset)r.dataset.mgSurface=e.surface,r.dataset.mgTheme=e.theme.mode};var vo={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},v=(e,r)=>`var(--${e}, var(--mg-${vo[e]}, ${r}))`,X=v("surface-background","transparent"),Xe=v("surface-elevated","transparent"),ae=v("surface-elevated-foreground","inherit"),L=v("surface-foreground","inherit"),b=v("surface-muted-foreground","gray"),bo=v("surface-muted","transparent"),J=v("interactive-border","currentColor"),w=v("interactive-hover","transparent"),Q=v("interactive-active","transparent"),Ut=v("interactive-selection","transparent"),wt=v("interactive-selection-foreground","inherit"),W=v("primary","currentColor"),Nt=v("primary-text","inherit"),Lt=v("error-text","inherit"),Ao=v("font-sans","inherit"),Dt=v("font-mono","monospace"),jr=v("radius","9px"),Ht=`calc(${jr} - 2px)`,$r=`calc(${jr} - 4px)`,A=(e,r,s="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${s})`,qr=`background-image: linear-gradient(${w}, ${w});`,Ft=(e,r="0.5px")=>`box-shadow: inset 0 0 0 ${r} ${e}, var(--mg-sdk-field-lift);`,Vt="border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);",Kr="box-shadow: var(--mg-sdk-lit);",Bt=`inset 0 0.5px 0 0 ${A(L,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,xo=`
:root {
  --mg-sdk-edge: ${A(L,16)};
  --mg-sdk-field-bg: ${Xe};
  --mg-sdk-raised-bg: ${X};
  --mg-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --mg-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --mg-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --mg-sdk-float-edge: rgb(0 0 0 / 0.14);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-mg-theme="dark"] {
  --mg-sdk-edge: ${A(L,14)};
  --mg-sdk-field-bg: ${A(X,50,Xe)};
  --mg-sdk-raised-bg: ${Xe};
  --mg-sdk-field-lift: ${Bt};
  --mg-sdk-raised-lift: ${Bt};
  --mg-sdk-lit: ${Bt};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,We=(e)=>{let r=v(`status-${e}`,"currentColor");return`
.mg-sdk[data-tone="${e}"], .mg-sdk [data-tone="${e}"] { --mg-sdk-tone: ${r}; --mg-sdk-tone-text: ${v(`${e}-text`,"inherit")}; }`},n=(e)=>`calc(${e}rem / 14)`,Oo=`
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
`,zr=`${xo}
.mg-sdk { color: ${L}; font-family: ${Ao}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${qr} }
.mg-sdk-mono { font-family: ${Dt}; }
.mg-sdk-muted { color: ${b}; }
${We("success")}${We("warning")}${We("error")}${We("info")}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${W}; --mg-sdk-tone-text: ${Nt}; }

.mg-sdk-btn { border-radius: ${Ht}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${$r}; }
.mg-sdk-btn[data-variant="default"] { color: ${Nt}; background: ${A(W,10,X)}; border-color: ${A(W,12)}; ${Kr} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${A(W,16,X)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${A(W,22,X)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${bo}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${w}, ${w}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Q}, ${Q}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${ae}; ${Vt} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${w}, ${w}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Q}, ${Q}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${w}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${Q}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${v("status-error","red")}; color: ${Lt}; background: ${A("var(--mg-sdk-tone)",7,X)}; border-color: ${A("var(--mg-sdk-tone)",12)}; ${Kr} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${A("var(--mg-sdk-tone)",9,X)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${A("var(--mg-sdk-tone)",11,X)}; box-shadow: none; }

.mg-sdk-field-note { color: ${b}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${Lt}; }
.mg-sdk-input { border-radius: ${Ht}; background: var(--mg-sdk-field-bg); color: ${ae}; ${Ft("var(--mg-sdk-edge)")} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${b}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${w}, ${w}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${Ft(A(L,26),"1px")} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${Ft(v("status-error","red"),"1px")} }
.mg-sdk-input[data-mono="true"] { font-family: ${Dt}; }

.mg-sdk-search-icon { color: ${b}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${W}; }
.mg-sdk-search-clear { border-radius: ${$r}; color: ${b}; }
.mg-sdk-search-clear:hover { background: ${w}; color: ${L}; }

.mg-sdk-trigger { border-radius: ${Ht}; background: var(--mg-sdk-raised-bg); color: ${ae}; ${Vt} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${w}, ${w}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Q}, ${Q}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${b}; }
.mg-sdk-trigger-chevron { color: ${b}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${ae}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${Xe}; background-clip: padding-box; color: ${ae}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${w}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ut}; color: ${wt}; }
.mg-sdk-option-check { color: ${L}; }
.mg-sdk-option[data-destructive="true"] { color: ${Lt}; }
.mg-sdk-option[data-destructive="true"][data-active="true"] { background: ${A(v("status-error","red"),10)}; }
.mg-sdk-option-hint { color: ${b}; }
.mg-sdk-popup-empty { color: ${b}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.mg-sdk-check-box { border-color: ${J}; border-radius: 4px; color: ${L}; transition: border-color 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box { border-color: ${A(L,60,J)}; }
.mg-sdk-check-thumb { border-radius: 9999px; background: ${J}; transition: background 150ms ease-out; }
.mg-sdk-check-thumb::after { border-radius: 9999px; background: ${X}; transition: transform 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb { background: ${W}; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb::after { transform: translateX(var(--mg-sdk-thumb-travel, 16px)); }
.mg-sdk-check:focus-visible { box-shadow: none; }
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${qr} }
.mg-sdk-check-desc { color: ${b}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${A(L,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${b}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${L}; }
.mg-sdk-tab[aria-selected="true"] { color: ${wt}; background: ${Ut}; border-color: ${J}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${ae}; background: var(--mg-sdk-raised-bg); ${Vt} }
.mg-sdk-tab-count { color: ${b}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${A(L,6)}; color: ${b}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${A("var(--mg-sdk-tone)",15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${w}; }
.mg-sdk-row[aria-selected="true"] { background: ${Ut}; color: ${wt}; }
.mg-sdk-row-lead { font-family: ${Dt}; color: ${b}; }
.mg-sdk-row-sub { color: ${b}; }
.mg-sdk-row-meta { color: ${b}; }
.mg-sdk-row[aria-selected="true"] .mg-sdk-row-lead, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-sub, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-meta { color: inherit; opacity: .75; }
.mg-sdk-list-empty { color: ${b}; }

.mg-sdk-empty-body { color: ${b}; }

.mg-sdk-spinner { color: ${b}; }
.mg-sdk-spinner-ring { border-color: ${J}; border-top-color: ${W}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.mg-sdk-banner { border-color: transparent; border-radius: 8px; background: ${A("var(--mg-sdk-tone)",10)}; }
.mg-sdk-banner-title { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); }
.mg-sdk-banner-body { color: ${b}; }

.mg-sdk-separator { color: ${b}; }
.mg-sdk-separator::before, .mg-sdk-separator::after { background: ${A(J,40)}; }

.mg-sdk-progress-label { color: ${b}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.mg-sdk-progress-track { border-radius: 9999px; background: ${A(L,6)}; }
.mg-sdk-progress-fill { border-radius: 9999px; background: var(--mg-sdk-tone, ${W}); }
.mg-sdk-progress-track[aria-valuenow="100"] > .mg-sdk-progress-fill:not([data-tone]) { background: ${v("status-success","currentColor")}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { color: ${v("success-text","inherit")}; }

.mg-sdk-text a { color: ${Nt}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${A(J,60)}; }
`,I=`
${rt}
${Oo}
${zr}`;var Jr="mg-sdk-ui-style";var P=(e)=>{let r=document.getElementById(Jr);if(r instanceof HTMLStyleElement){if(r.textContent!==e)r.textContent=e;return}ot(document);let s=document.createElement("style");s.id=Jr,s.textContent=e,document.head.appendChild(s)},C=(e,r)=>{let s=document.createElement(e);if(r)s.className=r;return s},q=(e)=>{let r=C("button",e);return r.type="button",r},D=(e,r)=>{let s=r??"";if(e.textContent!==s)e.textContent=s};var ko=()=>{let e=document.createElement("span");return e.className="mg-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},K=(e,r)=>{P(I);let s=r,i=q("mg-sdk mg-sdk-btn"),a=ko(),g=document.createElement("span");i.append(g),e.append(i);let S=()=>{if(i.dataset.variant=s.variant??"default",i.dataset.size=s.size??"default",i.disabled=Boolean(s.disabled)||Boolean(s.loading),i.dataset.loading=s.loading?"true":"false",i.setAttribute("aria-busy",s.loading?"true":"false"),s.loading&&a.parentNode!==i)i.prepend(a);else if(!s.loading&&a.parentNode===i)a.remove();D(g,s.label)},c=()=>{if(s.disabled||s.loading)return;s.onClick()};return i.addEventListener("click",c),S(),{update:(O)=>{s={...s,...O},S()},dispose:()=>{i.removeEventListener("click",c),i.remove()}}};var Wt=(e,r)=>{P(I);let s=r,i=C("div","mg-sdk mg-sdk-empty"),a=C("h2","mg-sdk-empty-title"),g=C("p","mg-sdk-empty-body"),S=C("div","mg-sdk-empty-action");i.append(a,g,S),e.append(i);let c=null,O=()=>{if(D(a,s.title),D(g,s.body),g.hidden=!s.body,S.hidden=!s.action,!s.action){c?.dispose(),c=null;return}let G={label:s.action.label,onClick:s.action.onClick};if(c)c.update(G);else c=K(S,{...G,variant:"outline",size:"sm"})};return O(),{update:(G)=>{s={...s,...G},O()},dispose:()=>{c?.dispose(),c=null,i.remove()}}};var Mo=/^(\s*[-*+] )\[( |x|X)\] ?(.*)$/,Qr=(e)=>e.split(`
`).map((r)=>{let s=Mo.exec(r);return s?{kind:"item",prefix:s[1]??"- ",done:s[2]!==" ",text:s[3]??""}:{kind:"text",text:r}}),Yr=(e)=>e.map((r)=>r.kind==="text"?r.text:`${r.prefix}[${r.done?"x":" "}] ${r.text}`).join(`
`),ze=(e)=>{let r=2166136261;for(let s=0;s<e.length;s+=1)r^=e.charCodeAt(s),r=Math.imul(r,16777619);return`${e.length}:${(r>>>0).toString(16)}`},Zr=(e,r)=>{let s=-1,i="- ";e.forEach((c,O)=>{if(c.kind!=="item")return;s=O,i=c.prefix});let a={kind:"item",prefix:i,done:!1,text:r};if(s>=0)return[...e.slice(0,s+1),a,...e.slice(s+1)];return[...e.at(-1)?.kind==="text"&&e.at(-1)?.text===""?e.slice(0,-1):[...e],a,{kind:"text",text:""}]};var Z=Gt(),Y=document.querySelector("#root");if(!Y)throw Error("Missing root");var eo=document.createElement("style");eo.textContent=`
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
`;document.head.append(eo);Z.onReady((e)=>Mt(e,document.documentElement));var j=[],ue=!1,$t=Pe(null),qt=()=>Yr(j),Je=()=>{Z.reportFileChange($t.observe(ze(qt())))},Xt=()=>{if(Y.replaceChildren(),!j.some((r)=>r.kind==="item")&&ue){Wt(Y,{title:"No items",body:"This checklist is empty."});return}if(j.forEach((r,s)=>{if(r.kind==="text"){let S=document.createElement("p");S.className="note",S.textContent=r.text,Y.append(S);return}let i=document.createElement("div");i.className=r.done?"item done":"item";let a=document.createElement("input");a.type="checkbox",a.checked=r.done,a.disabled=ue,a.addEventListener("change",()=>{r.done=a.checked,i.className=r.done?"item done":"item",Je()});let g=document.createElement("input");if(g.type="text",g.value=r.text,g.readOnly=ue,g.setAttribute("aria-label","Item"),g.addEventListener("input",()=>{r.text=g.value,Je()}),i.append(a,g),!ue){let S=document.createElement("span");S.className="remove",K(S,{label:"Remove",variant:"ghost",size:"xs",onClick:()=>{j=j.filter((c,O)=>O!==s),Je(),Xt()}}),i.append(S)}Y.append(i)}),ue)return;let e=document.createElement("div");e.className="actions",K(e,{label:"Add item",variant:"secondary",size:"sm",onClick:()=>{j=Zr(j,""),Je(),Xt();let r=Y.querySelectorAll('.item input[type="text"]');r.item(r.length-1)?.focus()}}),Y.append(e)};Z.onFileOpen((e)=>{if(e.encoding!=="text"){Z.reportFileUnsupported();return}j=Qr(e.content),ue=e.readOnly,$t=Pe(ze(qt())),Xt()});Z.onFileSnapshot(()=>{let e=qt();return{content:e,version:ze(e)}});Z.onFileSaved((e)=>{Z.reportFileChange({dirty:$t.markSaved(e),edited:!1})});})();
