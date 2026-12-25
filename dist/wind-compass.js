var j=globalThis,D=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,q=Symbol(),mt=new WeakMap,R=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==q)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(D&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=mt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&mt.set(e,t))}return t}toString(){return this.cssText}},ft=s=>new R(typeof s=="string"?s:s+"",void 0,q),G=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,i,r)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[r+1],s[0]);return new R(e,s,q)},_t=(s,t)=>{if(D)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),i=j.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,s.appendChild(n)}},J=D?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return ft(e)})(s):s;var{is:Qt,defineProperty:Xt,getOwnPropertyDescriptor:te,getOwnPropertyNames:ee,getOwnPropertySymbols:se,getPrototypeOf:ne}=Object,B=globalThis,yt=B.trustedTypes,ie=yt?yt.emptyScript:"",re=B.reactiveElementPolyfillSupport,U=(s,t)=>s,Z={toAttribute(s,t){switch(t){case Boolean:s=s?ie:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},bt=(s,t)=>!Qt(s,t),gt={attribute:!0,type:String,converter:Z,reflect:!1,useDefault:!1,hasChanged:bt};Symbol.metadata??=Symbol("metadata"),B.litPropertyMetadata??=new WeakMap;var g=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=gt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Xt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){let{get:i,set:r}=te(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let l=i?.call(this);r?.call(this,o),this.requestUpdate(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??gt}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;let t=ne(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){let e=this.properties,n=[...ee(e),...se(e)];for(let i of n)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let i of n)e.unshift(J(i))}else t!==void 0&&e.push(J(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _t(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:Z).toAttribute(e,n.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Z;this._$Em=i;let l=o.fromAttribute(e,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,n,i=!1,r){if(t!==void 0){let o=this.constructor;if(i===!1&&(r=this[t]),n??=o.getPropertyOptions(t),!((n.hasChanged??bt)(r,e)||n.useDefault&&n.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:i,wrapped:r},o){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:o}=r,l=this[i];o!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[U("elementProperties")]=new Map,g[U("finalized")]=new Map,re?.({ReactiveElement:g}),(B.reactiveElementVersions??=[]).push("2.1.2");var nt=globalThis,$t=s=>s,F=nt.trustedTypes,wt=F?F.createPolicy("lit-html",{createHTML:s=>s}):void 0,Ct="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,Ht="?"+b,oe=`<${Ht}>`,v=document,N=()=>v.createComment(""),P=s=>s===null||typeof s!="object"&&typeof s!="function",it=Array.isArray,ae=s=>it(s)||typeof s?.[Symbol.iterator]=="function",Y=`[ 	
\f\r]`,W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,St=/-->/g,vt=/>/g,w=RegExp(`>|${Y}(?:([^\\s"'>=/]+)(${Y}*=${Y}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),At=/'/g,Et=/"/g,kt=/^(?:script|style|textarea|title)$/i,rt=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),Tt=rt(1),y=rt(2),He=rt(3),A=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),xt=new WeakMap,S=v.createTreeWalker(v,129);function Rt(s,t){if(!it(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return wt!==void 0?wt.createHTML(t):t}var ue=(s,t)=>{let e=s.length-1,n=[],i,r=t===2?"<svg>":t===3?"<math>":"",o=W;for(let l=0;l<e;l++){let a=s[l],u,h,c=-1,d=0;for(;d<a.length&&(o.lastIndex=d,h=o.exec(a),h!==null);)d=o.lastIndex,o===W?h[1]==="!--"?o=St:h[1]!==void 0?o=vt:h[2]!==void 0?(kt.test(h[2])&&(i=RegExp("</"+h[2],"g")),o=w):h[3]!==void 0&&(o=w):o===w?h[0]===">"?(o=i??W,c=-1):h[1]===void 0?c=-2:(c=o.lastIndex-h[2].length,u=h[1],o=h[3]===void 0?w:h[3]==='"'?Et:At):o===Et||o===At?o=w:o===St||o===vt?o=W:(o=w,i=void 0);let p=o===w&&s[l+1].startsWith("/>")?" ":"";r+=o===W?a+oe:c>=0?(n.push(u),a.slice(0,c)+Ct+a.slice(c)+b+p):a+b+(c===-2?l:p)}return[Rt(s,r+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},M=class s{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let r=0,o=0,l=t.length-1,a=this.parts,[u,h]=ue(t,e);if(this.el=s.createElement(u,n),S.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=S.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(Ct)){let d=h[o++],p=i.getAttribute(c).split(b),_=/([.?@])?(.*)/.exec(d);a.push({type:1,index:r,name:_[2],strings:p,ctor:_[1]==="."?X:_[1]==="?"?tt:_[1]==="@"?et:C}),i.removeAttribute(c)}else c.startsWith(b)&&(a.push({type:6,index:r}),i.removeAttribute(c));if(kt.test(i.tagName)){let c=i.textContent.split(b),d=c.length-1;if(d>0){i.textContent=F?F.emptyScript:"";for(let p=0;p<d;p++)i.append(c[p],N()),S.nextNode(),a.push({type:2,index:++r});i.append(c[d],N())}}}else if(i.nodeType===8)if(i.data===Ht)a.push({type:2,index:r});else{let c=-1;for(;(c=i.data.indexOf(b,c+1))!==-1;)a.push({type:7,index:r}),c+=b.length-1}r++}}static createElement(t,e){let n=v.createElement("template");return n.innerHTML=t,n}};function x(s,t,e=s,n){if(t===A)return t;let i=n!==void 0?e._$Co?.[n]:e._$Cl,r=P(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(s),i._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=i:e._$Cl=i),i!==void 0&&(t=x(s,i._$AS(s,t.values),i,n)),t}var Q=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,i=(t?.creationScope??v).importNode(e,!0);S.currentNode=i;let r=S.nextNode(),o=0,l=0,a=n[0];for(;a!==void 0;){if(o===a.index){let u;a.type===2?u=new O(r,r.nextSibling,this,t):a.type===1?u=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(u=new st(r,this,t)),this._$AV.push(u),a=n[++l]}o!==a?.index&&(r=S.nextNode(),o++)}return S.currentNode=v,i}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},O=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=x(this,t,e),P(t)?t===f||t==null||t===""?(this._$AH!==f&&this._$AR(),this._$AH=f):t!==this._$AH&&t!==A&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ae(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==f&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(v.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=M.createElement(Rt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new Q(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=xt.get(t.strings);return e===void 0&&xt.set(t.strings,e=new M(t)),e}k(t){it(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let r of t)i===e.length?e.push(n=new s(this.O(N()),this.O(N()),this,this.options)):n=e[i],n._$AI(r),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=$t(t).nextSibling;$t(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,i,r){this.type=1,this._$AH=f,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=f}_$AI(t,e=this,n,i){let r=this.strings,o=!1;if(r===void 0)t=x(this,t,e,0),o=!P(t)||t!==this._$AH&&t!==A,o&&(this._$AH=t);else{let l=t,a,u;for(t=r[0],a=0;a<r.length-1;a++)u=x(this,l[n+a],e,a),u===A&&(u=this._$AH[a]),o||=!P(u)||u!==this._$AH[a],u===f?t=f:t!==f&&(t+=(u??"")+r[a+1]),this._$AH[a]=u}o&&!i&&this.j(t)}j(t){t===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},X=class extends C{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===f?void 0:t}},tt=class extends C{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==f)}},et=class extends C{constructor(t,e,n,i,r){super(t,e,n,i,r),this.type=5}_$AI(t,e=this){if((t=x(this,t,e,0)??f)===A)return;let n=this._$AH,i=t===f&&n!==f||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,r=t!==f&&(n===f||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},st=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){x(this,t)}};var le=nt.litHtmlPolyfillSupport;le?.(M,O),(nt.litHtmlVersions??=[]).push("3.3.3");var Ut=(s,t,e)=>{let n=e?.renderBefore??t,i=n._$litPart$;if(i===void 0){let r=e?.renderBefore??null;n._$litPart$=i=new O(t.insertBefore(N(),r),r,void 0,e??{})}return i._$AI(s),i};var ot=globalThis,$=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ut(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};$._$litElement$=!0,$.finalized=!0,ot.litElementHydrateSupport?.({LitElement:$});var ce=ot.litElementPolyfillSupport;ce?.({LitElement:$});(ot.litElementVersions??=[]).push("4.2.2");var Wt=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],Nt={N:0,NNE:22.5,NE:45,ENE:67.5,E:90,ESE:112.5,SE:135,SSE:157.5,S:180,SSW:202.5,SW:225,WSW:247.5,W:270,WNW:292.5,NW:315,NNW:337.5};var de={"km/h":1,kmh:1,"m/s":3.6,ms:3.6,mph:1.609344,kn:1.852,kt:1.852,knot:1.852,knots:1.852,"ft/s":1.09728};function he(s){return String(s??"").trim().toLowerCase().replace("kmh","km/h")}function I(s,t){let e=he(t);if(e==="bft"||e==="beaufort")return me(s);let n=de[e];return n?s*n:null}function at(s,t){switch(t){case"km/h":return s;case"m/s":return s/3.6;case"mph":return s/1.609344;case"kn":return s/1.852;case"ft/s":return s/1.09728;case"Bft":return pe(s)}}function pe(s){let e=[1,6,12,20,29,39,50,62,75,89,103,118].findIndex(n=>s<n);return e===-1?12:e}function me(s){let t=[0,3,9,16,24,34,44,56,68,82,96,110,125],e=Math.max(0,Math.min(12,Math.round(s)));return t[e]}function ut(s,t){return t==="Bft"||t==="km/h"||t==="mph"||t==="kn"?String(Math.round(s)):(Math.round(s*10)/10).toFixed(1)}function Pt(s,t,e){let n=String(t??""),i=/f/i.test(n)?(s-32)*5/9:s;return e==="\xB0F"?i*9/5+32:i}var Bt=new Set(["unknown","unavailable","none",""]);function H(s){return s===void 0||Bt.has(s.toLowerCase())}function T(s){return(s%360+360)%360}function K(s){if(typeof s=="number"&&Number.isFinite(s))return T(s);if(typeof s!="string")return null;let t=s.trim();if(!t||Bt.has(t.toLowerCase()))return null;let e=Number(t.replace("\xB0",""));return Number.isFinite(e)?T(e):Nt[t.toUpperCase()]??null}function Mt(s){let t=Math.round(T(s)/22.5)%16;return Wt[t]}function k(s){if(typeof s=="number"&&Number.isFinite(s))return s;if(typeof s!="string"||H(s))return null;let t=Number(s);return Number.isFinite(t)?t:null}function lt(s,t){let e=s.formatEntityStateToParts?.(t);if(e?.length){let r=e.filter(l=>l.type==="value").map(l=>l.value).join(""),o=e.filter(l=>l.type==="unit").map(l=>l.value).join("");if(r)return{value:r,unit:o}}let n=s.formatEntityState(t),i=String(t.attributes.unit_of_measurement??"");return i&&n.endsWith(i)?{value:n.slice(0,-i.length).trim(),unit:i}:{value:n,unit:i}}function ct(s,t,e){let n=t.attributes[e],i=k(n),r=s.formatEntityAttributeValueToParts?.(t,e);if(r?.length){let l=r.filter(u=>u.type==="value").map(u=>u.value).join(""),a=r.filter(u=>u.type==="unit").map(u=>u.value).join("");if(l)return{value:l,unit:a,numeric:i}}return{value:s.formatEntityAttributeValue?.(t,e)??(i===null?"\u2014":String(i)),unit:"",numeric:i}}function fe(s,t){if(!t)return"Wind";let e=s.states[t];return e?s.formatEntityName?.(e)??String(e.attributes.friendly_name??t):t}function _e(s){return{available:!1,speed:null,speedText:"\u2014",unit:"",direction:null,cardinal:"\u2014",gust:null,gustText:null,temperature:null,temperatureText:null,temperatureUnit:null,primaryEntityId:null,directionEntityId:null,speedEntityId:null,speedUnitNative:"",label:s}}function Ot(s,t,e,n,i){if(s.speed=t,s.speedUnitNative=e,t===null){s.speedText="\u2014",s.unit=i&&i!=="auto"?i:e;return}if(!i||i==="auto"){s.speedText=n,s.unit=e;return}let r=I(t,e);if(r===null){s.speedText=n,s.unit=e;return}let o=at(r,i);s.speed=o,s.speedText=ut(o,i),s.unit=i}function It(s,t,e,n,i){if(s.gust=t,t===null){s.gustText=null;return}if(!i||i==="auto"){s.gustText=n;return}let r=I(t,e);if(r===null){s.gustText=n;return}let o=at(r,i);s.gust=o,s.gustText=`${ut(o,i)} ${i}`}function Lt(s,t,e,n,i){if(s.temperature=t,s.temperatureUnit=e||null,s.temperatureText=n,t===null||!i||i==="auto")return;let r=Pt(t,e,i);s.temperature=r,s.temperatureText=String(Math.round(r)),s.temperatureUnit=i}function Ft(s,t){let e=t.entity?.startsWith("weather.")?t.entity:void 0,n=t.speed_entity??(t.entity&&!t.entity.startsWith("weather.")?t.entity:void 0),i=t.direction_entity,r=t.name??fe(s,e??n??i),o=_e(r);if(e){let a=s.states[e];if(!a||H(a.state))return o;let u=ct(s,a,"wind_speed"),h=u.unit||String(a.attributes.wind_speed_unit??""),c=K(a.attributes.wind_bearing),d=ct(s,a,"wind_gust_speed");o.available=u.numeric!==null||c!==null,Ot(o,u.numeric,h,u.value,t.speed_unit),o.direction=c,o.cardinal=c===null?"\u2014":Mt(c),It(o,d.numeric,d.unit||h,d.numeric===null?null:`${d.value} ${d.unit}`.trim(),t.speed_unit),o.primaryEntityId=e,o.directionEntityId=e,o.speedEntityId=e}else{let a=n?s.states[n]:void 0,u=i?s.states[i]:void 0;if(a&&!H(a.state)){let h=lt(s,a);Ot(o,k(a.state),h.unit,h.value,t.speed_unit),o.available=!0,o.primaryEntityId=n??null,o.speedEntityId=n??null}u&&!H(u.state)&&(o.direction=K(u.state),o.cardinal=o.direction===null?String(u.state):Mt(o.direction),o.available=!0,o.directionEntityId=i??null,o.primaryEntityId??=i??null)}if(t.gust_entity){let a=s.states[t.gust_entity];if(a&&!H(a.state)){let u=lt(s,a);It(o,k(a.state),u.unit,`${u.value} ${u.unit}`.trim(),t.speed_unit)}}let l=t.temperature_entity??(e||void 0);if(l){let a=s.states[l];if(a&&!H(a.state))if(l.startsWith("weather.")){let u=ct(s,a,"temperature");Lt(o,u.numeric,u.unit||String(a.attributes.temperature_unit??""),u.numeric===null?null:u.value,t.temperature_unit)}else{let u=lt(s,a);Lt(o,k(a.state),u.unit,u.value,t.temperature_unit)}}return o}function zt(s){return s.find(t=>t.startsWith("weather."))}function L(s,t,e,n){let i=t.find(r=>s?.states[r]?.attributes.device_class===e);return i||t.find(r=>r.startsWith("sensor.")&&r.toLowerCase().includes(n))}var ye=5*6e4;function z(s){return typeof s.lu=="number"?s.lu*1e3:typeof s.lc=="number"?s.lc*1e3:Date.parse(s.last_updated??s.last_changed??"")||0}function jt(s){return String(s.s??s.state??"")}function ge(s){return s.a??s.attributes??{}}function Dt(s){if(s.length<2)return s;let t=new Map;for(let e of s)t.set(Math.floor(e.time/ye),e);return[...t.values()]}function be(s,t){if(!s.length)return null;let e=s[0],n=Math.abs(e.time-t);for(let i of s){let r=Math.abs(i.time-t);r<n&&(e=i,n=r)}return n<=10*6e4?e.kmh:null}async function $e(s,t,e,n){if(s.callWS){let l=await s.callWS({type:"history/history_during_period",start_time:e,entity_ids:t,minimal_response:!n,no_attributes:!n,significant_changes_only:!1});return l?.result?l.result:l??{}}if(!s.callApi)return{};let i=`history/period/${encodeURIComponent(e)}?filter_entity_id=${encodeURIComponent(t.join(","))}`+(n?"":"&minimal_response&no_attributes")+"&significant_changes_only=0",r=await s.callApi("GET",i),o={};for(let l of r??[]){let a=l[0]?.entity_id;a&&(o[a]=l)}return!o[t[0]]&&r?.[0]&&(o[t[0]]=r[0]),t[1]&&!o[t[1]]&&r?.[1]&&(o[t[1]]=r[1]),o}async function Kt(s,t,e,n,i){let r=[...new Set([t,e].filter(Boolean))],o=new Date(Date.now()-n*6e4).toISOString(),l=t.startsWith("weather.");try{let a=await $e(s,r,o,l);if(l){let d=a[t]??Object.values(a)[0]??[];return Dt(d.map(p=>{let _=ge(p),ht=K(_.wind_bearing),pt=k(_.wind_speed),Yt=String(_.wind_speed_unit??i);return ht===null?null:{time:z(p),direction:ht,speedKmh:pt===null?null:I(pt,Yt)}}).filter(p=>p!==null))}let u=a[t]??[],c=(e&&a[e]||[]).map(d=>{let p=k(jt(d)),_=p===null?null:I(p,i);return _===null?null:{time:z(d),kmh:_}}).filter(d=>d!==null);return Dt(u.map(d=>{let p=K(jt(d));return p===null?null:{time:z(d),direction:p,speedKmh:be(c,z(d))}}).filter(d=>d!==null))}catch{return[]}}function Vt(s){let t=Array.from({length:16},()=>({count:0,speed:0})),e=0;for(let i of s){if(i.speedKmh!=null&&i.speedKmh<1)continue;let r=t[Math.round(T(i.direction)/22.5)%16];r.count+=1,r.speed+=i.speedKmh??0,e+=1}if(e<6)return null;let n=Math.max(...t.map(i=>i.count));return t.map(i=>({share:i.count/n,speed:i.count?i.speed/i.count:0}))}var m=200,dt=184;function E(s,t){let e=t*Math.PI/180;return{x:m+s*Math.sin(e),y:m-s*Math.cos(e)}}function qt(){let s=[];for(let t=0;t<360;t+=5){if([0,90,180,270].some(a=>{let u=Math.abs(t-a);return u>180&&(u=360-u),u<=10}))continue;let n=t%45===0,i=!n&&t%10===0,r=n?24:i?16:10,o=E(dt,t),l=E(dt-r,t);s.push(y`
      <line
        class=${n?"t-major":i?"t-mid":"t-minor"}
        x1=${o.x}
        y1=${o.y}
        x2=${l.x}
        y2=${l.y}
      ></line>
    `)}return y`<g class="wc-ticks">${s}</g>`}function Gt(){return y`<g class="wc-letters">${[["N",0],["E",90],["S",180],["W",270]].map(([t,e])=>{let n=E(dt-12,e);return y`
      <text
        class=${t==="N"?"north":""}
        x=${n.x}
        y=${n.y+12}
        text-anchor="middle"
      >${t}</text>
    `})}</g>`}function Jt(s,t){if(!s)return y``;let e=100,n=160,i=Math.max(12,...s.map(o=>o.speed)),r=s.map((o,l)=>{if(!o.share)return y``;let a=e+(n-e)*Math.max(.12,o.share),u=l*22.5,h=E(e,u-8),c=E(a,u-8),d=E(a,u+8),p=E(e,u+8),_=.35+.65*Math.min(1,o.speed/i);return y`
      <path
        class="wc-petal"
        fill=${`url(#${t})`}
        style=${`opacity:${_.toFixed(2)}`}
        d=${`M${h.x.toFixed(1)} ${h.y.toFixed(1)}L${c.x.toFixed(1)} ${c.y.toFixed(1)}A${a.toFixed(1)} ${a.toFixed(1)} 0 0 1 ${d.x.toFixed(1)} ${d.y.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}A${e} ${e} 0 0 0 ${h.x.toFixed(1)} ${h.y.toFixed(1)}Z`}
      ></path>
    `});return y`
    <defs>
      <radialGradient id=${t} gradientUnits="userSpaceOnUse" cx=${m} cy=${m} r="164">
        <stop offset="0.6" stop-color="#cfe3f5" stop-opacity="0"></stop>
        <stop offset="1" stop-color="#cfe3f5" stop-opacity="0.55"></stop>
      </radialGradient>
    </defs>
    <g class="wc-rose">${r}</g>
  `}function Zt(s){if(s===null)return y``;let t=124;return y`
    <g class="wc-arrow" transform=${`rotate(${Math.round(T(s))} ${m} ${m})`}>
      <polygon points="${m-16},${m-t+16} ${m+16},${m-t+16} ${m},${m-t-16}"></polygon>
      <line x1=${m} y1=${m-t+16} x2=${m} y2=${m-t+28}></line>
      <circle cx=${m} cy=${m+t} r="10"></circle>
      <line x1=${m} y1=${m+t-10} x2=${m} y2=${m+t-22}></line>
    </g>
  `}var we=[{value:"auto",label:"Entity unit"},{value:"km/h",label:"km/h"},{value:"m/s",label:"m/s"},{value:"mph",label:"mph"},{value:"kn",label:"kn"},{value:"ft/s",label:"ft/s"},{value:"Bft",label:"Beaufort"}],Se=[{value:"auto",label:"Entity unit"},{value:"\xB0C",label:"\xB0C"},{value:"\xB0F",label:"\xB0F"}];function ve(s,t){return Object.defineProperties({},{...Object.getOwnPropertyDescriptors(s),states:{value:t,enumerable:!0,writable:!0,configurable:!0}})}var V=class extends ${constructor(){super();this._statesRequested=!1;this._history=[];this._historyKey="";this._gradientId=`wc-rose-${Math.random().toString(36).slice(2,9)}`;this.preview=!1}static{this.properties={preview:{type:Boolean}}}get hass(){return this._hass}set hass(e){this._hass=e,this.requestUpdate()}static getStubConfig(e,n,i){let r=[...n,...i],o=zt(r);if(o)return{entity:o};let l=L(e,r,"wind_speed","wind_speed")??L(e,r,"wind_speed","speed"),a=L(e,r,"wind_direction","wind_direction")??L(e,r,"wind_direction","direction");return l&&a?{speed_entity:l,direction_entity:a}:{entity:o??"weather.home"}}static getConfigForm(){return{schema:[{name:"entity",selector:{entity:{domain:"weather"}}},{type:"grid",name:"",schema:[{name:"speed_entity",selector:{entity:{domain:"sensor",device_class:"wind_speed"}}},{name:"direction_entity",selector:{entity:{domain:"sensor",device_class:"wind_direction"}}}]},{type:"grid",name:"",schema:[{name:"gust_entity",selector:{entity:{domain:"sensor",device_class:"wind_speed"}}},{name:"temperature_entity",selector:{entity:{domain:["sensor","weather"]}}}]},{type:"grid",name:"",schema:[{name:"speed_unit",selector:{select:{options:we,mode:"dropdown"}},default:"auto"},{name:"temperature_unit",selector:{select:{options:Se,mode:"dropdown"}},default:"auto"}]},{name:"name",selector:{text:{}}},{type:"expandable",name:"",title:"History",schema:[{name:"show_history",selector:{boolean:{}},default:!0},{name:"history_minutes",selector:{number:{min:10,max:1440,step:10,mode:"box"}},default:1440}]}],computeLabel:e=>{switch(e.name){case"entity":return"Weather entity";case"speed_entity":return"Wind speed";case"direction_entity":return"Wind direction";case"gust_entity":return"Wind gust";case"temperature_entity":return"Temperature";case"speed_unit":return"Speed unit";case"temperature_unit":return"Temperature unit";case"show_history":return"Show wind rose";case"history_minutes":return"History window (minutes)";default:return}},computeHelper:e=>{if(e.name==="entity")return"Use a weather entity, or pick separate speed and direction sensors below.";if(e.name==="speed_unit")return"Choose how wind speed is shown. Entity unit keeps the unit from Home Assistant."},assertConfig:e=>{let n=!!e.entity,i=!!(e.speed_entity&&e.direction_entity);if(!n&&!i)throw new Error("Pick a weather entity, or both a wind speed sensor and a wind direction sensor.")}}}setConfig(e){let n=!!e.entity,i=!!(e.speed_entity&&e.direction_entity);if(!n&&!i)throw new Error("Pick a weather entity, or both a wind speed sensor and a wind direction sensor.");this._config={show_history:!0,history_minutes:1440,speed_unit:"auto",temperature_unit:"auto",...e},this._historyKey="",this._scheduleHistory(),this.requestUpdate()}connectedCallback(){super.connectedCallback(),this._subscribeStates(),this._scheduleHistory()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribeStates?.(),this._unsubscribeStates=void 0,this._statesRequested=!1,this._historyTimer&&window.clearTimeout(this._historyTimer)}getCardSize(){return 8}getGridOptions(){return{columns:6,rows:6,min_columns:3,min_rows:4}}updated(){this._scheduleHistory()}_subscribeStates(){if(this._statesRequested)return;this._statesRequested=!0;let e=new CustomEvent("context-request",{bubbles:!0,composed:!0});e.context="states",e.subscribe=!0,e.callback=(n,i)=>{if(this._unsubscribeStates&&i&&this._unsubscribeStates!==i&&this._unsubscribeStates(),this._unsubscribeStates=i,!n)return;let r=this._watchedStatesChanged(n);this._states=n,r&&this.requestUpdate()},this.dispatchEvent(e)}_watchedIds(){return this._config?[this._config.entity,this._config.speed_entity,this._config.direction_entity,this._config.gust_entity,this._config.temperature_entity].filter(e=>!!e):[]}_watchedStatesChanged(e){return this._states?this._watchedIds().some(n=>{let i=this._states?.[n],r=e[n];return i!==r||i?.state!==r?.state||i?.last_updated!==r?.last_updated}):!0}_currentHass(){if(this._hass)return this._states?this._liveHass&&this._liveHassSource===this._hass&&this._liveStatesSource===this._states?this._liveHass:(this._liveHassSource=this._hass,this._liveStatesSource=this._states,this._liveHass=ve(this._hass,this._states),this._liveHass):this._hass}_reading(){let e=this._currentHass();return!this._config||!e?null:Ft(e,this._config)}_scheduleHistory(){let e=this._currentHass();if(!this._config||!e||this._config.show_history===!1){this._history=[];return}let n=this._reading(),i=n?.directionEntityId;if(!i)return;let r=this._config.history_minutes??1440,o=`${i}:${n?.speedEntityId??""}:${r}`;o!==this._historyKey&&(this._historyKey=o,this._history=[],this._historyTimer&&window.clearTimeout(this._historyTimer),this._historyTimer=window.setTimeout(()=>{this._loadHistory(i,n?.speedEntityId??null,r,n?.speedUnitNative??"")},50))}async _loadHistory(e,n,i,r){let o=this._currentHass();if(!o)return;let l=await Kt(o,e,n,i,r);this._historyKey===`${e}:${n??""}:${i}`&&(this._history=l,this.requestUpdate())}_openMoreInfo(){let e=this._reading()?.primaryEntityId;!e||this.preview||this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}render(){if(!this._config)return f;let e=this._reading(),n=this._config.show_history===!1?null:Vt(this._history),i=e?[e.unit,e.cardinal].filter(Boolean).join(" \xB7 "):"",r=e?.available?`${e.label}: ${e.speedText} ${e.unit} from ${e.cardinal}`:`${this._config.name??"Wind compass"} unavailable`;return Tt`
      <ha-card>
        <button
          class="compass-button"
          type="button"
          aria-label=${r}
          @click=${this._openMoreInfo}
        >
          <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
            <circle class="wc-bezel" cx="200" cy="200" r="192"></circle>
            ${Jt(n,this._gradientId)}
            ${qt()}
            ${Zt(e?.direction??null)}
            <circle class="wc-glass" cx="200" cy="200" r="96"></circle>
            ${Gt()}
            <text class="wc-speed" x="200" y="216" text-anchor="middle">${e?.speedText??"\u2014"}</text>
            <text class="wc-unit" x="200" y="256" text-anchor="middle">${i}</text>
          </svg>
        </button>
      </ha-card>
    `}static{this.styles=G`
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
  `}};customElements.get("wind-compass")||customElements.define("wind-compass",V);window.customCards=window.customCards||[];window.customCards.push({type:"wind-compass",name:"Wind Compass",description:"Shows wind speed and direction on a compass.",preview:!0,documentationURL:"https://github.com/kstatho/wind-compass",getEntitySuggestion:(s,t)=>{if(t.startsWith("weather."))return{config:{type:"custom:wind-compass",entity:t}};let n=s.states[t]?.attributes.device_class;if(n==="wind_speed"||n==="wind_direction"){let i=Object.keys(s.states),r=n==="wind_speed"?t:i.find(l=>s.states[l]?.attributes.device_class==="wind_speed"),o=n==="wind_direction"?t:i.find(l=>s.states[l]?.attributes.device_class==="wind_direction");if(r&&o)return{config:{type:"custom:wind-compass",speed_entity:r,direction_entity:o}}}return null}});console.info("%c WIND-COMPASS %c 1.0.0 ","color: white; background: #1c5cab; font-weight: 700;","color: #1c5cab; background: white; font-weight: 700;");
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
