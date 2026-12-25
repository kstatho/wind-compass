var mt=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],ft={N:0,NNE:22.5,NE:45,ENE:67.5,E:90,ESE:112.5,SE:135,SSE:157.5,S:180,SSW:202.5,SW:225,WSW:247.5,W:270,WNW:292.5,NW:315,NNW:337.5};var Xt={"km/h":1,kmh:1,"m/s":3.6,ms:3.6,mph:1.609344,kn:1.852,kt:1.852,knot:1.852,knots:1.852,"ft/s":1.09728};function te(s){return String(s??"").trim().toLowerCase().replace("kmh","km/h")}function W(s,t){let e=te(t);if(e==="bft"||e==="beaufort")return se(s);let i=Xt[e];return i?s*i:null}function q(s,t){switch(t){case"km/h":return s;case"m/s":return s/3.6;case"mph":return s/1.609344;case"kn":return s/1.852;case"ft/s":return s/1.09728;case"Bft":return ee(s)}}function ee(s){let e=[1,6,12,20,29,39,50,62,75,89,103,118].findIndex(i=>s<i);return e===-1?12:e}function se(s){let t=[0,3,9,16,24,34,44,56,68,82,96,110,125],e=Math.max(0,Math.min(12,Math.round(s)));return t[e]}function G(s,t){return t==="Bft"||t==="km/h"||t==="mph"||t==="kn"?String(Math.round(s)):(Math.round(s*10)/10).toFixed(1)}function _t(s,t,e){let i=String(t??""),n=/f/i.test(i)?(s-32)*5/9:s;return e==="\xB0F"?n*9/5+32:n}var At=new Set(["unknown","unavailable","none",""]);function C(s){return s===void 0||At.has(s.toLowerCase())}function T(s){return(s%360+360)%360}function j(s){if(typeof s=="number"&&Number.isFinite(s))return T(s);if(typeof s!="string")return null;let t=s.trim();if(!t||At.has(t.toLowerCase()))return null;let e=Number(t.replace("\xB0",""));return Number.isFinite(e)?T(e):ft[t.toUpperCase()]??null}function yt(s){let t=Math.round(T(s)/22.5)%16;return mt[t]}function H(s){if(typeof s=="number"&&Number.isFinite(s))return s;if(typeof s!="string"||C(s))return null;let t=Number(s);return Number.isFinite(t)?t:null}function J(s,t){let e=s.formatEntityStateToParts?.(t);if(e?.length){let r=e.filter(u=>u.type==="value").map(u=>u.value).join(""),o=e.filter(u=>u.type==="unit").map(u=>u.value).join("");if(r)return{value:r,unit:o}}let i=s.formatEntityState(t),n=String(t.attributes.unit_of_measurement??"");return n&&i.endsWith(n)?{value:i.slice(0,-n.length).trim(),unit:n}:{value:i,unit:n}}function Z(s,t,e){let i=t.attributes[e],n=H(i),r=s.formatEntityAttributeValueToParts?.(t,e);if(r?.length){let u=r.filter(d=>d.type==="value").map(d=>d.value).join(""),a=r.filter(d=>d.type==="unit").map(d=>d.value).join("");if(u)return{value:u,unit:a,numeric:n}}return{value:s.formatEntityAttributeValue?.(t,e)??(n===null?"\u2014":String(n)),unit:"",numeric:n}}function ie(s,t){if(!t)return"Wind";let e=s.states[t];return e?s.formatEntityName?.(e)??String(e.attributes.friendly_name??t):t}function ne(s){return{available:!1,speed:null,speedText:"\u2014",unit:"",direction:null,cardinal:"\u2014",gust:null,gustText:null,temperature:null,temperatureText:null,temperatureUnit:null,primaryEntityId:null,directionEntityId:null,speedEntityId:null,speedUnitNative:"",label:s}}function gt(s,t,e,i,n){if(s.speed=t,s.speedUnitNative=e,t===null){s.speedText="\u2014",s.unit=n&&n!=="auto"?n:e;return}if(!n||n==="auto"){s.speedText=i,s.unit=e;return}let r=W(t,e);if(r===null){s.speedText=i,s.unit=e;return}let o=q(r,n);s.speed=o,s.speedText=G(o,n),s.unit=n}function bt(s,t,e,i,n){if(s.gust=t,t===null){s.gustText=null;return}if(!n||n==="auto"){s.gustText=i;return}let r=W(t,e);if(r===null){s.gustText=i;return}let o=q(r,n);s.gust=o,s.gustText=`${G(o,n)} ${n}`}function $t(s,t,e,i,n){if(s.temperature=t,s.temperatureUnit=e||null,s.temperatureText=i,t===null||!n||n==="auto")return;let r=_t(t,e,n);s.temperature=r,s.temperatureText=String(Math.round(r)),s.temperatureUnit=n}function xt(s,t){let e=t.entity?.startsWith("weather.")?t.entity:void 0,i=t.speed_entity??(t.entity&&!t.entity.startsWith("weather.")?t.entity:void 0),n=t.direction_entity,r=e?s.states[e]:void 0,o=!!(r&&!C(r.state)),u=t.name??ie(s,i??n??e),a=ne(u);if(i){let l=s.states[i];if(l&&!C(l.state)){let c=J(s,l);gt(a,H(l.state),c.unit,c.value,t.speed_unit),a.available=!0,a.primaryEntityId=i,a.speedEntityId=i}}else if(o&&r){let l=Z(s,r,"wind_speed"),c=l.unit||String(r.attributes.wind_speed_unit??"");gt(a,l.numeric,c,l.value,t.speed_unit),a.available=l.numeric!==null,a.primaryEntityId=e??null,a.speedEntityId=e??null}if(n){let l=s.states[n];l&&!C(l.state)&&(a.direction=j(l.state),a.cardinal=a.direction===null?String(l.state):yt(a.direction),a.available=!0,a.directionEntityId=n,a.primaryEntityId??=n)}else if(o&&r){let l=j(r.attributes.wind_bearing);a.direction=l,a.cardinal=l===null?"\u2014":yt(l),a.available=a.available||l!==null,a.directionEntityId=e??null,a.primaryEntityId??=e??null}if(t.gust_entity){let l=s.states[t.gust_entity];if(l&&!C(l.state)){let c=J(s,l);bt(a,H(l.state),c.unit,`${c.value} ${c.unit}`.trim(),t.speed_unit)}}else if(o&&r){let l=Z(s,r,"wind_gust_speed"),c=l.unit||String(r.attributes.wind_speed_unit??a.speedUnitNative);bt(a,l.numeric,c,l.numeric===null?null:`${l.value} ${l.unit}`.trim(),t.speed_unit)}let d=t.temperature_entity??(e||void 0);if(d){let l=s.states[d];if(l&&!C(l.state))if(d.startsWith("weather.")){let c=Z(s,l,"temperature");$t(a,c.numeric,c.unit||String(l.attributes.temperature_unit??""),c.numeric===null?null:c.value,t.temperature_unit)}else{let c=J(s,l);$t(a,H(l.state),c.unit,c.value,t.temperature_unit)}}return a}function Et(s){return s.find(t=>t.startsWith("weather."))}function wt(s,t){let e=s.toLowerCase(),i=0;return(e.includes("gust")||e.includes("lull")||e.includes("cardinal"))&&(i-=40),(e.includes("avg")||e.includes("average"))&&(i-=20),t==="speed"&&e.includes("wind_speed")&&(i+=10),t==="direction"&&e.includes("wind_direction")&&(i+=10),i}function g(s,t,e,i){let n=e==="wind_direction"||i.includes("direction")?"direction":"speed",r=t.filter(o=>{let u=s?.states[o];return u?.attributes.device_class===e?!0:!u&&o.startsWith("sensor.")&&o.toLowerCase().includes(i)}).sort((o,u)=>wt(u,n)-wt(o,n));return r[0]?r[0]:t.find(o=>o.startsWith("sensor.")&&o.toLowerCase().includes(i))}var re=5*6e4;function B(s){return typeof s.lu=="number"?s.lu*1e3:typeof s.lc=="number"?s.lc*1e3:Date.parse(s.last_updated??s.last_changed??"")||0}function vt(s){return String(s.s??s.state??"")}function oe(s){return s.a??s.attributes??{}}function St(s){if(s.length<2)return s;let t=new Map;for(let e of s)t.set(Math.floor(e.time/re),e);return[...t.values()]}function ae(s,t){if(!s.length)return null;let e=s[0],i=Math.abs(e.time-t);for(let n of s){let r=Math.abs(n.time-t);r<i&&(e=n,i=r)}return i<=10*6e4?e.kmh:null}async function ue(s,t,e,i){if(s.callWS){let u=await s.callWS({type:"history/history_during_period",start_time:e,entity_ids:t,minimal_response:!i,no_attributes:!i,significant_changes_only:!1});return u?.result?u.result:u??{}}if(!s.callApi)return{};let n=`history/period/${encodeURIComponent(e)}?filter_entity_id=${encodeURIComponent(t.join(","))}`+(i?"":"&minimal_response&no_attributes")+"&significant_changes_only=0",r=await s.callApi("GET",n),o={};for(let u of r??[]){let a=u[0]?.entity_id;a&&(o[a]=u)}return!o[t[0]]&&r?.[0]&&(o[t[0]]=r[0]),t[1]&&!o[t[1]]&&r?.[1]&&(o[t[1]]=r[1]),o}async function Ct(s,t,e,i,n){let r=[...new Set([t,e].filter(Boolean))],o=new Date(Date.now()-i*6e4).toISOString(),u=t.startsWith("weather.");try{let a=await ue(s,r,o,u);if(u){let h=a[t]??Object.values(a)[0]??[];return St(h.map(p=>{let _=oe(p),ht=j(_.wind_bearing),pt=H(_.wind_speed),Qt=String(_.wind_speed_unit??n);return ht===null?null:{time:B(p),direction:ht,speedKmh:pt===null?null:W(pt,Qt)}}).filter(p=>p!==null))}let d=a[t]??[],c=(e&&a[e]||[]).map(h=>{let p=H(vt(h)),_=p===null?null:W(p,n);return _===null?null:{time:B(h),kmh:_}}).filter(h=>h!==null);return St(d.map(h=>{let p=j(vt(h));return p===null?null:{time:B(h),direction:p,speedKmh:ae(c,B(h))}}).filter(h=>h!==null))}catch{return[]}}function Ht(s){let t=Array.from({length:16},()=>({count:0,speed:0})),e=0;for(let n of s){if(n.speedKmh!=null&&n.speedKmh<1)continue;let r=t[Math.round(T(n.direction)/22.5)%16];r.count+=1,r.speed+=n.speedKmh??0,e+=1}if(e<6)return null;let i=Math.max(...t.map(n=>n.count));return t.map(n=>({share:n.count/i,speed:n.count?n.speed/n.count:0}))}var D=globalThis,F=D.ShadowRoot&&(D.ShadyCSS===void 0||D.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Y=Symbol(),Tt=new WeakMap,U=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==Y)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(F&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=Tt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Tt.set(e,t))}return t}toString(){return this.cssText}},kt=s=>new U(typeof s=="string"?s:s+"",void 0,Y),Q=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((i,n,r)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+s[r+1],s[0]);return new U(e,s,Y)},Rt=(s,t)=>{if(F)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),n=D.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,s.appendChild(i)}},X=F?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return kt(e)})(s):s;var{is:le,defineProperty:ce,getOwnPropertyDescriptor:de,getOwnPropertyNames:he,getOwnPropertySymbols:pe,getPrototypeOf:me}=Object,z=globalThis,Wt=z.trustedTypes,fe=Wt?Wt.emptyScript:"",_e=z.reactiveElementPolyfillSupport,N=(s,t)=>s,tt={toAttribute(s,t){switch(t){case Boolean:s=s?fe:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Nt=(s,t)=>!le(s,t),Ut={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:Nt};Symbol.metadata??=Symbol("metadata"),z.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ut){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&ce(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){let{get:n,set:r}=de(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:n,set(o){let u=n?.call(this);r?.call(this,o),this.requestUpdate(t,u,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ut}static _$Ei(){if(this.hasOwnProperty(N("elementProperties")))return;let t=me(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(N("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(N("properties"))){let e=this.properties,i=[...he(e),...pe(e)];for(let n of i)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let n of i)e.unshift(X(n))}else t!==void 0&&e.push(X(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Rt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(n!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:tt).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let r=i.getPropertyOptions(n),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:tt;this._$Em=n;let u=o.fromAttribute(e,r.type);this[n]=u??this._$Ej?.get(n)??u,this._$Em=null}}requestUpdate(t,e,i,n=!1,r){if(t!==void 0){let o=this.constructor;if(n===!1&&(r=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??Nt)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:r},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,r]of i){let{wrapped:o}=r,u=this[n];o!==!0||this._$AL.has(n)||u===void 0||this.C(n,void 0,r,u)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[N("elementProperties")]=new Map,b[N("finalized")]=new Map,_e?.({ReactiveElement:b}),(z.reactiveElementVersions??=[]).push("2.1.2");var at=globalThis,Ot=s=>s,K=at.trustedTypes,Pt=K?K.createPolicy("lit-html",{createHTML:s=>s}):void 0,Dt="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Ft="?"+$,ye=`<${Ft}>`,A=document,P=()=>A.createComment(""),M=s=>s===null||typeof s!="object"&&typeof s!="function",ut=Array.isArray,ge=s=>ut(s)||typeof s?.[Symbol.iterator]=="function",et=`[ 	
\f\r]`,O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Mt=/-->/g,It=/>/g,v=RegExp(`>|${et}(?:([^\\s"'>=/]+)(${et}*=${et}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Lt=/'/g,Bt=/"/g,zt=/^(?:script|style|textarea|title)$/i,lt=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),Kt=lt(1),y=lt(2),Ne=lt(3),x=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),jt=new WeakMap,S=A.createTreeWalker(A,129);function Vt(s,t){if(!ut(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Pt!==void 0?Pt.createHTML(t):t}var be=(s,t)=>{let e=s.length-1,i=[],n,r=t===2?"<svg>":t===3?"<math>":"",o=O;for(let u=0;u<e;u++){let a=s[u],d,l,c=-1,h=0;for(;h<a.length&&(o.lastIndex=h,l=o.exec(a),l!==null);)h=o.lastIndex,o===O?l[1]==="!--"?o=Mt:l[1]!==void 0?o=It:l[2]!==void 0?(zt.test(l[2])&&(n=RegExp("</"+l[2],"g")),o=v):l[3]!==void 0&&(o=v):o===v?l[0]===">"?(o=n??O,c=-1):l[1]===void 0?c=-2:(c=o.lastIndex-l[2].length,d=l[1],o=l[3]===void 0?v:l[3]==='"'?Bt:Lt):o===Bt||o===Lt?o=v:o===Mt||o===It?o=O:(o=v,n=void 0);let p=o===v&&s[u+1].startsWith("/>")?" ":"";r+=o===O?a+ye:c>=0?(i.push(d),a.slice(0,c)+Dt+a.slice(c)+$+p):a+$+(c===-2?u:p)}return[Vt(s,r+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},I=class s{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let r=0,o=0,u=t.length-1,a=this.parts,[d,l]=be(t,e);if(this.el=s.createElement(d,i),S.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(n=S.nextNode())!==null&&a.length<u;){if(n.nodeType===1){if(n.hasAttributes())for(let c of n.getAttributeNames())if(c.endsWith(Dt)){let h=l[o++],p=n.getAttribute(c).split($),_=/([.?@])?(.*)/.exec(h);a.push({type:1,index:r,name:_[2],strings:p,ctor:_[1]==="."?it:_[1]==="?"?nt:_[1]==="@"?rt:R}),n.removeAttribute(c)}else c.startsWith($)&&(a.push({type:6,index:r}),n.removeAttribute(c));if(zt.test(n.tagName)){let c=n.textContent.split($),h=c.length-1;if(h>0){n.textContent=K?K.emptyScript:"";for(let p=0;p<h;p++)n.append(c[p],P()),S.nextNode(),a.push({type:2,index:++r});n.append(c[h],P())}}}else if(n.nodeType===8)if(n.data===Ft)a.push({type:2,index:r});else{let c=-1;for(;(c=n.data.indexOf($,c+1))!==-1;)a.push({type:7,index:r}),c+=$.length-1}r++}}static createElement(t,e){let i=A.createElement("template");return i.innerHTML=t,i}};function k(s,t,e=s,i){if(t===x)return t;let n=i!==void 0?e._$Co?.[i]:e._$Cl,r=M(t)?void 0:t._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(s),n._$AT(s,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(t=k(s,n._$AS(s,t.values),n,i)),t}var st=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??A).importNode(e,!0);S.currentNode=n;let r=S.nextNode(),o=0,u=0,a=i[0];for(;a!==void 0;){if(o===a.index){let d;a.type===2?d=new L(r,r.nextSibling,this,t):a.type===1?d=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(d=new ot(r,this,t)),this._$AV.push(d),a=i[++u]}o!==a?.index&&(r=S.nextNode(),o++)}return S.currentNode=A,n}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},L=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=k(this,t,e),M(t)?t===f||t==null||t===""?(this._$AH!==f&&this._$AR(),this._$AH=f):t!==this._$AH&&t!==x&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ge(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==f&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,n=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=I.createElement(Vt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new st(n,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=jt.get(t.strings);return e===void 0&&jt.set(t.strings,e=new I(t)),e}k(t){ut(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let r of t)n===e.length?e.push(i=new s(this.O(P()),this.O(P()),this,this.options)):i=e[n],i._$AI(r),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=Ot(t).nextSibling;Ot(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,r){this.type=1,this._$AH=f,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=f}_$AI(t,e=this,i,n){let r=this.strings,o=!1;if(r===void 0)t=k(this,t,e,0),o=!M(t)||t!==this._$AH&&t!==x,o&&(this._$AH=t);else{let u=t,a,d;for(t=r[0],a=0;a<r.length-1;a++)d=k(this,u[i+a],e,a),d===x&&(d=this._$AH[a]),o||=!M(d)||d!==this._$AH[a],d===f?t=f:t!==f&&(t+=(d??"")+r[a+1]),this._$AH[a]=d}o&&!n&&this.j(t)}j(t){t===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},it=class extends R{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===f?void 0:t}},nt=class extends R{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==f)}},rt=class extends R{constructor(t,e,i,n,r){super(t,e,i,n,r),this.type=5}_$AI(t,e=this){if((t=k(this,t,e,0)??f)===x)return;let i=this._$AH,n=t===f&&i!==f||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==f&&(i===f||n);n&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ot=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){k(this,t)}};var $e=at.litHtmlPolyfillSupport;$e?.(I,L),(at.litHtmlVersions??=[]).push("3.3.3");var qt=(s,t,e)=>{let i=e?.renderBefore??t,n=i._$litPart$;if(n===void 0){let r=e?.renderBefore??null;i._$litPart$=n=new L(t.insertBefore(P(),r),r,void 0,e??{})}return n._$AI(s),n};var ct=globalThis,w=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=qt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};w._$litElement$=!0,w.finalized=!0,ct.litElementHydrateSupport?.({LitElement:w});var we=ct.litElementPolyfillSupport;we?.({LitElement:w});(ct.litElementVersions??=[]).push("4.2.2");var m=200,dt=184;function E(s,t){let e=t*Math.PI/180;return{x:m+s*Math.sin(e),y:m-s*Math.cos(e)}}function Gt(){let s=[];for(let t=0;t<360;t+=5){if([0,90,180,270].some(a=>{let d=Math.abs(t-a);return d>180&&(d=360-d),d<=10}))continue;let i=t%45===0,n=!i&&t%10===0,r=i?24:n?16:10,o=E(dt,t),u=E(dt-r,t);s.push(y`
      <line
        class=${i?"t-major":n?"t-mid":"t-minor"}
        x1=${o.x}
        y1=${o.y}
        x2=${u.x}
        y2=${u.y}
      ></line>
    `)}return y`<g class="wc-ticks">${s}</g>`}function Jt(){return y`<g class="wc-letters">${[["N",0],["E",90],["S",180],["W",270]].map(([t,e])=>{let i=E(dt-12,e);return y`
      <text
        class=${t==="N"?"north":""}
        x=${i.x}
        y=${i.y+12}
        text-anchor="middle"
      >${t}</text>
    `})}</g>`}function Zt(s,t){if(!s)return y``;let e=100,i=160,n=Math.max(12,...s.map(o=>o.speed)),r=s.map((o,u)=>{if(!o.share)return y``;let a=e+(i-e)*Math.max(.12,o.share),d=u*22.5,l=E(e,d-8),c=E(a,d-8),h=E(a,d+8),p=E(e,d+8),_=.35+.65*Math.min(1,o.speed/n);return y`
      <path
        class="wc-petal"
        fill=${`url(#${t})`}
        style=${`opacity:${_.toFixed(2)}`}
        d=${`M${l.x.toFixed(1)} ${l.y.toFixed(1)}L${c.x.toFixed(1)} ${c.y.toFixed(1)}A${a.toFixed(1)} ${a.toFixed(1)} 0 0 1 ${h.x.toFixed(1)} ${h.y.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}A${e} ${e} 0 0 0 ${l.x.toFixed(1)} ${l.y.toFixed(1)}Z`}
      ></path>
    `});return y`
    <defs>
      <radialGradient id=${t} gradientUnits="userSpaceOnUse" cx=${m} cy=${m} r="164">
        <stop offset="0.6" stop-color="#cfe3f5" stop-opacity="0"></stop>
        <stop offset="1" stop-color="#cfe3f5" stop-opacity="0.55"></stop>
      </radialGradient>
    </defs>
    <g class="wc-rose">${r}</g>
  `}function Yt(s){if(s===null)return y``;let t=124;return y`
    <g class="wc-arrow" transform=${`rotate(${Math.round(T(s))} ${m} ${m})`}>
      <polygon points="${m-16},${m-t+16} ${m+16},${m-t+16} ${m},${m-t-16}"></polygon>
      <line x1=${m} y1=${m-t+16} x2=${m} y2=${m-t+28}></line>
      <circle cx=${m} cy=${m+t} r="10"></circle>
      <line x1=${m} y1=${m+t-10} x2=${m} y2=${m+t-22}></line>
    </g>
  `}var ve=[{value:"auto",label:"Entity unit"},{value:"km/h",label:"km/h"},{value:"m/s",label:"m/s"},{value:"mph",label:"mph"},{value:"kn",label:"kn"},{value:"ft/s",label:"ft/s"},{value:"Bft",label:"Beaufort"}],Se=[{value:"auto",label:"Entity unit"},{value:"\xB0C",label:"\xB0C"},{value:"\xB0F",label:"\xB0F"}];function Ae(s,t){return Object.defineProperties({},{...Object.getOwnPropertyDescriptors(s),states:{value:t,enumerable:!0,writable:!0,configurable:!0}})}var V=class extends w{constructor(){super();this._statesRequested=!1;this._history=[];this._historyKey="";this._gradientId=`wc-rose-${Math.random().toString(36).slice(2,9)}`;this._fitting=!1;this.preview=!1}static{this.properties={preview:{type:Boolean}}}get hass(){return this._hass}set hass(e){this._hass=e,this.requestUpdate()}static getStubConfig(e,i,n){let r=[...i,...n],o=Et(r),u=g(e,r,"wind_speed","wind_speed")??g(e,r,"wind_speed","speed"),a=g(e,r,"wind_direction","wind_direction")??g(e,r,"wind_direction","direction");return u&&a?{entity:o,speed_entity:u,direction_entity:a}:o?{entity:o}:{entity:"weather.home"}}static getConfigForm(){return{schema:[{name:"entity",selector:{entity:{domain:"weather"}}},{type:"grid",name:"",schema:[{name:"speed_entity",selector:{entity:{domain:"sensor",device_class:"wind_speed"}}},{name:"direction_entity",selector:{entity:{domain:"sensor",device_class:"wind_direction"}}}]},{type:"grid",name:"",schema:[{name:"gust_entity",selector:{entity:{domain:"sensor",device_class:"wind_speed"}}},{name:"temperature_entity",selector:{entity:{domain:["sensor","weather"]}}}]},{type:"grid",name:"",schema:[{name:"speed_unit",selector:{select:{options:ve,mode:"dropdown"}},default:"auto"},{name:"temperature_unit",selector:{select:{options:Se,mode:"dropdown"}},default:"auto"}]},{name:"name",selector:{text:{}}},{type:"expandable",name:"",title:"History",schema:[{name:"show_history",selector:{boolean:{}},default:!0},{name:"history_minutes",selector:{number:{min:10,max:1440,step:10,mode:"box"}},default:1440}]}],computeLabel:e=>{switch(e.name){case"entity":return"Weather entity";case"speed_entity":return"Wind speed";case"direction_entity":return"Wind direction";case"gust_entity":return"Wind gust";case"temperature_entity":return"Temperature";case"speed_unit":return"Speed unit";case"temperature_unit":return"Temperature unit";case"show_history":return"Show wind rose";case"history_minutes":return"History window (minutes)";default:return}},computeHelper:e=>{if(e.name==="entity")return"Optional. Speed and direction sensors below are used when you set them. The weather entity fills any wind value you leave empty.";if(e.name==="speed_unit")return"Choose how wind speed is shown. Entity unit keeps the unit from Home Assistant."},assertConfig:e=>{let i=!!e.entity,n=!!(e.speed_entity&&e.direction_entity);if(!i&&!n)throw new Error("Pick a weather entity, or both a wind speed sensor and a wind direction sensor.")}}}setConfig(e){let i=!!e.entity,n=!!(e.speed_entity&&e.direction_entity);if(!i&&!n)throw new Error("Pick a weather entity, or both a wind speed sensor and a wind direction sensor.");this._config={show_history:!0,history_minutes:1440,speed_unit:"auto",temperature_unit:"auto",...e},this._historyKey="",this._scheduleHistory(),this.requestUpdate()}connectedCallback(){super.connectedCallback(),this._subscribeStates(),this._scheduleHistory(),this._fitObserver=new ResizeObserver(()=>this._fitCompass()),this._fitObserver.observe(this),this._styleObserver=new MutationObserver(()=>this._fitCompass()),this._styleObserver.observe(this,{attributes:!0,attributeFilter:["style","class"]}),this.parentElement&&(this._fitObserver.observe(this.parentElement),this._styleObserver.observe(this.parentElement,{attributes:!0,attributeFilter:["style","class"]}))}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribeStates?.(),this._unsubscribeStates=void 0,this._statesRequested=!1,this._fitObserver?.disconnect(),this._fitObserver=void 0,this._styleObserver?.disconnect(),this._styleObserver=void 0,this._historyTimer&&window.clearTimeout(this._historyTimer)}getCardSize(){let e=this.getBoundingClientRect().width;return e?Math.max(3,Math.round(e/50)):5}getGridOptions(){return{columns:6,rows:"auto",min_columns:3}}updated(){this._scheduleHistory(),this._fitCompass()}_fitCompass(){let e=this.renderRoot.querySelector(".compass-fit");if(!e)return;let i=this.getBoundingClientRect().width;if(!i||this._fitting)return;this._fitting=!0,e.style.width="",e.style.height="";let n=this.getBoundingClientRect().width||i,r=Math.max(0,n-16);e.style.width=`${r}px`,e.style.height=`${r}px`;let o=this.getBoundingClientRect().height;if(o>40&&o+1<n){let u=Math.max(0,o-16);e.style.width=`${u}px`,e.style.height=`${u}px`}else e.style.width="",e.style.height="";this._fitting=!1}_subscribeStates(){if(this._statesRequested)return;this._statesRequested=!0;let e=new CustomEvent("context-request",{bubbles:!0,composed:!0});e.context="states",e.subscribe=!0,e.callback=(i,n)=>{if(this._unsubscribeStates&&n&&this._unsubscribeStates!==n&&this._unsubscribeStates(),this._unsubscribeStates=n,!i)return;let r=this._watchedStatesChanged(i);this._states=i,r&&this.requestUpdate()},this.dispatchEvent(e)}_watchedIds(){return this._config?[this._config.entity,this._config.speed_entity,this._config.direction_entity,this._config.gust_entity,this._config.temperature_entity].filter(e=>!!e):[]}_watchedStatesChanged(e){return this._states?this._watchedIds().some(i=>{let n=this._states?.[i],r=e[i];return n!==r||n?.state!==r?.state||n?.last_updated!==r?.last_updated}):!0}_currentHass(){if(this._hass)return this._states?this._liveHass&&this._liveHassSource===this._hass&&this._liveStatesSource===this._states?this._liveHass:(this._liveHassSource=this._hass,this._liveStatesSource=this._states,this._liveHass=Ae(this._hass,this._states),this._liveHass):this._hass}_reading(){let e=this._currentHass();return!this._config||!e?null:xt(e,this._config)}_scheduleHistory(){let e=this._currentHass();if(!this._config||!e||this._config.show_history===!1){this._history=[];return}let i=this._reading(),n=i?.directionEntityId;if(!n)return;let r=this._config.history_minutes??1440,o=`${n}:${i?.speedEntityId??""}:${r}`;o!==this._historyKey&&(this._historyKey=o,this._history=[],this._historyTimer&&window.clearTimeout(this._historyTimer),this._historyTimer=window.setTimeout(()=>{this._loadHistory(n,i?.speedEntityId??null,r,i?.speedUnitNative??"")},50))}async _loadHistory(e,i,n,r){let o=this._currentHass();if(!o)return;let u=await Ct(o,e,i,n,r);this._historyKey===`${e}:${i??""}:${n}`&&(this._history=u,this.requestUpdate())}_openMoreInfo(){let e=this._reading()?.primaryEntityId;!e||this.preview||this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}render(){if(!this._config)return f;let e=this._reading(),i=this._config.show_history===!1?null:Ht(this._history),n=e?[e.unit,e.cardinal].filter(Boolean).join(" \xB7 "):"",r=e?.available?`${e.label}: ${e.speedText} ${e.unit} from ${e.cardinal}`:`${this._config.name??"Wind compass"} unavailable`;return Kt`
      <ha-card>
        <button
          class="compass-button"
          type="button"
          aria-label=${r}
          @click=${this._openMoreInfo}
        >
          <div class="compass-fit">
            <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
              <circle class="wc-bezel" cx="200" cy="200" r="192"></circle>
              ${Zt(i,this._gradientId)}
              ${Gt()}
              ${Yt(e?.direction??null)}
              <circle class="wc-glass" cx="200" cy="200" r="96"></circle>
              ${Jt()}
              <text class="wc-speed" x="200" y="216" text-anchor="middle">${e?.speedText??"\u2014"}</text>
              <text class="wc-unit" x="200" y="256" text-anchor="middle">${n}</text>
            </svg>
          </div>
        </button>
      </ha-card>
    `}static{this.styles=Q`
    :host {
      display: block;
      height: 100%;
    }
    ha-card {
      height: 100%;
      min-height: 0;
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color, #090c09));
    }
    .compass-button {
      display: grid;
      place-items: center;
      width: 100%;
      height: 100%;
      min-height: 0;
      margin: 0;
      padding: 8px;
      border: 0;
      background: transparent;
      color: inherit;
      cursor: pointer;
      box-sizing: border-box;
    }
    .compass-button:focus-visible {
      outline: 2px solid #f08a4b;
      outline-offset: -4px;
    }
    .compass-fit {
      width: 100%;
      max-width: 100%;
      aspect-ratio: 1;
      height: auto;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .wc-bezel {
      fill: rgba(255, 255, 255, 0.03);
      stroke: rgba(226, 233, 210, 0.26);
      stroke-width: 2;
    }
    .wc-ticks line {
      stroke: #c9cebf;
      stroke-linecap: round;
    }
    .t-minor {
      stroke-width: 2;
      opacity: 0.3;
    }
    .t-mid {
      stroke-width: 3;
      opacity: 0.55;
    }
    .t-major {
      stroke-width: 5;
      opacity: 0.85;
    }
    .wc-letters text {
      fill: #c9cebf;
      font-size: 34px;
      font-weight: 700;
      letter-spacing: 1px;
      font-family: Outfit, "Avenir Next", "Segoe UI", sans-serif;
    }
    .wc-letters .north {
      fill: #f08a4b;
    }
    .wc-arrow polygon,
    .wc-arrow circle {
      fill: #7cc7e8;
      stroke: #7cc7e8;
      stroke-width: 2;
      stroke-linejoin: round;
    }
    .wc-arrow line {
      stroke: #7cc7e8;
      stroke-width: 5;
      stroke-linecap: round;
    }
    .wc-arrow {
      transition: transform 600ms ease;
    }
    .wc-rose + .wc-ticks + .wc-arrow polygon,
    .wc-rose + .wc-ticks + .wc-arrow circle {
      stroke: #090c09;
      stroke-width: 3;
      paint-order: stroke;
    }
    .wc-petal {
      stroke: rgba(207, 227, 245, 0.35);
      stroke-width: 1.2;
      stroke-linejoin: round;
    }
    .wc-glass {
      fill: rgba(255, 255, 255, 0.06);
      stroke: rgba(255, 255, 255, 0.08);
    }
    .wc-speed {
      fill: #eef0e8;
      font-size: 68px;
      font-weight: 700;
      letter-spacing: -0.02em;
      font-family: Outfit, "Avenir Next", "Segoe UI", sans-serif;
    }
    .wc-unit {
      fill: #8e9787;
      font-size: 26px;
      font-weight: 600;
      letter-spacing: 0.04em;
      font-family: Outfit, "Avenir Next", "Segoe UI", sans-serif;
    }
  `}};customElements.get("wind-compass")||customElements.define("wind-compass",V);window.customCards=window.customCards||[];window.customCards.push({type:"wind-compass",name:"Wind Compass",description:"Shows wind speed and direction on a compass.",preview:!0,documentationURL:"https://github.com/kstatho/wind-compass",getEntitySuggestion:(s,t)=>{let e=Object.keys(s.states),i=t.startsWith("sensor.")&&s.states[t]?.attributes.device_class==="wind_speed"?t:g(s,e,"wind_speed","wind_speed")??g(s,e,"wind_speed","speed"),n=t.startsWith("sensor.")&&s.states[t]?.attributes.device_class==="wind_direction"?t:g(s,e,"wind_direction","wind_direction")??g(s,e,"wind_direction","direction");if(t.startsWith("weather."))return{config:{type:"custom:wind-compass",entity:t,speed_entity:i,direction_entity:n}};let o=s.states[t]?.attributes.device_class;return(o==="wind_speed"||o==="wind_direction")&&i&&n?{config:{type:"custom:wind-compass",speed_entity:i,direction_entity:n}}:null}});console.info("%c WIND-COMPASS %c 1.1.0 ","color: white; background: #1c5cab; font-weight: 700;","color: #1c5cab; background: white; font-weight: 700;");
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
