var j=globalThis,F=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,q=Symbol(),mt=new WeakMap,W=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==q)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(F&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=mt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&mt.set(e,t))}return t}toString(){return this.cssText}},ft=n=>new W(typeof n=="string"?n:n+"",void 0,q),J=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new W(e,n,q)},yt=(n,t)=>{if(F)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=j.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},Z=F?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return ft(e)})(n):n;var{is:Zt,defineProperty:Qt,getOwnPropertyDescriptor:Xt,getOwnPropertyNames:Yt,getOwnPropertySymbols:te,getPrototypeOf:ee}=Object,B=globalThis,_t=B.trustedTypes,ne=_t?_t.emptyScript:"",se=B.reactiveElementPolyfillSupport,R=(n,t)=>n,Q={toAttribute(n,t){switch(t){case Boolean:n=n?ne:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},$t=(n,t)=>!Zt(n,t),gt={attribute:!0,type:String,converter:Q,reflect:!1,useDefault:!1,hasChanged:$t};Symbol.metadata??=Symbol("metadata"),B.litPropertyMetadata??=new WeakMap;var g=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=gt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Qt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:r}=Xt(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let u=i?.call(this);r?.call(this,o),this.requestUpdate(t,u,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??gt}static _$Ei(){if(this.hasOwnProperty(R("elementProperties")))return;let t=ee(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(R("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(R("properties"))){let e=this.properties,s=[...Yt(e),...te(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(Z(i))}else t!==void 0&&e.push(Z(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return yt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:Q).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Q;this._$Em=i;let u=o.fromAttribute(e,r.type);this[i]=u??this._$Ej?.get(i)??u,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(t!==void 0){let o=this.constructor;if(i===!1&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??$t)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:o}=r,u=this[i];o!==!0||this._$AL.has(i)||u===void 0||this.C(i,void 0,r,u)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[R("elementProperties")]=new Map,g[R("finalized")]=new Map,se?.({ReactiveElement:g}),(B.reactiveElementVersions??=[]).push("2.1.2");var it=globalThis,bt=n=>n,z=it.trustedTypes,wt=z?z.createPolicy("lit-html",{createHTML:n=>n}):void 0,Ct="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Tt="?"+$,ie=`<${Tt}>`,A=document,P=()=>A.createComment(""),M=n=>n===null||typeof n!="object"&&typeof n!="function",rt=Array.isArray,re=n=>rt(n)||typeof n?.[Symbol.iterator]=="function",X=`[ 	
\f\r]`,H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,St=/-->/g,At=/>/g,w=RegExp(`>|${X}(?:([^\\s"'>=/]+)(${X}*=${X}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Et=/'/g,vt=/"/g,kt=/^(?:script|style|textarea|title)$/i,ot=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),Nt=ot(1),_=ot(2),Se=ot(3),E=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),xt=new WeakMap,S=A.createTreeWalker(A,129);function Ut(n,t){if(!rt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return wt!==void 0?wt.createHTML(t):t}var oe=(n,t)=>{let e=n.length-1,s=[],i,r=t===2?"<svg>":t===3?"<math>":"",o=H;for(let u=0;u<e;u++){let a=n[u],l,d,c=-1,m=0;for(;m<a.length&&(o.lastIndex=m,d=o.exec(a),d!==null);)m=o.lastIndex,o===H?d[1]==="!--"?o=St:d[1]!==void 0?o=At:d[2]!==void 0?(kt.test(d[2])&&(i=RegExp("</"+d[2],"g")),o=w):d[3]!==void 0&&(o=w):o===w?d[0]===">"?(o=i??H,c=-1):d[1]===void 0?c=-2:(c=o.lastIndex-d[2].length,l=d[1],o=d[3]===void 0?w:d[3]==='"'?vt:Et):o===vt||o===Et?o=w:o===St||o===At?o=H:(o=w,i=void 0);let p=o===w&&n[u+1].startsWith("/>")?" ":"";r+=o===H?a+ie:c>=0?(s.push(l),a.slice(0,c)+Ct+a.slice(c)+$+p):a+$+(c===-2?u:p)}return[Ut(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},O=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0,u=t.length-1,a=this.parts,[l,d]=oe(t,e);if(this.el=n.createElement(l,s),S.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=S.nextNode())!==null&&a.length<u;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(Ct)){let m=d[o++],p=i.getAttribute(c).split($),y=/([.?@])?(.*)/.exec(m);a.push({type:1,index:r,name:y[2],strings:p,ctor:y[1]==="."?tt:y[1]==="?"?et:y[1]==="@"?nt:C}),i.removeAttribute(c)}else c.startsWith($)&&(a.push({type:6,index:r}),i.removeAttribute(c));if(kt.test(i.tagName)){let c=i.textContent.split($),m=c.length-1;if(m>0){i.textContent=z?z.emptyScript:"";for(let p=0;p<m;p++)i.append(c[p],P()),S.nextNode(),a.push({type:2,index:++r});i.append(c[m],P())}}}else if(i.nodeType===8)if(i.data===Tt)a.push({type:2,index:r});else{let c=-1;for(;(c=i.data.indexOf($,c+1))!==-1;)a.push({type:7,index:r}),c+=$.length-1}r++}}static createElement(t,e){let s=A.createElement("template");return s.innerHTML=t,s}};function x(n,t,e=n,s){if(t===E)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,r=M(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=x(n,i._$AS(n,t.values),i,s)),t}var Y=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??A).importNode(e,!0);S.currentNode=i;let r=S.nextNode(),o=0,u=0,a=s[0];for(;a!==void 0;){if(o===a.index){let l;a.type===2?l=new I(r,r.nextSibling,this,t):a.type===1?l=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(l=new st(r,this,t)),this._$AV.push(l),a=s[++u]}o!==a?.index&&(r=S.nextNode(),o++)}return S.currentNode=A,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},I=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=x(this,t,e),M(t)?t===f||t==null||t===""?(this._$AH!==f&&this._$AR(),this._$AH=f):t!==this._$AH&&t!==E&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):re(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==f&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=O.createElement(Ut(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new Y(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=xt.get(t.strings);return e===void 0&&xt.set(t.strings,e=new O(t)),e}k(t){rt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let r of t)i===e.length?e.push(s=new n(this.O(P()),this.O(P()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=bt(t).nextSibling;bt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=f,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=f}_$AI(t,e=this,s,i){let r=this.strings,o=!1;if(r===void 0)t=x(this,t,e,0),o=!M(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else{let u=t,a,l;for(t=r[0],a=0;a<r.length-1;a++)l=x(this,u[s+a],e,a),l===E&&(l=this._$AH[a]),o||=!M(l)||l!==this._$AH[a],l===f?t=f:t!==f&&(t+=(l??"")+r[a+1]),this._$AH[a]=l}o&&!i&&this.j(t)}j(t){t===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},tt=class extends C{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===f?void 0:t}},et=class extends C{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==f)}},nt=class extends C{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=x(this,t,e,0)??f)===E)return;let s=this._$AH,i=t===f&&s!==f||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==f&&(s===f||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},st=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){x(this,t)}};var ae=it.litHtmlPolyfillSupport;ae?.(O,I),(it.litHtmlVersions??=[]).push("3.3.3");var Wt=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let r=e?.renderBefore??null;s._$litPart$=i=new I(t.insertBefore(P(),r),r,void 0,e??{})}return i._$AI(n),i};var at=globalThis,b=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Wt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};b._$litElement$=!0,b.finalized=!0,at.litElementHydrateSupport?.({LitElement:b});var le=at.litElementPolyfillSupport;le?.({LitElement:b});(at.litElementVersions??=[]).push("4.2.2");var Rt=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],Ht={N:0,NNE:22.5,NE:45,ENE:67.5,E:90,ESE:112.5,SE:135,SSE:157.5,S:180,SSW:202.5,SW:225,WSW:247.5,W:270,WNW:292.5,NW:315,NNW:337.5};var ue={"km/h":1,kmh:1,"m/s":3.6,ms:3.6,mph:1.609344,kn:1.852,kt:1.852,knot:1.852,knots:1.852,"ft/s":1.09728};function ce(n){return String(n??"").trim().toLowerCase().replace("kmh","km/h")}function L(n,t){let e=ce(t);if(e==="bft"||e==="beaufort")return pe(n);let s=ue[e];return s?n*s:null}function lt(n,t){switch(t){case"km/h":return n;case"m/s":return n/3.6;case"mph":return n/1.609344;case"kn":return n/1.852;case"ft/s":return n/1.09728;case"Bft":return de(n)}}function de(n){let e=[1,6,12,20,29,39,50,62,75,89,103,118].findIndex(s=>n<s);return e===-1?12:e}function pe(n){let t=[0,3,9,16,24,34,44,56,68,82,96,110,125],e=Math.max(0,Math.min(12,Math.round(n)));return t[e]}function ut(n,t){return t==="Bft"||t==="km/h"||t==="mph"||t==="kn"?String(Math.round(n)):(Math.round(n*10)/10).toFixed(1)}function Pt(n,t,e){let s=String(t??""),i=/f/i.test(s)?(n-32)*5/9:n;return e==="\xB0F"?i*9/5+32:i}var Dt=new Set(["unknown","unavailable","none",""]);function T(n){return n===void 0||Dt.has(n.toLowerCase())}function N(n){return(n%360+360)%360}function V(n){if(typeof n=="number"&&Number.isFinite(n))return N(n);if(typeof n!="string")return null;let t=n.trim();if(!t||Dt.has(t.toLowerCase()))return null;let e=Number(t.replace("\xB0",""));return Number.isFinite(e)?N(e):Ht[t.toUpperCase()]??null}function Mt(n){let t=Math.round(N(n)/22.5)%16;return Rt[t]}function k(n){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n!="string"||T(n))return null;let t=Number(n);return Number.isFinite(t)?t:null}function ct(n,t){let e=n.formatEntityStateToParts?.(t);if(e?.length){let r=e.filter(u=>u.type==="value").map(u=>u.value).join(""),o=e.filter(u=>u.type==="unit").map(u=>u.value).join("");if(r)return{value:r,unit:o}}let s=n.formatEntityState(t),i=String(t.attributes.unit_of_measurement??"");return i&&s.endsWith(i)?{value:s.slice(0,-i.length).trim(),unit:i}:{value:s,unit:i}}function dt(n,t,e){let s=t.attributes[e],i=k(s),r=n.formatEntityAttributeValueToParts?.(t,e);if(r?.length){let u=r.filter(l=>l.type==="value").map(l=>l.value).join(""),a=r.filter(l=>l.type==="unit").map(l=>l.value).join("");if(u)return{value:u,unit:a,numeric:i}}return{value:n.formatEntityAttributeValue?.(t,e)??(i===null?"\u2014":String(i)),unit:"",numeric:i}}function he(n,t){if(!t)return"Wind";let e=n.states[t];return e?n.formatEntityName?.(e)??String(e.attributes.friendly_name??t):t}function me(n){return{available:!1,speed:null,speedText:"\u2014",unit:"",direction:null,cardinal:"\u2014",gust:null,gustText:null,temperature:null,temperatureText:null,temperatureUnit:null,primaryEntityId:null,directionEntityId:null,speedEntityId:null,speedUnitNative:"",label:n}}function Ot(n,t,e,s,i){if(n.speed=t,n.speedUnitNative=e,t===null){n.speedText="\u2014",n.unit=i&&i!=="auto"?i:e;return}if(!i||i==="auto"){n.speedText=s,n.unit=e;return}let r=L(t,e);if(r===null){n.speedText=s,n.unit=e;return}let o=lt(r,i);n.speed=o,n.speedText=ut(o,i),n.unit=i}function It(n,t,e,s,i){if(n.gust=t,t===null){n.gustText=null;return}if(!i||i==="auto"){n.gustText=s;return}let r=L(t,e);if(r===null){n.gustText=s;return}let o=lt(r,i);n.gust=o,n.gustText=`${ut(o,i)} ${i}`}function Lt(n,t,e,s,i){if(n.temperature=t,n.temperatureUnit=e||null,n.temperatureText=s,t===null||!i||i==="auto")return;let r=Pt(t,e,i);n.temperature=r,n.temperatureText=String(Math.round(r)),n.temperatureUnit=i}function jt(n,t){let e=t.entity?.startsWith("weather.")?t.entity:void 0,s=t.speed_entity??(t.entity&&!t.entity.startsWith("weather.")?t.entity:void 0),i=t.direction_entity,r=t.name??he(n,e??s??i),o=me(r);if(e){let a=n.states[e];if(!a||T(a.state))return o;let l=dt(n,a,"wind_speed"),d=l.unit||String(a.attributes.wind_speed_unit??""),c=V(a.attributes.wind_bearing),m=dt(n,a,"wind_gust_speed");o.available=l.numeric!==null||c!==null,Ot(o,l.numeric,d,l.value,t.speed_unit),o.direction=c,o.cardinal=c===null?"\u2014":Mt(c),It(o,m.numeric,m.unit||d,m.numeric===null?null:`${m.value} ${m.unit}`.trim(),t.speed_unit),o.primaryEntityId=e,o.directionEntityId=e,o.speedEntityId=e}else{let a=s?n.states[s]:void 0,l=i?n.states[i]:void 0;if(a&&!T(a.state)){let d=ct(n,a);Ot(o,k(a.state),d.unit,d.value,t.speed_unit),o.available=!0,o.primaryEntityId=s??null,o.speedEntityId=s??null}l&&!T(l.state)&&(o.direction=V(l.state),o.cardinal=o.direction===null?String(l.state):Mt(o.direction),o.available=!0,o.directionEntityId=i??null,o.primaryEntityId??=i??null)}if(t.gust_entity){let a=n.states[t.gust_entity];if(a&&!T(a.state)){let l=ct(n,a);It(o,k(a.state),l.unit,`${l.value} ${l.unit}`.trim(),t.speed_unit)}}let u=t.temperature_entity??(e||void 0);if(u){let a=n.states[u];if(a&&!T(a.state))if(u.startsWith("weather.")){let l=dt(n,a,"temperature");Lt(o,l.numeric,l.unit||String(a.attributes.temperature_unit??""),l.numeric===null?null:l.value,t.temperature_unit)}else{let l=ct(n,a);Lt(o,k(a.state),l.unit,l.value,t.temperature_unit)}}return o}function Ft(n){return n.find(t=>t.startsWith("weather."))}function D(n,t,e,s){let i=t.find(r=>n?.states[r]?.attributes.device_class===e);return i||t.find(r=>r.startsWith("sensor.")&&r.toLowerCase().includes(s))}function K(n){return Date.parse(n.last_changed??n.last_updated??"")||0}function fe(n,t){if(!n.length)return null;let e=n[0],s=Math.abs(e.time-t);for(let i of n){let r=Math.abs(i.time-t);r<s&&(e=i,s=r)}return s<=10*6e4?e.kmh:null}async function Bt(n,t,e,s,i){if(!n.callApi)return[];let r=[...new Set([t,e].filter(Boolean))],o=new Date(Date.now()-s*6e4).toISOString(),u=t.startsWith("weather."),a=`history/period/${encodeURIComponent(o)}?filter_entity_id=${encodeURIComponent(r.join(","))}`+(u?"":"&minimal_response&no_attributes")+"&significant_changes_only=0";try{let l=await n.callApi("GET",a);if(u)return(l?.[0]??[]).map(y=>{let U=V(y.attributes?.wind_bearing),ht=k(y.attributes?.wind_speed),Jt=String(y.attributes?.wind_speed_unit??i);return U===null?null:{time:K(y),direction:U,speedKmh:ht===null?null:L(ht,Jt)}}).filter(y=>y!==null);let d=l?.find(p=>p[0]?.entity_id===t)??l?.[0]??[],m=(e&&l?.find(p=>p[0]?.entity_id===e)||[]).map(p=>{let y=k(p.state),U=y===null?null:L(y,i);return U===null?null:{time:K(p),kmh:U}}).filter(p=>p!==null);return d.map(p=>{let y=V(p.state);return y===null?null:{time:K(p),direction:y,speedKmh:fe(m,K(p))}}).filter(p=>p!==null)}catch{return[]}}function zt(n){let t=Array.from({length:16},()=>({count:0,speed:0})),e=0;for(let i of n){if(i.speedKmh!=null&&i.speedKmh<1)continue;let r=t[Math.round(N(i.direction)/22.5)%16];r.count+=1,r.speed+=i.speedKmh??0,e+=1}if(e<6)return null;let s=Math.max(...t.map(i=>i.count));return t.map(i=>({share:i.count/s,speed:i.count?i.speed/i.count:0}))}var h=200,pt=184;function v(n,t){let e=t*Math.PI/180;return{x:h+n*Math.sin(e),y:h-n*Math.cos(e)}}function Kt(){let n=[];for(let t=0;t<360;t+=5){if([0,90,180,270].some(a=>{let l=Math.abs(t-a);return l>180&&(l=360-l),l<=10}))continue;let s=t%45===0,i=!s&&t%10===0,r=s?24:i?16:10,o=v(pt,t),u=v(pt-r,t);n.push(_`
      <line
        class=${s?"t-major":i?"t-mid":"t-minor"}
        x1=${o.x}
        y1=${o.y}
        x2=${u.x}
        y2=${u.y}
      ></line>
    `)}return _`<g class="wc-ticks">${n}</g>`}function Vt(){return _`<g class="wc-letters">${[["N",0],["E",90],["S",180],["W",270]].map(([t,e])=>{let s=v(pt-12,e);return _`
      <text
        class=${t==="N"?"north":""}
        x=${s.x}
        y=${s.y+12}
        text-anchor="middle"
      >${t}</text>
    `})}</g>`}function Gt(n,t){if(!n)return _``;let e=100,s=160,i=Math.max(12,...n.map(o=>o.speed)),r=n.map((o,u)=>{if(!o.share)return _``;let a=e+(s-e)*Math.max(.12,o.share),l=u*22.5,d=v(e,l-8),c=v(a,l-8),m=v(a,l+8),p=v(e,l+8),y=.35+.65*Math.min(1,o.speed/i);return _`
      <path
        class="wc-petal"
        fill=${`url(#${t})`}
        style=${`opacity:${y.toFixed(2)}`}
        d=${`M${d.x.toFixed(1)} ${d.y.toFixed(1)}L${c.x.toFixed(1)} ${c.y.toFixed(1)}A${a.toFixed(1)} ${a.toFixed(1)} 0 0 1 ${m.x.toFixed(1)} ${m.y.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}A${e} ${e} 0 0 0 ${d.x.toFixed(1)} ${d.y.toFixed(1)}Z`}
      ></path>
    `});return _`
    <defs>
      <radialGradient id=${t} gradientUnits="userSpaceOnUse" cx=${h} cy=${h} r="164">
        <stop offset="0.6" stop-color="#cfe3f5" stop-opacity="0"></stop>
        <stop offset="1" stop-color="#cfe3f5" stop-opacity="0.55"></stop>
      </radialGradient>
    </defs>
    <g class="wc-rose">${r}</g>
  `}function qt(n){if(n===null)return _``;let t=124;return _`
    <g class="wc-arrow" transform=${`rotate(${Math.round(N(n))} ${h} ${h})`}>
      <polygon points="${h-16},${h-t+16} ${h+16},${h-t+16} ${h},${h-t-16}"></polygon>
      <line x1=${h} y1=${h-t+16} x2=${h} y2=${h-t+28}></line>
      <circle cx=${h} cy=${h+t} r="10"></circle>
      <line x1=${h} y1=${h+t-10} x2=${h} y2=${h+t-22}></line>
    </g>
  `}var ye=[{value:"auto",label:"Entity unit"},{value:"km/h",label:"km/h"},{value:"m/s",label:"m/s"},{value:"mph",label:"mph"},{value:"kn",label:"kn"},{value:"ft/s",label:"ft/s"},{value:"Bft",label:"Beaufort"}],_e=[{value:"auto",label:"Entity unit"},{value:"\xB0C",label:"\xB0C"},{value:"\xB0F",label:"\xB0F"}],G=class extends b{constructor(){super(...arguments);this.preview=!1;this._history=[];this._historyKey="";this._gradientId=`wc-rose-${Math.random().toString(36).slice(2,9)}`}static{this.properties={hass:{attribute:!1},preview:{type:Boolean}}}static getStubConfig(e,s,i){let r=[...s,...i],o=Ft(r);if(o)return{entity:o};let u=D(e,r,"wind_speed","wind_speed")??D(e,r,"wind_speed","speed"),a=D(e,r,"wind_direction","wind_direction")??D(e,r,"wind_direction","direction");return u&&a?{speed_entity:u,direction_entity:a}:{entity:o??"weather.home"}}static getConfigForm(){return{schema:[{name:"entity",selector:{entity:{domain:"weather"}}},{type:"grid",name:"",schema:[{name:"speed_entity",selector:{entity:{domain:"sensor",device_class:"wind_speed"}}},{name:"direction_entity",selector:{entity:{domain:"sensor",device_class:"wind_direction"}}}]},{type:"grid",name:"",schema:[{name:"gust_entity",selector:{entity:{domain:"sensor",device_class:"wind_speed"}}},{name:"temperature_entity",selector:{entity:{domain:["sensor","weather"]}}}]},{type:"grid",name:"",schema:[{name:"speed_unit",selector:{select:{options:ye,mode:"dropdown"}},default:"auto"},{name:"temperature_unit",selector:{select:{options:_e,mode:"dropdown"}},default:"auto"}]},{name:"name",selector:{text:{}}},{type:"expandable",name:"",title:"History",schema:[{name:"show_history",selector:{boolean:{}},default:!0},{name:"history_minutes",selector:{number:{min:10,max:1440,step:10,mode:"box"}},default:1440}]}],computeLabel:e=>{switch(e.name){case"entity":return"Weather entity";case"speed_entity":return"Wind speed";case"direction_entity":return"Wind direction";case"gust_entity":return"Wind gust";case"temperature_entity":return"Temperature";case"speed_unit":return"Speed unit";case"temperature_unit":return"Temperature unit";case"show_history":return"Show wind rose";case"history_minutes":return"History window (minutes)";default:return}},computeHelper:e=>{if(e.name==="entity")return"Use a weather entity, or pick separate speed and direction sensors below.";if(e.name==="speed_unit")return"Choose how wind speed is shown. Entity unit keeps the unit from Home Assistant."},assertConfig:e=>{let s=!!e.entity,i=!!(e.speed_entity&&e.direction_entity);if(!s&&!i)throw new Error("Pick a weather entity, or both a wind speed sensor and a wind direction sensor.")}}}setConfig(e){let s=!!e.entity,i=!!(e.speed_entity&&e.direction_entity);if(!s&&!i)throw new Error("Pick a weather entity, or both a wind speed sensor and a wind direction sensor.");this._config={show_history:!0,history_minutes:1440,speed_unit:"auto",temperature_unit:"auto",...e},this._historyKey="",this._scheduleHistory()}connectedCallback(){super.connectedCallback(),this._scheduleHistory()}disconnectedCallback(){super.disconnectedCallback(),this._historyTimer&&window.clearTimeout(this._historyTimer)}getCardSize(){return 8}getGridOptions(){return{columns:6,rows:6,min_columns:3,min_rows:4}}updated(){this._scheduleHistory()}_reading(){return!this._config||!this.hass?null:jt(this.hass,this._config)}_scheduleHistory(){if(!this._config||!this.hass||this._config.show_history===!1){this._history=[];return}let e=this._reading(),s=e?.directionEntityId;if(!s)return;let i=this._config.history_minutes??1440,r=`${s}:${e?.speedEntityId??""}:${i}`;r!==this._historyKey&&(this._historyKey=r,this._history=[],this._historyTimer&&window.clearTimeout(this._historyTimer),this._historyTimer=window.setTimeout(()=>{this._loadHistory(s,e?.speedEntityId??null,i,e?.speedUnitNative??"")},50))}async _loadHistory(e,s,i,r){if(!this.hass)return;let o=await Bt(this.hass,e,s,i,r);this._historyKey===`${e}:${s??""}:${i}`&&(this._history=o,this.requestUpdate())}_openMoreInfo(){let e=this._reading()?.primaryEntityId;!e||this.preview||this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}render(){if(!this._config)return f;let e=this._reading(),s=this._config.show_history===!1?null:zt(this._history),i=e?[e.unit,e.cardinal].filter(Boolean).join(" \xB7 "):"",r=e?.available?`${e.label}: ${e.speedText} ${e.unit} from ${e.cardinal}`:`${this._config.name??"Wind compass"} unavailable`;return Nt`
      <ha-card>
        <button
          class="compass-button"
          type="button"
          aria-label=${r}
          @click=${this._openMoreInfo}
        >
          <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
            <circle class="wc-bezel" cx="200" cy="200" r="192"></circle>
            ${Gt(s,this._gradientId)}
            ${Kt()}
            ${qt(e?.direction??null)}
            <circle class="wc-glass" cx="200" cy="200" r="96"></circle>
            ${Vt()}
            <text class="wc-speed" x="200" y="216" text-anchor="middle">${e?.speedText??"\u2014"}</text>
            <text class="wc-unit" x="200" y="256" text-anchor="middle">${i}</text>
          </svg>
        </button>
      </ha-card>
    `}static{this.styles=J`
    :host {
      display: block;
    }
    ha-card {
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color, #090c09));
    }
    .compass-button {
      display: block;
      width: 100%;
      margin: 0;
      padding: 8px;
      border: 0;
      background: transparent;
      color: inherit;
      cursor: pointer;
    }
    .compass-button:focus-visible {
      outline: 2px solid #f08a4b;
      outline-offset: -4px;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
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
  `}};customElements.get("wind-compass")||customElements.define("wind-compass",G);window.customCards=window.customCards||[];window.customCards.push({type:"wind-compass",name:"Wind Compass",description:"Shows wind speed and direction on a compass.",preview:!0,documentationURL:"https://github.com/kstatho/wind-compass",getEntitySuggestion:(n,t)=>{if(t.startsWith("weather."))return{config:{type:"custom:wind-compass",entity:t}};let s=n.states[t]?.attributes.device_class;if(s==="wind_speed"||s==="wind_direction"){let i=Object.keys(n.states),r=s==="wind_speed"?t:i.find(u=>n.states[u]?.attributes.device_class==="wind_speed"),o=s==="wind_direction"?t:i.find(u=>n.states[u]?.attributes.device_class==="wind_direction");if(r&&o)return{config:{type:"custom:wind-compass",speed_entity:r,direction_entity:o}}}return null}});console.info("%c WIND-COMPASS %c 1.0.0 ","color: white; background: #1c5cab; font-weight: 700;","color: #1c5cab; background: white; font-weight: 700;");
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
