(()=>{var _="magio.sdk",T=1;var ze=`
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
`;function Je(e){let o=e.documentElement;if(o.hasAttribute("data-mg-scrollbar-activity"))return;o.setAttribute("data-mg-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",(i)=>{let a=i.target===e?o:i.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-mg-scrolling"))a.setAttribute("data-mg-scrolling","");let S=s.get(a);if(S!==void 0)clearTimeout(S);s.set(a,setTimeout(()=>{s.delete(a),a.removeAttribute("data-mg-scrolling")},1000))},{capture:!0,passive:!0})}var qr=`(${Je.toString()})(document);`;var Qe=128,Ye=65536;var ve=128;var Ae=65536;var Ze=8000,et=192000,tt=120000;var Jt=(e)=>{let o=[],s=0,i=0;return{push:(a)=>{o.push(a),i+=a.length;while(i-s>e&&o.length>1){let S=o.shift();i-=S?.length??0,s=0}},pull:(a)=>{let S=0;while(S<a.length&&o.length>0){let m=o[0],c=Math.min(a.length-S,m.length-s);if(a.set(m.subarray(s,s+c),S),S+=c,s+=c,s>=m.length)o.shift(),i-=m.length,s=0}a.fill(0,S)},clear:()=>{o.length=0,s=0,i=0},get size(){return i-s}}};var er=/^[a-z][a-z0-9-]{0,39}$/;var Qt=(e)=>Object(e)===e&&!Array.isArray(e),rt=(e,o)=>Object.keys(e).every((s)=>o.includes(s)),Yt=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Zt=(e)=>String(e)===e&&e.length>=1&&e.length<=80,tr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let s of e){if(!Qt(s)||!er.test(s.id)||!Yt(s.label))return!1;if(s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1)return!1;if(o.has(s.id))return!1;if(o.add(s.id),s.kind==="button"){if(!rt(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!rt(s,["kind","id","label","value","options","disabled"]))return!1;if(!Zt(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let i=new Set;for(let a of s.options){if(!Qt(a)||!rt(a,["value","label"])||!Zt(a.value)||!Yt(a.label)||i.has(a.value))return!1;i.add(a.value)}if(!i.has(s.value))return!1}return!0};var rr=["{id}","{segment}","{segments+}"];var Mo=new Set(rr);var or=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Do=new Set(or);var be=20000000,Oe=256;var ot=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,sr=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==o.bytes[s])return!1;return!0};var nr=/^[A-Za-z0-9_-]{1,80}$/;var ir=["left","right","top","bottom"];var ar=(e,o=0,s={remaining:16000})=>{if(--s.remaining<0||o>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of i)if(!ar(a,o+1,s))return!1;return!0},st=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(st);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(st)}return String(e)===e||Number.isFinite(e)},nt=(e)=>{try{if(String(e.id)!==e.id||!nr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ir.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ar(e.data)||!st(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var ur=/^[0-9a-f]{7,64}$/i,lr=(e)=>ur.test(e),it=255,cr=(e,o,s)=>({openSurface:(i,a)=>e({channel:_,v:T,type:"open-surface",id:o(),payload:a===void 0?{surfaceId:i}:{surfaceId:i,options:a}}),openCommit:(i)=>lr(i)?e({channel:_,v:T,type:"open-commit",id:o(),payload:{sha:i}}):s("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:i})=>{let a=i.trim();if(!a||a.length>it)return s(`Base must contain 1 to ${it} characters.`);return e({channel:_,v:T,type:"open-walkthrough",id:o(),payload:{base:a}})}});var ut=2000;var dr=["file","directory","other","missing"],lt=(e)=>Boolean(e&&"sessionId"in e),ct=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var xe=500,Ce=32000,Sr=16000,gr=128,Er=200,ke=2000,mr=16000,_r=80,Tr=200,Rr=16000;var fr=2000;var pt=20000,Ie=1024,Pe=2000000;var Ge=64000,Me=8000,dt=4000;var St=960000;var yr=999,hr=1e4,Se=500,vr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ar=["stopped","starting","ready","failed"],ro=new Set(vr),br=(e)=>ro.has(e),Or=(e)=>e&&br(e)?e:"HOST_REJECTED",oe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(oe);if(Object(e)===e)return Object.values(e).every(oe);return!1},xr=(e)=>oe(e)&&JSON.stringify(e).length<=Rr,pr=(e)=>e?.trim().slice(0,Tr)??"",j=(e)=>{let o=e.id.trim().slice(0,gr),s=e.title.trim().slice(0,Er),i=e.url.trim().slice(0,ke),a=e.text?.trim().slice(0,mr),S=e.author?.trim().slice(0,_r),m=e.kind==="pull"?"pull":"issue",c={providerId:e.providerId.trim(),id:o,title:s||o,url:i,kind:m};if(a)c.text=a;if(S)c.author=S;if(m==="pull"){let A=pr(e.branches?.head),G=pr(e.branches?.base);if(A&&G)c.branches={head:A,base:G}}if(xr(e.data))c.data=e.data;return c},gt=(e)=>{let o=j(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Et=(e)=>{let o={text:e.text.trim().slice(0,Sr)};if(e.send)o.send=!0;return o},mt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(yr,Math.max(0,Math.round(e)))},_t=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(hr,Math.max(0,Math.ceil(e)))};var se=(e)=>e.length>0&&e.length<=Ie&&!e.includes("\x00")&&!e.includes("\\");var Ue=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>fr)return!1;return!e.split("/").some((s)=>s==="."||s==="..")},oo=new Set(Ar),Tt=(e)=>Boolean(e&&"status"in e&&oo.has(String(e.status))&&!("body"in e)),we=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Rt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ft=(e)=>Boolean(e&&"written"in e&&e.written===!0),yt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),so=new Set(dr),ht=(e)=>Boolean(e&&"kind"in e&&"size"in e&&so.has(String(e.kind))&&Number.isFinite(e.size)),vt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),no=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),io=(e)=>Object(e)===e?e:null,at=(e)=>String(e)===e&&e.length>0,ao=(e)=>{if(!at(e.id))return null;if(e.ok===!0){let o={channel:_,v:T,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&at(e.error))return{channel:_,v:T,type:"result",id:e.id,ok:!1,error:e.error,code:Or(at(e.code)?e.code:void 0)};return null},At=(e)=>{let o=io(e);if(!o||o.channel!==_||o.v!==T)return null;if(o.type==="result")return ao(o);if(!no.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Cr=(e,o,s,i)=>{let a={channel:_,v:T},S=(c)=>c!==void 0&&(!c.trim()||c.length>1024),m=()=>s("UNSUPPORTED","This Magio cannot target a session or remove a link.");return{sessionLink:(c)=>{if(S(c.sessionId))return s("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(c.sessionId!==void 0&&!i())return m();return e({...a,type:"session-link",id:o(),payload:{...j(c),sessionId:c.sessionId}})},sessionUnlink:({url:c,sessionId:A})=>{if(S(A))return s("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!i())return m();let G=c.trim().slice(0,ke);if(!G)return s("BAD_PATH","A link URL is required.");return e({...a,type:"session-unlink",id:o(),payload:{url:G,sessionId:A}})}}};var kr=(e)=>{if(!e||Object(e)!==e)return!1;let o=e;if(o.kind==="image"){let s=String(o.mime),i=String(o.dataUrl),a=o.background===null?null:String(o.background);return s===o.mime&&s.length>0&&i===o.dataUrl&&i.startsWith("data:")&&(a===null||a===o.background)}if(o.kind==="symbol"){let s=String(o.symbol),i=o.color===null?null:String(o.color);return s===o.symbol&&s.length>0&&(i===null||i===o.color)}return!1};var Ir=(e,o,s,i)=>{let a={channel:_,v:T},S=async(m)=>{if(m.kind!=="projects")s(m.projectId);let c=await e({...a,type:"workspace-read",id:o(),payload:m});if(!c||!("kind"in c)||!("state"in c)||c.kind!==m.kind)return i("Host did not return workspace data.");return c};return{listProjects:async()=>{let m=await S({kind:"projects"});if(m.kind!=="projects")return i("Expected projects.");return m},getProjectIcon:async(m)=>{s(m);let c=await e({...a,type:"project-icon",id:o(),payload:{projectId:m}});if(!kr(c))return i("Host did not return a project icon.");return c},listWorktrees:async(m)=>{let c=await S({kind:"worktrees",projectId:m});if(c.kind!=="worktrees")return i("Expected worktrees.");return c},listSessions:async(m)=>{let c=await S({kind:"sessions",projectId:m});if(c.kind!=="sessions")return i("Expected sessions.");return c}}};var Pr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),uo=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class p extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Gr=()=>Promise.reject(new p("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ne=()=>Promise.reject(new p("BAD_PATH",`File path must be 1 to ${Ie} characters without NUL or backslash.`)),Le=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new p("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},E=(e)=>(e.value+=1,`mg-${e.value}`),bt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new p("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??((t)=>t===o.parent),i=e.requestTimeoutMs??pt,a=new Set,S=new Set,m=new Set,c=new Set,A=new Set,G=new Set,q=new Set,ge=new Set,Ee=new Set,me=new Set,_e=new Set,Y=new Set,Xe=[],ae=null,ue=null,Te=new Set,Re=new Set,le=null,ce=null,$e=!1,Z=new Map,ee=new Map,te=new Map,F=!1,g={value:0},d=null,V=null,pe=!1,de=!1,Dt=null,N=null,Ht=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},U=(t)=>{o.parent.postMessage(t,"*")},Ft=()=>{if(F||o.parent===o||Y.size===0||d?.features?.lateGenerateResults!==!0)return;U({channel:_,v:T,type:"generate-late-listen"})},y=(t,r)=>{for(let l of t)try{l(r)}catch(u){console.error(u)}},Bt=(t)=>{if(!(t instanceof MessageEvent))return;if(!s(t.source))return;let r=At(t.data);if(!r)return;if(r.type==="workspace"){let u=ee.get(r.payload.subscriptionId);if(u)y([u],r.payload.snapshot);return}if(r.type==="shells"){let u=te.get(r.payload.subscriptionId);if(u)y([u],r.payload.snapshot);return}if(r.type==="microphone-audio"){N?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let u=N;if(!u)return;N=null,u.release(),y(u.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(d=r.payload,V=Ht(r.payload.session),y(a,r.payload),y(S,r.payload.directory),y(m,r.payload.session),V)y(c,V);if(y(A,r.payload.connection),y(G,r.payload.settings),y(q,r.payload.item),r.payload.block)y(ge,r.payload.block);Ft();return}if(r.type==="service-event"){y(Ee,r.payload);return}if(r.type==="generate-late"){if(Y.size===0)Xe.push(r.payload);else y(Y,r.payload);return}if(r.type==="directory"){if(d)d={...d,directory:r.payload.directory};y(S,r.payload.directory);return}if(r.type==="session"){if(d)d={...d,session:r.payload.session};if(!r.payload.session)V=null;else if(V?.sessionId!==r.payload.session.id)V=Ht(r.payload.session);y(m,r.payload.session);return}if(r.type==="session-lifecycle"){V=r.payload,y(c,r.payload);return}if(r.type==="connection"){if(d)d={...d,connection:r.payload.connection};y(A,r.payload.connection);return}if(r.type==="settings"){if(d)d={...d,settings:r.payload.settings};y(G,r.payload.settings);return}if(r.type==="item"){if(d)d={...d,item:r.payload.item};y(q,r.payload.item);let u=t.ports[0];u?.postMessage(null),u?.close();return}if(r.type==="status-control-event"){y(me,r.payload);return}if(r.type==="popover-closed"){y(_e,r.payload);return}if(r.type==="action"){let u=(f)=>{if(!F)U({channel:_,v:T,type:"action-result",id:r.id,payload:f})},R=ue;if(!R){u({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>R(r.payload)).then(()=>u({ok:!0}),(f)=>{let h=(f instanceof Error?f.message:String(f)).trim();u({ok:!1,error:(h||"Action failed.").slice(0,Se)})});return}if(r.type==="file-open"){let u=r.payload;if(ce&&sr(ce,u))return;ce=u,y(Te,r.payload);return}if(r.type==="file-saved"){y(Re,r.payload.version);return}if(r.type==="file-snapshot"){let u=(h)=>{if(!F)U({channel:_,v:T,type:"file-snapshot-result",id:r.id,payload:h})},R=(h)=>u({error:(h.trim()||"Could not read the edited file.").slice(0,Se)}),f=le;if(!f){R("This extension does not edit files.");return}Promise.resolve().then(()=>f(r.payload.purpose)).then((h)=>{if(ot(h)>be){R(`The file is over ${be} ${"bytes"in h?"bytes":"characters"}.`);return}if(h.version.length>Oe){R(`The snapshot version is over ${Oe} characters.`);return}u({snapshot:"bytes"in h?{bytes:h.bytes,version:h.version}:{content:h.content,version:h.version}})},(h)=>R(h instanceof Error?h.message:String(h)));return}if(r.type==="resolve"){let u=(f)=>{U({channel:_,v:T,type:"resolve-result",id:r.id,payload:f})},R=ae;if(!R){u({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>R(r.payload)).then((f)=>u({item:f?j(f):null}),(f)=>{let h=(f instanceof Error?f.message:String(f)).trim();u({error:(h||"Command failed.").slice(0,Se)})});return}let l=Z.get(r.id);if(!l)return;if(clearTimeout(l.timer),Z.delete(r.id),r.ok){l.resolve(r.payload);return}l.reject(new p(r.code,r.error))};o.addEventListener("message",Bt),U({channel:_,v:T,type:"hello"});let M=(t,r=i)=>{if(F||o.parent===o)return Promise.reject(new p("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((l,u)=>{let R=setTimeout(()=>{Z.delete(t.id),u(new p("HOST_TIMEOUT","Host did not answer in time."))},r);Z.set(t.id,{resolve:l,reject:u,timer:R}),U(t)})},k=(t)=>M(t).then(()=>{return}),x={channel:_,v:T},qe=(t)=>{if(!F&&o.parent!==o)U(t)},Vt=()=>qe({...x,type:"file-save"}),Ke=()=>{if(!F&&o.parent!==o)U({...x,type:"microphone-close",id:E(g)})},Xr=async()=>{if(N)throw new p("HOST_REJECTED","The microphone is already open in this frame.");if(d?.features?.microphone!==!0)throw new p("UNSUPPORTED","This Magio cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new p("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<Ze||r.sampleRate>et)throw r.close().catch(()=>{return}),new p("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let l=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,u=Jt(Math.round(r.sampleRate/4)),R=r.createScriptProcessor(1024,1,1);R.onaudioprocess=(H)=>u.pull(H.outputBuffer.getChannelData(0));let f=r.createMediaStreamDestination();R.connect(f);let h=new Set,re={queue:u,endedListeners:h,release:()=>{R.onaudioprocess=null,R.disconnect(),u.clear();for(let H of f.stream.getTracks())H.stop();r.close().catch(()=>{return})}};N=re;try{let H=await M({...x,type:"microphone-open",id:E(g),payload:{sampleRate:r.sampleRate}},tt);if(!H||!("opened"in H)||H.opened!==!0)throw new p("HOST_REJECTED","Host did not open the microphone.");if(await l,N!==re)throw new p("DISCONNECTED","The microphone closed while it was opening.")}catch(H){if(N===re)N=null;throw re.release(),Ke(),H}return{stream:f.stream,close:()=>{if(N!==re)return;N=null,re.release(),Ke()},onEnded:(H)=>(h.add(H),()=>{h.delete(H)})}},Wt=(t)=>{if(!Pr(t)||!uo(t))return;t.preventDefault(),Vt()},Xt=(t)=>{if(!Pr(t)||t.key!=="Escape"||d?.surface!=="popover"||!d.popover)return;t.preventDefault(),jt(d.popover.id,"escape").catch(()=>{return})},fe=()=>{let t=d?.surface==="popover"?d.popover:void 0;if(!t)return;let r=pe||de;if(Dt===r)return;Dt=r,zt(t.id,r).catch(()=>{return})},ye=()=>{if(d?.surface!=="popover"||pe)return;pe=!0,fe()},$t=(t)=>{if(d?.surface!=="popover"||t.relatedTarget!==null||!pe)return;pe=!1,fe()},qt=()=>{if(d?.surface!=="popover"||de)return;de=!0,fe()},Kt=()=>{if(d?.surface!=="popover"||!de)return;de=!1,fe()},B=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new p("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},je=async(t,r)=>{if(t.kind!=="projects")B(t.projectId);let l=E(g);ee.set(l,r);try{await k({...x,type:"workspace-subscribe",id:E(g),payload:{subscriptionId:l,query:t}})}catch(u){if(ee.delete(l),!F)U({...x,type:"workspace-unsubscribe",id:E(g),payload:{subscriptionId:l}});throw u}return()=>{if(!ee.delete(l)||F)return;U({...x,type:"workspace-unsubscribe",id:E(g),payload:{subscriptionId:l}})}},$r=async(t,r)=>{if(t.kind==="session")B(t.sessionId);if(t.kind==="project")B(t.projectId);let l=E(g);te.set(l,r);try{await k({...x,type:"shells-subscribe",id:E(g),payload:{subscriptionId:l,scope:t}})}catch(u){if(te.delete(l),!F)U({...x,type:"shells-unsubscribe",id:E(g),payload:{subscriptionId:l}});throw u}return()=>{if(!te.delete(l)||F)return;U({...x,type:"shells-unsubscribe",id:E(g),payload:{subscriptionId:l}})}},he=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Qe))throw new p("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!oe(t.value))throw new p("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Ye)throw new p("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&d?.features?.deviceStorage!==!0)throw new p("UNSUPPORTED","This host does not support device storage.");let r=await M({...x,type:"storage",id:E(g),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new p("HOST_REJECTED","Host did not return storage data.");return r},jt=(t,r)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):k({...x,type:"popover-close",id:E(g),payload:r?{id:t,reason:r}:{id:t}}),zt=(t,r)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):k({...x,type:"popover-anchor",id:E(g),payload:{id:t,active:r}});return o.addEventListener("keydown",Xt,!0),o.addEventListener("pointerover",ye),o.addEventListener("pointermove",ye),o.addEventListener("pointerout",$t),o.addEventListener("focus",qt),o.addEventListener("blur",Kt),{onAction:(t)=>(ue=t,()=>{if(ue===t)ue=null}),...Ir(M,()=>E(g),B,(t)=>Promise.reject(new p("HOST_REJECTED",t))),onProjects:(t)=>je({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>je({kind:"worktrees",projectId:t},(l)=>{if(l.kind==="worktrees")r(l)}),onSessions:(t,r)=>je({kind:"sessions",projectId:t},(l)=>{if(l.kind==="sessions")r(l)}),onRunningShells:(t,r)=>$r(t,r),readShellOutput:async(t,r)=>{B(t,ve);let l=r?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new p("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let u=r?.tailBytes;if(u!==void 0&&(!Number.isInteger(u)||u<1||u>Ae))throw new p("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ae}.`);let f=await M({...x,type:"shell-output",id:E(g),payload:{shellId:t,cursor:l,tailBytes:u}});if(!f||typeof f.output!=="string"||!Number.isFinite(f.cursor))throw new p("HOST_REJECTED","Host did not return shell output.");return f},stopShell:async(t)=>{if(B(t,ve),(await M({...x,type:"shell-stop",id:E(g),payload:{shellId:t}}))?.stopped!==!0)throw new p("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t,r)=>{B(t),await k({...x,type:"open-session",id:E(g),payload:{sessionId:t,messageId:r?.messageId}})},storage:{get:async(t,r)=>{let l=Le(r),u={op:"get",key:t};if(l)u.scope=l;let R=await he(u);return R.op==="get"&&R.found?R.value:void 0},set:async(t,r,l)=>{let u=Le(l),R={op:"set",key:t,value:r};if(u)R.scope=u;await he(R)},delete:async(t,r)=>{let l=Le(r),u={op:"delete",key:t};if(l)u.scope=l;await he(u)},keys:async(t)=>{let r=Le(t),l={op:"keys"};if(r)l.scope=r;let u=await he(l);if(u.op!=="keys")throw new p("HOST_REJECTED","Expected storage keys.");return u.keys}},onReady:(t)=>{if(a.add(t),d)t(d);return()=>{a.delete(t)}},onDirectory:(t)=>{if(S.add(t),d)t(d.directory);return()=>{S.delete(t)}},onSession:(t)=>{if(m.add(t),d)t(d.session);return()=>{m.delete(t)}},onSessionLifecycle:(t)=>{if(c.add(t),V)t(V);return()=>{c.delete(t)}},onConnection:(t)=>{if(A.add(t),d)t(d.connection);return()=>{A.delete(t)}},onSettings:(t)=>{if(G.add(t),d)t(d.settings);return()=>{G.delete(t)}},onItem:(t)=>{if(q.add(t),d)t(d.item);return()=>{q.delete(t)}},onBlock:(t)=>{if(ge.add(t),d?.block)t(d.block);return()=>{ge.delete(t)}},onServiceEvent:(t)=>(Ee.add(t),()=>{Ee.delete(t)}),onStatusControl:(t)=>(me.add(t),()=>{me.delete(t)}),onPopoverClosed:(t)=>(_e.add(t),()=>{_e.delete(t)}),setStatusControls:(t)=>{if(d?.features?.statusControls!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support status controls."));if(!tr(t))return Promise.reject(new p("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return k({...x,type:"status-controls",id:E(g),payload:{controls:t}})},openPopover:(t)=>{if(d?.features?.popovers!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support popovers."));if(!nt(t))return Promise.reject(new p("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return k({...x,type:"popover-open",id:E(g),payload:t})},closePopover:jt,setPopoverAnchorActive:zt,onResolve:(t)=>(ae=t,()=>{if(ae===t)ae=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>xe)return Promise.reject(new p("HOST_REJECTED",`Toast message must contain 1 to ${xe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ce))return Promise.reject(new p("HOST_REJECTED",`Toast copy text must contain 1 to ${Ce} characters.`));return k({channel:_,v:T,type:"toast",id:E(g),payload:{...t,message:r}})},openUrl:(t)=>k({channel:_,v:T,type:"open-url",id:E(g),payload:{url:t}}),...cr(k,()=>E(g),(t)=>Promise.reject(new p("HOST_REJECTED",t))),answerBlock:(t)=>k({channel:_,v:T,type:"block-answer",id:E(g),payload:{text:t.trim().slice(0,ut)}}),writeClipboard:(t)=>k({channel:_,v:T,type:"clipboard-write",id:E(g),payload:{text:t}}),compose:(t)=>k({channel:_,v:T,type:"compose",id:E(g),payload:t}),attach:(t)=>k({channel:_,v:T,type:"attach",id:E(g),payload:j(t)}),startSession:async(t)=>{if(t.projectId!==void 0)B(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")B(r.directory);else{if(r.name!==void 0)B(r.name,200);if(r.baseBranch!==void 0)B(r.baseBranch,200)}let l=await M({channel:_,v:T,type:"start-session",id:E(g),payload:gt(t)},e.requestTimeoutMs??180000);if(!lt(l))throw new p("HOST_REJECTED","Host did not return a session.");return l},prompt:(t)=>M({channel:_,v:T,type:"prompt",id:E(g),payload:Et(t)}).then((r)=>{if(!ct(r))throw new p("HOST_REJECTED","Host did not return a prompt result.");return r}),...Cr(k,()=>E(g),(t,r)=>Promise.reject(new p(t,r)),()=>d?.features?.sessionLinks===!0),close:()=>k({channel:_,v:T,type:"close",id:E(g)}),oauthStart:()=>k({channel:_,v:T,type:"oauth-start",id:E(g)}),oauthDisconnect:()=>k({channel:_,v:T,type:"oauth-disconnect",id:E(g)}),request:(t)=>(Ue(t.path)?M({channel:_,v:T,type:"request",id:E(g),payload:t}):Gr()).then((r)=>{if(!we(r))throw new p("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ue(t.path)?M({channel:_,v:T,type:"service-request",id:E(g),payload:t}):Gr()).then((r)=>{if(!we(r))throw new p("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>M({channel:_,v:T,type:"service-status",id:E(g)}).then((t)=>{if(!Tt(t))throw new p("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(se(t)?M({channel:_,v:T,type:"file-read",id:E(g),payload:{path:t}}):Ne()).then((r)=>{if(!Rt(r))throw new p("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!se(t))return Ne();if(r.length>Pe)return Promise.reject(new p("FILE_TOO_LARGE",`Content is over ${Pe} characters.`));return M({channel:_,v:T,type:"file-write",id:E(g),payload:{path:t,content:r}}).then((l)=>{if(!ft(l))throw new p("HOST_REJECTED","Host did not confirm the write.");return l})},listDir:(t)=>(se(t)?M({channel:_,v:T,type:"file-list",id:E(g),payload:{path:t}}):Ne()).then((r)=>{if(!yt(r))throw new p("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(se(t)?M({channel:_,v:T,type:"file-stat",id:E(g),payload:{path:t}}):Ne()).then((r)=>{if(!ht(r))throw new p("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),l=t.system?.trim();if(r.length===0||r.length>Ge)return Promise.reject(new p("HOST_REJECTED",`Prompt must be 1 to ${Ge} characters.`));if(l!==void 0&&(l.length===0||l.length>Me))return Promise.reject(new p("HOST_REJECTED",`System prompt must be 1 to ${Me} characters.`));let u=t.maxOutputTokens===void 0?void 0:Math.min(dt,Math.max(1,Math.floor(t.maxOutputTokens)));if(u!==void 0&&!Number.isFinite(u))return Promise.reject(new p("HOST_REJECTED","maxOutputTokens must be a number."));let R={prompt:r};if(l!==void 0)R.system=l;if(u!==void 0)R.maxOutputTokens=u;return M({channel:_,v:T,type:"generate",id:E(g),payload:R},e.requestTimeoutMs??St).then((f)=>{if(!vt(f))throw new p("HOST_REJECTED","Host did not return generated text.");return f})},onLateGenerateResult:(t)=>{Y.add(t);for(let r of Xe.splice(0))y([t],r);return Ft(),()=>{Y.delete(t)}},openMicrophone:Xr,setBadge:(t)=>k({channel:_,v:T,type:"badge",id:E(g),payload:{count:mt(t)}}),setHeight:(t)=>k({channel:_,v:T,type:"resize",id:E(g),payload:{height:_t(t)}}),onFileOpen:(t)=>{if(Te.add(t),!$e)$e=!0,o.addEventListener("keydown",Wt,!0);if(ce)t(ce);return()=>{Te.delete(t)}},onFileSnapshot:(t)=>(le=t,()=>{if(le===t)le=null}),onFileSaved:(t)=>(Re.add(t),()=>{Re.delete(t)}),reportFileChange:(t)=>qe({...x,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Vt,reportFileUnsupported:()=>qe({...x,type:"file-unsupported"}),dispose:()=>{for(let t of ee.keys())U({...x,type:"workspace-unsubscribe",id:E(g),payload:{subscriptionId:t}});ee.clear();for(let t of te.keys())U({...x,type:"shells-unsubscribe",id:E(g),payload:{subscriptionId:t}});if(te.clear(),N)Ke(),N.release(),N=null;if(F=!0,ae=null,ue=null,le=null,Te.clear(),Re.clear(),$e)o.removeEventListener("keydown",Wt,!0);o.removeEventListener("message",Bt),o.removeEventListener("keydown",Xt,!0),o.removeEventListener("pointerover",ye),o.removeEventListener("pointermove",ye),o.removeEventListener("pointerout",$t),o.removeEventListener("focus",qt),o.removeEventListener("blur",Kt);for(let t of Z.values())clearTimeout(t.timer),t.reject(new p("HOST_UNAVAILABLE","Host client was disposed."));Z.clear(),a.clear(),S.clear(),m.clear(),c.clear(),A.clear(),G.clear(),q.clear(),ge.clear(),Ee.clear(),me.clear(),_e.clear(),Y.clear(),Xe.length=0}}};var Mr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ss=new Set(Mr);var Ur=["none","agent","user"];var Es=new Set(Ur);var lo=[["--mg-bg","background"],["--mg-elevated","elevated"],["--mg-fg","foreground"],["--mg-muted","muted"],["--mg-subtle","subtle"],["--mg-border","border"],["--mg-hover","hover"],["--mg-selection","selection"],["--mg-focus","focus"],["--mg-primary","primary"],["--mg-muted-surface","mutedSurface"],["--mg-elevated-fg","elevatedForeground"],["--mg-active","active"],["--mg-selection-fg","selectionForeground"],["--mg-primary-fg","primaryForeground"],["--mg-primary-text","primaryText"],["--mg-success-text","successText"],["--mg-warning-text","warningText"],["--mg-error-text","errorText"],["--mg-info-text","infoText"],["--mg-success","success"],["--mg-warning","warning"],["--mg-error","error"],["--mg-info","info"],["--mg-font","font"],["--mg-mono","mono"],["--mg-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],co=[["--mg-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--mg-syntax-string","--syntax-string","syntaxString"],["--mg-syntax-number","--syntax-number","syntaxNumber"],["--mg-syntax-function","--syntax-function","syntaxFunction"],["--mg-syntax-type","--syntax-type","syntaxType"],["--mg-syntax-comment","--syntax-comment","syntaxComment"],["--mg-syntax-variable","--syntax-variable","syntaxVariable"],["--mg-syntax-operator","--syntax-operator","syntaxOperator"]],wr=(e,o)=>{o.style.colorScheme=e.mode;for(let[s,i]of lo)o.style.setProperty(s,e.tokens[i]);for(let[s,i,a]of co){let S=e.tokens[a]??"";o.style.setProperty(s,S),o.style.setProperty(i,S)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Ot=(e,o)=>{if(wr(e.theme,o),o.dataset)o.dataset.mgSurface=e.surface,o.dataset.mgTheme=e.theme.mode};var po={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},v=(e,o)=>`var(--${e}, var(--mg-${po[e]}, ${o}))`,X=v("surface-background","transparent"),He=v("surface-elevated","transparent"),ne=v("surface-elevated-foreground","inherit"),L=v("surface-foreground","inherit"),b=v("surface-muted-foreground","gray"),So=v("surface-muted","transparent"),z=v("interactive-border","currentColor"),w=v("interactive-hover","transparent"),J=v("interactive-active","transparent"),xt=v("interactive-selection","transparent"),Ct=v("interactive-selection-foreground","inherit"),W=v("primary","currentColor"),kt=v("primary-text","inherit"),It=v("error-text","inherit"),go=v("font-sans","inherit"),Pt=v("font-mono","monospace"),Hr=v("radius","9px"),Gt=`calc(${Hr} - 2px)`,Nr=`calc(${Hr} - 4px)`,O=(e,o,s="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${s})`,Lr=`background-image: linear-gradient(${w}, ${w});`,Mt=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--mg-sdk-field-lift);`,Ut="border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);",Dr="box-shadow: var(--mg-sdk-lit);",wt=`inset 0 0.5px 0 0 ${O(L,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Eo=`
:root {
  --mg-sdk-edge: ${O(L,16)};
  --mg-sdk-field-bg: ${He};
  --mg-sdk-raised-bg: ${X};
  --mg-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --mg-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --mg-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --mg-sdk-float-edge: rgb(0 0 0 / 0.14);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-mg-theme="dark"] {
  --mg-sdk-edge: ${O(L,14)};
  --mg-sdk-field-bg: ${O(X,50,He)};
  --mg-sdk-raised-bg: ${He};
  --mg-sdk-field-lift: ${wt};
  --mg-sdk-raised-lift: ${wt};
  --mg-sdk-lit: ${wt};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,De=(e)=>{let o=v(`status-${e}`,"currentColor");return`
.mg-sdk[data-tone="${e}"], .mg-sdk [data-tone="${e}"] { --mg-sdk-tone: ${o}; --mg-sdk-tone-text: ${v(`${e}-text`,"inherit")}; }`},n=(e)=>`calc(${e}rem / 14)`,mo=`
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
`,Fr=`${Eo}
.mg-sdk { color: ${L}; font-family: ${go}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${Lr} }
.mg-sdk-mono { font-family: ${Pt}; }
.mg-sdk-muted { color: ${b}; }
${De("success")}${De("warning")}${De("error")}${De("info")}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${W}; --mg-sdk-tone-text: ${kt}; }

.mg-sdk-btn { border-radius: ${Gt}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${Nr}; }
.mg-sdk-btn[data-variant="default"] { color: ${kt}; background: ${O(W,10,X)}; border-color: ${O(W,12)}; ${Dr} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${O(W,16,X)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${O(W,22,X)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${So}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${w}, ${w}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${J}, ${J}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${ne}; ${Ut} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${w}, ${w}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${J}, ${J}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${w}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${J}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${v("status-error","red")}; color: ${It}; background: ${O("var(--mg-sdk-tone)",7,X)}; border-color: ${O("var(--mg-sdk-tone)",12)}; ${Dr} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${O("var(--mg-sdk-tone)",9,X)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${O("var(--mg-sdk-tone)",11,X)}; box-shadow: none; }

.mg-sdk-field-note { color: ${b}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${It}; }
.mg-sdk-input { border-radius: ${Gt}; background: var(--mg-sdk-field-bg); color: ${ne}; ${Mt("var(--mg-sdk-edge)")} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${b}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${w}, ${w}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${Mt(O(L,26),"1px")} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${Mt(v("status-error","red"),"1px")} }
.mg-sdk-input[data-mono="true"] { font-family: ${Pt}; }

.mg-sdk-search-icon { color: ${b}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${W}; }
.mg-sdk-search-clear { border-radius: ${Nr}; color: ${b}; }
.mg-sdk-search-clear:hover { background: ${w}; color: ${L}; }

.mg-sdk-trigger { border-radius: ${Gt}; background: var(--mg-sdk-raised-bg); color: ${ne}; ${Ut} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${w}, ${w}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${J}, ${J}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${b}; }
.mg-sdk-trigger-chevron { color: ${b}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${ne}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${He}; background-clip: padding-box; color: ${ne}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${w}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${xt}; color: ${Ct}; }
.mg-sdk-option-check { color: ${L}; }
.mg-sdk-option[data-destructive="true"] { color: ${It}; }
.mg-sdk-option[data-destructive="true"][data-active="true"] { background: ${O(v("status-error","red"),10)}; }
.mg-sdk-option-hint { color: ${b}; }
.mg-sdk-popup-empty { color: ${b}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.mg-sdk-check-box { border-color: ${z}; border-radius: 4px; color: ${L}; transition: border-color 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box { border-color: ${O(L,60,z)}; }
.mg-sdk-check-thumb { border-radius: 9999px; background: ${z}; transition: background 150ms ease-out; }
.mg-sdk-check-thumb::after { border-radius: 9999px; background: ${X}; transition: transform 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb { background: ${W}; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb::after { transform: translateX(var(--mg-sdk-thumb-travel, 16px)); }
.mg-sdk-check:focus-visible { box-shadow: none; }
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${Lr} }
.mg-sdk-check-desc { color: ${b}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${O(L,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${b}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${L}; }
.mg-sdk-tab[aria-selected="true"] { color: ${Ct}; background: ${xt}; border-color: ${z}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${ne}; background: var(--mg-sdk-raised-bg); ${Ut} }
.mg-sdk-tab-count { color: ${b}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${O(L,6)}; color: ${b}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${O("var(--mg-sdk-tone)",15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${w}; }
.mg-sdk-row[aria-selected="true"] { background: ${xt}; color: ${Ct}; }
.mg-sdk-row-lead { font-family: ${Pt}; color: ${b}; }
.mg-sdk-row-sub { color: ${b}; }
.mg-sdk-row-meta { color: ${b}; }
.mg-sdk-row[aria-selected="true"] .mg-sdk-row-lead, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-sub, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-meta { color: inherit; opacity: .75; }
.mg-sdk-list-empty { color: ${b}; }

.mg-sdk-empty-body { color: ${b}; }

.mg-sdk-spinner { color: ${b}; }
.mg-sdk-spinner-ring { border-color: ${z}; border-top-color: ${W}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.mg-sdk-banner { border-color: transparent; border-radius: 8px; background: ${O("var(--mg-sdk-tone)",10)}; }
.mg-sdk-banner-title { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); }
.mg-sdk-banner-body { color: ${b}; }

.mg-sdk-separator { color: ${b}; }
.mg-sdk-separator::before, .mg-sdk-separator::after { background: ${O(z,40)}; }

.mg-sdk-progress-label { color: ${b}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.mg-sdk-progress-track { border-radius: 9999px; background: ${O(L,6)}; }
.mg-sdk-progress-fill { border-radius: 9999px; background: var(--mg-sdk-tone, ${W}); }
.mg-sdk-progress-track[aria-valuenow="100"] > .mg-sdk-progress-fill:not([data-tone]) { background: ${v("status-success","currentColor")}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { color: ${v("success-text","inherit")}; }

.mg-sdk-text a { color: ${kt}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${O(z,60)}; }
`,I=`
${ze}
${mo}
${Fr}`;var Br="mg-sdk-ui-style";var P=(e)=>{let o=document.getElementById(Br);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}Je(document);let s=document.createElement("style");s.id=Br,s.textContent=e,document.head.appendChild(s)},C=(e,o)=>{let s=document.createElement(e);if(o)s.className=o;return s},K=(e)=>{let o=C("button",e);return o.type="button",o},D=(e,o)=>{let s=o??"";if(e.textContent!==s)e.textContent=s},Q=(e,o,s)=>{if(s===void 0||s===null||s==="")e.removeAttribute(o);else if(e.getAttribute(o)!==s)e.setAttribute(o,s)};var _o=()=>{let e=document.createElement("span");return e.className="mg-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ie=(e,o)=>{P(I);let s=o,i=K("mg-sdk mg-sdk-btn"),a=_o(),S=document.createElement("span");i.append(S),e.append(i);let m=()=>{if(i.dataset.variant=s.variant??"default",i.dataset.size=s.size??"default",i.disabled=Boolean(s.disabled)||Boolean(s.loading),i.dataset.loading=s.loading?"true":"false",i.setAttribute("aria-busy",s.loading?"true":"false"),s.loading&&a.parentNode!==i)i.prepend(a);else if(!s.loading&&a.parentNode===i)a.remove();D(S,s.label)},c=()=>{if(s.disabled||s.loading)return;s.onClick()};return i.addEventListener("click",c),m(),{update:(A)=>{s={...s,...A},m()},dispose:()=>{i.removeEventListener("click",c),i.remove()}}};var Nt=(e,o)=>{P(I);let s=o,i=C("label","mg-sdk mg-sdk-field"),a=C("span","mg-sdk-field-label"),S=s.multiline?C("textarea","mg-sdk-input"):C("input","mg-sdk-input"),m=C("span","mg-sdk-field-note");i.append(a,S,m),e.append(i);let c=()=>{if(D(a,s.label),a.hidden=!s.label,S instanceof HTMLInputElement)S.type=s.password?"password":"text";else S.rows=s.rows??3;if(S.value!==s.value)S.value=s.value;S.disabled=Boolean(s.disabled),Q(S,"placeholder",s.placeholder),S.dataset.mono=s.mono?"true":"false";let G=Boolean(s.error);i.dataset.invalid=G?"true":"false",S.setAttribute("aria-invalid",G?"true":"false");let q=s.error??s.helper??"";D(m,q),m.hidden=q===""},A=()=>{s.onChange(S.value)};return S.addEventListener("input",A),c(),{update:(G)=>{s={...s,...G},c()},dispose:()=>{S.removeEventListener("input",A),i.remove()}}};var Lt=bt(),Wr=document.querySelector("#root");if(!Wr)throw Error("Missing root");var Vr=!1;Lt.onReady((e)=>{if(Ot(e,document.documentElement),Vr)return;Vr=!0;let o=document.createElement("div");o.style.cssText="display:flex;align-items:center;gap:8px;height:100%;padding:0 8px;box-sizing:border-box;",Wr.append(o);let s="",i=document.createElement("div");i.style.flex="1",o.append(i);let a=Nt(i,{value:s,placeholder:"https://example.com",mono:!0,onChange:(c)=>{s=c,a.update({value:c})}}),S=ie(o,{label:"Go",size:"sm",onClick:()=>{if(!s.trim())return;S.update({loading:!0}),Lt.serviceRequest({method:"POST",path:"/navigate",body:JSON.stringify({url:s.trim()})}).then(()=>m()).finally(()=>S.update({loading:!1}))}}),m=async()=>{try{let c=await Lt.serviceRequest({method:"GET",path:"/state"}),A=JSON.parse(c.body);if(String(A.url)===A.url&&A.url!==s)s=A.url==="about:blank"?"":A.url,a.update({value:s})}catch{}};m(),setInterval(()=>{m()},2000)});})();
