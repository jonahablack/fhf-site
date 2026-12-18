"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Wt=globalThis,me=Wt.ShadowRoot&&(Wt.ShadyCSS===void 0||Wt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,be=Symbol(),Oe=new WeakMap;let Ge=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==be)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(me&&t===void 0){const o=e!==void 0&&e.length===1;o&&(t=Oe.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Oe.set(e,t))}return t}toString(){return this.cssText}};const w=n=>new Ge(typeof n=="string"?n:n+"",void 0,be),O=(n,...t)=>{const e=n.length===1?n[0]:t.reduce((o,i,r)=>o+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new Ge(e,n,be)},mi=(n,t)=>{if(me)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const o=document.createElement("style"),i=Wt.litNonce;i!==void 0&&o.setAttribute("nonce",i),o.textContent=e.cssText,n.appendChild(o)}},Te=me?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(const o of t.cssRules)e+=o.cssText;return w(e)})(n):n;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:bi,defineProperty:wi,getOwnPropertyDescriptor:fi,getOwnPropertyNames:yi,getOwnPropertySymbols:xi,getPrototypeOf:ki}=Object,R=globalThis,Le=R.trustedTypes,$i=Le?Le.emptyScript:"",se=R.reactiveElementPolyfillSupport,Pt=(n,t)=>n,Jt={toAttribute(n,t){switch(t){case Boolean:n=n?$i:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},we=(n,t)=>!bi(n,t),Me={attribute:!0,type:String,converter:Jt,reflect:!1,useDefault:!1,hasChanged:we};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),R.litPropertyMetadata??(R.litPropertyMetadata=new WeakMap);let pt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Me){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(t,o,e);i!==void 0&&wi(this.prototype,t,i)}}static getPropertyDescriptor(t,e,o){const{get:i,set:r}=fi(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){const c=i==null?void 0:i.call(this);r==null||r.call(this,s),this.requestUpdate(t,c,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Me}static _$Ei(){if(this.hasOwnProperty(Pt("elementProperties")))return;const t=ki(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Pt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Pt("properties"))){const e=this.properties,o=[...yi(e),...xi(e)];for(const i of o)this.createProperty(i,e[i])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[o,i]of e)this.elementProperties.set(o,i)}this._$Eh=new Map;for(const[e,o]of this.elementProperties){const i=this._$Eu(e,o);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const i of o)e.unshift(Te(i))}else t!==void 0&&e.push(Te(t));return e}static _$Eu(t,e){const o=e.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(e=>e(this))}addController(t){var e;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((e=t.hostConnected)==null||e.call(t))}removeController(t){var e;(e=this._$EO)==null||e.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return mi(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(e=>{var o;return(o=e.hostConnected)==null?void 0:o.call(e)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(e=>{var o;return(o=e.hostDisconnected)==null?void 0:o.call(e)})}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){var r;const o=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,o);if(i!==void 0&&o.reflect===!0){const s=(((r=o.converter)==null?void 0:r.toAttribute)!==void 0?o.converter:Jt).toAttribute(e,o.type);this._$Em=t,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(t,e){var r,s;const o=this.constructor,i=o._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const c=o.getPropertyOptions(i),d=typeof c.converter=="function"?{fromAttribute:c.converter}:((r=c.converter)==null?void 0:r.fromAttribute)!==void 0?c.converter:Jt;this._$Em=i;const h=d.fromAttribute(e,c.type);this[i]=h??((s=this._$Ej)==null?void 0:s.get(i))??h,this._$Em=null}}requestUpdate(t,e,o){var i;if(t!==void 0){const r=this.constructor,s=this[t];if(o??(o=r.getPropertyOptions(t)),!((o.hasChanged??we)(s,e)||o.useDefault&&o.reflect&&s===((i=this._$Ej)==null?void 0:i.get(t))&&!this.hasAttribute(r._$Eu(t,o))))return;this.C(t,e,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:i,wrapped:r},s){o&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,s??e??this[t]),r!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var o;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,s]of i){const{wrapped:c}=s,d=this[r];c!==!0||this._$AL.has(r)||d===void 0||this.C(r,void 0,s,d)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),(o=this._$EO)==null||o.forEach(i=>{var r;return(r=i.hostUpdate)==null?void 0:r.call(i)}),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){var e;(e=this._$EO)==null||e.forEach(o=>{var i;return(i=o.hostUpdated)==null?void 0:i.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};pt.elementStyles=[],pt.shadowRootOptions={mode:"open"},pt[Pt("elementProperties")]=new Map,pt[Pt("finalized")]=new Map,se==null||se({ReactiveElement:pt}),(R.reactiveElementVersions??(R.reactiveElementVersions=[])).push("2.1.1");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ot=globalThis,Yt=Ot.trustedTypes,je=Yt?Yt.createPolicy("lit-html",{createHTML:n=>n}):void 0,Je="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,Ye="?"+N,_i=`<${Ye}>`,Z=document,Tt=()=>Z.createComment(""),Lt=n=>n===null||typeof n!="object"&&typeof n!="function",fe=Array.isArray,Si=n=>fe(n)||typeof(n==null?void 0:n[Symbol.iterator])=="function",le=`[ 	
\f\r]`,Ct=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ie=/-->/g,Ne=/>/g,J=RegExp(`>|${le}(?:([^\\s"'>=/]+)(${le}*=${le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Re=/'/g,Ue=/"/g,Ke=/^(?:script|style|textarea|title)$/i,Ei=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),a=Ei(1),U=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Be=new WeakMap,Y=Z.createTreeWalker(Z,129);function Ze(n,t){if(!fe(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return je!==void 0?je.createHTML(t):t}const Ai=(n,t)=>{const e=n.length-1,o=[];let i,r=t===2?"<svg>":t===3?"<math>":"",s=Ct;for(let c=0;c<e;c++){const d=n[c];let h,g,u=-1,x=0;for(;x<d.length&&(s.lastIndex=x,g=s.exec(d),g!==null);)x=s.lastIndex,s===Ct?g[1]==="!--"?s=Ie:g[1]!==void 0?s=Ne:g[2]!==void 0?(Ke.test(g[2])&&(i=RegExp("</"+g[2],"g")),s=J):g[3]!==void 0&&(s=J):s===J?g[0]===">"?(s=i??Ct,u=-1):g[1]===void 0?u=-2:(u=s.lastIndex-g[2].length,h=g[1],s=g[3]===void 0?J:g[3]==='"'?Ue:Re):s===Ue||s===Re?s=J:s===Ie||s===Ne?s=Ct:(s=J,i=void 0);const m=s===J&&n[c+1].startsWith("/>")?" ":"";r+=s===Ct?d+_i:u>=0?(o.push(h),d.slice(0,u)+Je+d.slice(u)+N+m):d+N+(u===-2?c:m)}return[Ze(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]};let de=class Qe{constructor({strings:t,_$litType$:e},o){let i;this.parts=[];let r=0,s=0;const c=t.length-1,d=this.parts,[h,g]=Ai(t,e);if(this.el=Qe.createElement(h,o),Y.currentNode=this.el.content,e===2||e===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=Y.nextNode())!==null&&d.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(const u of i.getAttributeNames())if(u.endsWith(Je)){const x=g[s++],m=i.getAttribute(u).split(N),f=/([.?@])?(.*)/.exec(x);d.push({type:1,index:r,name:f[2],strings:m,ctor:f[1]==="."?zi:f[1]==="?"?Pi:f[1]==="@"?Oi:te}),i.removeAttribute(u)}else u.startsWith(N)&&(d.push({type:6,index:r}),i.removeAttribute(u));if(Ke.test(i.tagName)){const u=i.textContent.split(N),x=u.length-1;if(x>0){i.textContent=Yt?Yt.emptyScript:"";for(let m=0;m<x;m++)i.append(u[m],Tt()),Y.nextNode(),d.push({type:2,index:++r});i.append(u[x],Tt())}}}else if(i.nodeType===8)if(i.data===Ye)d.push({type:2,index:r});else{let u=-1;for(;(u=i.data.indexOf(N,u+1))!==-1;)d.push({type:7,index:r}),u+=N.length-1}r++}}static createElement(t,e){const o=Z.createElement("template");return o.innerHTML=t,o}};function ut(n,t,e=n,o){var s,c;if(t===U)return t;let i=o!==void 0?(s=e._$Co)==null?void 0:s[o]:e._$Cl;const r=Lt(t)?void 0:t._$litDirective$;return(i==null?void 0:i.constructor)!==r&&((c=i==null?void 0:i._$AO)==null||c.call(i,!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,e,o)),o!==void 0?(e._$Co??(e._$Co=[]))[o]=i:e._$Cl=i),i!==void 0&&(t=ut(n,i._$AS(n,t.values),i,o)),t}let Ci=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:o}=this._$AD,i=((t==null?void 0:t.creationScope)??Z).importNode(e,!0);Y.currentNode=i;let r=Y.nextNode(),s=0,c=0,d=o[0];for(;d!==void 0;){if(s===d.index){let h;d.type===2?h=new ye(r,r.nextSibling,this,t):d.type===1?h=new d.ctor(r,d.name,d.strings,this,t):d.type===6&&(h=new Ti(r,this,t)),this._$AV.push(h),d=o[++c]}s!==(d==null?void 0:d.index)&&(r=Y.nextNode(),s++)}return Y.currentNode=Z,i}p(t){let e=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}},ye=class Xe{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,e,o,i){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=i,this._$Cv=(i==null?void 0:i.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ut(this,t,e),Lt(t)?t===b||t==null||t===""?(this._$AH!==b&&this._$AR(),this._$AH=b):t!==this._$AH&&t!==U&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Si(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==b&&Lt(this._$AH)?this._$AA.nextSibling.data=t:this.T(Z.createTextNode(t)),this._$AH=t}$(t){var r;const{values:e,_$litType$:o}=t,i=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=de.createElement(Ze(o.h,o.h[0]),this.options)),o);if(((r=this._$AH)==null?void 0:r._$AD)===i)this._$AH.p(e);else{const s=new Ci(i,this),c=s.u(this.options);s.p(e),this.T(c),this._$AH=s}}_$AC(t){let e=Be.get(t.strings);return e===void 0&&Be.set(t.strings,e=new de(t)),e}k(t){fe(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let o,i=0;for(const r of t)i===e.length?e.push(o=new Xe(this.O(Tt()),this.O(Tt()),this,this.options)):o=e[i],o._$AI(r),i++;i<e.length&&(this._$AR(o&&o._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,e);t!==this._$AB;){const i=t.nextSibling;t.remove(),t=i}}setConnected(t){var e;this._$AM===void 0&&(this._$Cv=t,(e=this._$AP)==null||e.call(this,t))}},te=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,i,r){this.type=1,this._$AH=b,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=b}_$AI(t,e=this,o,i){const r=this.strings;let s=!1;if(r===void 0)t=ut(this,t,e,0),s=!Lt(t)||t!==this._$AH&&t!==U,s&&(this._$AH=t);else{const c=t;let d,h;for(t=r[0],d=0;d<r.length-1;d++)h=ut(this,c[o+d],e,d),h===U&&(h=this._$AH[d]),s||(s=!Lt(h)||h!==this._$AH[d]),h===b?t=b:t!==b&&(t+=(h??"")+r[d+1]),this._$AH[d]=h}s&&!i&&this.j(t)}j(t){t===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},zi=class extends te{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===b?void 0:t}},Pi=class extends te{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==b)}},Oi=class extends te{constructor(t,e,o,i,r){super(t,e,o,i,r),this.type=5}_$AI(t,e=this){if((t=ut(this,t,e,0)??b)===U)return;const o=this._$AH,i=t===b&&o!==b||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==b&&(o===b||i);i&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e;typeof this._$AH=="function"?this._$AH.call(((e=this.options)==null?void 0:e.host)??this.element,t):this._$AH.handleEvent(t)}},Ti=class{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){ut(this,t)}};const ae=Ot.litHtmlPolyfillSupport;ae==null||ae(de,ye),(Ot.litHtmlVersions??(Ot.litHtmlVersions=[])).push("3.3.1");const Li=(n,t,e)=>{const o=(e==null?void 0:e.renderBefore)??t;let i=o._$litPart$;if(i===void 0){const r=(e==null?void 0:e.renderBefore)??null;o._$litPart$=i=new ye(t.insertBefore(Tt(),r),r,void 0,e??{})}return i._$AI(n),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const K=globalThis;let p=class extends pt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;const t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Li(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return U}};var We;p._$litElement$=!0,p.finalized=!0,(We=K.litElementHydrateSupport)==null||We.call(K,{LitElement:p});const ce=K.litElementPolyfillSupport;ce==null||ce({LitElement:p});(K.litElementVersions??(K.litElementVersions=[])).push("4.2.1");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const v=n=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(n,t)}):customElements.define(n,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Mi={attribute:!0,type:String,converter:Jt,reflect:!1,hasChanged:we},ji=(n=Mi,t,e)=>{const{kind:o,metadata:i}=e;let r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),o==="setter"&&((n=Object.create(n)).wrapped=!0),r.set(e.name,n),o==="accessor"){const{name:s}=e;return{set(c){const d=t.get.call(this);t.set.call(this,c),this.requestUpdate(s,d,n)},init(c){return c!==void 0&&this.C(s,void 0,n,c),c}}}if(o==="setter"){const{name:s}=e;return function(c){const d=this[s];t.call(this,c),this.requestUpdate(s,d,n)}}throw Error("Unsupported decorator location: "+o)};function l(n){return(t,e)=>typeof e=="object"?ji(n,t,e):((o,i,r)=>{const s=i.hasOwnProperty(r);return i.constructor.createProperty(r,o),s?Object.getOwnPropertyDescriptor(i,r):void 0})(n,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function T(n){return l({...n,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const xe=(n,t,e)=>(e.configurable=!0,e.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(n,t,e),e);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ot(n,t){return(e,o,i)=>{const r=s=>{var c;return((c=s.renderRoot)==null?void 0:c.querySelector(n))??null};return xe(e,o,{get(){return r(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Ii;function ti(n){return(t,e)=>xe(t,e,{get(){return(this.renderRoot??Ii??(Ii=document.createDocumentFragment())).querySelectorAll(n)}})}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ke(n){return(t,e)=>{const{slot:o,selector:i}=n??{},r="slot"+(o?`[name=${o}]`:":not([name])");return xe(t,e,{get(){var d;const s=(d=this.renderRoot)==null?void 0:d.querySelector(r),c=(s==null?void 0:s.assignedElements(n))??[];return i===void 0?c:c.filter(h=>h.matches(i))}})}}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ei=n=>n??b,Ni='.page{margin:0 var(--ilw-margin--side, max(1.875rem, calc(50cqw - 37.5rem) )) 0}.full,.auto{left:50%;margin-left:-50vw;margin-right:-50vw;padding-left:0;padding-right:0;position:relative;right:50%;width:100vw}.thick{--ilw-accordion-panel--border-left: 6px solid var(--ilw-accordion--accent)}.auto{--ilw-accordion-panel--margin: 0 var(--ilw-margin--side, max(1.875rem, calc(50cqw - 37.5rem) )) 0;--ilw-accordion-panel--padding: 5px var(--ilw-margin--side, max(1.875rem, calc(50cqw - 37.5rem) )) 20px}ul.buttons{column-gap:10px;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:left;list-style:none;margin:10px 0;padding:0}ul.buttons[compact]{justify-content:right}ul.buttons[hidden]{display:none}ul.buttons li button{background-color:var(--ilw-color--white--control);border:2px solid var(--ilw-color--white--control-text);border-radius:.25em;color:var(--ilw-color--white--control-text);cursor:pointer;display:inline-block;font:700 1.188rem / 1.25rem var(--il-font-sans);letter-spacing:.01em;margin:6px 0;padding:12px 20px;text-align:center;text-decoration:none;transition:background-color .3s}.orange ul.buttons li button,.altgeld ul.buttons li button{background-color:var(--ilw-color--orange--control-text);border:2px solid var(--ilw-color--orange--control);color:var(--ilw-color--orange--control)}ul.buttons li button:hover{background-color:var(--ilw-color--white--control-text);border-color:var(--ilw-color--white--control-text);color:var(--ilw-color--white--control)}.orange ul.buttons li button:hover,.altgeld ul.buttons li button:hover{background-color:var(--ilw-color--orange--control);border:2px solid var(--ilw-color--orange--control-text);color:var(--ilw-color--orange--control-text)}ul.buttons li button:focus{background-color:var(--ilw-color--focus--background);border-color:var(--ilw-color--focus--text);color:var(--ilw-color--focus--text);outline:var(--ilw-color--focus--outline)}ul.buttons[compact] li button{background:none;border:none;margin:0;padding:0;cursor:pointer;font-family:inherit;font-size:inherit;font-weight:400;text-decoration:underline;color:var(--ilw-color--link)}ul.buttons[compact] li button:hover{background:#fff;color:var(--ilw-color--link-hover)}ul.buttons[compact] li:after{content:" | ";margin-left:.5rem}ul.buttons[compact] li:last-child:after{content:none}';var Ri=Object.defineProperty,Ui=Object.getOwnPropertyDescriptor,kt=(n,t,e,o)=>{for(var i=o>1?void 0:o?Ui(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Ri(t,e,i),i};let Q=class extends p{constructor(){super(),this.accent="blue",this.width="",this.limit=!1,this.buttons=!1,this.compact=!1,this.width="",this.limit=!1,this.buttons=!1,this.addEventListener("collapse",t=>this.collapsePanel(t.target)),this.addEventListener("expand",t=>this.expandPanelListener(t.target))}static get styles(){return w(Ni)}expandPanelListener(t){this.limit?this.expandPanelAndCollapseOthers(t):t.expand()}expandPanelAndCollapseOthers(t){this.getPanels().forEach(e=>{e!=t?this.collapsePanel(e):this.expandPanel(e)})}expandPanel(t){t.expand()}collapsePanel(t){t.collapse()}getPanels(){return this.querySelectorAll("ilw-accordion-panel")}getExpandedPanels(){return this.querySelectorAll("ilw-accordion-panel[open]")}expandAll(){this.getPanels().forEach(t=>{this.expandPanel(t)})}collapseAll(){this.getPanels().forEach(t=>{this.collapsePanel(t)})}getColorStyle(){return this.accent+(this.compact?"":" thick")}render(){return a`
            <div class="${this.width} ${this.getColorStyle()}">
                <ul class="buttons" ?compact="${this.compact}" ?hidden="${!this.buttons}">
                    <li><button @click="${this.expandAll}">Expand All</button></li>
                    <li><button @click="${this.collapseAll}">Collapse All</button></li>
                </ul>
                <slot></slot>
            </div>
        `}};kt([l({type:String})],Q.prototype,"accent",2);kt([l({type:String})],Q.prototype,"width",2);kt([l({type:Boolean})],Q.prototype,"limit",2);kt([l({type:Boolean})],Q.prototype,"buttons",2);kt([l({type:Boolean})],Q.prototype,"compact",2);Q=kt([v("ilw-accordion")],Q);const Bi="#section{margin:var(--ilw-accordion-panel--section-margin)}#section.expanded{margin:var(--ilw-accordion-panel--expanded--section-margin)}#header-parent{cursor:pointer;color:var(--ilw-color--gray--text);padding:var(--ilw-accordion-panel--header-padding);background:var(--ilw-accordion-panel--background);border-left:var(--ilw-accordion-panel--border-left)}#header-parent:hover{background:var(--ilw-accordion-panel--background-hover)}#header-parent:focus-within{background-color:var(--ilw-color--focus--background);color:var(--ilw-color--focus--text);outline:var(--ilw-color--focus--outline)}#header-text{outline:none}#header-text-icon{display:flex;column-gap:20px;margin:var(--ilw-accordion-panel--margin)}#header{position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden}.expanded #panel{padding:var(--ilw-accordion-panel--padding)}#icon{display:flex;padding:0;margin:0;transform:var(--ilw-accordion-panel--image-transform);color:currentColor}#icon svg{width:var(--ilw-accordion-panel--image-size)}.expanded #icon{transform:var(--ilw-accordion-panel--image-transform-expand)}";var Hi=Object.defineProperty,Di=Object.getOwnPropertyDescriptor,ii=(n,t,e,o)=>{for(var i=o>1?void 0:o?Di(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Hi(t,e,i),i};let he=class extends p{constructor(){super(),this.open=!1,this.open=!1}static get styles(){return w(Bi)}triggerToggle(){this.dispatchEvent(new CustomEvent(this.open?"collapse":"expand",{bubbles:!0,composed:!0}))}handleHeaderClick(t){this.triggerToggle(),t.stopPropagation()}handleHeaderKey(t){(t.key===" "||t.key==="Enter"||t.key==="Spacebar")&&(t.preventDefault(),this.triggerToggle())}beforeMatch(t){this.dispatchEvent(new CustomEvent("expand",{bubbles:!0,composed:!0}))}collapse(){this.open=!1}expand(){this.open=!0}renderArrow(){return a`<svg class="arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40.4 23.82" aria-hidden="true">
          <path id="chevron" d="m39.34,1.06c-1.41-1.41-3.7-1.41-5.12,0l-14.02,14.02L6.18,1.06C4.76-.35,2.47-.35,1.06,1.06s-1.41,3.7,0,5.12l16.58,16.58c1.41,1.41,3.7,1.41,5.12,0L39.34,6.18c1.41-1.41,1.41-3.7,0-5.12Z"/>
        </svg>`}render(){const t=this.open?"true":"false",e=this.open?"expanded":"",o=this.open?void 0:"until-found";return a` <div id="section" class="${e}">
            <div
                id="header-parent"
                @click="${this.handleHeaderClick}"
                @keydown=${this.handleHeaderKey}
                role="button" 
                tabindex="0" 
                aria-expanded="${t}"
                aria-controls="panel"
            >
                <div id="header-text-icon">
                    <span id="icon" aria-hidden="true">${this.renderArrow()} </span>
                    <div id="header-text"><slot name="summary"></slot></div>
                </div>
            </div>
            <div
                role="region"
                aria-labelledby="header-text"
                id="panel"
                hidden=${ei(o)}
                @beforematch=${this.beforeMatch}
            >
                <slot></slot>
            </div>
        </div>`}};ii([l({type:Boolean,reflect:!0})],he.prototype,"open",2);he=ii([v("ilw-accordion-panel")],he);const Vi="@layer base{:host{--ilw-award-list--font: var(--il-font-sans);--ilw-award-list--heading-size: 2.5rem;--ilw-award-list--heading-weight: bold;--ilw-award-list--heading-color: var(--il-blue);--ilw-award-list--heading-border-top: 4px solid var(--il-orange);--ilw-award-list--heading-gradient: linear-gradient(4deg, #FFF 32.24%, rgba(255, 255, 255, .58) 84.44%);--ilw-award-list--heading-padding: 1.2rem 1.5rem 1rem;--ilw-award-list--heading-margin: 2.5rem 0 2rem;--ilw-award-list--spacing: 5.75rem}:host([size=large]){--ilw-award-list--heading-size: 4rem}}:host{display:block;font-family:var(--ilw-award-list--font)}.heading{background:url(data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIGlkPSJMYXllcl8xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNjAgMTYwIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAxNjAgMTYwOyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+Cgkuc3Qwe2ZpbGw6I0ZGNUYwNTt9Cjwvc3R5bGU+CjxnPjxwb2x5Z29uIGNsYXNzPSJzdDAiIHBvaW50cz0iMTgxLC0xNjYuNyAtMTk1LjIsMjA5LjUgLTIwMS4xLDIxMC40IDE3NS42LC0xNjYuMyAJIi8+Cgk8cG9seWdvbiBjbGFzcz0ic3QwIiBwb2ludHM9IjIwMSwtMTQ2LjcgLTE3NS4yLDIyOS41IC0xODEuMSwyMzAuNCAxOTUuNiwtMTQ2LjMgCSIvPgoJPHBvbHlnb24gY2xhc3M9InN0MCIgcG9pbnRzPSIyMjEsLTEyNi43IC0xNTUuMiwyNDkuNSAtMTYxLjEsMjUwLjQgMjE1LjYsLTEyNi4zIAkiLz4KCTxwb2x5Z29uIGNsYXNzPSJzdDAiIHBvaW50cz0iMjQxLC0xMDYuNyAtMTM1LjIsMjY5LjUgLTE0MSwyNzAuNCAyMzUuNiwtMTA2LjMgCSIvPgoJPHBvbHlnb24gY2xhc3M9InN0MCIgcG9pbnRzPSIyNjEsLTg2LjcgLTExNS4xLDI4OS41IC0xMjEsMjkwLjQgMjU1LjcsLTg2LjMgCSIvPgoJPHBvbHlnb24gY2xhc3M9InN0MCIgcG9pbnRzPSIyODEsLTY2LjYgLTk1LjEsMzA5LjUgLTEwMSwzMTAuNCAyNzUuNywtNjYuMyAJIi8+Cgk8cG9seWdvbiBjbGFzcz0ic3QwIiBwb2ludHM9IjMwMSwtNDYuNiAtNzUuMSwzMjkuNSAtODEsMzMwLjQgMjk1LjcsLTQ2LjMgCSIvPgoJPHBvbHlnb24gY2xhc3M9InN0MCIgcG9pbnRzPSIzMjEuMSwtMjYuNiAtNTUuMSwzNDkuNiAtNjEsMzUwLjQgMzE1LjcsLTI2LjIgCSIvPgoJPHBvbHlnb24gY2xhc3M9InN0MCIgcG9pbnRzPSIzNDEuMSwtNi42IC0zNS4xLDM2OS42IC00MSwzNzAuNSAzMzUuNywtNi4yIAkiLz4KCTxwb2x5Z29uIGNsYXNzPSJzdDAiIHBvaW50cz0iMzYxLjEsMTMuNCAtMTUuMSwzODkuNiAtMjEsMzkwLjUgMzU1LjcsMTMuOCAJIi8+CjwvZz4KPC9zdmc+Cg==) repeat;background-size:40px;margin:var(--ilw-award-list--heading-margin)}.heading-inner{background:var(--ilw-award-list--heading-gradient);padding:var(--ilw-award-list--heading-padding);border-top:var(--ilw-award-list--heading-border-top)}";var Fi=Object.defineProperty,qi=Object.getOwnPropertyDescriptor,$e=(n,t,e,o)=>{for(var i=o>1?void 0:o?qi(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Fi(t,e,i),i};let Kt=class extends p{constructor(){super(),this.theme="",this.size="normal"}static get styles(){return w(Vi)}render(){return a`
            <div class="inner">
                <div class="heading">
                    <div class="heading-inner">
                        <slot name="heading"></slot>
                    </div>
                </div>
                <div class="content">
                    <slot></slot>
                </div>
            </div>
        `}};$e([l()],Kt.prototype,"theme",2);$e([l()],Kt.prototype,"size",2);Kt=$e([v("ilw-award-list")],Kt);const Wi="@layer base{:host{--ilw-award-category--font: var(--il-font-sans);--ilw-award-category--font-size: 18px;--ilw-award-category--heading-color: var(--il-orange);--ilw-award-category--heading-weight: bold;--ilw-award-category--heading-size: 1.61111em;--ilw-award-category--heading-padding: .3rem 0;--ilw-award-category--heading-border: 2px solid #e2e3e3;--ilw-award-category--padding: 0 1.5rem;--ilw-award-category--li-margin: 2rem 0 0 0;--ilw-award-category--li-heading-size: 1.16666em;--ilw-award-category--li-heading-font-weight: 600;--ilw-award-category--li-heading-font-style: italic;--ilw-award-category--li-heading-color: var(--il-orange);--ilw-award-category--li-heading-margin: .2rem 0;--ilw-award-category--li-heading-padding: 0;--ilw-award-category--line-height: 1.6666;--ilw-award-category--heading-margin: 3rem 0 0 0}:host([theme=blue]){--ilw-award-category--li-heading-color: var(--il-blue);--ilw-award-category--heading-color: var(--il-blue)}}:host{display:block;font-family:var(--ilw-award-category--font);padding:var(--ilw-award-category--padding)}.heading{margin:var(--ilw-award-category--heading-margin);padding:var(--ilw-award-category--heading-padding);border-bottom:var(--ilw-award-category--heading-border)}";var Gi=Object.defineProperty,Ji=Object.getOwnPropertyDescriptor,oi=(n,t,e,o)=>{for(var i=o>1?void 0:o?Ji(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Gi(t,e,i),i};let pe=class extends p{constructor(){super(),this.theme="orange"}static get styles(){return w(Wi)}render(){return a`
            <div class="inner">
                <div class="heading">
                    <slot name="heading"></slot>
                </div>
                <div class="content">
                    <slot></slot>
                </div>
            </div>
        `}};oi([l()],pe.prototype,"theme",2);pe=oi([v("ilw-award-category")],pe);const Yi=O`

:host {
  bottom: var(--ilw-back-to-top--bottom);
  position: fixed;
  right: var(--ilw-back-to-top--right);
  z-index: 2;
}
button {
  box-sizing: border-box;
  padding: 4px;
  display: block;
  background-color: var(--ilw-back-to-top--background);
  border: 2px solid var(--ilw-back-to-top--color);
  border-radius: 50%;
  width: 48px;
  height: 48px;
  transition: transform .4s;
  cursor: pointer;
}
button:hover {
  background-color: var(--ilw-back-to-top--color);
  border-color: var(--ilw-back-to-top--background);
}
button:focus {
  background-color: var(--ilw-back-to-top--focus-background-color);
  border-color: var(--ilw-back-to-top--focus-color);
  outline: var(--ilw-back-to-top--focus-outline);
}  
button.top-of-page {
  transform: translateY(88px);
}
svg {
  height: 36px;
  width: 36px;
}
path {
  fill: var(--ilw-back-to-top--color);
}
button:hover path, button:focus path {
  fill: var(--ilw-back-to-top--background);
}
`;var Ki=Object.defineProperty,Zi=Object.getOwnPropertyDescriptor,ee=(n,t,e,o)=>{for(var i=o>1?void 0:o?Zi(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Ki(t,e,i),i};let gt=class extends p{constructor(){super(),this.alt="Back to top",this.target=null,this.isTopOfPage=!0,this.expectedPositionAfterScroll=null,this.topOfPage=0,this.observer=null,this.continueScroll=this.continueScroll.bind(this),this.handleScroll=this.handleScroll.bind(this)}connectedCallback(){super.connectedCallback(),setTimeout(()=>{window.addEventListener("scroll",this.handleScroll),this.setResizeObserver(),this.handleScroll()},10)}setResizeObserver(){if(this.observer&&(this.observer.disconnect(),this.observer=null),this.target){const t=document.getElementById(this.target);t&&(this.topOfPage=t.getBoundingClientRect().top+document.documentElement.scrollTop,this.observer=new ResizeObserver(e=>{e.length>0&&t?this.topOfPage=t.getBoundingClientRect().top+document.documentElement.scrollTop:this.topOfPage=0,this.handleScroll()}),this.observer.observe(window.document.documentElement))}}updated(t){t.has("target")&&this.setResizeObserver()}continueScroll(){!this.isTopOfPage&&this.isInExpectedPosition()?this.scrollToTop():this.isTopOfPage&&this.focusFirstElement()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("scroll",this.handleScroll),this.observer&&this.observer.disconnect()}getButton(){var t;return((t=this.shadowRoot)==null?void 0:t.querySelector("button"))||null}getFoldPosition(){return window.innerHeight*.8}getNextScrollPosition(){return Math.max(this.topOfPage,this.getScrollPosition()-50)}getScrollPosition(){return window.scrollY||document.documentElement.scrollTop}getFirstFocusableElement(){const t=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])',"audio[controls]","video[controls]",'[contenteditable]:not([contenteditable="false"])',"details > summary"],e=document.querySelectorAll(t.join(","));for(let o of e){const i=window.getComputedStyle(o),r=o.getBoundingClientRect();if(i.display!=="none"&&i.visibility!=="hidden"&&o.tabIndex!==-1&&(r.width>0||r.height>0))return o}return null}focusFirstElement(){const t=this.getFirstFocusableElement();t&&t.focus()}handleClick(t){t.preventDefault();const e=this.getButton();e&&e.blur(),this.isBelowFold()&&this.jumpToFold(),this.startScrollToTop()}handleScroll(){this.isTopOfPage=this.getScrollPosition()<=this.topOfPage}isBelowFold(){return this.getScrollPosition()>this.getFoldPosition()}isInExpectedPosition(){return this.expectedPositionAfterScroll!==null&&this.getScrollPosition()===this.expectedPositionAfterScroll}jumpToFold(){window.scrollTo(0,this.getFoldPosition())}scrollToTop(){this.expectedPositionAfterScroll=this.getNextScrollPosition(),window.scrollTo(0,this.expectedPositionAfterScroll),setTimeout(this.continueScroll,10)}startScrollToTop(){this.scrollToTop()}renderIcon(){return a`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" role="presentation">
      <path d="M8 24l2.83 2.83L22 15.66V40h4V15.66l11.17 11.17L40 24 24 8 8 24z"/>
    </svg>`}render(){return a`<button @click="${this.handleClick}" class="${this.isTopOfPage?"top-of-page":""}"
                        aria-label=${this.alt}>${this.renderIcon()}</button>`}};gt.styles=Yi;ee([l({type:String,attribute:!0})],gt.prototype,"alt",2);ee([l({type:String,attribute:!0})],gt.prototype,"target",2);ee([T()],gt.prototype,"isTopOfPage",2);gt=ee([v("ilw-back-to-top")],gt);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function*_e(n,t){if(n!==void 0){let e=0;for(const o of n)yield t(o,e++)}}const Qi=O`
  :host {
    display: block;
    background-color: var(--ilw-color--background);
    color: var(--ilw-color--text);
    --ilw-breadcrumbs--link-color: var(--ilw-color--link);
    --ilw-breadcrumbs--separator-color: var(--il-altgeld);
  }
  :host([theme="blue"]) {
    --ilw-breadcrumbs--separator-color: var(--il-orange);
    --ilw-breadcrumbs--link-color: #8DD1EB;
  }
  ::slotted(a) {
    color: var(--ilw-breadcrumbs--link-color);
  }
  ::slotted(a:visited) {
    color: var(--ilw-color--text);
  }
  ::slotted(a:hover) {
    color: var(--ilw-color--link-hover);
  }
  ::slotted(a:focus) {
    color: var(--ilw-color--focus--text);
    background-color: var(--ilw-color--focus--background);
    outline: solid var(--ilw-color--focus--outline) 1px;
  }
  .breadcrumb {
    background-color: var(--ilw-color--background);
    color: var(--ilw-color--text);
    padding: 0.5rem 0;
  }
  .breadcrumb.fixed {
    left:50%;
    margin-left:-50vw;
    margin-right:-50vw;
    padding-left:0;
    padding-right:0;
    position:relative;
    right:50%;
    width:100vw;
  }
  .breadcrumb.page {
    margin: 0 var(--ilw-margin--side, 0);
  }
  .breadcrumb ol {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .breadcrumb li {
    display: inline;
    vertical-align: baseline;
    font: 400 0.875rem/1.5rem var(--il-font-sans);
  }
  .breadcrumb li + li::before {
    content: '>';
    padding: 0 6px;
    color: var(--ilw-breadcrumbs--separator-color);
  }
`;let Xi=class{constructor(t){this._host=t,this._observer=new MutationObserver(()=>{this._host.requestUpdate()}),t.addController(this)}_refreshInternal(){var o;const t=Array.from(this._host.children),e=Array.from(((o=this._host.shadowRoot)==null?void 0:o.querySelectorAll("slot"))??[]);for(const i of e)t.length>0&&i.assign(t.shift())}hostUpdated(){this._refreshInternal()}hostConnected(){this._observer.observe(this._host,{childList:!0})}hostDisconnected(){this._observer.disconnect()}disconnect(){this._observer.disconnect()}};var to=Object.defineProperty,eo=Object.getOwnPropertyDescriptor,ie=(n,t,e,o)=>{for(var i=o>1?void 0:o?eo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&to(t,e,i),i};let vt=class extends p{constructor(){super(),this.label="Breadcrumbs",this.width="",this.theme="",this._observer=new Xi(this)}static get styles(){return Qi}get outerWidth(){return this.width==="full"||this.width==="auto"?"fixed":this.width==="page"?"page":""}render(){return a`
      <nav aria-label=${this.label} class="breadcrumb ${this.outerWidth}">
        <ol>
          ${_e(Array.from(this.children),()=>a`<li><slot></slot></li>`)}
        </ol>
      </nav>
    `}};vt.shadowRootOptions={...p.shadowRootOptions,slotAssignment:"manual"};ie([l({type:String})],vt.prototype,"label",2);ie([l({type:String})],vt.prototype,"width",2);ie([l({type:String})],vt.prototype,"theme",2);vt=ie([v("ilw-breadcrumbs")],vt);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ni={ATTRIBUTE:1},ri=n=>(...t)=>({_$litDirective$:n,values:t});let si=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,o){this._$Ct=t,this._$AM=e,this._$Ci=o}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const _=ri(class extends si{constructor(n){var t;if(super(n),n.type!==ni.ATTRIBUTE||n.name!=="class"||((t=n.strings)==null?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(n){return" "+Object.keys(n).filter(t=>n[t]).join(" ")+" "}update(n,[t]){var o,i;if(this.st===void 0){this.st=new Set,n.strings!==void 0&&(this.nt=new Set(n.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in t)t[r]&&!((o=this.nt)!=null&&o.has(r))&&this.st.add(r);return this.render(t)}const e=n.element.classList;for(const r of this.st)r in t||(e.remove(r),this.st.delete(r));for(const r in t){const s=!!t[r];s===this.st.has(r)||(i=this.nt)!=null&&i.has(r)||(s?(e.add(r),this.st.add(r)):(e.remove(r),this.st.delete(r)))}return U}}),io='@layer base{:host{--ilw-call-to-action--font: var(--il-font-sans);--ilw-call-to-action--padding-top: 6.25rem;--ilw-call-to-action--padding-right: 30px;--ilw-call-to-action--padding-bottom: 5.75rem;--ilw-call-to-action--padding-left: 30px;--ilw-call-to-action--content-max-width: 814px;--ilw-call-to-action--content-padding: 8px;--ilw-call-to-action--content-padding-column: 8px 20px;--ilw-call-to-action--icon-margin: 2rem;--ilw-call-to-action--icon-width: 8rem;--ilw-call-to-action--icon-height: 6.5rem;--root-page-width: calc(100vw - (100vw - 100%)) }}:host{display:block;container-type:inline-size;contain:layout;color:var(--ilw-color--text);font-family:var(--ilw-call-to-action--font)}:host([align="center"]){text-align:center}:host([theme="orange-gradient"]),:host([theme="orange"]){--ilw-color--orange--heading: var(--ilw-color--orange--text)}.call-to-action{display:flex;flex-direction:row;justify-content:center;background:var(--ilw-color--background);padding-top:var(--ilw-call-to-action--padding-top);padding-right:var(--ilw-call-to-action--padding-right);padding-bottom:var(--ilw-call-to-action--padding-bottom);padding-left:var(--ilw-call-to-action--padding-left);column-gap:var(--ilw-call-to-action--icon-margin);row-gap:var(--ilw-call-to-action--icon-margin)}.call-to-action.fixed{left:50%;margin-left:-50vw;margin-right:-50vw;padding-left:0;padding-right:0;position:relative;right:50%;width:100vw}.call-to-action-icon{display:none;color:var(--ilw-color--text);max-width:var(--ilw-call-to-action--icon-width);max-height:var(--ilw-call-to-action--icon-height);flex:1}.graphic .call-to-action-icon{display:block}.call-to-action-content{max-width:var(--ilw-call-to-action--content-max-width);flex:1;padding:var(--ilw-call-to-action--content-padding)}@container (width <= 650px){.call-to-action{flex-direction:column;align-items:center}.call-to-action-content{padding:var(--ilw-call-to-action--content-padding-column)}}';var oo=Object.defineProperty,no=Object.getOwnPropertyDescriptor,Nt=(n,t,e,o)=>{for(var i=o>1?void 0:o?no(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&oo(t,e,i),i};let mt=class extends p{constructor(){super(),this.theme="",this.align="",this.width="",this._hasGraphic=void 0,this.theme="gray",this.align="left",this.width="auto",this._hasGraphic=!1}static get styles(){return w(io)}_slotsChanged(){var t,e,o;if((o=(e=(t=this.shadowRoot)==null?void 0:t.querySelector("slot[name=icon]"))==null?void 0:e.assignedElements())!=null&&o.length){this._hasGraphic=!0;return}this._hasGraphic=!1}render(){const t={"call-to-action":!0,graphic:!!this._hasGraphic,fixed:this.width==="full",page:this.width==="page"};return a`
            <div class=${_(t)}>
                <div class="call-to-action-icon">
                    <slot name="icon" @slotchange=${this._slotsChanged}></slot>
                </div>
                <div class="call-to-action-content">
                    <slot></slot>
                </div>
            </div>
        `}};Nt([l()],mt.prototype,"theme",2);Nt([l()],mt.prototype,"align",2);Nt([l()],mt.prototype,"width",2);Nt([T()],mt.prototype,"_hasGraphic",2);mt=Nt([v("ilw-call-to-action")],mt);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const li=Symbol.for(""),ro=n=>{if((n==null?void 0:n.r)===li)return n==null?void 0:n._$litStatic$},He=(n,...t)=>({_$litStatic$:t.reduce((e,o,i)=>e+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+n[i+1],n[0]),r:li}),De=new Map,so=n=>(t,...e)=>{const o=e.length;let i,r;const s=[],c=[];let d,h=0,g=!1;for(;h<o;){for(d=t[h];h<o&&(r=e[h],(i=ro(r))!==void 0);)d+=i+t[++h],g=!0;h!==o&&c.push(r),s.push(d),h++}if(h===o&&s.push(t[o]),g){const u=s.join("$$lit$$");(t=De.get(u))===void 0&&(s.raw=s,De.set(u,t=s)),e=c}return n(t,...e)},lo=so(a);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ai="important",ao=" !"+ai,Mt=ri(class extends si{constructor(n){var t;if(super(n),n.type!==ni.ATTRIBUTE||n.name!=="style"||((t=n.strings)==null?void 0:t.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(n){return Object.keys(n).reduce((t,e)=>{const o=n[e];return o==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(n,[t]){const{style:e}=n.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?e.removeProperty(o):e[o]=null);for(const o in t){const i=t[o];if(i!=null){this.ft.add(o);const r=typeof i=="string"&&i.endsWith(ao);o.includes("-")||r?e.setProperty(o,r?i.slice(0,-11):i,r?ai:""):e[o]=i}}return U}}),co='@layer base{:host{--ilw-card--margin-top: 0;--ilw-card--margin-bottom: 0;--ilw-card--aspect-ratio: 16/10;--ilw-card--content-padding-top: 2.5rem;--ilw-card--content-padding-right: 2rem;--ilw-card--content-padding-bottom: 2rem;--ilw-card--content-padding-left: 2rem;--ilw-card--font-size: 1.2rem;--ilw-card--heading--font-size: 1.45em;--ilw-card--icon-width: 120px;--ilw-card--icon-height: 80px;--ilw-card--clickable--heading-size: 1.34rem;--ilw-card--clickable--content-padding-top: 1.75rem;--ilw-card--text-color: var(--ilw-color--text);--ilw-card--heading-color: var(--ilw-color--heading);--ilw-card--hover--text-color: var(--ilw-color--text);--ilw-card--hover--heading-color: var(--ilw-color--heading);--ilw-card--clickable--heading-color: var(--ilw-card--heading-color);--ilw-button--background-color: var(--ilw-color--control);--ilw-button--foreground-color: var(--ilw-color--control-text);--ilw-button--border-color: var(--ilw-color--control-text);--ilw-button--focused-background-color: var(--ilw-color--control-text);--ilw-button--focused-foreground-color: var(--ilw-color--control);--ilw-button--focused-border-color: var(--ilw-color--control)}:host([theme="gray"]){--ilw-card--heading-color: var(--il-blue);--ilw-card--text-color: var(--il-storm-darker-1);--ilw-card--clickable--heading-color: var(--il-altgeld)}:host([theme="blue"]){--ilw-card--heading-color: #fff;--ilw-card--text-color: #fff;--ilw-card--clickable--heading-color: #fff;--ilw-card--hover--heading-color: var(--il-orange);--ilw-card--hover--text-color: var(--ilw-text--color)}:host([theme="orange"]){--ilw-card--heading-color: #fff;--ilw-card--text-color: var(--il-blue);--ilw-card--clickable--heading-color: #fff;--ilw-card--hover--heading-color: var(--il-orange);--ilw-card--hover--text-color: var(--ilw-text--color)}:host([theme="blue-gradient"]){--ilw-card--heading-color: #fff;--ilw-card--text-color: #fff;--ilw-card--clickable--heading-color: #fff;--ilw-card--hover--heading-color: var(--il-orange);--ilw-card--hover--text-color: var(--ilw-text--color)}:host([theme="orange-gradient"]){--ilw-card--heading-color: var(--il-blue);--ilw-card--text-color: var(--il-blue);--ilw-card--clickable--heading-color: var(--il-blue);--ilw-card--hover--heading-color: var(--il-orange);--ilw-card--hover--text-color: var(--ilw-text--color)}}:host{--ilw-color--white--heading: var(--il-orange);--ilw-color--heading: var(--ilw-color--white--heading);display:flex;flex-direction:column;box-sizing:border-box;border:1px solid var(--ilw-color--border);background:var(--ilw-color--background);margin-top:var(--ilw-card--margin-top);margin-bottom:var(--ilw-card--margin-bottom);color:var(--ilw-color--text)}.theme-white{--ilw-color--white--heading: var(--il-orange)}:host[align=center]{text-align:center}.card{position:relative;flex:1;display:flex;flex-direction:column;justify-content:stretch}.card-graphic{display:none;position:relative;order:0}.graphic .card-graphic{display:block;min-height:var(--ilw-card--icon-height)}.card-icon{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:var(--ilw-card--icon-height);line-height:1}.card-icon ::slotted(*){max-height:var(--ilw-card--icon-height);max-width:var(--ilw-card--icon-width)}.force-ratio .card-graphic{aspect-ratio:var(--ilw-card--aspect-ratio);width:100%}.force-ratio .card-graphic ::slotted([slot="image"]){aspect-ratio:var(--ilw-card--aspect-ratio);width:100%!important;object-fit:cover}.card-image ::slotted(*){width:100%!important}.card-content{font-size:var(--ilw-card--font-size);padding:var(--ilw-card--content-padding-top) var(--ilw-card--content-padding-right) var(--ilw-card--content-padding-bottom) var(--ilw-card--content-padding-left);flex:1;order:1}.card-content ::slotted(:first-child){margin-top:0}.card-content ::slotted(:last-child){margin-bottom:0}.has-footer .card-content{padding-bottom:0}:host([clickable]) .card-content{padding-top:var(--ilw-card--clickable--content-padding-top)}.icon-only .card-content{padding-top:0}.card-footer{padding:0 var(--ilw-card--content-padding-right) var(--ilw-card--content-padding-bottom) var(--ilw-card--content-padding-left);order:2}.card-footer.empty{display:none}';var ho=Object.defineProperty,po=Object.getOwnPropertyDescriptor,I=(n,t,e,o)=>{for(var i=o>1?void 0:o?po(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&ho(t,e,i),i};let A=class extends p{constructor(){super(),this.theme="white",this.clickable=!1,this.align="left",this.aspectRatio="",this.tag="article",this._hasGraphic=!1,this._iconOnly=!1,this._hasFooter=!1,this.articleTag=He`article`,this.divTag=He`div`}static get styles(){return w(co)}_click(t){var o;const e=t.target;e.tagName!=="A"&&e.tagName!=="BUTTON"&&((o=this.querySelector("a"))==null||o.click())}_slotsChanged(){var o,i;const t=this.shadowRoot;if(!t)return;const e=t.querySelector("slot[name=footer]");if(this._hasFooter=(e==null?void 0:e.assignedElements().length)>0,((o=t.querySelector("slot[name=image]"))==null?void 0:o.assignedElements().length)>0){this._hasGraphic=!0;return}if(((i=t.querySelector("slot[name=icon]"))==null?void 0:i.assignedElements().length)>0){this._iconOnly=!0,this._hasGraphic=!0;return}this._hasGraphic=!1}connectedCallback(){super.connectedCallback()}render(){const t={card:!0,"force-ratio":!!this.aspectRatio,graphic:this._hasGraphic,"icon-only":this._iconOnly,"has-footer":this._hasFooter};t[`theme-${this.theme}`]=!0;const e={"--ilw-card--aspect-ratio":this.aspectRatio?this.aspectRatio:null};let o=this.tag==="div"?this.divTag:this.articleTag;return lo`
            <${o} class=${_(t)} style=${Mt(e)}
                         @click=${this.clickable?this._click:null}>
                <div class="card-content">
                    <slot></slot>
                </div>
                <div class="card-graphic">
                    <div class="card-image">
                        <slot
                            name="image"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <div class="card-icon">
                        <slot
                            name="icon"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                </div>
                <div class="card-footer ${this._hasFooter?"":"empty"}" @slotchange=${this._slotsChanged}>
                    <slot name="footer"></slot>
                </div>
            </${o}>
        `}};I([l({type:String})],A.prototype,"theme",2);I([l({type:Boolean})],A.prototype,"clickable",2);I([l({type:String})],A.prototype,"align",2);I([l({type:String})],A.prototype,"aspectRatio",2);I([l({type:String})],A.prototype,"tag",2);I([T()],A.prototype,"_hasGraphic",2);I([T()],A.prototype,"_iconOnly",2);I([T()],A.prototype,"_hasFooter",2);A=I([v("ilw-card")],A);const uo='span:before{font-family:ilw-icon!important;font-style:normal;font-weight:400!important;font-variant:normal;text-transform:none;line-height:1;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}span.ilw-icon-youtube:before{content:""}span.ilw-icon-youtube-line:before{content:""}span.ilw-icon-yelp:before{content:""}span.ilw-icon-yelp-line:before{content:""}span.ilw-icon-x:before{content:""}span.ilw-icon-x-line:before{content:""}span.ilw-icon-workshop:before{content:""}span.ilw-icon-workshop-line:before{content:""}span.ilw-icon-whatsapp:before{content:""}span.ilw-icon-whatsapp-line:before{content:""}span.ilw-icon-weibo:before{content:""}span.ilw-icon-weibo-line:before{content:""}span.ilw-icon-website:before{content:""}span.ilw-icon-website-line:before{content:""}span.ilw-icon-volume:before{content:""}span.ilw-icon-volume-line:before{content:""}span.ilw-icon-video:before{content:""}span.ilw-icon-video-line:before{content:""}span.ilw-icon-user:before{content:""}span.ilw-icon-user-line:before{content:""}span.ilw-icon-unit:before{content:""}span.ilw-icon-unit-line:before{content:""}span.ilw-icon-twitter:before{content:""}span.ilw-icon-twitter-line:before{content:""}span.ilw-icon-trash:before{content:""}span.ilw-icon-trash-line:before{content:""}span.ilw-icon-training:before{content:""}span.ilw-icon-training-line:before{content:""}span.ilw-icon-tiktok:before{content:""}span.ilw-icon-tiktok-line:before{content:""}span.ilw-icon-tickets:before{content:""}span.ilw-icon-tickets-line:before{content:""}span.ilw-icon-threads:before{content:""}span.ilw-icon-threads-line:before{content:""}span.ilw-icon-team:before{content:""}span.ilw-icon-team-line:before{content:""}span.ilw-icon-submit:before{content:""}span.ilw-icon-submit-line:before{content:""}span.ilw-icon-students:before{content:""}span.ilw-icon-students-line:before{content:""}span.ilw-icon-staff:before{content:""}span.ilw-icon-staff-line:before{content:""}span.ilw-icon-spotify:before{content:""}span.ilw-icon-spotify-line:before{content:""}span.ilw-icon-snapchat:before{content:""}span.ilw-icon-snapchat-line:before{content:""}span.ilw-icon-sitemap:before{content:""}span.ilw-icon-sitemap-line:before{content:""}span.ilw-icon-shop:before{content:""}span.ilw-icon-shop-line:before{content:""}span.ilw-icon-settings:before{content:""}span.ilw-icon-settings-line:before{content:""}span.ilw-icon-send:before{content:""}span.ilw-icon-send-line:before{content:""}span.ilw-icon-search:before{content:""}span.ilw-icon-search-line:before{content:""}span.ilw-icon-safety:before{content:""}span.ilw-icon-safety-line:before{content:""}span.ilw-icon-resources:before{content:""}span.ilw-icon-resources-line:before{content:""}span.ilw-icon-research:before{content:""}span.ilw-icon-research-line:before{content:""}span.ilw-icon-reddit:before{content:""}span.ilw-icon-reddit-line:before{content:""}span.ilw-icon-program-of-study:before{content:""}span.ilw-icon-program-of-study-line:before{content:""}span.ilw-icon-play:before{content:""}span.ilw-icon-play-line:before{content:""}span.ilw-icon-plan:before{content:""}span.ilw-icon-plan-line:before{content:""}span.ilw-icon-pinterest:before{content:""}span.ilw-icon-pinterest-line:before{content:""}span.ilw-icon-phone:before{content:""}span.ilw-icon-phone-line:before{content:""}span.ilw-icon-pdf:before{content:""}span.ilw-icon-pdf-line:before{content:""}span.ilw-icon-pay:before{content:""}span.ilw-icon-pay-line:before{content:""}span.ilw-icon-pause:before{content:""}span.ilw-icon-pause-line:before{content:""}span.ilw-icon-partners:before{content:""}span.ilw-icon-partners-line:before{content:""}span.ilw-icon-parent:before{content:""}span.ilw-icon-parent-line:before{content:""}span.ilw-icon-notification:before{content:""}span.ilw-icon-notification-line:before{content:""}span.ilw-icon-next:before{content:""}span.ilw-icon-next-line:before{content:""}span.ilw-icon-news:before{content:""}span.ilw-icon-news-line:before{content:""}span.ilw-icon-more:before{content:""}span.ilw-icon-more-line:before{content:""}span.ilw-icon-menu:before{content:""}span.ilw-icon-menu-line:before{content:""}span.ilw-icon-mastodon:before{content:""}span.ilw-icon-mastodon-line:before{content:""}span.ilw-icon-manual:before{content:""}span.ilw-icon-manual-line:before{content:""}span.ilw-icon-location:before{content:""}span.ilw-icon-location-line:before{content:""}span.ilw-icon-linkedin:before{content:""}span.ilw-icon-linkedin-line:before{content:""}span.ilw-icon-link:before{content:""}span.ilw-icon-link-line:before{content:""}span.ilw-icon-less:before{content:""}span.ilw-icon-less-line:before{content:""}span.ilw-icon-job:before{content:""}span.ilw-icon-job-line:before{content:""}span.ilw-icon-intranet:before{content:""}span.ilw-icon-intranet-line:before{content:""}span.ilw-icon-instagram:before{content:""}span.ilw-icon-instagram-line:before{content:""}span.ilw-icon-info:before{content:""}span.ilw-icon-info-line:before{content:""}span.ilw-icon-inclusive:before{content:""}span.ilw-icon-inclusive-line:before{content:""}span.ilw-icon-image:before{content:""}span.ilw-icon-image-line:before{content:""}span.ilw-icon-hr:before{content:""}span.ilw-icon-hr-line:before{content:""}span.ilw-icon-hours:before{content:""}span.ilw-icon-hours-line:before{content:""}span.ilw-icon-home:before{content:""}span.ilw-icon-home-line:before{content:""}span.ilw-icon-handbook:before{content:""}span.ilw-icon-handbook-line:before{content:""}span.ilw-icon-google-plus:before{content:""}span.ilw-icon-google-plus-line:before{content:""}span.ilw-icon-give:before{content:""}span.ilw-icon-give-line:before{content:""}span.ilw-icon-github:before{content:""}span.ilw-icon-github-line:before{content:""}span.ilw-icon-gift:before{content:""}span.ilw-icon-gift-line:before{content:""}span.ilw-icon-flickr:before{content:""}span.ilw-icon-flickr-line:before{content:""}span.ilw-icon-favorite:before{content:""}span.ilw-icon-favorite-line:before{content:""}span.ilw-icon-faq:before{content:""}span.ilw-icon-faq-line:before{content:""}span.ilw-icon-family:before{content:""}span.ilw-icon-family-line:before{content:""}span.ilw-icon-faculty:before{content:""}span.ilw-icon-faculty-line:before{content:""}span.ilw-icon-facebook:before{content:""}span.ilw-icon-facebook-line:before{content:""}span.ilw-icon-exit:before{content:""}span.ilw-icon-exit-line:before{content:""}span.ilw-icon-event:before{content:""}span.ilw-icon-event-line:before{content:""}span.ilw-icon-employment:before{content:""}span.ilw-icon-employment-line:before{content:""}span.ilw-icon-email:before{content:""}span.ilw-icon-email-line:before{content:""}span.ilw-icon-download:before{content:""}span.ilw-icon-download-line:before{content:""}span.ilw-icon-donor:before{content:""}span.ilw-icon-donor-line:before{content:""}span.ilw-icon-document:before{content:""}span.ilw-icon-document-line:before{content:""}span.ilw-icon-directory:before{content:""}span.ilw-icon-directory-line:before{content:""}span.ilw-icon-comment:before{content:""}span.ilw-icon-comment-line:before{content:""}span.ilw-icon-check:before{content:""}span.ilw-icon-check-line:before{content:""}span.ilw-icon-cancel:before{content:""}span.ilw-icon-cancel-line:before{content:""}span.ilw-icon-call:before{content:""}span.ilw-icon-call-line:before{content:""}span.ilw-icon-calendar:before{content:""}span.ilw-icon-calendar-line:before{content:""}span.ilw-icon-bluesky:before{content:""}span.ilw-icon-bluesky-line:before{content:""}span.ilw-icon-bill:before{content:""}span.ilw-icon-bill-line:before{content:""}span.ilw-icon-back:before{content:""}span.ilw-icon-back-line:before{content:""}span.ilw-icon-audio:before{content:""}span.ilw-icon-audio-transcript:before{content:""}span.ilw-icon-audio-transcript-line:before{content:""}span.ilw-icon-audio-line:before{content:""}span.ilw-icon-apply-now:before{content:""}span.ilw-icon-apply-now-line:before{content:""}span.ilw-icon-alumni:before{content:""}span.ilw-icon-alumni-line:before{content:""}span.ilw-icon-admissions:before{content:""}span.ilw-icon-admissions-line:before{content:""}';var go=Object.defineProperty,vo=Object.getOwnPropertyDescriptor,Rt=(n,t,e,o)=>{for(var i=o>1?void 0:o?vo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&go(t,e,i),i};let bt=class extends p{constructor(){super(),this.icon="",this.type="solid",this.size="",this.alt=""}static get styles(){return w(uo)}render(){if(!this.icon)return a``;let t={"ilw-icon":!0};this.type==="line"?t[`ilw-icon-${this.icon}-line`]=!0:t[`ilw-icon-${this.icon}`]=!0;let e={};return this.size&&(e["font-size"]=this.size),a`<span
                class=${_(t)}
                style=${Mt(e)}
                aria-hidden=${this.alt?b:"true"}
                aria-label=${this.alt?this.alt:b}
                role=${this.alt?"img":b}
        ></span>`}};Rt([l()],bt.prototype,"icon",2);Rt([l()],bt.prototype,"type",2);Rt([l()],bt.prototype,"size",2);Rt([l()],bt.prototype,"alt",2);bt=Rt([v("ilw-icon")],bt);const mo='@layer base{:host{--ilw-carousel--font: var(--il-font-sans);--ilw-carousel--height: 500px;--ilw-carousel--background: #fff;--ilw-carousel--control--height: 80px;--ilw-carousel--control--compact--height: 46px;--ilw-carousel--control--background: var(--il-storm-95);--ilw-carousel--progress--width: 300px;--ilw-carousel--progress--compact--width: 160px;--ilw-carousel--progress--height: 10px;--ilw-carousel--tabs--column-gap: 10px;--ilw-carousel--tabs--compact--column-gap: 2px;--ilw-carousel--tabs--margin-top: 10px;--ilw-carousel--play--height: 40px;--ilw-carousel--tabs--height: 32px;--ilw-carousel--tabs--width: 32px;--ilw-carousel--tabs--font: 700 20px/20px var(--il-font-sans);--ilw-carousel--button--border-width: 2px;--ilw-carousel--button--compact--border-width: 5px;--ilw-carousel--prevnext--height: 160px;--ilw-carousel--prevnext--width: 46px;--ilw-carousel--prevnext--border-width: 2px;--ilw-carousel--prevnext--line-height: 1;--ilw-carousel--prevnext--font-size: 1rem}}:host([theme="blue"]){--ilw-carousel--control--background: var(--ilw-color--background)}:host{display:block;container-type:inline-size;contain:layout;font-family:var(--ilw-carousel--font)}.carousel-inner,.carousel-inner-single{position:relative;container-type:inline-size;overflow:hidden;background:var(--ilw-carousel--background)}:is(.carousel-inner,.carousel-inner-single).fixed{left:50%;margin-left:-50vw;margin-right:-50vw;padding-left:0;padding-right:0;right:50%;width:100vw;display:block}.slide{visibility:hidden;width:100%;height:100%;box-sizing:border-box;inset:0;z-index:-2;flex:0 0 100%;order:2}.slide.active{visibility:visible;z-index:0;order:1}#carousel-items{width:100%;display:flex;align-items:stretch}.control-position{position:absolute;top:calc(var(--ilw-carousel--height));padding-top:10px;height:var(--ilw-carousel--control--height);left:0;right:0;z-index:1;background:var(--ilw-carousel--control--background)}.control{display:flex;flex-direction:column;align-items:center}#progress-wrap{width:var(--ilw-carousel--progress--width);height:var(--ilw-carousel--progress--height);background:var(--ilw-color--control-text)}#progress{height:var(--ilw-carousel--progress--height);background:var(--ilw-color--control-accent)}.control-inner{display:flex;align-items:center;column-gap:var(--ilw-carousel--tabs--column-gap);margin-top:var(--ilw-carousel--tabs--margin-top)}.compact .control-position{position:absolute;display:flex;justify-content:center;top:calc(var(--ilw-carousel--height));background:none;height:var(--ilw-carousel--control--compact--height);padding:0;left:0;right:0;z-index:1}.compact .control{display:flex;flex-direction:row-reverse;flex-wrap:wrap;align-items:center;justify-content:center;margin:0 auto;padding:0 10px;gap:10px;background:var(--ilw-color--background);border-bottom-left-radius:4px;border-bottom-right-radius:4px}.compact #progress-wrap{width:var(--ilw-carousel--progress--compact--width)}.compact .control-inner{column-gap:var(--ilw-carousel--tabs--compact--column-gap);margin:0}.previous-button,.next-button,.play-pause,.tabs>button{background-color:var(--ilw-color--control);border:var(--ilw-carousel--button--border-width) solid var(--ilw-color--control-text);color:var(--ilw-color--control-text);cursor:pointer;display:inline-block;text-align:center;text-decoration:none}:is(.previous-button,.next-button,.play-pause,.tabs>button):hover,:is(.previous-button,.next-button,.play-pause,.tabs>button):is([data-simulate-hover] *){background-color:var(--ilw-color--control-text);border-color:var(--ilw-color--control-text);color:var(--ilw-color--control);text-decoration:underline}:is(.previous-button,.next-button,.play-pause,.tabs>button):focus-visible,:is(.previous-button,.next-button,.play-pause,.tabs>button):is([data-simulate-focus] *){background-color:var(--ilw-link--focus-background-color);border-color:var(--ilw-link--focus-color);color:var(--ilw-link--focus-color)}:is(.previous-button,.next-button,.play-pause,.tabs>button):active{background-color:var(--ilw-color--control-accent);border-color:var(--ilw-color--control-text);color:var(--ilw-color--control-text)}.compact .play-pause{border-color:var(--ilw-color--control);margin-right:8px}.compact .play-pause:hover,.compact .play-pause:is([data-simulate-hover] *){background-color:var(--ilw-color--text);border-color:var(--ilw-color--text);color:var(--ilw-color--background);text-decoration:none}.compact .play-pause:focus,.compact .play-pause:is([data-simulate-focus] *){background-color:var(--ilw-link--focus-background-color);border-color:var(--ilw-link--focus-color);color:var(--ilw-link--focus-color);outline:var(--ilw-link--focus-outline)}.previous-wrap,.next-wrap{position:absolute;top:calc(var(--ilw-carousel--height)/2 - var(--ilw-carousel--prevnext--height)/2);z-index:1}.previous-wrap{left:0}.next-wrap{right:0}button.previous-button,button.next-button{width:var(--ilw-carousel--prevnext--width);height:var(--ilw-carousel--prevnext--height);background-color:var(--ilw-color--background);border:var(--ilw-carousel--prevnext--border-width) solid var(--ilw-color--background);color:var(--ilw-color--control-text);line-height:var(--ilw-carousel--prevnext--line-height);font-size:var(--ilw-carousel--prevnext--font-size)}:is(button.previous-button,button.next-button):hover,:is(button.previous-button,button.next-button):is([data-simulate-hover] *){text-decoration:none}button.play-pause{height:var(--ilw-carousel--play--height);flex:0 0 var(--ilw-carousel--play--height);overflow:hidden;box-sizing:border-box;display:flex;align-items:center;justify-content:center}button.play-pause svg{width:80%;height:80%}button.play-pause:hover{text-decoration:none}.tabs{display:flex;column-gap:var(--ilw-carousel--tabs--column-gap)}.tabs>button{width:var(--ilw-carousel--tabs--height);height:var(--ilw-carousel--tabs--width);font:var(--ilw-carousel--tabs--font);display:flex;align-items:center;justify-content:center}.tabs>button>span{display:block}.tabs>button:hover,.tabs>button:is([data-simulate-hover] *){background-color:var(--ilw-color--text);border-color:var(--ilw-color--text);color:var(--ilw-color--background);text-decoration:underline}.tabs>button:focus,.tabs>button:is([data-simulate-focus] *){background-color:var(--ilw-color--focus--background);border-color:var(--ilw-color--focus--outline);color:var(--ilw-color--focus--text);outline-color:var(--ilw-color--focus--outline)}.tabs>button:active{background-color:var(--ilw-color--control-accent);border-color:var(--ilw-color--control-text);color:var(--ilw-color--control-text)}.tabs>button.selected{background-color:var(--ilw-color--control-accent);border-color:var(--ilw-color--control-text);color:var(--ilw-color--control-text)}.tabs>button.selected:focus,.tabs>button.selected:is([data-simulate-focus] *){background-color:var(--ilw-link--focus-background-color);border-color:var(--ilw-link--focus-background-color);color:var(--ilw-link--focus-color);outline:var(--ilw-link--focus-outline)}';let bo=class{constructor(t){this.host=t,this.host.addController(this),this.observer=new MutationObserver(()=>{this.host.requestUpdate()})}_refreshInternal(){var e;let t=Array.from(this.host.children);if((e=this.host)!=null&&e.shadowRoot){let o=Array.from(this.host.shadowRoot.querySelectorAll("slot"));for(let i of o)if(t.length>0){let r=t.shift();r&&i.assign(r)}}}hostUpdated(){this._refreshInternal()}hostConnected(){this.observer.observe(this.host,{childList:!0})}disconnect(){this.observer.disconnect()}};const Se={fromAttribute:n=>!!(n&&n!=="false"),toAttribute:n=>n?"true":"false"};var wo=Object.defineProperty,fo=Object.getOwnPropertyDescriptor,$=(n,t,e,o)=>{for(var i=o>1?void 0:o?fo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&wo(t,e,i),i};const yo=a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 5 14 14" fill="currentColor"><path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 0 0 0-1.69L9.54 5.98C8.87 5.55 8 6.03 8 6.82z"/></svg>`,xo=a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 5 14 14" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>`;let y=class extends p{constructor(){super(),this.label="Highlighted content",this.playing=!0,this.time=10,this.activeslide=1,this.width="",this.controls="",this.height="500px",this.overlay=!1,this._simulatedHover=!1,this._simulatedFocus=!1,this.hasHover=!1,this.userStarted=!1,this.hasControlFocus=!1,this.hasTabFocus=!1,this.hasPlayFocus=!1,this.timer=0,this.updateTime=0,this.animationRequest=0,this.manual=new bo(this),this.onControlFocus=()=>{this.hasControlFocus=!0},this.offControlFocus=()=>{this.hasControlFocus=!1},this.animationRequestCallback=()=>{if(this.playing){const t=Date.now();if(!this.hasHover&&!this.hasControlFocus&&!this.hasTabFocus){const e=this.time*1e3;this.timer+=t-this.updateTime,this.timer>=e&&(this.next(),this.timer=0),this.updateTime=t,this.progress&&(this.progress.style.width=this.progressWrapper.clientWidth*this.timer/e+"px")}else this.updateTime=t;requestAnimationFrame(this.animationRequestCallback)}}}static get styles(){return w(mo)}togglePlay(){this.playing=!this.playing,this.playing&&(this.userStarted=!0)}next(){this.activeslide=this.activeslide===this.children.length?1:this.activeslide+1}previous(){this.activeslide=this.activeslide===1?this.children.length:this.activeslide-1}activateSlide(t){if(t<1||t>this.children.length)throw new Error("ilw-carousel: attempted to set invalid slide: "+t);this.activeslide=t,this.playing=!1}nextClick(){this.playing=!1,this.next()}previousClick(){this.playing=!1,this.previous()}mouseOver(t){t.target instanceof Node&&this.playPause.contains(t.target)||(this.hasHover=!0)}mouseOut(){this.hasHover=!1}onTabFocus(){this.hasTabFocus=!0}offTabFocus(){this.hasTabFocus=!1}onPlayFocus(){this.hasPlayFocus=!0}offPlayFocus(){this.hasPlayFocus=!1}tabsKeyDown(t){let e=!1;switch(t.key){case"ArrowRight":this.next(),e=!0;break;case"ArrowLeft":this.previous(),e=!0;break;case"Home":this.activateSlide(1),e=!0;break;case"End":this.activateSlide(this.children.length),e=!0;break}e&&(this.tabs[this.activeslide-1].focus(),t.stopPropagation(),t.preventDefault())}hasFocus(){return this.hasControlFocus||this.hasTabFocus||this.hasPlayFocus}connectedCallback(){super.connectedCallback(),window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.playing=!1),this.playing&&(this.animationRequest=requestAnimationFrame(this.animationRequestCallback))}update(t){super.update(t),t.has("playing")&&this.playing&&(this.animationRequest&&cancelAnimationFrame(this.animationRequest),this.updateTime=Date.now(),this.animationRequest=requestAnimationFrame(this.animationRequestCallback))}updated(t){super.updated(t);for(let e of Array.from(this.querySelectorAll("ilw-slide a")))e.addEventListener("focus",this.onControlFocus),e.addEventListener("focusout",this.offControlFocus)}render(){let t=!!this.getAttribute("data-simulated-hover"),e=!!this.getAttribute("data-simulated-focus"),o=this.children.length;const i=[],r=[],s=this.activeslide,{prev:c,next:d}=this.determinePrevNext(o,s);let h="",g="";for(let m=1;m<=o;m++){const f=this.children.item(m-1);f.setAttribute("overlay",this.overlay?"true":"false"),f.setAttribute("controls",this.controls),m===s?f.setAttribute("aria-hidden","false"):f.setAttribute("aria-hidden","true"),f.removeAttribute("single");let re=()=>this.activateSlide(m),ze=f.querySelector("h2, h3, h4, h5, h6"),qt=ze?ze.textContent:"";c===m?h=qt:d===m&&(g=qt);let Pe=`Slide ${m} of ${o}`;qt&&(Pe+=`: ${qt}`),i.push(a` <button
                    id="tab-${m}"
                    type="button"
                    role="tab"
                    aria-label=${Pe}
                    aria-controls="slide-${m}"
                    aria-selected=${m===s}
                    class=${m===s?"selected":b}
                    tabindex=${m===s?b:"-1"}
                    @click=${re}
                    @focusin=${this.onTabFocus}
                    @focusout=${this.offTabFocus}
                    @keydown=${this.tabsKeyDown}
                >
                    <span>${m}</span>
                </button>`);let vi={slide:!0,active:m===s,prev:m===c,next:m===d};r.push(a` <div
                    id="slide-${m}"
                    class=${_(vi)}
                    role="tabpanel"
                    aria-roledescription="slide"
                    aria-label=${`${m} of ${o}`}
                >
                    <slot></slot>
                </div>`)}if(r.length<2)return this.renderOne(r);const u={"carousel-inner":!0,fixed:this.width==="full",compact:this.controls==="compact"},x={"--ilw-carousel--height":this.height};return a`
            <section
                style=${Mt(x)}
                class=${_(u)}
                aria-roledescription="carousel"
                aria-label=${this.label}
                @mouseover=${this.mouseOver}
                @mouseout=${this.mouseOut}
                data-simulate-hover=${t?"true":b}
                data-simulate-focus=${e?"true":b}
            >
                <div class="control-position">
                    <div class="control">
                        <div class="control-inner">
                            <button
                                type="button"
                                class="play-pause"
                                aria-label=${this.playing?"Stop slides":"Start slides"}
                                @click=${this.togglePlay}
                                @focusin=${this.onPlayFocus}
                                @focusout=${this.offPlayFocus}
                            >
                                ${this.playing?xo:yo}
                            </button>
                            <div class="tabs" role="tablist" aria-label="Slide Selector">${i}</div>
                        </div>
                    </div>
                </div>
                <div class="previous-wrap">
                    <button
                        type="button"
                        class="previous-button"
                        aria-label="Previous Slide ${h}"
                        aria-controls="carousel-items"
                        @click=${this.previousClick}
                        @focusin=${this.onControlFocus}
                        @focusout=${this.offControlFocus}
                    >
                        <ilw-icon icon="back" size="32px"></ilw-icon>
                    </button>
                </div>
                <div class="next-wrap">
                    <button
                        type="button"
                        class="next-button"
                        aria-label="Next Slide ${g}"
                        aria-controls="carousel-items"
                        @click=${this.nextClick}
                        @focusin=${this.onControlFocus}
                        @focusout=${this.offControlFocus}
                    >
                        <ilw-icon icon="next" size="32px"></ilw-icon>
                    </button>
                </div>
                <div id="carousel-items">${r}</div>
            </section>
        `}renderOne(t){for(let i of this.children)i.setAttribute("single","true");const e={"carousel-inner-single":!0,fixed:this.width==="full"},o={"--ilw-carousel--height":this.height};return a`
            <div class=${_(e)} style=${Mt(o)}>
                <div id="carousel-items">
                    <slot></slot>
                </div>
            </div>
        `}determinePrevNext(t,e){return t<2?{prev:0,next:0}:t===2?{prev:3-e,next:3-e}:{prev:e===1?t:e-1,next:e===t?1:e+1}}};y.shadowRootOptions={...p.shadowRootOptions,slotAssignment:"manual"};$([l()],y.prototype,"label",2);$([l({reflect:!0,type:Boolean,converter:Se})],y.prototype,"playing",2);$([l({type:Number})],y.prototype,"time",2);$([l({type:Number,reflect:!0})],y.prototype,"activeslide",2);$([l()],y.prototype,"width",2);$([l()],y.prototype,"controls",2);$([l()],y.prototype,"height",2);$([l({type:Boolean})],y.prototype,"overlay",2);$([ot("#progress")],y.prototype,"progress",2);$([ot("#progress-wrap")],y.prototype,"progressWrapper",2);$([ot(".play-pause")],y.prototype,"playPause",2);$([ti("[role=tab]")],y.prototype,"tabs",2);$([ot("#carousel-items")],y.prototype,"carouselItems",2);y=$([v("ilw-carousel")],y);const ko="@layer base{:host{--ilw-slide--font: 700 2rem/1.3 var(--il-font-sans);--ilw-slide--paragraph-font: 500 1.125rem/1.5 var(--il-font-sans);--ilw-slide--text-color: #000;--ilw-slide--overlay--text-color: #fff;--ilw-slide--content-width: 500px;--ilw-slide--content-extra-padding: 1.125rem;--ilw-slide--compact--content-extra-padding: 1rem;--ilw-slide--overlay--padding: 1.5rem;--ilw-slide--overlay--left: 8vw;--ilw-slide--overlay--font: 700 2.25rem/1 var(--il-font-sans);--ilw-slide--overlay--background: radial-gradient(rgba(0, 0, 0, .94), rgba(0, 0, 0, .35));--ilw-slide--shadow-color: rgba(0, 0, 0, 1);--ilw-slide--overlay--paragraph-font: 500 1.25rem/1.5 var(--il-font-sans)}}:host{display:block;width:100%}.image{border-bottom:1px solid var(--ilw-color--background)}.image ::slotted(img){width:100%;height:var(--ilw-carousel--height);object-fit:cover;display:block}.slide-inner{display:flex;flex-direction:column-reverse;background:var(--ilw-carousel--background, #fff);position:relative}.content-wrap{display:flex;justify-content:center;flex-wrap:wrap;padding:calc(var(--ilw-carousel--control--height) + var(--ilw-slide--content-extra-padding)) 1rem 1rem}.compact .content-wrap{padding:calc(var(--ilw-carousel--control--compact--height) + var(--ilw-slide--compact--content-extra-padding)) 1rem 1rem}.single .content-wrap{padding-top:1rem}.content{flex:0 1 var(--ilw-slide--content-width);max-width:var(--ilw-slide--content-width)}@media screen and (min-width: 768px){.overlay{padding-bottom:calc(var(--ilw-carousel--control--height) + 10px)}.overlay .content-wrap{padding:0;position:absolute;display:block;left:var(--ilw-slide--overlay--left);top:calc(var(--ilw-carousel--height) / 6)}.single.overlay{padding-bottom:0}.overlay .content{background:var(--ilw-slide--overlay--background);padding:var(--ilw-slide--overlay--padding)}}";var $o=Object.defineProperty,_o=Object.getOwnPropertyDescriptor,Ut=(n,t,e,o)=>{for(var i=o>1?void 0:o?_o(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&$o(t,e,i),i};let wt=class extends p{constructor(){super(),this.theme="",this.overlay=!1,this.single=!1,this.controls=""}static get styles(){return w(ko)}render(){const t={"slide-inner":!0,overlay:this.overlay,single:this.single,compact:this.controls==="compact"};return a`
            <div class=${_(t)}>
                <div class="content-wrap">
                    <div class="content">
                        <slot></slot>
                    </div>
                    <div class="overlay-buttons">
                        <slot name="buttons"></slot>
                    </div>
                </div>
                <div class="image">
                    <slot name="image"></slot>
                </div>
            </div>
        `}};Ut([l()],wt.prototype,"theme",2);Ut([l({type:Boolean,converter:Se})],wt.prototype,"overlay",2);Ut([l({type:Boolean,converter:Se})],wt.prototype,"single",2);Ut([l()],wt.prototype,"controls",2);wt=Ut([v("ilw-slide")],wt);const So=O`
  div.columns {
    display: flex;
    column-gap: var(--ilw-columns--gap, 0);
  }

  div.columns.fixed {
    margin: 0 var(--ilw-margin--side, 0);
  }

  div.columns > div {
    flex: 1 0 0;
  }

  div.columns.sidebar-left > div:first-child, div.columns.sidebar-right > div:last-child {
    flex: 0 0 var(--ilw-columns--width--sidebar, 280px);
  }

  div.columns.first2 > div:first-child, div.columns.last2 > div:last-child {
    flex: 2 0 0;
  }

  div.columns.first3 > div:first-child, div.columns.last3 > div:last-child {
    flex: 3 0 0;
  }

  div.columns.middle2 > div {
    flex: 2 0 0;
  }

  div.columns.middle2 > div:first-child, div.columns.middle2 > div:last-child  {
    flex: 1 0 0;
  }

  div.columns.reverse {
      flex-direction: row-reverse;
  }

  @media (max-width: 700px) {
    div.columns.reverse {
      flex-direction: column;
    }
  }

  @media (max-width: 700px) {
    div.columns {
      flex-direction: column;
      row-gap: var(--ilw-columns--gap, 0);
    }
  }
  
  @media (max-width: 700px) {
    div.columns.sidebar-left > div:first-child, div.columns.sidebar-right > div:last-child {
      flex: 1 0 0;
    }
  }

  @container (max-width: 700px) {
    div.columns {
      flex-direction: column;
      row-gap: var(--ilw-columns--gap, 0);
    }
  }

  .columns-outer.fixed {
        left:50%;
        margin-left:-50vw;
        margin-right:-50vw;
        padding-left:0;
        padding-right:0;
        position:relative;
        right:50%;
        width:100vw;
        container-type: inline-size;
        contain: layout;
    }
  
  .columns-outer.blue {
        background-color: var(--ilw-color--background);
        color: var(--ilw-color--text);
  }

  .columns-outer.orange {
      background-color: var(--ilw-color--background);
      color: var(--ilw-color--text);
  }

  .columns-outer.blue-gradient {
      background: var(--ilw-color--background);
      color: var(--ilw-color--text);
  }
  .columns-outer.orange-gradient {
      background: var(--ilw-color--background);
      color: var(--ilw-color--text);
  }
  
  .columns-outer.gray {
      background-color: var(--ilw-color--background);
      color: var(--ilw-color--text);
  }

  ::slotted(*) {
    height: 100%;
    box-sizing: border-box;
  }
`;let Eo=class{constructor(t){this._host=t,this._observer=new MutationObserver(()=>{this._host.requestUpdate()}),t.addController(this)}_refreshInternal(){const t=Array.from(this._host.children),e=Array.from(this._host.shadowRoot.querySelectorAll("slot"));for(const o of e)t.length>0&&o.assign(t.shift())}hostUpdated(){this._refreshInternal()}hostConnected(){this._observer.observe(this._host,{childList:!0})}hostDisconnected(){this._observer.disconnect()}};var Ao=Object.defineProperty,Co=Object.getOwnPropertyDescriptor,nt=(n,t,e,o)=>{for(var i=o>1?void 0:o?Co(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Ao(t,e,i),i};let C=class extends p{constructor(){super(...arguments),this.theme="",this.mode="",this.width="",this.gap="",this.padding="0 0 40px 0",this.reverse=!1,this._observer=new Eo(this)}get _items(){return Array.from(this.children)}get reverseClass(){return this.reverse?"reverse":""}get columnsClass(){return this.mode==="2x1"?"first2":this.mode==="3x1"?"first3":this.mode==="1x2"?"last2":this.mode==="1x3"?"last3":this.mode==="1x2x1"?"middle2":this.mode==="sidebar-left"?"sidebar-left":this.mode==="sidebar-right"?"sidebar-right":""}get paddingStyle(){return this.padding===""?"":`padding: ${this.padding};`}get gapStyle(){return this.gap===""?this.mode==="sidebar-left"||this.mode==="sidebar-right"?"30px":"0":this.gap}get outerWidth(){return this.width==="full"||this.width==="auto"?"fixed":""}get innerWidth(){return this.width==="auto"||this.width==="page"?"fixed":""}render(){return a`
            <style>
                :host {
                    --ilw-columns--gap: ${this.gapStyle};
                }
            </style>
            <div class="columns-outer ${this.theme} ${this.outerWidth}">
                <div class="columns ${this.innerWidth} ${this.columnsClass} ${this.reverseClass}" style="${this.paddingStyle}">
                    ${_e(Array.from(this.children),()=>a`<div><slot></slot></div>`)}
                </div>
            </div>
        `}};C.shadowRootOptions={...p.shadowRootOptions,slotAssignment:"manual"};C.styles=So;nt([l({type:String})],C.prototype,"theme",2);nt([l({type:String})],C.prototype,"mode",2);nt([l({type:String})],C.prototype,"width",2);nt([l({type:String})],C.prototype,"gap",2);nt([l({type:String})],C.prototype,"padding",2);nt([l({type:Boolean})],C.prototype,"reverse",2);C=nt([v("ilw-columns")],C);const zo=O`

.content {
    background: var(--ilw-color--background, white);
}

    .content.fixed {
        left:50%;
        margin-left:-50vw;
        margin-right:-50vw;
        padding-left:0;
        padding-right:0;
        position:relative;
        right:50%;
        width:100vw;
    }

    .content.page {
        margin: var(--ilw-content--main-margin, 0);
    }

    .content.transparent {
        --ilw-color--background: transparent;
    }

.content-inner.fixed {
    margin: var(--ilw-content--main-margin, 0);
}

.content-inner.center {
    text-align: center;
}

.content-inner.right {
    text-align: right;
}

.content.introduction .content-inner, .content.lede .content-inner {
    margin: auto;
    max-width: var(--ilw-content--narrow-max-width);
}

.content.introduction .content-padding, .content.lede .content-padding {
    padding: var(--ilw-content--narrow-padding);
}

.content.inset .content-padding {
    padding: var(--ilw-content--inset-padding);
}

.content.lede .content-padding.decoration {
    border-left: 6px solid var(--ilw-color--control-accent);
    border-right: none;
    border-bottom: none;
}

.content.lede .content-inner.right .content-padding.decoration {
    border-left: none;
    border-right: 6px solid var(--ilw-color--control-accent);
    border-bottom: none;
}

.content.lede .content-inner.center .content-padding.decoration {
    border-left: none;
    border-right: none;
}

.content.lede .content-inner.center .content-padding.decoration .bottom-line {
    display: block;
    margin: 0 auto;
    width: 150px;
    padding-top: 10px;
    border-bottom: 6px solid var(--ilw-color--control-accent);
}

.bottom-line { display: none; }
`;var Po=Object.defineProperty,Oo=Object.getOwnPropertyDescriptor,q=(n,t,e,o)=>{for(var i=o>1?void 0:o?Oo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Po(t,e,i),i};let M=class extends p{constructor(){super(),this.theme="white",this.transparent=!1,this.mode="",this.align="",this.width="",this.decoration=!1,this.padding="",this.theme="white",this.mode="",this.align="",this.width="",this.padding="",this.decoration=!1}static get styles(){return w(zo)}get paddingStyle(){return this.padding==""?"":"padding: "+this.padding+";"}get outerWidth(){return this.width=="full"||this.width=="auto"?"fixed":this.width=="page"?"page":""}get innerWidth(){return this.width=="auto"?"fixed":""}render(){return a`
      <div class="content ${this.mode} ${this.theme} ${this.outerWidth} ${this.transparent?"transparent":""}">
      <div style="${this.paddingStyle}" class="content-inner ${this.innerWidth} ${this.align}">
      <div class="content-padding ${this.decoration?"decoration":""}">
          <slot></slot>
          <div class="bottom-line" role="presentation"></div>
      </div>
      </div>
      </div>
      `}};q([l({type:String})],M.prototype,"theme",2);q([l({type:Boolean})],M.prototype,"transparent",2);q([l({type:String})],M.prototype,"mode",2);q([l({type:String})],M.prototype,"align",2);q([l({type:String})],M.prototype,"width",2);q([l({type:Boolean})],M.prototype,"decoration",2);q([l({type:String})],M.prototype,"padding",2);M=q([v("ilw-content")],M);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let ci=class extends Event{constructor(t,e,o,i){super("context-request",{bubbles:!0,composed:!0}),this.context=t,this.contextTarget=e,this.callback=o,this.subscribe=i??!1}};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Ve=class{constructor(t,e,o,i){if(this.subscribe=!1,this.provided=!1,this.value=void 0,this.t=(r,s)=>{this.unsubscribe&&(this.unsubscribe!==s&&(this.provided=!1,this.unsubscribe()),this.subscribe||this.unsubscribe()),this.value=r,this.host.requestUpdate(),this.provided&&!this.subscribe||(this.provided=!0,this.callback&&this.callback(r,s)),this.unsubscribe=s},this.host=t,e.context!==void 0){const r=e;this.context=r.context,this.callback=r.callback,this.subscribe=r.subscribe??!1}else this.context=e,this.callback=o,this.subscribe=i??!1;this.host.addController(this)}hostConnected(){this.dispatchRequest()}hostDisconnected(){this.unsubscribe&&(this.unsubscribe(),this.unsubscribe=void 0)}dispatchRequest(){this.host.dispatchEvent(new ci(this.context,this.host,this.t,this.subscribe))}};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let To=class{get value(){return this.o}set value(t){this.setValue(t)}setValue(t,e=!1){const o=e||!Object.is(t,this.o);this.o=t,o&&this.updateObservers()}constructor(t){this.subscriptions=new Map,this.updateObservers=()=>{for(const[e,{disposer:o}]of this.subscriptions)e(this.o,o)},t!==void 0&&(this.value=t)}addCallback(t,e,o){if(!o)return void t(this.value);this.subscriptions.has(t)||this.subscriptions.set(t,{disposer:()=>{this.subscriptions.delete(t)},consumerHost:e});const{disposer:i}=this.subscriptions.get(t);t(this.value,i)}clearCallbacks(){this.subscriptions.clear()}};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Lo=class extends Event{constructor(t,e){super("context-provider",{bubbles:!0,composed:!0}),this.context=t,this.contextTarget=e}},Fe=class extends To{constructor(t,e,o){var i,r;super(e.context!==void 0?e.initialValue:o),this.onContextRequest=s=>{if(s.context!==this.context)return;const c=s.contextTarget??s.composedPath()[0];c!==this.host&&(s.stopPropagation(),this.addCallback(s.callback,c,s.subscribe))},this.onProviderRequest=s=>{if(s.context!==this.context||(s.contextTarget??s.composedPath()[0])===this.host)return;const c=new Set;for(const[d,{consumerHost:h}]of this.subscriptions)c.has(d)||(c.add(d),h.dispatchEvent(new ci(this.context,h,d,!0)));s.stopPropagation()},this.host=t,e.context!==void 0?this.context=e.context:this.context=e,this.attachListeners(),(r=(i=this.host).addController)==null||r.call(i,this)}attachListeners(){this.host.addEventListener("context-request",this.onContextRequest),this.host.addEventListener("context-provider",this.onProviderRequest)}hostConnected(){this.host.dispatchEvent(new Lo(this.context,this.host))}};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Mo({context:n}){return(t,e)=>{const o=new WeakMap;if(typeof e=="object")return{get(){return t.get.call(this)},set(i){return o.get(this).setValue(i),t.set.call(this,i)},init(i){return o.set(this,new Fe(this,{context:n,initialValue:i})),i}};{t.constructor.addInitializer(s=>{o.set(s,new Fe(s,{context:n}))});const i=Object.getOwnPropertyDescriptor(t,e);let r;if(i===void 0){const s=new WeakMap;r={get(){return s.get(this)},set(c){o.get(this).setValue(c),s.set(this,c)},configurable:!0,enumerable:!0}}else{const s=i.set;r={...i,set(c){o.get(this).setValue(c),s==null||s.call(this,c)}}}return void Object.defineProperty(t,e,r)}}}/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function jo({context:n,subscribe:t}){return(e,o)=>{typeof o=="object"?o.addInitializer(function(){new Ve(this,{context:n,callback:i=>{e.set.call(this,i)},subscribe:t})}):e.constructor.addInitializer(i=>{new Ve(i,{context:n,callback:r=>{i[o]=r},subscribe:t})})}}const Io="@layer base{:host{--ilw-filter--width: 350px}}div.parent{display:flex;flex-direction:column;gap:1.5rem;background:var(--il-storm-lighter-4);padding:1.875rem 1.25rem;width:var(--ilw-filter--width)}div.parent #ilw-search-heading ::slotted(*){font-family:var(--il-font-sans);color:var(--il-blue);font-size:1.8125rem;font-style:normal;font-weight:700;line-height:2.1875rem;margin:0;padding-bottom:1.25rem}div.line{width:100%;height:1px;padding-bottom:20px;margin-bottom:10px;border-bottom:1px solid var(--il-storm)}.slider button.slider-button{position:relative;display:inline-flex;align-items:center;background:none;margin:0;padding:4px 2px;border:none;text-decoration:none}.slider button.slider-button:focus{outline:none}.slider button.slider-button:focus-visible{background-color:var(--ilw-color--focus--background);outline:2px solid var(--ilw-color--focus--outline)}.slider button.slider-button .slider-box{display:flex;cursor:pointer;box-sizing:border-box;width:50px;height:25px;padding-top:4px;padding-left:4px;background-color:var(--il-storm-lighter-1);transition:background-color .4s;border-radius:13px}.slider button.slider-button:focus .slider-box{outline:2px solid var(--ilw-color--focus--outline)}.slider button.slider-button .slider-toggle{display:block;border-radius:50%;width:17px;height:17px;background-color:#fff;transition:.4s}.slider button.slider-button .text{color:var(--il-blue);font:normal 400 1.25rem / 1.5rem var(--il-font-sans);margin-left:11px}.slider button.slider-button.expanded .slider-box{background-color:var(--il-altgeld)}.slider button.slider-button.expanded .slider-toggle{transform:translate(25px)}button{background:var(--ilw-color--control);color:var(--ilw-color--control-text);border:2px solid var(--ilw-color--control-text);font:700 1.188rem / 1.25rem var(--il-font-sans);display:inline-block;margin:6px 0;padding:12px 20px;text-align:center;text-decoration:none;border-radius:.25em;letter-spacing:.01em;transition:background-color .3s;cursor:pointer;width:fit-content}button:visited{outline:0;background:var(--ilw-color--control);color:var(--ilw-color--control-text);border:2px solid var(--ilw-color--control-text)}button:hover{outline:0;background:var(--ilw-color--control-text);color:var(--ilw-color--control);border:2px solid var(--ilw-color--control-text);text-decoration:underline}button:focus{background-color:var(--ilw-color--focus--background);color:var(--ilw-color--focus--text);border-color:var(--ilw-color--focus--text);text-decoration:underline;outline:var(--ilw-color--focus--outline)}@media screen and (prefers-reduced-motion: reduce){.slider span,.slider span:before{transition:none}}";class No extends EventTarget{constructor(){super(),this.items=new Map,this.values=new Map,this.debugLog=!1,this.submit=Gt(()=>{this.debug("FilterContext submit",this.getValues()),this.dispatchEvent(new CustomEvent("submit",{detail:{values:this.getValues()}}))},100),this.triggerLayoutUpdate=()=>{this.dispatchEvent(new CustomEvent("layout-update"))},this.dispatchItemUpdate=Gt(()=>{this.dispatchEvent(new CustomEvent("item-update",{detail:{values:Object.fromEntries(this.values)}}))},10),this.dispatchAutosubmit=Gt(()=>{this.dispatchEvent(new CustomEvent("autosubmit",{detail:{values:this.getValues()}}))},100)}debug(...t){this.debugLog&&console.log("ilw-filter",...t)}getValues(){return Object.fromEntries(Array.from(this.values.entries()).filter(([,t])=>t!==void 0))}get(t){return this.values.get(t)}register(t){if(this.items.has(t.name)){console.warn(`ilw-filter: Item with name ${t.name} already registered, ignoring.`);return}this.items.set(t.name,t),t.value!==void 0&&this.values.get(t.name)===void 0&&this.values.set(t.name,t.value),this.dispatchItemUpdate()}unregister(t){this.items.delete(t.name),this.values.delete(t.name),this.dispatchItemUpdate()}itemUpdated(t,e,o){this.values.get(t)!==e&&(this.debug("FilterContext itemUpdated",t,e),this.values.set(t,e),this.dispatchItemUpdate(),o&&(this.debug("FilterContext autosubmit",t,e),this.dispatchAutosubmit()))}valueUpdated(t){this.debug("FilterContext valueUpdated",t);for(const[i,r]of Object.entries(t)){this.values.set(i,r);const s=this.items.get(i);s&&s.setValue(r)}const e=new URLSearchParams(window.location.search);for(const i of this.values.keys())if(!t.hasOwnProperty(i)){this.values.delete(i);const r=this.items.get(i);r&&(r.value=void 0,r.query&&e.delete(i))}const o=`${window.location.pathname}?${e.toString()}`;window.history.replaceState({},"",o)}}const di=Symbol("ilw-filter");function Gt(n,t){let e=null;return function(...o){const i=()=>{e=null,n(o)};e&&clearTimeout(e),e=setTimeout(i,t)}}var Ro=Object.defineProperty,Bt=(n,t,e,o)=>{for(var i=void 0,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=s(t,e,i)||i);return i&&Ro(t,e,i),i};let L=class extends p{constructor(){super(),this.name="",this.label="",this.query=!1,this.compact=!1,this.appliedContext=void 0}get id(){return`filter-${this.name}`}setValue(t,e=!0){this.value=t,this.appliedContext?(this.appliedContext.itemUpdated(this.name,t,e),this.query&&e&&setTimeout(()=>{const o=new URLSearchParams(window.location.search),i=this.getAttribute("value");i?o.set(this.name,i):o.delete(this.name);const r=`${window.location.pathname}?${o.toString()}`;window.history.replaceState({},"",r)},1)):console.warn("FilterItem: No context connected, cannot update value.",this.name)}submit(){this.appliedContext?this.appliedContext.submit():console.warn("FilterItem: No context connected, cannot submit values.",this.name)}connect(t){this.appliedContext=t,t.register(this);let e=t.get(this.name);if(t.debug("FilterItem connected",this.tagName,"-",this.name,":",e),e||e===0)this.value=e;else if(this.query){const o=new URLSearchParams(window.location.search).get(this.name);o&&(this.setAttribute("value",o),t.itemUpdated(this.name,this.value,!1))}}disconnect(t){t.unregister(this),this.appliedContext=void 0}connectedCallback(){super.connectedCallback();const t=this.context;t&&this.connect(t)}disconnectedCallback(){const t=this.context;t&&this.disconnect(t),super.disconnectedCallback()}};Bt([l()],L.prototype,"name");Bt([l()],L.prototype,"label");Bt([l({type:Boolean})],L.prototype,"query");Bt([l({type:Boolean})],L.prototype,"compact");Bt([jo({context:di})],L.prototype,"context");var Uo=Object.defineProperty,Bo=Object.getOwnPropertyDescriptor,rt=(n,t,e,o)=>{for(var i=o>1?void 0:o?Bo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Uo(t,e,i),i};let B=class extends p{constructor(){super(),this.context=new No,this.filters="{}",this.register=[],this.toggle=!1,this.allExpanded=!1,this.itemUpdateListener=()=>{this.dispatchValues("filters")},this.autosubmitListener=()=>{this.dispatchValues("autosubmit")},this.submitListener=()=>{this.dispatchValues("submit"),this.dispatchValues("autosubmit")},this.layoutUpdateListener=Gt(()=>{setTimeout(()=>{const t=this.querySelectorAll("ilw-filter-checkboxessimple"),e=t!=null&&t.length?Array.from(t).map(o=>!o.compact||!o.isCollapsed()):[!1];!this.allExpanded&&e.every(o=>o)?this.allExpanded=!0:this.allExpanded&&e.every(o=>!o)&&(this.allExpanded=!1)})},50),this.toggleListener=t=>{var o;const e=((o=t.target.closest("button"))==null?void 0:o.getAttribute("aria-expanded"))!=="true";this.allExpanded=e,this.querySelectorAll("ilw-filter-checkboxessimple").forEach(i=>{e?i.expand():i.collapse()})}}static get styles(){return w(Io)}dispatchValues(t){const e=this.context.getValues(),o=JSON.stringify(e);this.filters!==o&&(this.context.debug("Filter "+t,this.filters,o),this.filters=o),this.dispatchEvent(new CustomEvent(t,{detail:{values:e}}))}connectedCallback(){var t;if(super.connectedCallback(),this.context.addEventListener("item-update",this.itemUpdateListener),this.context.addEventListener("autosubmit",this.autosubmitListener),this.context.addEventListener("submit",this.submitListener),this.context.addEventListener("layout-update",this.layoutUpdateListener),this.filters&&this.filters!=="{}"){this.context.debug("Filter connected filters",this.filters);let e=null;try{e=JSON.parse(this.filters)}catch(o){console.error("Invalid JSON given to ilw-filter when connected",o)}e&&this.context.valueUpdated(e)}this.allExpanded=!!((t=this.toggleElement)!=null&&t.checked)}disconnectedCallback(){this.context.removeEventListener("item-update",this.itemUpdateListener),this.context.removeEventListener("autosubmit",this.autosubmitListener),this.context.removeEventListener("submit",this.submitListener),this.context.addEventListener("layout-update",this.layoutUpdateListener),super.disconnectedCallback()}updated(t){if(super.updated(t),t.has("filters")&&t.get("filters")){this.context.debug("Filter value updated",this.filters);let e=null;try{e=JSON.parse(this.filters)}catch(o){console.error("Invalid JSON given to ilw-filter",o)}e&&this.context.valueUpdated(e)}if(t.has("register")){this.context.debug("Filter register updated",this.register);for(const e of this.register){const o=document.getElementById(e);o instanceof L?o.connect(this.context):this.context.debug("Filter register item not found",e)}}}toggleResetAll(){window.location.href=window.location.origin+window.location.pathname}renderToggle(){return a`<div class="slider">
            <button
                type="button"
                class="slider-button ${this.allExpanded?"expanded":"collapsed"}"
                aria-expanded=${this.allExpanded?"true":"false"}
                @click=${this.toggleListener}
            >
                <span class="slider-box" aria-hidden="true">
                    <span class="slider-toggle"></span>
                </span>
                <span class="text">
                    ${this.allExpanded?"Collapse All":"Expand All"}
                </span>
            </button>
        </div>`}render(){return a`
            <div class="parent">
                <form
                    id="ilw-filter-form"
                    role="search"
                    aria-labelledby="ilw-search-heading"
                >
                    <div id="ilw-search-heading">
                        <slot name="heading"></slot>
                    </div>
                    ${this.toggle?this.renderToggle():""}
                    <div role="presentation" class="line"></div>
                    <slot></slot>
                </form>
                <button @click=${this.toggleResetAll}>Reset All</button>
            </div>
        `}};rt([Mo({context:di})],B.prototype,"context",2);rt([l({reflect:!0})],B.prototype,"filters",2);rt([l({converter:{fromAttribute:n=>{try{return JSON.parse(n)}catch(t){return console.error("Invalid JSON list for register given to ilw-filter",t),[]}},toAttribute(n){return JSON.stringify(n)}}})],B.prototype,"register",2);rt([l({type:Boolean})],B.prototype,"toggle",2);rt([ot(".slider-button")],B.prototype,"toggleElement",2);rt([T()],B.prototype,"allExpanded",2);B=rt([v("ilw-filter")],B);const Ho="@layer base{:host{--ilw-filter--width: 350px}}div{width:var(--ilw-filter--width)}input{font:1rem/1.125rem var(--il-font-sans);padding:10px;border:1px solid var(--il-storm);background:url(//cdn.brand.illinois.edu/icons/solid/orange/search.png) no-repeat scroll calc(100% - 10px) 9px;width:var(--ilw-filter--width);background-clip:padding-box;background-size:21px;background-color:#fff}input::placeholder{font-style:italic;color:var(--il-storm)}input:focus{outline:var(--ilw-link--focus-outline)}label.hidden{position:absolute!important;margin:-1px!important;padding:0!important;height:1px!important;width:1px!important;clip:rect(1px,1px,1px,1px)!important;clip-path:inset(50%)!important;overflow:hidden!important}";var Do=Object.defineProperty,Vo=Object.getOwnPropertyDescriptor,oe=(n,t,e,o)=>{for(var i=o>1?void 0:o?Vo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Do(t,e,i),i};let jt=class extends L{constructor(){super(),this.placeholder="",this.hideLabel=!1,this.value=void 0,this.inputListener=t=>{const e=t.target;this.setValue(e.value,!1)},this.keydownListener=t=>{t.key=="Enter"&&this.submit()}}static get styles(){return w(Ho)}render(){return a`
            <div>
                <label class="${this.hideLabel?"hidden":""}" for=${this.id}>${this.label}</label>
                <input
                    id=${this.id}
                    type="search"
                    placeholder=${this.placeholder}
                    name=${this.name}
                    value=${this.value??""}
                    @input=${this.inputListener}
                    @keydown=${this.keydownListener}
                />
            </div>
        `}};oe([l()],jt.prototype,"placeholder",2);oe([l()],jt.prototype,"hideLabel",2);oe([l({reflect:!0,useDefault:!0})],jt.prototype,"value",2);jt=oe([v("ilw-filter-search")],jt);var Fo=Object.defineProperty,qo=Object.getOwnPropertyDescriptor,hi=(n,t,e,o)=>{for(var i=o>1?void 0:o?qo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Fo(t,e,i),i};let ue=class extends L{constructor(){super(),this.value=void 0,this.valueUpdateListener=t=>{const e=t.target;this.setValue(e.value)}}render(){return a`
            <input
                type="hidden"
                name=${this.name}
                value=${this.value}
                @change=${this.valueUpdateListener}
            />
        `}};hi([l({reflect:!0,useDefault:!0})],ue.prototype,"value",2);ue=hi([v("ilw-filter-hidden")],ue);const Wo='@layer base;details{padding:.625rem 0}summary{display:flex;margin:0 0 .25rem;padding:0 2px;align-items:center;align-self:stretch;gap:.375rem;font:normal 700 1.125rem / 1.875rem var(--il-font-sans)}summary:hover{cursor:pointer;color:var(--ilw-link--focused-color);text-decoration:underline}summary:hover svg{fill:var(--ilw-link--focused-color)}summary:focus-visible{background:var(--ilw-link--focus-background-color);color:var(--ilw-link--focus-color)}summary svg{width:16px;height:16px;padding:0 20px}summary span{flex-grow:1}details[open] summary svg{transform:rotate(180deg)}div.checkbox{display:flex;column-gap:.375rem;align-items:start;position:relative}div.toggle{display:flex;column-gap:.375rem;align-items:start;position:relative;margin-bottom:10px;padding:2px 0 0 2px}div.toggle.togglefocus{background-color:var(--ilw-link--focus-background-color);box-shadow:0 0 0 3px var(--ilw-link--focus-background-color);outline:2px solid var(--ilw-color--focus--outline)}.group{padding-left:2px}input[type=checkbox]{margin:5px 0 0;padding:0;width:18px;height:18px;box-sizing:border-box;flex:22px 0 0;accent-color:var(--il-blue)}input[type=checkbox]:focus-visible{background-color:var(--ilw-link--focus-background-color);outline-color:var(--il-blue);outline-offset:4px;box-shadow:0 0 0 3px var(--ilw-link--focus-background-color)}label{font:normal 400 1.125rem / 1.875rem var(--il-font-sans);margin:0;cursor:pointer}label.toggle-slider-label{padding-left:5px}.toggle-slider{position:relative;display:inline-block;width:60px;height:28px}.toggle-slider input[type=checkbox]{z-index:10;position:relative;color:transparent;width:60px;height:28px;background:transparent;border:transparent;opacity:0;cursor:pointer}.toggle-slider>input[role=switch]{margin-top:0}.toggle-slider>span .toggle-container{position:absolute;cursor:pointer;background-color:var(--il-storm-lighter-1);transition:.2s;border-radius:28px;inset:0}.toggle-slider>span .toggle-container:before{position:absolute;content:"";height:20px;width:20px;left:4px;bottom:4px;background-color:#fff;transition:.2s;border-radius:50%}.toggle-slider input:checked+span .toggle-container:before{transform:translate(32px)}.toggle-slider input:focus+span span{outline:3px solid var(--il-blue)}.toggle-slider input:checked+span .toggle-container{background-color:var(--il-altgeld)}@media screen and (prefers-reduced-motion: reduce){.toggle-slider span,.toggle-slider span:before{transition:none}}';function pi(n){return function(t){if(!t)return[];try{if(t.startsWith("[")&&!t.startsWith("[-]")){const e=JSON.parse(t);return Array.isArray(e)&&e.every(o=>typeof o=="string")?e:(console.warn(`${n}: JSON for allValues was not a list of strings. Using empty list.`),[])}if(t.startsWith("{")){const e=JSON.parse(t);return typeof e=="object"&&e!==null?Object.entries(e).map(([o,i])=>typeof i=="string"?[o,i]:(console.warn(`${n}: Value for key ${o} is not a string, skipping.`),null)).filter(o=>!!o):(console.warn(`${n}: JSON for allValues was not an object. Using empty list.`),[])}return t.split("[-]")}catch(e){return console.warn(`${n}: Failed to parse value ${t}, using empty list.`,e),[]}}}var Go=Object.defineProperty,Jo=Object.getOwnPropertyDescriptor,$t=(n,t,e,o)=>{for(var i=o>1?void 0:o?Jo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Go(t,e,i),i};let X=class extends L{constructor(){super(),this.value=void 0,this.allValues=void 0,this.toggles=!1,this.valueUpdateListener=()=>{let t=[];Array.from(this.inputs.values()).forEach(e=>{e.checked&&t.push(e.value)}),this.setValue(t.join("[-]"))},this.toggleListener=()=>{var t;(t=this.context)==null||t.triggerLayoutUpdate()}}static get styles(){return w(Wo)}isCollapsed(){return!this.details||!this.details.hasAttribute("open")}collapse(){this.details&&this.details.removeAttribute("open")}expand(){this.details&&this.details.setAttribute("open","open")}renderCheckbox(t,e){var s;const o=typeof t=="string"?t:t[0],i=typeof t=="string"?t:t[1];let r=!!((s=this.value)!=null&&s.includes(o));return this.toggles?a`
                <div class="toggle">
                    <div class="toggle-slider">
                        <input
                            type="checkbox"
                            id="${this.id+e}"
                            value="${o}"
                            @input=${this.valueUpdateListener}
                            @focus=${this.focusToggle}
                            @blur=${this.blurToggle}
                            .checked=${r}
                            role="switch"
                        />
                        <span>
                            <span class="toggle-container"></span>
                        </span>
                    </div>
                    <label class="toggle-slider-label" for="${this.id+e}">${i}</label>
                </div>
            `:a`
                <div class="checkbox">
                    <input
                        type="checkbox"
                        id="${this.id+e}"
                        value="${o}"
                        @input=${this.valueUpdateListener}
                        .checked=${r}
                    />
                    <label for="${this.id+e}">${i}</label>
                </div>
            `}renderChevron(){return a`<svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
        >
            <path
                d="M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z"
            />
        </svg>`}focusToggle(t){var e,o,i;(i=(o=(e=t.target)==null?void 0:e.parentElement)==null?void 0:o.parentElement)==null||i.classList.add("togglefocus")}blurToggle(t){var e,o,i;(i=(o=(e=t.target)==null?void 0:e.parentElement)==null?void 0:o.parentElement)==null||i.classList.remove("togglefocus")}firstUpdated(){var t;(t=this.renderRoot.querySelector("details"))==null||t.addEventListener("toggle",this.toggleListener)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this.renderRoot.querySelector("details"))==null||t.removeEventListener("toggle",this.toggleListener)}render(){var t,e;return this.compact?a`
                <details>
                    <summary>
                        <span id="${this.id+"-legend"}">${this.label} </span>${this.renderChevron()}
                    </summary>
                    <div class="group" role="group" aria-labelledby="${this.id+"-legend"}">
                        ${(t=this.allValues)==null?void 0:t.map((o,i)=>this.renderCheckbox(o,i))}
                    </div>
                </details>
            `:a`
            <div>
                <div class="legend">
                    <span id="${this.id+"-legend"}">${this.label} </span>${this.renderChevron()}
                </div>
                <div role="group" aria-labelledby="${this.id+"-legend"}">
                    ${(e=this.allValues)==null?void 0:e.map((o,i)=>this.renderCheckbox(o,i))}
                </div>
            </div>
        `}};$t([l({reflect:!0,useDefault:!0})],X.prototype,"value",2);$t([l({useDefault:!0,converter:{fromAttribute:pi("ilw-filter-checkboxessimple")}})],X.prototype,"allValues",2);$t([l({useDefault:!0})],X.prototype,"toggles",2);$t([ti("input")],X.prototype,"inputs",2);$t([ot("details")],X.prototype,"details",2);X=$t([v("ilw-filter-checkboxessimple")],X);const Yo=`@layer base;div.dropdown{display:flex;align-items:center;padding:0;margin:0;flex-direction:column}select{margin:0;border-radius:5px;padding:10px;font:1rem / 1.125rem var(--il-font-sans);background-color:#fff;border:thin var(--il-blue) solid;width:100%;box-sizing:border-box;-webkit-appearance:none;-moz-appearance:none;appearance:none;background-image:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512' width='18' height='18' ><path fill='%23ff5f05' d='M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z'></path></svg>");background-repeat:no-repeat;background-position-x:calc(100% - 18px);background-position-y:10px}select:focus{background-color:var(--il-storm-lighter-4);outline:3px solid var(--il-altgeld)}label{padding:0 0 .25rem;align-items:center;align-self:stretch;gap:.375rem;font:normal 700 1.125rem / 1.875rem var(--il-font-sans);cursor:pointer}label.hidden{position:absolute!important;margin:-1px!important;padding:0!important;height:1px!important;width:1px!important;clip:rect(1px,1px,1px,1px)!important;clip-path:inset(50%)!important;overflow:hidden!important}`;var Ko=Object.defineProperty,Zo=Object.getOwnPropertyDescriptor,Ht=(n,t,e,o)=>{for(var i=o>1?void 0:o?Zo(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Ko(t,e,i),i};let ft=class extends L{constructor(){super(),this.placeholder="",this.hideLabel=!1,this.value=void 0,this.allValues=void 0,this.valueUpdateListener=t=>{const e=t.target;this.setValue(e.value)}}static get styles(){return w(Yo)}renderPlaceholder(t){return t===void 0||t===""?a``:a`<option value="">${t}</option>`}render(){var t;return a`
            <div class="dropdown">
                <label class="${this.hideLabel?"hidden":""}" for=${this.id}>${this.label}</label>
                <select
                    id=${this.id}
                    name=${this.name}
                    @input=${this.valueUpdateListener}
                    value=${ei(this.value)}>
                    ${this.renderPlaceholder(this.placeholder)}
                    ${(t=this.allValues)==null?void 0:t.map(e=>{const o=typeof e=="string"?e:e[0],i=typeof e=="string"?e:e[1];return a`<option ?selected="${this.value===o}" value="${o}">${i}</option>`})}
                </select>
            </div>
        `}};Ht([l()],ft.prototype,"placeholder",2);Ht([l()],ft.prototype,"hideLabel",2);Ht([l({reflect:!0,useDefault:!0})],ft.prototype,"value",2);Ht([l({useDefault:!0,converter:{fromAttribute:pi("ilw-filter-dropdownsimple")}})],ft.prototype,"allValues",2);ft=Ht([v("ilw-filter-dropdownsimple")],ft);const Qo='@layer base;:host{display:block}.footer{display:block;container-type:inline-size}.section-container{padding-top:1.875rem;padding-bottom:1.875rem;padding-left:var(--ilw-footer-padding-left);padding-right:var(--ilw-footer-padding-right)}.site.section-container{background-color:var(--il-storm-lighter-4);color:var(--il-blue);border-top:.5rem solid var(--il-blue);padding-bottom:2.125rem}.site.section,.campus.section,.legal.section{margin:0 var(--ilw-margin--side, 0)}.section-grid{display:grid;grid-template-columns:auto;grid-auto-rows:auto auto auto auto;grid-template-areas:"site-name" "contact" "actions" "content";grid-gap:27px}.section-grid--no-action{grid-auto-rows:auto auto auto;grid-template-areas:"site-name" "contact" "content"}.section-grid .contact{grid-area:contact}.section-grid .site-name{grid-area:site-name}.section-grid .actions{grid-area:actions;justify-self:start}.section-grid .content{grid-area:content}.campus.section-container{background-color:var(--il-blue);color:#fff;border-top:.5rem solid var(--il-orange)}.campus .logo{position:relative;margin:0;padding:.75rem .25rem 3.75rem}.campus .logo a{display:block;position:relative;width:9.4375rem;height:1.5625rem}.campus .logo svg{display:block;position:relative;width:100%;height:100%}.campus .logo a:hover{outline:2px dotted}.campus svg .illinois{fill:#fff}.campus svg .block-i .fill{fill:var(--il-orange)}.campus svg .block-i .outline{fill:#fff}.campus .sections{display:grid;grid-template-columns:1fr;grid-gap:2rem 1.25rem}.campus h3{margin:0 0 .5rem;padding:0;font:600 1.5rem/1.5 var(--il-font-sans)}.campus ul{margin:0;padding:0;list-style:none}.campus li{margin:0;padding:.5rem 0;list-style:none}.campus a{color:#fff;font:400 1.125rem/1.5rem var(--il-font-sans);text-decoration:none}.campus a:hover,.campus a:focus{text-decoration:underline}.campus a:focus{fill:var(--ilw-link--focus-color);background-color:var(--ilw-link--focus-background-color);outline:var(--ilw-link--focus-outline);color:var(--il-blue)}.legal.section-container{background-color:var(--il-blue);color:#fff;border-top:.5rem solid var(--il-industrial-darker-2)}.legal a{display:block;padding:.3125rem;color:#fff;font:400 1rem/1 var(--il-font-sans);text-decoration:underline}.legal a:hover{outline:2px dotted}.legal a:focus{fill:var(--ilw-link--focus-color);background-color:var(--ilw-link--focus-background-color);outline:var(--ilw-link--focus-outline);color:var(--il-blue)}.cookies-button-and-links{display:flex;flex-direction:column;justify-content:flex-start;align-items:center;gap:1.875rem}@container (min-width: 600px){.cookies-button-and-links{flex-direction:row}}@container (min-width: 960px){.section-grid{grid-template-columns:1fr 2fr;grid-auto-rows:auto auto;grid-template-areas:"site-name actions" "contact content"}.section-grid--no-action .content{grid-row-start:1;grid-row-end:4;grid-column-start:2;grid-column-end:2}.section-grid .actions{justify-self:end}.campus .sections{grid-template-columns:1fr 1fr 1fr}button[slot=cookies-button],a[slot=cookies-button],.ot-sdk-show-settings{background-color:var(--il-industrial-darker-2);color:#fff;border:2px solid white;font:700 1.188rem / 1.25rem var(--il-font-sans);display:inline-block;margin:6px 0;padding:12px 20px;text-align:center;text-decoration:none;border-radius:.25em;letter-spacing:.01em;transition:background-color .3s;cursor:pointer}:is(button[slot=cookies-button],a[slot=cookies-button],.ot-sdk-show-settings):visited{outline:0;background-color:var(--ilw-button--background-color);color:var(--ilw-button--foreground-color);border:2px solid var(--ilw-button--border-color)}:is(button[slot=cookies-button],a[slot=cookies-button],.ot-sdk-show-settings):hover{outline:0;background-color:#fff;color:var(--il-blue);text-decoration:underline}:is(button[slot=cookies-button],a[slot=cookies-button],.ot-sdk-show-settings):focus{background-color:var(--ilw-link--focus-background-color);color:var(--ilw-link--focus-color);border-color:var(--ilw-link--focus-color);text-decoration:underline;outline:var(--ilw-link--focus-outline)}:is(button[slot=cookies-button],a[slot=cookies-button],.ot-sdk-show-settings):active{background-color:var(--ilw-button--active-background-color);color:var(--ilw-button--active-color);border-color:var(--ilw-button--active-border-color);outline:solid var(--ilw-button--active-border-color) 2px}}',Xo=a`<svg role="img" viewBox="0 0 151 26" xmlns="http://www.w3.org/2000/svg">
    <title>Illinois</title>
    <g class="block-i">
      <path class="outline" d="M17.89,6.96V0H0v6.96h3.98v11.93H0v6.96h17.89v-6.96h-3.98V6.96H17.89z M13.91,19.88h2.98v4.97H0.99v-4.97
h2.98c0.55,0,0.99-0.45,0.99-0.99V6.96c0-0.55-0.45-0.99-0.99-0.99H0.99V0.99h15.9v4.97h-2.98c-0.55,0-0.99,0.44-0.99,0.99
v11.93C12.92,19.43,13.36,19.88,13.91,19.88"/>
      <path class="fill" d="M13.91,5.96h2.98V0.99H0.99v4.97h2.98c0.55,0,0.99,0.44,0.99,0.99v11.93c0,0.55-0.45,0.99-0.99,0.99H0.99
v4.97h15.9v-4.97h-2.98c-0.55,0-0.99-0.45-0.99-0.99V6.96C12.92,6.41,13.36,5.96,13.91,5.96"/>
    </g>
    <g class="illinois">
      <path d="M31.89,22.43V3.52h4.16v18.91H31.89z"/>
      <path d="M40.99,22.43V3.52h4.16v15.13h9.43v3.78H40.99z"/>
      <path d="M57.62,22.43V3.52h4.16v15.13h9.43v3.78H57.62z"/>
      <path d="M74.35,22.43V3.52h4.16v18.91H74.35z"/>
      <path d="M96.71,22.43l-9.16-12.02v12.02h-4.11V3.52h3.84l8.86,11.64V3.52h4.11v18.91H96.71z"/>
      <path d="M114.21,22.76c-5.83,0-10.02-4.35-10.02-9.72v-0.05c0-5.38,4.24-9.78,10.08-9.78
c5.83,0,10.02,4.35,10.02,9.72v0.05C124.28,18.35,120.04,22.76,114.21,22.76z M119.93,12.98c0-3.24-2.38-5.94-5.73-5.94
c-3.35,0-5.67,2.65-5.67,5.89v0.05c0,3.24,2.38,5.94,5.73,5.94c3.35,0,5.67-2.65,5.67-5.89V12.98z"/>
      <path d="M128.31,22.43V3.52h4.16v18.91H128.31z"/>
      <path d="M144.06,22.7c-2.86,0-5.75-1-8.02-3.03l2.46-2.94c1.7,1.4,3.48,2.3,5.65,2.3c1.7,0,2.73-0.68,2.73-1.78
v-0.05c0-1.05-0.65-1.59-3.81-2.4c-3.81-0.97-6.27-2.03-6.27-5.78V8.95c0-3.43,2.76-5.7,6.62-5.7c2.76,0,5.11,0.86,7.02,2.4
l-2.16,3.13c-1.67-1.16-3.32-1.86-4.92-1.86c-1.59,0-2.43,0.73-2.43,1.65v0.05c0,1.24,0.81,1.65,4.08,2.49
c3.84,1,6,2.38,6,5.67v0.05C151,20.59,148.14,22.7,144.06,22.7z"/>
    </g>
  </svg>`;var tn=Object.defineProperty,_t=(n,t,e,o)=>{for(var i=void 0,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=s(t,e,i)||i);return i&&tn(t,e,i),i};let st=class extends p{constructor(){super(),this.TagName="ilw-footer",this._defaultSource="Illinois_App",this._sectionClasses={"section-grid--no-action":!1},this.source=this._defaultSource,this._data=void 0}static get styles(){return w(Qo)}connectedCallback(){super.connectedCallback(),this.loadData(),this._utm=this.generateUtm()}async loadData(){const t=await fetch(((window.__FHF_ROOT__||"/")+"vendor/cdn.brand.illinois.edu/data/footer.json"));this._data=await t.json()}renderCampusSections(){if(this._data===void 0)return;const t=this._data.illinois.sections.map(e=>a`<div class="section">
          <h3>${e.label}</h3>
          ${this.renderCampusLinks(e.links)}
        </div>`);return a`<div class="sections">${t}</div>`}renderCampusLinks(t){const e=t.map(o=>a`<li><a href="${o.href}?${this._utm}">${o.label}</a></li>`);return a`<ul>${e}</ul>`}renderCampusFooter(){return a`
        <div class="campus section-container">
          <div class="campus section">
            <h2 class="logo">
              <a href="https://illinois.edu/?${this._utm}">${Xo}</a>
            </h2>
            ${this.renderCampusSections()}
          </div>
        </div>`}renderLegalFooter(){return a`
        <div class="legal section-container">
          <div class="legal section">
            <div class="cookies-button-and-links">
              <slot name="cookies-button"></slot>
              <a href="https://www.vpaa.uillinois.edu/resources/web_privacy?${this._utm}">Privacy</a>
              <a href="https://illinois.edu/copyright/?${this._utm}">Copyright</a>
              <slot name="legal-link"></slot>
              <a href="https://illinois.edu/about/accessibility/?${this._utm}">Accessibility</a>
            </div>
          </div>
        </div>`}renderSiteFooter(){return a`
        <div class="site section-container">
          <div class="site section section-grid ${_(this._sectionClasses)}">
            <div class="site-name">
              <slot name="site-name"></slot>
            </div>
            
            <div class="contact">
              <div class="social">
                <slot name="social"></slot>
              </div>
              <div class="address">
                <slot name="address"></slot>
              </div>
              <div class="primary-unit">
                <slot name="primary-unit"></slot>
              </div>
            </div>
            <div class="actions">
              <slot name="actions"></slot>
            </div>
            <div class="content">
              <slot></slot>
            </div>
          </div>
        </div>`}render(){return a`
        <footer class="footer">
          ${this.renderSiteFooter()}
          ${this.renderCampusFooter()}
          ${this.renderLegalFooter()}
        </footer>
      `}firstUpdated(t){(this._actions===void 0||this._actions.length<=0)&&(this._sectionClasses["section-grid--no-action"]=!0),(this._cookiesButton===void 0||this._cookiesButton.length===0)&&(console.warn("No cookie banner found. Assigning standard Illinois cookie banner."),this.generateCookieBanner())}generateCookieBanner(){const t=document.createElement("button");t.id="ot-sdk-btn",t.classList.add("ot-sdk-show-settings","ilw-button"),t.setAttribute("slot","cookies-button"),t.innerText="About Cookies";const e=document.getElementsByTagName(this.TagName);if(!e){console.error("footer component not found");return}e[0].appendChild(t);const o=document.createElement("script");o.innerText="function OptanonWrapper() {}",document.head.appendChild(o);const i=document.createElement("script");i.src="https://onetrust.techservices.illinois.edu/scripttemplates/otSDKStub.js",i.id="cookie-js",i.setAttribute("data-domain-script","uiuc"),document.head.appendChild(i)}generateUtm(){return`utm_source=${this.source}&utm_medium=web&utm_campaign=Footer`}};_t([l({attribute:!0,reflect:!0})],st.prototype,"source");_t([l({attribute:!1})],st.prototype,"_data");_t([l({attribute:!1})],st.prototype,"_utm");_t([ke({slot:"actions"})],st.prototype,"_actions");_t([ke({slot:"cookies-button"})],st.prototype,"_cookiesButton");_t([l({attribute:!1})],st.prototype,"_sectionClasses");customElements.get("ilw-footer")||customElements.define("ilw-footer",st);const en=O`
  ul.grid {
    display: grid;
    list-style: none;
    grid-gap: var(--ilw-grid--gap, 10px);
    margin: 0;
    padding: 0;
  }

  ul.grid li {
    list-style: none;
    display: flex;
    width: 100%;
  }

  ul.grid li > div {
    flex-grow: 1;
  }

  ul.grid.fixed {
    margin: 0 var(--ilw-margin--side, 0);
  }

  .grid-outer {
      background-color: var(--ilw-color--background);
  }

  .grid-outer.fixed {
        left: 50%;
        margin-left: calc(-50vw + 10px);
        margin-right: calc(-50vw + 10px);
        padding-left: 0;
        padding-right: 0;
        position: relative;
        right: 50%;
        width: calc(100vw - 20px);
    }


  ::slotted(*) {
    height: 100%;
    box-sizing: border-box;
  }
`;let on=class{constructor(t){this.host=t,this.host.addController(this),this.observer=new MutationObserver(()=>{this.host.requestUpdate()})}_refreshInternal(){var e;let t=Array.from(this.host.children);if((e=this.host)!=null&&e.shadowRoot){let o=Array.from(this.host.shadowRoot.querySelectorAll("slot"));for(let i of o)if(t.length>0){let r=t.shift();r&&i.assign(r)}}}hostUpdated(){this._refreshInternal()}hostConnected(){this.observer.observe(this.host,{childList:!0})}disconnect(){this.observer.disconnect()}};var nn=Object.defineProperty,rn=Object.getOwnPropertyDescriptor,St=(n,t,e,o)=>{for(var i=o>1?void 0:o?rn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&nn(t,e,i),i};let H=class extends p{constructor(){super(),this.theme="",this.innerwidth="",this.width="",this.gap="",this.padding="",this.manual=new on(this),this.theme="",this.innerwidth="250px",this.width="",this.gap="",this.padding="0 0 40px 0"}static get styles(){return en}get paddingStyle(){return this.padding==""?"":"padding: "+this.padding+";"}get gapStyle(){return this.gap==""?"10px":this.gap}get templateColumnStyle(){return`grid-template-columns: repeat(auto-fit, minmax(${this.innerwidth}, 1fr));`}get outerWidth(){return this.width=="full"||this.width=="auto"?"fixed":""}get gridWidth(){return this.width=="auto"||this.width=="page"?"fixed":""}render(){return a`
      <style>:host { --ilw-grid--gap: ${this.gapStyle}; } </style>
      <div class="grid-outer ${this.theme} ${this.outerWidth}">
          <ul class="grid ${this.gridWidth}" style="${this.templateColumnStyle} ${this.paddingStyle}">
            ${_e(Array.from(this.children),()=>a`<li><div><slot></slot></div></li>`)}
          </ul>
      </div>
      `}};H.shadowRootOptions={...p.shadowRootOptions,slotAssignment:"manual"};St([l()],H.prototype,"theme",2);St([l()],H.prototype,"innerwidth",2);St([l()],H.prototype,"width",2);St([l()],H.prototype,"gap",2);St([l()],H.prototype,"padding",2);H=St([v("ilw-grid")],H);const sn='@layer base;:host{display:block}.main{display:grid;margin:0 calc(var(--ilw-margin--side, 0) - 8px)}.full.header .main{grid-template-columns:0px 435px auto auto 355px 0px;grid-template-rows:63px auto auto auto;grid-template-areas:". illinois links links links ." ". identity identity identity search ." "nav nav nav nav nav nav"}.compact.header .main{grid-template-columns:0px auto 60px 0px;grid-template-rows:63px auto;grid-template-areas:". illinois illinois ." ". identity toggle ."}.illinois{grid-area:illinois}.illinois a{all:initial;position:relative;top:-8px;display:block;width:44px;height:51px;overflow:hidden;cursor:pointer}.illinois .block-i{display:block;width:44px;height:51px;position:absolute;top:0;left:0;background:var(--il-blue)}.illinois .block-i svg{display:block;position:absolute;width:22px;height:31px;left:10px;top:10px}.illinois .block-i .outline{fill:#fff}.illinois .block-i .fill{fill:var(--il-orange)}.illinois .wordmark{display:block;width:379px;height:11px;position:absolute;top:21px;left:55px;z-index:10}.illinois .wordmark svg{display:block;position:relative;width:100%;height:100%;fill:var(--il-blue)}.illinois a:hover .wordmark svg{fill:var(--il-altgeld)}.illinois a:hover .wordmark:after{content:"";display:block;width:100%;height:1px;background-color:var(--il-altgeld);position:absolute;bottom:-2px;left:0}.illinois a:focus .wordmark svg{fill:var(--ilw-link--focus-color);background-color:var(--ilw-link--focus-background-color);outline:var(--ilw-link--focus-outline)}.links{grid-area:links}.identity{grid-area:identity;padding-bottom:20px;padding-left:9px}.search{grid-area:search}.nav{grid-area:nav}.menu-toggle{grid-area:toggle;justify-self:end;align-self:center;padding-bottom:20px}.menu-toggle button{all:initial;display:inline-block;cursor:pointer}.menu-toggle .button{all:initial;display:inline-block;position:relative;width:2.25rem;height:2.25rem;background:var(--il-blue);color:#fff;text-transform:uppercase;border-radius:.25rem;cursor:pointer;border:1px solid var(--il-blue)}.menu-toggle button:hover .button,.menu-toggle button:focus .button{background:#fff;color:var(--il-blue);border:1px solid var(--il-blue)}.menu-toggle .icon{position:absolute;left:.25rem;top:.25rem;display:block;width:1.75rem;height:1.75rem}.menu-toggle .icon svg{position:absolute;left:0;top:0;width:100%;height:100%;fill:currentColor}.menu-toggle .label{position:absolute;top:0;left:0;display:block;width:1px;height:1px;overflow:hidden;text-indent:300%;white-space:nowrap}.menu{display:none;background:#e8e9eb}.expanded.header .menu{display:block}.hide{display:none}@media (min-width: 600px){.compact.header .main{grid-template-columns:0px auto 120px 0px;grid-template-rows:63px auto;grid-template-areas:". illinois illinois ." ". identity toggle ."}.illinois a{width:445px}.menu-toggle .button{width:auto}.menu-toggle .label{position:relative;width:auto;height:auto;overflow:visible;text-indent:0;padding:0 .75rem 0 2.25rem;font:600 1.25rem/2.25rem var(--il-font-sans)}}@media (min-width: 990px){.search{width:290px;margin-left:auto}}@media (min-width: 1200px){.main{margin:0 var(--ilw-margin--side, 0)}.full.header .main{grid-template-columns:0 435px 135px 215px 1fr 0;grid-template-areas:". illinois links links links ." ". identity identity identity search ." "nav nav nav nav nav nav"}}';var ln=Object.defineProperty,an=Object.getOwnPropertyDescriptor,lt=(n,t,e,o)=>{for(var i=o>1?void 0:o?an(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&ln(t,e,i),i};let D=class extends p{static get styles(){return w(sn)}constructor(){super(),this.source="Illinois_App",this.compact=!1,this.expanded=!1,this.menu="",this._menuVisible="",this._hasMenu="",this.handleWindowClick=this.handleWindowClick.bind(this),this.handleWindowKeydown=this.handleWindowKeydown.bind(this),this.handleWindowResize=this.handleWindowResize.bind(this)}connectedCallback(){super.connectedCallback(),this.setAttribute("data-initialized","1"),window.addEventListener("click",this.handleWindowClick),window.addEventListener("keydown",this.handleWindowKeydown),window.addEventListener("resize",this.handleWindowResize),this.setCompactModeBasedOnWidth()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("click",this.handleWindowClick),window.removeEventListener("keydown",this.handleWindowKeydown),window.removeEventListener("resize",this.handleWindowResize)}handleWindowClick(n){this.compact&&this.expanded&&!this.contains(n.target)&&(this.expanded=!1)}handleWindowKeydown(n){this.compact&&n.key==="Escape"&&this.expanded&&(this.expanded=!1)}handleWindowResize(){this.setCompactModeBasedOnWidth()}handleToggleClick(){this.expanded=!this.expanded}hasMenuContents(){return this.menu!="none"}getUtmSource(){return this.source||"Illinois_App"}setCompactModeBasedOnWidth(){this.offsetWidth<990?this.compact||(this.compact=!0):this.compact&&(this.compact=!1)}renderBlockI(){return a`
      <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 34.67">
        <title>Block I</title>
        <path class="outline"
              d="M24 9.33V0H0v9.33h5.33v16H0v9.33h24v-9.33h-5.33v-16H24zm-5.33 17.34h4v6.67H1.33v-6.67h4c.74 0 1.33-.6 1.33-1.33v-16C6.67 8.6 6.07 8 5.33 8h-4V1.33h21.33V8h-4c-.74 0-1.33.6-1.33 1.33v16c0 .74.6 1.34 1.34 1.34z"
        />
        <path class="fill"
              d="M18.67 8h4V1.33H1.33V8h4c.74 0 1.33.6 1.33 1.33v16c0 .74-.6 1.33-1.33 1.33h-4v6.67h21.33v-6.67h-4c-.74 0-1.33-.6-1.33-1.33v-16c0-.73.6-1.33 1.34-1.33z"
        />
      </svg>`}renderWordmark(){return a`<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 378.6 10.1">
      <title>University of Illinois Urbana-Champaign</title>
      <path d="M376.4.2v5.9L371.5.2h-1.9V10h2.3V4l4.8 6h1.9V.2zM361.1 2.3c.5-.3 1-.4 1.7-.4 1 0 1.8.4 2.5 1.1l1.5-1.3c-.5-.6-1.1-1-1.8-1.3-.7-.3-1.5-.4-2.3-.4-1 0-2 .2-2.8.7-.8.4-1.5 1-1.9 1.8-.5.8-.7 1.6-.7 2.6s.2 1.8.7 2.6c.5.8 1.1 1.4 1.9 1.8.8.4 1.7.6 2.7.6.7 0 1.4-.1 2.1-.3.7-.2 1.3-.5 1.8-.9v-4h-2.1v2.9c-.5.3-1.1.4-1.8.4-.6 0-1.2-.1-1.7-.4-.5-.3-.8-.6-1.1-1.1-.3-.5-.4-1-.4-1.6 0-.6.1-1.2.4-1.6.5-.5.8-.9 1.3-1.2zM352.4.2h2.3V10h-2.3zM343.8.2l-4.4 9.8h2.3l.9-2.1h4.5l.9 2.1h2.4L346 .2h-2.2zm-.4 5.9 1.6-3.8 1.6 3.8h-3.2zM336.7.6c-.6-.3-1.4-.4-2.3-.4h-4.2V10h2.3V7.3h2c.9 0 1.6-.1 2.3-.4.6-.3 1.1-.7 1.5-1.2.3-.5.5-1.2.5-1.9s-.2-1.4-.5-1.9c-.4-.6-.9-1-1.6-1.3zm-.8 4.4c-.4.3-.9.4-1.6.4h-1.8V2h1.8c.7 0 1.2.1 1.6.4.4.3.5.7.5 1.3 0 .6-.1 1-.5 1.3zM325.1.2l-3.6 6.1-3.7-6.1H316V10h2.1V4.2l2.8 4.7h1.1l2.9-4.8V10h2.1V.2zM307.4.2 303 10h2.3l.9-2.1h4.6l.9 2.1h2.4L309.7.2h-2.3zm-.4 5.9 1.6-3.8 1.6 3.8H307zM298.8 4h-4.4V.2h-2.3V10h2.3V6h4.4v4h2.3V.2h-2.3zM284.1 2.3c.5-.3 1-.4 1.6-.4 1 0 1.8.4 2.5 1.1l1.5-1.3c-.5-.6-1-1-1.7-1.3-.7-.3-1.4-.4-2.3-.4-1 0-1.9.2-2.7.7-.8.4-1.4 1-1.9 1.8s-.7 1.6-.7 2.6.2 1.8.7 2.6c.5.8 1.1 1.4 1.9 1.8.8.4 1.7.6 2.7.6.8 0 1.6-.1 2.3-.4.7-.3 1.3-.7 1.7-1.3L288.2 7c-.7.8-1.5 1.2-2.5 1.2-.6 0-1.1-.1-1.6-.4-.5-.3-.9-.6-1.1-1.1-.3-.5-.4-1-.4-1.6 0-.6.1-1.1.4-1.6.3-.5.6-.9 1.1-1.2zM274.1 5.2h4V7h-4zM266.3.2 262 10h2.3l.9-2.1h4.6l.9 2.1h2.4L268.7.2h-2.4zm-.4 5.9 1.6-3.8 1.6 3.8h-3.2zM257.8 6.1 252.9.2H251V10h2.3V4l4.9 6h1.8V.2h-2.2zM242.5.2l-4.4 9.8h2.3l.9-2.1h4.5l.9 2.1h2.4L244.7.2h-2.2zm-.5 5.9 1.6-3.8 1.6 3.8H242zM235 4.9c.4-.2.7-.5 1-.9.2-.4.4-.8.4-1.3 0-.8-.3-1.4-1-1.9-.6-.5-1.5-.7-2.7-.7h-4.8V10h5.1c1.3 0 2.2-.2 2.9-.7.7-.5 1-1.1 1-2 0-.6-.2-1.1-.5-1.5-.4-.5-.8-.8-1.4-.9zm-4.9-3h2.3c.6 0 1 .1 1.3.3.3.2.4.5.4.9s-.1.7-.4.9-.7.3-1.3.3h-2.3V1.9zM234 8c-.3.2-.7.3-1.3.3h-2.6V5.8h2.6c1.2 0 1.8.4 1.8 1.2 0 .5-.1.8-.5 1zM224.6 5.6c.4-.5.5-1.2.5-1.9s-.2-1.4-.5-1.9-.8-.9-1.5-1.2c-.6-.3-1.4-.4-2.3-.4h-4.2V10h2.3V7.2h2.1l1.9 2.7h2.4l-2.2-3.1c.6-.3 1.1-.7 1.5-1.2zm-2.3-.6c-.4.3-.9.4-1.6.4h-1.8V2h1.8c.7 0 1.2.1 1.6.4.4.3.5.7.5 1.3 0 .6-.2 1-.5 1.3zM211.2 5.6c0 .9-.2 1.6-.6 2-.4.4-.9.6-1.6.6-1.5 0-2.2-.9-2.2-2.6V.2h-2.3v5.5c0 1.4.4 2.5 1.2 3.3.8.8 1.9 1.2 3.3 1.2s2.5-.4 3.3-1.2c.8-.8 1.2-1.9 1.2-3.3V.2h-2.2v5.4zM195.6 4.7c-.5-.2-1.1-.4-1.8-.5-.7-.2-1.3-.3-1.6-.5-.3-.2-.5-.4-.5-.8s.1-.6.4-.8c.3-.2.8-.3 1.4-.3.9 0 1.8.3 2.7.8l.7-1.7c-.4-.3-1-.5-1.6-.6-.6-.1-1.2-.2-1.8-.2-.9 0-1.7.1-2.3.4-.6.3-1.1.6-1.4 1.1-.3.5-.5 1-.5 1.5 0 .7.2 1.2.5 1.6.3.4.8.7 1.2.9.5.2 1.1.4 1.8.5.5.1.9.2 1.1.3.3.1.5.2.7.4.2.1.3.3.3.6s-.2.6-.5.8c-.3.2-.8.3-1.4.3-.6 0-1.2-.1-1.7-.3s-1.1-.4-1.5-.7l-.6 1.5c.4.3 1 .6 1.7.8.7.2 1.5.3 2.3.3.9 0 1.7-.1 2.3-.4s1.1-.6 1.4-1.1c.3-.5.5-1 .5-1.5 0-.7-.2-1.2-.5-1.6-.4-.3-.8-.6-1.3-.8zM184.4.2h2.3V10h-2.3zM179.2.7c-.8-.4-1.7-.7-2.7-.7-1 0-1.9.2-2.8.7-.8.4-1.5 1-1.9 1.8-.5.8-.7 1.6-.7 2.6s.2 1.8.7 2.6c.5.8 1.1 1.4 1.9 1.8.8.4 1.7.7 2.8.7 1 0 1.9-.2 2.7-.7.8-.4 1.5-1 1.9-1.8.5-.8.7-1.6.7-2.6s-.2-1.8-.7-2.6c-.4-.8-1.1-1.4-1.9-1.8zm-.1 6c-.3.5-.6.8-1.1 1.1-.5.3-1 .4-1.6.4-.6 0-1.1-.1-1.6-.4-.5-.3-.8-.6-1.1-1.1-.3-.5-.4-1-.4-1.6 0-.6.1-1.1.4-1.6.3-.5.6-.8 1.1-1.1.5-.3 1-.4 1.6-.4.6 0 1.1.1 1.6.4.5.3.8.6 1.1 1.1.3.5.4 1 .4 1.6 0 .6-.1 1.1-.4 1.6zM166.2 6.1 161.4.2h-1.9V10h2.2V4l4.9 6h1.9V.2h-2.3zM154 .2h2.3V10H154zM146.9.2h-2.3V10h7.2V8.1h-4.9zM137.5.2h-2.2V10h7.2V8.1h-5zM129.8.2h2.3V10h-2.3zM115 10h2.3V6.4h4.6V4.6h-4.6V2h5.2V.2H115zM109.8.7c-.8-.5-1.7-.7-2.7-.7-1 0-1.9.2-2.8.7-.8.4-1.5 1-1.9 1.8-.5.8-.7 1.6-.7 2.6s.2 1.8.7 2.6c.5.8 1.1 1.4 1.9 1.8.8.4 1.7.7 2.8.7 1 0 1.9-.2 2.7-.7.8-.4 1.5-1 1.9-1.8.5-.8.7-1.6.7-2.6s-.2-1.8-.7-2.6c-.4-.8-1.1-1.4-1.9-1.8zm-.1 6c-.3.5-.6.8-1.1 1.1-.5.3-1 .4-1.6.4s-1.1-.1-1.6-.4c-.5-.3-.8-.6-1.1-1.1-.3-.5-.4-1-.4-1.6 0-.6.1-1.1.4-1.6.3-.5.6-.8 1.1-1.1.5-.3 1-.4 1.6-.4s1.1.1 1.6.4c.5.3.8.6 1.1 1.1.3.5.4 1 .4 1.6 0 .6-.1 1.1-.4 1.6zM90.7 4.5 88.1.2h-2.4l3.8 6.3V10h2.3V6.5L95.6.2h-2.2zM76.6 2h3.1v8H82V2h3.1V.2h-8.5zM72.2.2h2.3V10h-2.3zM68 4.7c-.5-.2-1.1-.4-1.8-.5-.7-.2-1.3-.3-1.6-.5-.4-.2-.6-.4-.6-.8s.1-.6.4-.8c.3-.2.8-.3 1.4-.3.9 0 1.8.3 2.7.8l.7-1.7c-.4-.3-1-.5-1.6-.6-.5-.2-1.1-.3-1.7-.3-.9 0-1.7.1-2.3.4-.6.3-1.1.6-1.4 1.1-.3.5-.5 1-.5 1.5 0 .7.2 1.2.5 1.6.4.4.8.7 1.3.9.5.2 1.1.3 1.8.5.5.1.9.2 1.1.3.3.1.5.2.7.4.2.1.3.3.3.6s-.2.6-.5.8c-.3.2-.8.3-1.4.3-.6 0-1.2-.1-1.7-.3-.6-.2-1.1-.4-1.5-.7L61.6 9c.4.3 1 .6 1.7.8.7.2 1.5.3 2.3.3.9 0 1.7-.1 2.3-.4.6-.3 1.1-.6 1.4-1.1.3-.5.5-1 .5-1.5 0-.7-.2-1.2-.5-1.6-.4-.3-.8-.6-1.3-.8zM59.1 5.6c.4-.5.5-1.2.5-1.9s-.2-1.4-.5-1.9-.8-.9-1.5-1.2C57 .3 56.2.2 55.3.2h-4.2V10h2.3V7.2h2.1l1.9 2.7h2.4l-2.2-3.1c.7-.3 1.2-.7 1.5-1.2zM56.8 5c-.4.3-.9.4-1.6.4h-1.8V2h1.8c.7 0 1.2.1 1.6.4.4.3.5.7.5 1.3 0 .6-.1 1-.5 1.3zM43.1 5.9h4.5V4.1h-4.5V2h5.1V.2h-7.4V10h7.6V8.1h-5.3zM33.8 7.2l-2.9-7h-2.5l4.2 9.8h2.3L39.1.2h-2.2zM24.2.2h2.3V10h-2.3zM18.8 6.1 13.9.2H12V10h2.3V4l4.9 6H21V.2h-2.2zM6.6 5.6c0 .9-.2 1.6-.6 2-.3.4-.8.6-1.5.6-1.5 0-2.2-.9-2.2-2.6V.2H0v5.5C0 7.1.4 8.2 1.2 9c.8.8 1.9 1.2 3.3 1.2S7 9.8 7.8 9C8.6 8.2 9 7.1 9 5.7V.2H6.6v5.4z"/>
    </svg>`}renderBranding(){return a`
      <a href="https://illinois.edu?utm_source=${this.getUtmSource()}&utm_medium=web&utm_campaign=Header" aria-label="University of Illinois Urbana-Champaign">
        <div class="block-i">${this.renderBlockI()}</div>
        <div class="wordmark">${this.renderWordmark()}</div>
      </a>`}renderMenuIcon(){return this.expanded?this.renderMenuCloseIcon():this.renderMenuOpenIcon()}renderMenuCloseIcon(){return a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 51.26 51.26">
      <path d="m37.84 32.94-7.63-7.63 7.63-7.63a3.24 3.24 0 0 0-4.58-4.58l-7.63 7.63L18 13.1a3.24 3.24 0 0 0-4.58 4.58L21 25.31l-7.62 7.63A3.24 3.24 0 1 0 18 37.52l7.63-7.63 7.63 7.63a3.24 3.24 0 0 0 4.58-4.58Z"/>
    </svg>`}renderMenuOpenIcon(){return a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 51.26 51.26">
      <path d="M11.6 16.52h28.06a3.24 3.24 0 1 0 0-6.48H11.6a3.24 3.24 0 0 0 0 6.48ZM39.66 22.07H11.6a3.24 3.24 0 0 0 0 6.48h28.06a3.24 3.24 0 1 0 0-6.48ZM39.66 34.1H11.6a3.24 3.24 0 0 0 0 6.48h28.06a3.24 3.24 0 1 0 0-6.48Z"/>
    </svg>`}renderMenuButton(){return a`<span class="button">
      <span class="icon" role="presentation" aria-hidden="true">${this.renderMenuIcon()}</span>
      <span class="label">Menu</span>
    </span>`}renderMenuToggle(){return a`
      <div class="menu-toggle">
        <button aria-controls="menu" aria-expanded=${this.expanded?"true":"false"} @click=${this.handleToggleClick.bind(this)}>
          ${this.renderMenuButton()}
        </button>
      </div>`}renderMenu(){return a`
      <div id="menu" class="menu ${this.hasMenuContents()?"":"hide"}">
        <div class="links">
          <slot name="links"></slot>
        </div>
        <div class="search">
          <slot name="search"></slot>
        </div>
        <div class="nav">
          <slot name="navigation"></slot>
        </div>
      </div>`}renderCompact(){return a`
      <header class="compact header ${this.expanded?"expanded":"collapsed"}">
        <div class="main">
          <div class="illinois">
            ${this.renderBranding()}
          </div>
          <div class="identity">
            <div>
              <slot name="primary-unit"></slot>
            </div>
            <div>
              <slot name="site-name"></slot>
            </div>
          </div>
          ${this.hasMenuContents()?this.renderMenuToggle():""}
        </div>
        ${this.renderMenu()}
      </header>`}renderFull(){return a`
      <header class="full header">
        <div class="main">
          <div class="illinois">
            ${this.renderBranding()}
          </div>
          <div class="links ${this.hasMenuContents()?"":"hide"}">
            <slot name="links"></slot>
          </div>
          <div class="identity">
            <div>
              <slot name="primary-unit"></slot>
            </div>
            <div>
              <slot name="site-name"></slot>
            </div>
          </div>
          <div class="search ${this.hasMenuContents()?"":"hide"}">
            <slot name="search"></slot>
          </div>
        </div>
          <div class="nav ${this.hasMenuContents()?"":"hide"}" >
              <slot name="navigation"></slot>
          </div>
      </header>`}render(){return this.compact?this.renderCompact():this.renderFull()}};lt([l({attribute:!0})],D.prototype,"source",2);lt([l({attribute:!0,reflect:!0,type:Boolean})],D.prototype,"compact",2);lt([l({attribute:!0,reflect:!1,type:Boolean})],D.prototype,"expanded",2);lt([l({attribute:!0,reflect:!0})],D.prototype,"menu",2);lt([l({attribute:!1,state:!0})],D.prototype,"_menuVisible",2);lt([l({attribute:!1,state:!0})],D.prototype,"_hasMenu",2);D=lt([v("ilw-header")],D);const cn="@layer base{:host{--ilw-header-menu--link-color: var(--il-blue);--ilw-header-menu--link-color--hover: var(--il-altgeld);--ilw-header-menu--link-background: transparent;--ilw-header-menu--link-background--hover: white;--ilw-header-menu--link-background--focus: var(--il-industrial-lighter-4);--ilw-header-menu--link-background--sub--focus: var(--il-industrial-lighter-4);--ilw-header-menu--link-border-bottom-highlight: 4px solid transparent;--ilw-header-menu--link-border-bottom-highlight--hover: 4px solid var(--il-orange);--ilw-header-menu--link-border-bottom-highlight--focus: 4px solid var(--il-blue);--ilw-header-menu--link-border-left-highlight: none;--ilw-header-menu--link-border-left-highlight--focus: none;--ilw-header-menu--background: #E8E9EB;--ilw-header-menu--flex-direction: row;--ilw-header-menu--items--position: absolute;--ilw-header-menu--items--border: 1px solid rgb(0, 0, 0, .01);--ilw-header-menu--items--box-shadow: 0 0 4px #00000040;--ilw-header-menu--items--width: 250px;--ilw-header-menu--items--top: initial;--ilw-header-menu--items--left: 0;--ilw-header-menu--font: 700 16px/22px var(--il-font-sans);--ilw-header-menu--grid-template-columns: auto auto;--ilw-header-menu-section--grid-template-columns--header: auto 24px;--ilw-header-menu-section--anchor--padding: 6px 20px;--ilw-header-menu-section--anchor--border: none;--ilw-header-menu-section--anchor--text-indent: 0;--ilw-header-menu-section--transform: none;--ilw-header-menu-section--transform--selected: rotate(180deg)}}div.parent.full{padding-top:6px;margin:0 calc(var(--ilw-margin--side) - 9px)}";var dn=Object.defineProperty,hn=Object.getOwnPropertyDescriptor,Ee=(n,t,e,o)=>{for(var i=o>1?void 0:o?hn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&dn(t,e,i),i};let Zt=class extends p{constructor(){super(),this.compact=!1,this.width=990,this.addEventListener("keydown",this.handleWindowKeydown.bind(this)),this.handleWindowResize=this.handleWindowResize.bind(this),this.handleWindowClick=this.handleWindowClick.bind(this)}static get styles(){return w(cn)}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.handleWindowClick.bind(this)),window.addEventListener("resize",this.handleWindowResize),this.handleWindowResize()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("click",this.handleWindowClick.bind(this)),window.removeEventListener("resize",this.handleWindowResize)}handleWindowClick(t){this.contains(t.target)||this.closeAllExceptOneSections(null)}handleWindowKeydown(t){t.key==="Escape"&&this.closeAllExceptOneSections(null),t.key==="ArrowRight"&&(t.preventDefault(),this.closeAllExceptOneSections(null),this.gotoNextSection()),t.key==="ArrowLeft"&&(t.preventDefault(),this.closeAllExceptOneSections(null),this.gotoPreviousSection())}handleNavigationSectionToggleClick(t){this.closeAllExceptOneSections(t.target)}gotoPreviousSection(){let t=null,e=document.activeElement;if(e!=null){if(e.closest("li")&&e.closest("li").previousElementSibling){const o=e.closest("li").previousElementSibling;o&&o.children.length>0&&(t=o.children[0])}t&&t.tagName==="ILW-HEADER-MENU-SECTION"?t.setFocus(!0):t.focus()}}gotoNextSection(){let t=null,e=document.activeElement;if(e!=null){if(e.closest("li")&&e.closest("li").nextElementSibling){const o=e.closest("li").nextElementSibling;o&&o.children.length>0&&(t=o.children[0])}t&&t.tagName==="ILW-HEADER-MENU-SECTION"?t.setFocus():t.focus()}}handleWindowResize(){(this.offsetWidth==0?window.innerWidth:this.offsetWidth)<this.width?this.compact||this.setCompactTrue():this.compact&&this.setCompactFalse()}setCompactTrue(){this.compact=!0,this.querySelectorAll("ilw-header-menu-section").forEach(t=>{t.compact=!0})}setCompactFalse(){this.compact=!1,this.querySelectorAll("ilw-header-menu-section").forEach(t=>{t.compact=!1})}getSections(){return this.querySelectorAll("ilw-header-menu-section")}closeAllExceptOneSections(t){this.getSections().forEach(e=>{(t==null||t!=e)&&(e.expanded=!1)})}render(){return a`
            <nav aria-label="Header Menu Navigation" @ilw-header-menu-section-expanded=${this.handleNavigationSectionToggleClick}>
                <div class="parent ${this.compact?"compact":"full"}"><slot></slot></div>
            </nav>
        `}};Ee([l({type:Boolean,reflect:!0})],Zt.prototype,"compact",2);Ee([l({type:Number})],Zt.prototype,"width",2);Zt=Ee([v("ilw-header-menu")],Zt);const pn='#items{display:none}#items.expanded{all:initial;box-sizing:border-box;flex-direction:column;border:var(--ilw-header-menu--items--border);box-shadow:var(--ilw-header-menu--items--box-shadow);width:var(--ilw-header-menu--items--width);position:var(--ilw-header-menu--items--position);display:flex;left:var(--ilw-header-menu--items--left);top:var(--ilw-header-menu--items--top);z-index:100;background:#fff}#items.expanded.right{right:var(--ilw-header-menu--items--left);left:initial}.parent{height:100%;position:relative}button,.link{all:initial;box-sizing:border-box;display:block;position:relative;padding:var(--ilw-header-menu-section--anchor--padding);font:var(--ilw-header-menu--font);background:var(--ilw-header-menu--link-background);color:var(--ilw-header-menu--link-color);fill:var(--ilw-header-menu--link-color);border-width:0 0 3px 0;border-style:solid;border-color:transparent;outline:0;cursor:pointer;height:100%;width:100%;border-left:var(--ilw-header-menu--link-border-left-highlight);border-bottom:var(--ilw-header-menu--link-border-bottom-highlight)}button svg,.link svg{padding:2px;transform:var(--ilw-header-menu-section--transform)}button.current,.link.current{border-color:var(--il-blue)}button:hover,.link:hover{background:var(--ilw-header-menu--link-background--hover);border-bottom:var(--ilw-header-menu--link-border-bottom-highlight--hover);border-left:var(--ilw-header-menu--link-border-left-highlight--hover);color:var(--ilw-header-menu--link-color--hover);fill:var(--ilw-header-menu--link-color--hover);text-decoration:underline}button:hover svg,.link:hover svg{outline:2px dotted var(--il-altgeld)}button:focus,.link:focus{background:var(--ilw-header-menu--link-background--focus);border-bottom:var(--ilw-header-menu--link-border-bottom-highlight--focus);border-left:var(--ilw-header-menu--link-border-left-highlight--focus)}button[aria-expanded=true]{text-decoration:underline;color:var(--ilw-header-menu--link-color--hover);background:var(--ilw-header-menu--link-background--hover)}button[aria-expanded=true]:focus{background:var(--ilw-header-menu--link-background--hover);border-bottom:var(--ilw-header-menu--link-border-bottom-highlight--hover)}button[aria-expanded=true] svg{fill:var(--ilw-header-menu--link-color--hover);transform:var(--ilw-header-menu-section--transform--selected);background:var(--ilw-header-menu--link-background--hover)}button[aria-expanded=true] svg:focus{background:var(--ilw-header-menu--link-background--hover)}.header{position:relative;display:grid;grid-template-columns:var(--ilw-header-menu-section--grid-template-columns--header);grid-template-areas:"label icon";grid-gap:4px}.header-link.current button{border-color:var(--il-blue)}.header-link{position:relative;display:grid;grid-template-columns:var(--ilw-header-menu--grid-template-columns);grid-template-areas:"label icon";align-items:center;height:100%}.header-link.highlighted{background:var(--ilw-header-menu--link-background--hover)}.header-link .link{padding:6px 0 6px 20px}.header-link button{padding:6px 20px 6px 8px}.label,.link{box-sizing:border-box;display:block;position:relative;grid-area:label}.icon,.header-link button{align-self:center;align-items:center;justify-content:center;grid-area:icon}.icon{display:flex}.arrow{display:block;height:14px;width:14px}.submenu.parent button:hover .label ::slotted(span[slot="label"]),.submenu.parent button:focus .label ::slotted(span[slot="label"]){text-decoration:underline}.menu.parent .header-link.highlighted button,.menu.parent .header-link.highlighted ::slotted(a[slot="link"]){border-bottom:var(--ilw-header-menu--link-border-bottom-highlight--focus)!important}.submenu.parent button.arrow-only:hover,.submenu.parent button.arrow-only:focus{border-left:4px solid transparent!important}.menu.parent .compact button.arrow-only:hover,.menu.parent .compact button.arrow-only:focus{border-left:4px solid transparent!important}';var un=Object.defineProperty,gn=Object.getOwnPropertyDescriptor,at=(n,t,e,o)=>{for(var i=o>1?void 0:o?gn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&un(t,e,i),i};let V=class extends p{constructor(){super(),this.current=!1,this.compact=!1,this.right=!1,this.expanded=!1,this.mouseover=!1,this.linked=!1,this.addEventListener("keydown",this.handleWindowKeydown.bind(this))}static get styles(){return w(pn)}connectedCallback(){super.connectedCallback()}handleToggleClick(t){this.expanded=!this.expanded,this.dispatchEvent(new CustomEvent("ilw-header-menu-section-expanded",{detail:!this.expanded,bubbles:!0,composed:!0}))}handleWindowKeydown(t){t.key==="ArrowDown"?(t.stopPropagation(),t.preventDefault(),this.moveToNextItem(),this.closeAllExceptOneSections(t.target)):t.key==="ArrowRight"||t.key==="ArrowLeft"?this.isOnAnchorInLinked()&&t.key==="ArrowRight"?(t.stopPropagation(),t.preventDefault(),this.expanded=!1,this.setFocus(!0)):this.isOnButtonInLinked()&&t.key==="ArrowLeft"?(t.stopPropagation(),t.preventDefault(),this.expanded=!1,this.setFocus()):this.isOnButtonInLinked()&&t.key==="ArrowRight"?this.expanded=!1:this.isOnAnchorInLinked()&&t.key==="ArrowLeft"?this.expanded=!1:(this.expanded=!1,this.setFocus()):t.key==="ArrowUp"?(t.stopPropagation(),t.preventDefault(),this.moveToPreviousItem(),this.closeAllExceptOneSections(t.target)):t.key==="Escape"&&this.expanded&&(t.stopPropagation(),this.setFocus(),this.expanded=!1)}isEmbedded(){return this.parentElement&&this.parentElement.closest("ilw-header-menu-section")!=null}isOnAnchorInLinked(){return this.linked&&document.activeElement&&document.activeElement.tagName==="A"}isOnButtonInLinked(){return this.linked&&document.activeElement&&document.activeElement.tagName==="ILW-HEADER-MENU-SECTION"}setFocus(t=!1){let e=null;this.linked&&!t?e=this.querySelector("a"):this.shadowRoot&&(e=this.shadowRoot.querySelector("a"),e==null&&(e=this.shadowRoot.querySelector("button"))),e!=null&&e.focus()}moveToNextItem(){let t=null;!this.expanded&&!this.isEmbedded()&&(this.expanded=!0);let e=document.activeElement;e!=null&&(e.tagName==="ILW-HEADER-MENU-SECTION"&&(!this.isEmbedded()||this.expanded)?(t=e.querySelector("li"),t!=null&&(t=t.children[0])):(t=e.closest("li"),t!=null&&(t=t.nextElementSibling),t!=null&&(t=t.children[0])),t!=null&&(t.tagName==="ILW-HEADER-MENU-SECTION"?t.setFocus():t.focus()))}moveToPreviousItem(){let t=null,e=document.activeElement;e!=null&&(e.tagName==="ILW-HEADER-MENU-SECTION"&&(!this.isEmbedded()||this.expanded)?(t=e.querySelector("li"),t!=null&&(t=t.children[0])):(t=e.closest("li"),t!=null&&(t=t.previousElementSibling),t!=null&&(t=t.children[0])),t!=null&&(t.tagName==="ILW-HEADER-MENU-SECTION"?t.setFocus():t.focus()))}renderArrow(){return a`<svg class="arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40.4 23.82" aria-hidden="true">
          <path id="chevron" d="m39.34,1.06c-1.41-1.41-3.7-1.41-5.12,0l-14.02,14.02L6.18,1.06C4.76-.35,2.47-.35,1.06,1.06s-1.41,3.7,0,5.12l16.58,16.58c1.41,1.41,3.7,1.41,5.12,0L39.34,6.18c1.41-1.41,1.41-3.7,0-5.12Z"/>
        </svg>`}toggleMouseOver(){this.mouseover=!this.mouseover}handleNavigationSectionToggleClick(t){t.stopPropagation(),this.closeAllExceptOneSections(t.target)}getSections(){return this.querySelectorAll("ilw-header-menu-section")}closeAllExceptOneSections(t){this.getSections().forEach(e=>{(t==null||t!=e)&&(e.expanded=!1)})}render(){var t;let e=this.parentElement!=null&&this.parentElement.closest("ilw-header-menu-section")!=null;this.current=this.current||this.getAttribute("aria-current")!=null&&(this.getAttribute("aria-current")==="page"||this.getAttribute("aria-current")==="true");var o=a`
            <div class="header-link ${this.mouseover?"highlighted":""} ${this.compact?"compact":""} ${this.current?"current":""}" @mouseover="${this.toggleMouseOver.bind(this)}"  @mouseout="${this.toggleMouseOver.bind(this)}">
                <slot name="link"></slot>
                <button class="arrow-only" @click=${this.handleToggleClick.bind(this)} aria-expanded=${this.expanded?"true":"false"} aria-label=${((t=this.querySelector('a[slot="link"]'))==null?void 0:t.textContent)+" submenu"} aria-controls="items">
                    ${this.renderArrow()}
                </button>
            </div>
        `,i=a`
            <button class="${this.current?"current":""}" @click=${this.handleToggleClick.bind(this)} aria-expanded=${this.expanded?"true":"false"} aria-controls="items">
                <div class="header">
                    <div class="label"><slot name="label"></slot> </div>
                    <div class="icon">${this.renderArrow()}</div>
                </div>
            </button>
        `;return a`
            <div class="${e?"submenu":"menu"} parent" @ilw-header-menu-section-expanded=${this.handleNavigationSectionToggleClick}>
                ${this.linked?o:i}
                <div id="items" class="${this.expanded?"expanded":""} ${this.right?"right":""}">
                    <slot></slot>
                </div>
            </div>
        `}};at([l({type:Boolean})],V.prototype,"current",2);at([l({type:Boolean})],V.prototype,"compact",2);at([l({type:Boolean})],V.prototype,"right",2);at([l({type:Boolean})],V.prototype,"expanded",2);at([l({type:Boolean})],V.prototype,"mouseover",2);at([l({reflect:!0,type:Boolean})],V.prototype,"linked",2);V=at([v("ilw-header-menu-section")],V);const vn=O`

.hero {
  position: relative;
}

.hero.fixed {
  left:50%;
  margin-left: -50vw;
  margin-right: -50vw;
  padding-left: 0;
  padding-right: 0;
  right: 50%;
  width: 100vw;
  display: block;
  container-type: inline-size;
  contain: layout;
}

.background {
  position: relative;
  width: 100%;
  height: var(--ilw-hero--height, 223px);
  background-color: var(--ilw-hero--background);
}

.always-over .background {
  position: absolute;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1;
}

.background.collapse {
  display: none;
}

img {
  display: block; 
  position: relative;
  object-fit: cover;
  object-position: center;
}

.content-outer {
  background: var(--ilw-hero--background);
  position: relative;
  z-index: 100;
  padding: 0 20px;
}

.always-over .content-outer {
    background: transparent;
    height: var(--ilw-hero--height, 223px);
    display: flex;
}

.always-over .content-outer .content-inner {
    display: flex;
    flex-direction: column;
    max-width: 1200px;
}

.content-inner {
  padding: 18px 0 36px 0;
}

@media (min-width: 576px) {
    .content-inner {
        padding: 36px 0px 72px;
    }
}

@media (min-width: 767px) {
  .background {
    position: absolute;
    width: 100%;
    top: 0;
    left: 0;
    z-index: 1;
  }
  .background img {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: 101;
  }
  .background.collapse {
    display: block;
  }


  .content-outer {
    background: transparent;
    height: var(--ilw-hero--height, 223px);
    display: flex;
  }

  .content-inner {
    width: 60%;
    margin: auto;
    display: flex;
    flex-direction: column;
    text-align: center;
    align-items: center;
    max-width: 1200px;
  }

  .content-inner.left {
    text-align: left;
    align-items: flex-start;
    margin-left: 100px;
  }

  .content-inner.right {
    text-align: right;
    align-items: flex-end;
    margin-right: 100px;
  }

  .content-inner.top {
    margin-top: 0;
  }

  .content-inner.bottom {
    margin-bottom: 0;
  }
  .content-inner.top-left {
    text-align: left;
    align-items: flex-start;
    margin: 0 auto auto 100px;
  }

  .content-inner.top-right {
    text-align: left;
    align-items: flex-start;
    margin: 0 100px auto auto;
  }

  .content-inner.bottom-left {
    text-align: right;
    align-items: flex-end;
    margin: auto auto 0 100px;
  }

  .content-inner.bottom-right {
    text-align: right;
    align-items: flex-end;
    margin: auto 100px 0 auto;
  }
}

@media (min-width: 992px) {
  .content-inner {
    width: var(--ilw-hero--text-width);
  }
}
@media (max-width: 767px) {
    .always-over .content-outer {
      background-color: var(--ilw-hero--background);
    }
}
`;var mn=Object.defineProperty,bn=Object.getOwnPropertyDescriptor,W=(n,t,e,o)=>{for(var i=o>1?void 0:o?bn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&mn(t,e,i),i};let z=class extends p{constructor(){super(...arguments),this.theme="",this.focusType="",this.shadow=!1,this.collapse=!1,this.alwayson=!1,this.align="",this.width=""}get outerWidth(){return this.width==="full"||this.width==="auto"?"fixed":""}render(){return a`
      <div class="hero ${this.outerWidth} ${this.alwayson?"always-over":""}">
        <div role="presentation" class="background ${this.collapse?"collapse":""}">
          <slot name="background"></slot>
        </div>
        <div class="content-outer">
          <div class="content-inner ${this.align.replace("-"," ")}">
            <slot></slot>
          </div>
        </div>
      </div>
    `}};z.styles=vn;W([l({type:String})],z.prototype,"theme",2);W([l({type:String,attribute:"focus"})],z.prototype,"focusType",2);W([l({type:Boolean})],z.prototype,"shadow",2);W([l({type:Boolean})],z.prototype,"collapse",2);W([l({type:Boolean})],z.prototype,"alwayson",2);W([l({type:String})],z.prototype,"align",2);W([l({type:String})],z.prototype,"width",2);z=W([v("ilw-hero")],z);const wn="@layer base{:host{--ilw-icon-panel--padding: 1.125rem 2.25rem 1.375rem 1.375rem;--ilw-icon-panel--icon-size: 80px;--ilw-icon-panel--margin: 1.6rem 0;--ilw-icon-panel--border-width: 8px;--ilw-icon-panel--column-gap: 1.375rem;--ilw-icon-panel--font-size: 1.125rem;--ilw-icon-panel--line-height: 1.667;--ilw-icon-panel--icon-vertical-space: .75rem;--ilw-icon-panel--mobile--padding: 1.125rem 1.8rem 1.375rem .5rem;--ilw-icon-panel--mobile--icon-size: 3.7rem;--ilw-icon-panel--mobile--column-gap: .8rem;--ilw-icon-panel--font-family: var(--il-font-sans);--ilw-icon-panel--link-font-size: 1.25rem;--ilw-icon-panel--link-font-weight: 700;--ilw-icon-panel--link-line-height: 1.2;--ilw-icon-panel--heading-font-size: 1.875rem;--ilw-icon-panel--heading-font-weight: 600;--ilw-icon-panel--heading-line-height: 1.2}}:host{display:block;container-type:inline-size}.ilw-icon-panel{display:block;box-sizing:border-box;padding:var(--ilw-icon-panel--padding);margin:var(--ilw-icon-panel--margin);border-left:var(--ilw-icon-panel--border-width) solid var(--ilw-color--control-text);font-family:var(--ilw-icon-panel--font-family);background:var(--ilw-color--background);color:var(--ilw-color--text);font-size:var(--ilw-icon-panel--font-size);line-height:var(--ilw-icon-panel--line-height)}@container (width < 600px){.ilw-icon-panel{--ilw-icon-panel--padding: var(--ilw-icon-panel--mobile--padding);--ilw-icon-panel--icon-size: var(--ilw-icon-panel--mobile--icon-size);--ilw-icon-panel--column-gap: var(--ilw-icon-panel--mobile--column-gap)}}:host ::slotted(p:first-of-type){margin-top:0}:host ::slotted(p:last-of-type){margin-bottom:0}.link-wrapper{display:none}.link-wrapper.has-link{display:block}.ilw-icon-panel{display:flex;column-gap:var(--ilw-icon-panel--column-gap)}.ilw-icon-panel--orange{border-left-color:var(--ilw-color--control-accent)}.icon-wrapper{margin-top:var(--ilw-icon-panel--icon-vertical-space);flex-shrink:0;width:var(--ilw-icon-panel--icon-size);height:var(--ilw-icon-panel--icon-size);display:flex;align-items:center;justify-content:center}";var fn=Object.defineProperty,yn=Object.getOwnPropertyDescriptor,Ae=(n,t,e,o)=>{for(var i=o>1?void 0:o?yn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&fn(t,e,i),i};let Qt=class extends p{constructor(){super(),this.accent="blue",this._hasLink=!1}static get styles(){return w(wn)}_slotsChanged(){const t=this.shadowRoot;if(!t)return;const e=t.querySelector("slot[name=link]");this._hasLink=(e==null?void 0:e.assignedElements().length)>0}render(){let t={"ilw-icon-panel":!0,"ilw-icon-panel--blue":this.accent==="blue","ilw-icon-panel--orange":this.accent==="orange"};return a`
            <div class=${_(t)}>
                <div class="icon-wrapper">
                    <slot name="icon"></slot>
                </div>
                <div class="content">
                    <div
                        class="link-wrapper ${this._hasLink?"has-link":""}"
                    >
                        <slot
                            name="link"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <slot></slot>
                </div>
            </div>
        `}};Ae([l()],Qt.prototype,"accent",2);Ae([T()],Qt.prototype,"_hasLink",2);Qt=Ae([v("ilw-icon-panel")],Qt);const xn="@layer base{:host{--ilw-modal--small: 35%;--ilw-modal--medium: 50%;--ilw-modal--large: 1200px;--ilw-modal--image-height: 350px;--ilw-modal--text-color: var(--ilw-color--text);--ilw-modal--heading-color: var(---ilw-color--heading);--ilw-modal--heading--font: var(--il-font-montserrat);--ilw-modal--heading--font-size: 2.25rem;--ilw-modal--heading--line-height: 1.2;--ilw-modal--heading--margin: 2rem 0 1.3125rem 0;--ilw-modal--border-top: 8px solid var(--ilw-color--control-accent);--ilw-modal--background: var(--ilw-color--background);--ilw-modal--close-btn--color: var(--ilw-color--control-text);--ilw-modal--close-btn--background-color: rgba(255, 255, 255, .7);--ilw-modal--close-btn--hover-color: var(--ilw-color--control-accent)}}:host{display:block}.backdrop{position:fixed;top:0;left:0;width:100%;height:100%;background:#00000080;display:flex;align-items:flex-start;padding-top:5vh;justify-content:center;visibility:hidden;opacity:0;transition:opacity .3s ease-in-out;overflow-y:auto;-webkit-overflow-scrolling:touch}:host([open]) .backdrop{visibility:visible;opacity:1;z-index:9999}.modal{background:var(--ilw-modal--background);box-shadow:0 4px 6px #0000001a;max-width:var(--ilw-modal--medium);width:100%;position:relative;border-top:var(--ilw-modal--border-top);display:flex;flex-direction:column;max-height:80vh;overflow-y:auto;-webkit-overflow-scrolling:touch}.modal.small{max-width:var(--ilw-modal--small)}.modal.small .modal-image ::slotted(*){height:200px}.modal.medium{max-width:var(--ilw-modal--medium)}.modal.medium .modal-image ::slotted(*){height:300px}.modal.large{max-width:var(--ilw-modal--large)}.modal.large .modal-image ::slotted(*){height:400px}@media (max-width: 600px){.backdrop{padding-top:0}.modal.small,.modal.medium,.modal.large{max-width:100%;margin:.5rem}}.modal[aria-hidden=true]{display:none}.modal-image{position:relative;order:1;width:100%;height:auto}.modal-image ::slotted(*){width:100%;height:var(--ilw-modal--image-height);object-fit:cover;display:block}.modal-header{display:flex;order:2;justify-content:space-between;align-items:center;padding:0 1.5rem}.modal-header.with-image{margin-top:0;justify-content:flex-start}.modal-header h2{margin:0;padding:0;font:1.5rem var(--ilw-modal--heading--font);color:var(--ilw-color--heading)}.modal.center .modal-header{justify-content:center;text-align:center}.modal.center .modal-body{text-align:center}.modal-body{margin-bottom:2rem;font:1.125rem var(--il-font-sans);color:var(--ilw-modal--text-color);padding:0 1.5rem;order:3}.hidden{display:none}.close-btn{color:var(--ilw-modal--close-btn--color);background-color:var(--ilw-modal--close-btn--background-color);border:none;border-radius:50%;padding:0;width:2rem;height:2rem;display:flex;align-items:center;justify-content:center;cursor:pointer;position:absolute;top:.5rem;right:.5rem;z-index:10}.close-btn svg{width:100%;height:100%;pointer-events:none}.close-btn:hover{color:var(--ilw-modal--close-btn--hover-color)}.close-btn:focus{color:var(--ilw-color--focus--text);background-color:var(--ilw-color--focus--background);outline:solid var(--ilw-color--focus--outline) 1px}";var kn=Object.defineProperty,$n=Object.getOwnPropertyDescriptor,ct=(n,t,e,o)=>{for(var i=o>1?void 0:o?$n(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&kn(t,e,i),i};let k=class extends p{constructor(){super(),this.theme="",this.open=!1,this.size="medium",this.align="",this.id="modal",this._hasGraphic=!1,this._focusableElements=[],this._firstFocusable=null,this._lastFocusable=null,this._activeTrigger=null,this._prevHtmlOverflow=null,this._prevBodyOverflow=null,this._prevBodyPaddingRight=null,this.handleExternalTrigger=t=>{var o;const e=(o=t.target)==null?void 0:o.closest("[data-modal-target]");e&&e.getAttribute("data-modal-target")===this.id&&(this._activeTrigger=e,this.open=!0,requestAnimationFrame(()=>this._setInitialFocus()))},this._slotsChanged=()=>{var e;const t=(e=this.shadowRoot)==null?void 0:e.querySelector("slot[name=image]");if(t){const o=t.assignedElements().length>0;o!==this._hasGraphic&&(this._hasGraphic=o)}},this._handleKeydown=t=>{var o;if(!this.open||this._focusableElements.length===0)return;const e=((o=this.shadowRoot)==null?void 0:o.activeElement)||document.activeElement;switch(t.key){case"Escape":this.closeModal();break;case"Tab":t.preventDefault();const i=this._focusableElements.indexOf(e);if(i===-1){this._firstFocusable instanceof HTMLElement&&this._firstFocusable.focus();return}if(t.shiftKey){const r=(i-1+this._focusableElements.length)%this._focusableElements.length,s=this._focusableElements[r];s instanceof HTMLElement&&s.focus()}else{const r=(i+1)%this._focusableElements.length,s=this._focusableElements[r];s instanceof HTMLElement&&s.focus()}break}}}_lockPageScroll(){if(k._scrollLockCount===0){const t=document.documentElement,e=document.body;this._prevHtmlOverflow=t.style.overflow,this._prevBodyOverflow=e.style.overflow,this._prevBodyPaddingRight=e.style.paddingRight;const o=window.innerWidth-document.documentElement.clientWidth;o>0&&(e.style.paddingRight=`${o}px`),t.style.overflow="hidden",e.style.overflow="hidden"}k._scrollLockCount++}_unlockPageScroll(){if(k._scrollLockCount=Math.max(0,k._scrollLockCount-1),k._scrollLockCount===0){const t=document.documentElement,e=document.body;t.style.overflow=this._prevHtmlOverflow??"",e.style.overflow=this._prevBodyOverflow??"",e.style.paddingRight=this._prevBodyPaddingRight??"",this._prevHtmlOverflow=null,this._prevBodyOverflow=null,this._prevBodyPaddingRight=null}}static get styles(){return w(xn)}firstUpdated(t){super.firstUpdated(t),this.updateComplete.then(()=>this._slotsChanged())}updated(t){super.updated(t),t.has("open")&&(this.open?(this._lockPageScroll(),this._setInitialFocus(),document.addEventListener("keydown",this._handleKeydown)):(this._unlockPageScroll(),document.removeEventListener("keydown",this._handleKeydown),this._activeTrigger&&this._activeTrigger instanceof HTMLElement&&(this._activeTrigger.focus(),this._activeTrigger=null)))}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.handleExternalTrigger)}disconnectedCallback(){super.disconnectedCallback(),this.open&&this._unlockPageScroll(),document.removeEventListener("click",this.handleExternalTrigger),document.removeEventListener("keydown",this._handleKeydown)}closeModal(){this.open=!1}_setInitialFocus(){var c,d,h;const t=(c=this.shadowRoot)==null?void 0:c.querySelector(".modal");t&&(t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0}));const e=Array.from(((d=this.shadowRoot)==null?void 0:d.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))||[]),o=((h=this.shadowRoot)==null?void 0:h.querySelectorAll("slot"))||[];let i=[];o.forEach(g=>{(g.assignedElements({flatten:!0})||[]).forEach(u=>{if(u.hasAttribute("autofocus")&&u instanceof HTMLElement){u.focus();return}u.matches('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')&&i.push(u),i.push(...Array.from(u.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')))})});const r=[...i,...e],s=r.filter(g=>g.classList.contains("close-btn"));this._focusableElements=r.filter(g=>!g.classList.contains("close-btn")).concat(s),this._firstFocusable=this._focusableElements[0]||null,this._lastFocusable=this._focusableElements[this._focusableElements.length-1]||null}render(){return a`
            <div class="backdrop" @click=${this.closeModal} aria-hidden=${!this.open}>
                <div class="modal ${this.size} ${this.align}" role="dialog" aria-labelledby="modal-title" aria-describedby="modal-description" tabindex="-1" aria-modal="true" @click=${t=>t.stopPropagation()}>

                    <!-- Title -->
                    <div class="modal-header" id="modal-title">
                        <slot name="title"></slot>
                    </div>

                    <!-- Image -->
                    <div class="modal-image ${this._hasGraphic?"":"hidden"}">
                        <slot name="image" @slotchange=${this._slotsChanged}></slot>
                    </div>

                    <!-- Main body content -->
                    <div class="modal-body" id="modal-description">
                        <slot></slot>
                    </div>

                    <!-- Close button -->
                    <button class="close-btn" @click=${this.closeModal} aria-label="Close modal">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 51.26 51.26">
                            <path fill="currentColor" d="m37.84 32.94-7.63-7.63 7.63-7.63a3.24 3.24 0 0 0-4.58-4.58l-7.63 7.63L18 13.1a3.24 3.24 0 0 0-4.58 4.58L21 25.31l-7.62 7.63A3.24 3.24 0 1 0 18 37.52l7.63-7.63 7.63 7.63a3.24 3.24 0 0 0 4.58-4.58Z"/>
                        </svg>
                    </button>

                </div>
            </div>
        `}};k._scrollLockCount=0;ct([l({type:String,attribute:!0})],k.prototype,"theme",2);ct([l({type:Boolean,reflect:!0})],k.prototype,"open",2);ct([l({type:String,attribute:!0})],k.prototype,"size",2);ct([l({type:String,attribute:!0})],k.prototype,"align",2);ct([l({type:String,attribute:!0})],k.prototype,"id",2);ct([T()],k.prototype,"_hasGraphic",2);k=ct([v("ilw-modal")],k);const _n='.page{display:grid;width:100%;grid-template-areas:"head" "main" "foot";grid-template-rows:auto 1fr auto;grid-template-columns:1fr}.header{grid-area:head;position:relative;z-index:300}.footer{grid-area:foot}.main{grid-area:main;margin-left:var(--ilw-page--margin, 0);margin-right:var(--ilw-page--margin, 0)}.main.add-margin{margin-top:var(--ilw-page--main-margin-top, 0);margin-bottom:var(--ilw-page--main-margin-bottom, 0)}';var Sn=Object.defineProperty,En=Object.getOwnPropertyDescriptor,ui=(n,t,e,o)=>{for(var i=o>1?void 0:o?En(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Sn(t,e,i),i};let ge=class extends p{constructor(){super(),this.expanded=!0,this.expanded=!1}static get styles(){return w(_n)}renderPiece(t){return a`<div class="${t}">
    <slot name="${t}"></slot>
    </div>`}render(){return a`
      <div class="page">
      ${this.renderPiece("header")}
      <div class="main ${this.expanded?"add-margin":""}">
          <slot></slot>
      </div>
      ${this.renderPiece("footer")}
      </div>
      `}};ui([l({type:Boolean})],ge.prototype,"expanded",2);ge=ui([v("ilw-page")],ge);const An=O`
  :host {
    display: block;
    container-type: inline-size;
    contain: layout;
  }
  .page-title {
    box-sizing: border-box;
    position: relative;
    width: 100%;
    overflow: hidden;
    padding-top: 0;
    padding-bottom: 0;
    padding-left: var(--ilw-page--padding-left);
    padding-right: var(--ilw-page--padding-right);
  }
  .page-title.fixed, .page-title.full {
    left:50%;
    margin-left:-50vw;
    margin-right:-50vw;
    padding-left:0;
    padding-right:0;
    position:relative;
    right:50%;
    width:100vw;
    display: block;
    container-type: inline-size;
    contain: layout;
  }
  .background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
  }
  .inner {
    box-sizing: border-box;
    position: relative;
    width: 100%;
    min-height: 12.5rem;
    margin: 0 auto;
    padding-top: 16px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
  }
  .text {
    box-sizing: border-box;
    position: relative;
    z-index: 100;
    color: var(--ilw-page-title--text-color);
    text-align: left;
    font: 700 2.5em var(--il-font-sans);
    padding: 16px 14px 20px;
    margin: 0;
  }
  .page-title.fixed .text {
    margin: var(--ilw-page-title--main-margin);
  }
  @media (max-width: 1200px) {
    .text {
      margin: var(--ilw-page-title--main-margin);
    }
  }
  @media (max-width: 800px) {
    .text {
      font-size: 2em;
      margin: var(--ilw-page-title--main-margin);
    }
  }
  @media (max-width: 600px) {
    .text {
      font-size: 1.5em;
      margin: var(--ilw-page-title--main-margin);
    }
  }
  .text::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    background-color: var(--ilw-page-title--background-color);
    opacity: .85;
  }
`;var Cn=Object.defineProperty,zn=Object.getOwnPropertyDescriptor,ne=(n,t,e,o)=>{for(var i=o>1?void 0:o?zn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Cn(t,e,i),i};let It=class extends p{constructor(){super(...arguments),this.theme="",this.width="",this.fade=!1}static get styles(){return An}get outerWidth(){return this.width==="page"||this.width==="auto"?"fixed":this.width==="full"?"full":""}render(){return a`
      <div class="page-title ${this.outerWidth}">
        <div class="background">
          <slot name="background"></slot>
        </div>
        <div class="inner">
          <div class="text">
            <slot></slot>
          </div>
        </div>
      </div>
    `}};ne([l({type:String,reflect:!0})],It.prototype,"theme",2);ne([l({type:String,reflect:!0})],It.prototype,"width",2);ne([l({type:Boolean,reflect:!0})],It.prototype,"fade",2);It=ne([v("ilw-page-title")],It);const Pn=O`
nav {
  background: var(--ilw-color--background);
  padding: 1px 0;
}
nav.page ul {
  margin: 4px var(--ilw-margin--side, max(1.875rem, calc(50cqw - 37.5rem))) 4px;
}
ul {
  padding: 0;
  margin: 4px 0;
  list-style: none;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
}
li {
  padding: 0;
  list-style: none;
}
li.current, li.ellipsis, li.previous span, li.first span, li.next span, li.last span, li.pagecount span, a {
  display: flex;
  min-width: 24px;
  justify-content: center;
  padding: 12px 18px;
  font-family: var(--il-font-sans);
  font-size: 1.1875rem;
  background: var(--ilw-color--background);
  color: var(--ilw-color--control-text);
  border-color: var(--ilw-color--control-text);
  outline: solid thin var(--ilw-color--control-text);
}
li.current {
  background-color: var(--ilw-color--control-text);
  color: var(--ilw-color--control);
}
li.ellipsis, li.previous span, li.first span, li.next span, li.last span, li.pagecount span {
  outline: none;
}
li.ellipsis {
  color: var(--ilw-color--control-text);
  background: none;
}
li.pagecount span {
  margin-left: 20px;
}
a {
  font-weight: 500;
  text-decoration: none;
  color: var(--ilw-color--control-text);
  background: var(--ilw-color--control);
}
a:hover {
  color: var(--ilw-color--control);
  background: var(--ilw-color--control-text);
  text-decoration: underline;
}
a:focus {
  background: var(--ilw-color--focus--background);
  color: var(--ilw-color--focus--text);
  border-color: var(--ilw-color--focus--outline);
  text-decoration: underline;
}
`;var On=Object.defineProperty,Tn=Object.getOwnPropertyDescriptor,E=(n,t,e,o)=>{for(var i=o>1?void 0:o?Tn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&On(t,e,i),i};let S=class extends p{constructor(){super(),this.page=1,this.pages=1,this.parameter="page",this.label="Page List",this.hidepagecount=!1,this.zerostart=!1,this.url="",this.width="",this.padding="",this.offset=0,this.page=1,this.pages=1,this.parameter="page",this.label="Page List",this.zerostart=!1,this.hidepagecount=!1,this.width="",this.padding="",this.url=location.href,this.offset=0}static get styles(){return w(Pn)}get paddingStyle(){return this.padding==""?"":"padding: "+this.padding+";"}get outerWidth(){return this.width=="full"||this.width=="auto"?"fixed":this.width=="page"?"page":""}get innerWidth(){return this.width=="auto"?"fixed":""}getPageUrl(t){const e=new URL(this.url);return this.parameter!=="page"&&e.searchParams.set("page",t.toString()),e.searchParams.set(this.parameter,t.toString()),e.href}getStartPage(){return this.pages<=6||this.page<3?1+this.offset:this.page>this.pages-3?this.pages-4:this.page-2}getEndPage(){return this.pages<=6||this.page>this.pages-3?this.pages:this.page<3?5+this.offset:this.page+2}render(){this.offset=this.zerostart?-1:0;let t=1+this.offset,e=[];this.page>t?(e.push(a`<li class="first"><a href="${this.getPageUrl(t)}" aria-label="First page">First</a></li>`),e.push(a`<li class="previous"><a href="${this.getPageUrl(this.page-1)}" aria-label="Previous page">Previous</a></li>`)):(e.push(a`<li class="first"><span>First</span></li>`),e.push(a`<li class="previous"><span>Previous</span></li>`)),this.getStartPage()>t&&e.push(a`<li class="ellipsis"><span>&hellip;</span></li>`);for(let o=this.getStartPage();o<=this.getEndPage();o++)o===this.page?e.push(a`<li class="current" aria-current="page"><span>${o-this.offset}</span></li>`):e.push(a`<li><a href="${this.getPageUrl(o)}" aria-label="Page ${o-this.offset}">${o-this.offset}</a></li>`);return this.getEndPage()<this.pages&&e.push(a`<li class="ellipsis"><span>&hellip;</span></li>`),this.page<this.pages?(e.push(a`<li class="next"><a href="${this.getPageUrl(this.page+1)}" aria-label="Next page">Next</a></li>`),e.push(a`<li class="last"><a href="${this.getPageUrl(this.pages)}" aria-label="Last page">Last</a></li>`)):(e.push(a`<li class="next"><span>Next</span></li>`),e.push(a`<li class="last"><span>Last</span></li>`)),this.hidepagecount||e.push(a`<li class="pagecount"><span>Page ${this.page-this.offset} of ${this.pages-this.offset}</span></li>`),a`
        <nav aria-label="${this.label}" class="${this.outerWidth}" style="${this.paddingStyle}">
            <ul class="${this.innerWidth}">
                ${e}
            </ul>
        </nav>
        `}};E([l({type:Number})],S.prototype,"page",2);E([l({type:Number})],S.prototype,"pages",2);E([l({type:String})],S.prototype,"parameter",2);E([l({type:String})],S.prototype,"label",2);E([l({type:Boolean})],S.prototype,"hidepagecount",2);E([l({type:Boolean})],S.prototype,"zerostart",2);E([l({type:String})],S.prototype,"url",2);E([l({type:String})],S.prototype,"width",2);E([l({type:String})],S.prototype,"padding",2);E([l({type:Number})],S.prototype,"offset",2);S=E([v("ilw-pagination")],S);const Ln=O`
.profile { 
    display: grid;
    grid-template-columns: 350px auto;
    grid-template-rows: auto auto auto;
    column-gap: 30px;
}
.profile-outer.fixed {
        left:50%;
        margin-left:-50vw;
        margin-right:-50vw;
        padding-left:0;
        padding-right:0;
        position:relative;
        right:50%;
        width:100vw;
    }

    .profile.page, .profile.fixed {
        margin: 0 var(--ilw-margin--side, 0);
    }

.profile .left-image {
    grid-area: 1 / 1 / span 2 / auto;
}

.profile .right-name {
    grid-area: 1 / 2 / auto / auto;
}

.profile .left-contact {
    grid-area: 3 / 1 / auto / auto;
}

.profile .right-main {
    grid-area: 2 / 2 / span 3 / auto;
}

.profile.spaced .left-image {
    grid-area: 1 / 1 / span 3 / auto;
}

.profile.spaced .right-name {
    grid-area: 1 / 2 / auto / auto;
}

.profile.spaced .left-contact {
    grid-area: 2 / 2 / auto / auto;
}

.profile.spaced .right-main {
    grid-area: 3 / 2 / auto / auto;
}

.profile .image ::slotted(img) {
    width: 350px;
}
.profile .image.round ::slotted(img) {
    border-radius: 50%;
}

@media (max-width: 700px) {
    .profile {
        display: block;
      }
}

.contact-title {
    font-family: var(--il-font-sans);
    font-weight: bold;
}

.title slot::slotted(*) {
    font-style: italic;
`;var Mn=Object.defineProperty,jn=Object.getOwnPropertyDescriptor,dt=(n,t,e,o)=>{for(var i=o>1?void 0:o?jn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Mn(t,e,i),i};let F=class extends p{constructor(){super(),this.theme="white",this.right=!1,this.circle=!1,this.width="",this.padding="",this.right_private=!1,this.circle=!1,this.right=!1,this.width="",this.padding="",this.right_private=!1}static get styles(){return Ln}get paddingStyle(){return this.padding==""?"":"padding: "+this.padding+";"}get outerWidth(){return this.width=="full"||this.width=="auto"?"fixed":this.width=="page"?"page":""}get innerWidth(){return this.width=="auto"||this.width=="page"?"fixed":""}handleSlotchange(t){this.right_private=t.target.assignedElements({flatten:!0}).length==0}render(){return a`
        <div class="profile-outer ${this.theme} ${this.outerWidth}">
            <div style="${this.paddingStyle}" class="profile ${this.right||this.right_private?"spaced":""} ${this.innerWidth}">
                <div class="left-image">
                    <div class="image ${this.circle?"round":""}"><slot name="image"></slot></div>
                </div>
                <div class="right-name">
                    <div class="name"><slot name="name"></slot></div>
                    <div class="title"><slot name="title"></slot></div>
                </div>
                <div class="left-contact">
                    <p class="contact-title">Contact</p>
                    <div class="contact"><slot name="contact"></slot></div>
                    <div class="left"><slot name="left"></slot></div>
                </div>
                <div class="right-main">
                    <div class="main"><slot @slotchange=${this.handleSlotchange}></slot></div>
                    <div class="bottom"><slot name="bottom"></slot></div>
                </div>
            </div>
        </div>`}};dt([l({type:String})],F.prototype,"theme",2);dt([l({type:Boolean})],F.prototype,"right",2);dt([l({type:Boolean})],F.prototype,"circle",2);dt([l({type:String})],F.prototype,"width",2);dt([l({type:String})],F.prototype,"padding",2);dt([l({type:Boolean})],F.prototype,"right_private",2);F=dt([v("ilw-profile")],F);const In="@layer base{:host{--ilw-profile-card--font: var(--il-font-sans);--ilw-profile-card--font-size: 1rem;--ilw-profile-card--heading-color: var(--ilw-color--heading);--ilw-profile-card--text-color: var(--ilw-color--text);--ilw-profile-card--heading--font-size: 1.5em;--ilw-profile-card--title--font-size: 1.1em;--ilw-profile-card--border-bottom: 4px solid var(--il-blue);--ilw-profile-card--round-image-padding: 20px 50px 10px}:host ilw-card{--ilw-card--content-padding-top: 1rem;--ilw-card--font-size: var(--ilw-profile-card--font-size)}}:host{display:block;font-family:var(--ilw-profile-card--font);font-size:var(--ilw-profile-card--font-size)}ilw-card{border-bottom:var(--ilw-profile-card--border-bottom);height:100%}.profile-image{width:100%}.profile-image ::slotted(*){width:100%}.profile-image.aspect{height:100%}.profile-image.aspect ::slotted(*){height:100%;object-fit:cover}.profile-image.round{padding:var(--ilw-profile-card--round-image-padding);box-sizing:border-box}.profile-image.round ::slotted(*){border-radius:50%;clip-path:border-box;aspect-ratio:1/1;display:block;object-fit:cover}.content{display:flex;flex-direction:column;gap:1em;color:var(--ilw-profile-card--text-color)}.content ::slotted([slot=title]){margin:0 0 .3em;font-size:var(--ilw-profile-card--title--font-size)}.icon{display:flex;align-items:center;gap:1em}.icon ::slotted(*){margin:0}.icon ::slotted([slot=address]){display:flex;flex-direction:column}.icon.hidden{display:none}.icon .icon-wrap{width:2.5em;height:1.66em;display:flex;justify-content:center;align-items:center;align-self:flex-start;margin-left:-5px;margin-top:2px;margin-bottom:-2px}";var Nn=Object.defineProperty,Rn=Object.getOwnPropertyDescriptor,Dt=(n,t,e,o)=>{for(var i=o>1?void 0:o?Rn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Nn(t,e,i),i};let yt=class extends p{constructor(){super(),this.round=!1,this.aspectratio="",this.theme="white",this._hasSlots={}}static get styles(){return w(In)}_slotsChanged(){let n=this.shadowRoot.querySelectorAll("slot"),t={};for(let e of n)e.name&&e.assignedElements().length>0&&(t[e.name]=!0);this._hasSlots=t}render(){let n={"profile-image":!0,round:this.round,aspect:!!this.aspectratio};return a`
            <ilw-card
                aspectRatio=${this.aspectratio?this.aspectratio:b}
                theme=${this.theme==="gray"?"gray":b}
            >
                <div class=${_(n)} slot="image">
                    <slot name="image"></slot>
                </div>
                <div class="content">
                    <slot name="name"></slot>
                    <slot name="title"></slot>
                    <div
                        class="icon address ${this._hasSlots.address?"":"hidden"}"
                    >
                        <div class="icon-wrap">
                            <ilw-icon
                                icon="location"
                                alt="address"
                                size="1.7em"
                            ></ilw-icon>
                        </div>
                        <slot
                            name="address"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <div
                        class="icon phone ${this._hasSlots.phone?"":"hidden"}"
                    >
                        <div class="icon-wrap">
                            <ilw-icon
                                icon="phone"
                                alt="phone"
                                size="1.7em"
                            ></ilw-icon>
                        </div>
                        <slot
                            name="phone"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <div
                        class="icon email ${this._hasSlots.email?"":"hidden"}"
                    >
                        <div class="icon-wrap">
                            <ilw-icon
                                icon="email"
                                alt="email"
                                size="2em"
                            ></ilw-icon>
                        </div>
                        <slot
                            name="email"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <div
                        class="icon hours ${this._hasSlots.hours?"":"hidden"}"
                    >
                        <div class="icon-wrap">
                            <ilw-icon
                                icon="hours"
                                alt="hours"
                                size="1.7em"
                            ></ilw-icon>
                        </div>
                        <slot
                            name="hours"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <div
                        class="icon linkedin ${this._hasSlots.linkedin?"":"hidden"}"
                    >
                        <div class="icon-wrap">
                            <ilw-icon
                                icon="linkedin"
                                type="line"
                                size="2.5em"
                            ></ilw-icon>
                        </div>
                        <slot
                            name="linkedin"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <div class="icon x ${this._hasSlots.x?"":"hidden"}">
                        <div class="icon-wrap">
                            <ilw-icon
                                icon="x"
                                type="line"
                                size="2.5em"
                            ></ilw-icon>
                        </div>
                        <slot name="x" @slotchange=${this._slotsChanged}></slot>
                    </div>
                    <div
                        class="icon facebook ${this._hasSlots.facebook?"":"hidden"}"
                    >
                        <div class="icon-wrap">
                            <ilw-icon
                                icon="facebook"
                                type="line"
                                size="2.3em"
                            ></ilw-icon>
                        </div>
                        <slot
                            name="facebook"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <div
                        class="icon news ${this._hasSlots.news?"":"hidden"}"
                    >
                        <div class="icon-wrap">
                            <ilw-icon icon="news" size="1.7em"></ilw-icon>
                        </div>
                        <slot
                            name="news"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <div
                        class="icon manager ${this._hasSlots.hr?"":"hidden"}"
                    >
                        <div class="icon-wrap">
                            <ilw-icon
                                icon="hr"
                                alt="HR"
                                size="1.7em"
                            ></ilw-icon>
                        </div>
                        <slot
                            name="hr"
                            @slotchange=${this._slotsChanged}
                        ></slot>
                    </div>
                    <slot></slot>
                </div>
            </ilw-card>
        `}};Dt([l({type:Boolean})],yt.prototype,"round",2);Dt([l()],yt.prototype,"aspectratio",2);Dt([l()],yt.prototype,"theme",2);Dt([T()],yt.prototype,"_hasSlots",2);yt=Dt([v("ilw-profile-card")],yt);const Un="@layer base;.container{display:grid;grid-template-rows:1fr auto auto auto 1fr;grid-template-columns:var(--ilw-profile-list--image-width) 1fr;column-gap:2rem;height:var(--ilw-profile-list--height)}.image{grid-row:1 / span 5;grid-column:1}.name{grid-row:2;grid-column:2}.subtitle{grid-row:3;grid-column:2;padding-top:3px}.main{grid-row:4;grid-column:2}::slotted(*){font:400 1rem/1.5rem var(--il-font-sans);color:var(--ilw-profile-list--text-color)}.name ::slotted(*){font:600 1.3125rem/1.75rem var(--il-font-sans);color:var(--ilw-profile-list--link-color)}::slotted(*) a{font:600 1.3125rem/1.75rem var(--il-font-sans);color:var(--ilw-link--color)}";var Bn=Object.defineProperty,Hn=Object.getOwnPropertyDescriptor,Ce=(n,t,e,o)=>{for(var i=o>1?void 0:o?Hn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Bn(t,e,i),i};let Xt=class extends p{constructor(){super(),this.padding="",this.circle=!1,this.circle=!1,this.padding=""}static get styles(){return w(Un)}get paddingStyle(){return this.padding==""?{}:{padding:this.padding}}render(){return a`
            <div class="container" style="${Mt(this.paddingStyle)}">
                <div class="name"><slot name="name"></slot></div>
                <div class="image"><slot name="image"></slot></div>
                <div class="subtitle"><slot name="subtitle"></slot></div>
                <div class="main"><slot></slot></div>
            </div>
        `}};Ce([l({type:String})],Xt.prototype,"padding",2);Ce([l({type:Boolean})],Xt.prototype,"circle",2);Xt=Ce([v("ilw-profile-list")],Xt);const Dn=":host{display:block;background:var(--ilw-color--background)}#quote{margin:0 auto;max-width:var(--ilw-quote--max-width)}#content{color:var(--ilw-color--heading);position:relative}#content:before{content:var(--ilw-quote--mark-content-before);position:relative;font-style:normal;color:var(--ilw-color--control-accent);font:var(--ilw-quote--mark-font);line-height:1;height:var(--ilw-quote--mark-height);top:var(--ilw-quote--mark-top);display:block}";var Vn=Object.defineProperty,Fn=Object.getOwnPropertyDescriptor,Et=(n,t,e,o)=>{for(var i=o>1?void 0:o?Fn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Vn(t,e,i),i};let tt=class extends p{constructor(){super(),this.theme="",this.align="center",this.size="small",this.font="serif",this.padding=""}static get styles(){return w(Dn)}get paddingStyle(){return this.padding==""?"padding: 1rem 0;":"padding: "+this.padding+";"}render(){return a`
            <blockquote id="quote" style="${this.paddingStyle}">
                <div id="content"><slot name="content"></slot></div>
                <div id="source"><slot name="author"></slot><slot name="source"></slot></div>
            </blockquote>
    `}};Et([l()],tt.prototype,"theme",2);Et([l()],tt.prototype,"align",2);Et([l()],tt.prototype,"size",2);Et([l()],tt.prototype,"font",2);Et([l()],tt.prototype,"padding",2);tt=Et([v("ilw-quote")],tt);const qn='@layer base{:host{--ilw-section-nav--margin-top: 1.5em;--ilw-section-nav--collapsed--margin-bottom: 1.5em;--ilw-section-nav--collapsed--border: 2px solid var(--ilw-color--control-text);--ilw-section-nav--font: var(--il-font-sans);--ilw-section-nav--line-height: 1.2rem;--ilw-section-nav--level-padding: .9375rem;--ilw-section-nav--level2-padding: 1.5625rem;--ilw-section-nav--level0-font-size: 1.125rem;--ilw-section-nav--level1-font-size: 1rem;--ilw-section-nav--font-weight: 600;--ilw-section-nav--item--height: 2.75rem;--ilw-section-nav--item--padding-top: .7rem;--ilw-section-nav--item--padding-right: .625rem;--ilw-section-nav--item--padding-bottom: .7rem;--ilw-section-nav--item--padding-left: 1.25rem;--ilw-section-nav--level1-border: 1px solid var(--ilw-color--border-light);--ilw-section-nav--root--font-size: 1.25rem;--ilw-section-nav--root--background: var(--il-storm-95);--ilw-section-nav--root--font-weight: 700;--ilw-section-nav--toggle--font-size: 1rem;--ilw-section-nav--toggle--background: #E8E9EB;--ilw-section-nav--toggle--font: var(--il-font-sans);--ilw-section-nav--toggle--font-weight: 400;--ilw-section-nav--toggle--border: 1px solid var(--ilw-color--border-light);--ilw-section-nav--current--symbol: "▸ ";--ilw-section-nav--current--size: .35rem;--ilw-section-nav--current--left: -.6875rem}}:host{display:block;container-type:inline-size;font-family:var(--ilw-section-nav--font)}:host ::slotted(a){color:var(--ilw-color--heading);display:block;padding-top:var(--ilw-section-nav--item--padding-top);padding-right:var(--ilw-section-nav--item--padding-right);padding-bottom:var(--ilw-section-nav--item--padding-bottom);align-content:center;position:relative}:host ::slotted(a[aria-current="page"]){color:var(--ilw-color--link-hover)}:host ::slotted(a:is(:hover,[data-simulated-hover] *)){text-decoration:underline;color:var(--ilw-color--link-hover)}:host ::slotted(a:is(:focus,[data-simulated-focus] *)){color:var(--ilw-color--focus--text);background-color:var(--ilw-color--focus--background);outline-color:var(--ilw-color--focus--outline)}.section-nav-top{margin-top:var(--ilw-section-nav--margin-top)}.section-nav-list{list-style:none;margin:0;padding:0;line-height:var(--ilw-section-nav--line-height);font-weight:var(--ilw-section-nav--font-weight);--ilw-section-nav--padding-multiplier: 1;--ilw-section-nav--level-border: none}.section-nav-list ::slotted(a){padding-left:calc(var(--ilw-section-nav--item--padding-left) + var(--ilw-section-nav--level-padding) * var(--ilw-section-nav--padding-multiplier) + var(--ilw-section-nav--level2-padding));border-top:var(--ilw-section-nav--level-border)}.section-nav-list--level-0{font-size:var(--ilw-section-nav--level0-font-size);--ilw-section-nav--level-border: var(--ilw-section-nav--level1-border)}.section-nav-list--level-0 ::slotted(a){padding-left:var(--ilw-section-nav--item--padding-left)}.section-nav-list--level-0 ::slotted(a.ilw-section-nav--root){font-size:var(--ilw-section-nav--root--font-size);background:var(--ilw-section-nav--root--background);font-weight:var(--ilw-section-nav--root--font-weight);border-top:none}.section-nav-list--level-0 ::slotted(a.ilw-section-nav--root:focus){color:var(--ilw-color--focus--text);background-color:var(--ilw-color--focus--background);outline-color:var(--ilw-color--focus--outline)}.section-nav-list--level-1{font-size:var(--ilw-section-nav--level1-font-size);--ilw-section-nav--level-border: none}.section-nav-list--level-1 ::slotted(a){padding-left:calc(var(--ilw-section-nav--item--padding-left) + var(--ilw-section-nav--level-padding))}.section-nav-list--level-2{--ilw-section-nav--padding-multiplier: 1}.section-nav-list--level-3{--ilw-section-nav--padding-multiplier: 2}.section-nav-list--level-4{--ilw-section-nav--padding-multiplier: 3}.section-nav-list--level-5{--ilw-section-nav--padding-multiplier: 4}.section-nav-list--level-6{--ilw-section-nav--padding-multiplier: 5}.section-nav-list--level-7{--ilw-section-nav--padding-multiplier: 6}#section-nav-toggle{border-top:none;border-bottom:var(--ilw-section-nav--toggle--border);border-left:none;border-right:none;box-sizing:border-box;width:100%;font-family:var(--ilw-section-nav--toggle--font);min-height:var(--ilw-section-nav--item--height);font-weight:var(--ilw-section-nav--toggle--font-weight);font-size:var(--ilw-section-nav--toggle--font-size);text-align:left;padding-left:var(--ilw-section-nav--item--padding-left);padding-right:var(--ilw-margin--side);background:var(--ilw-section-nav--toggle--background);display:none;position:relative}#section-nav-toggle:active{color:var(--ilw-color--focus--text);background:var(--ilw-color--focus--background)}#section-nav-toggle:is(:focus,[data-simulated-focus] *){color:var(--ilw-color--focus--text);background-color:var(--ilw-color--focus--background);outline-color:var(--ilw-color--focus--outline);outline-offset:-1px}#section-nav-toggle .chevron{height:.5rem;position:absolute;right:var(--ilw-margin--side);top:calc(50% - .25rem)}.open #section-nav-toggle .chevron{transform:scale(-1)}@media screen and (max-width: 700px){.auto-collapse.section-nav-top{margin-top:0;margin-bottom:var(--ilw-section-nav--collapsed--margin-bottom);border-bottom:var(--ilw-section-nav--collapsed--border)}.auto-collapse #section-nav-toggle{display:block}.auto-collapse .section-nav-list--level-0{display:none}.auto-collapse.open .section-nav-list--level-0{display:block}.section-nav-full-width{left:50%;margin-left:-50vw;margin-right:-50vw;position:relative;right:50%;width:100vw;box-sizing:border-box}}.force-collapse.section-nav-top{margin-top:0;margin-bottom:var(--ilw-section-nav--collapsed--margin-bottom);border-bottom:var(--ilw-section-nav--collapsed--border)}.force-collapse #section-nav-toggle{display:block}.force-collapse .section-nav-list--level-0{display:none}.force-collapse.open .section-nav-list--level-0{display:block}';let Wn=class{constructor(t){this._host=t,this._observer=new MutationObserver(e=>{this._host.requestUpdate()}),t.addController(this)}_refreshInternal(){var i,r;let t=Array.from(this._host.children),e=(r=(i=this._host)==null?void 0:i.shadowRoot)==null?void 0:r.querySelectorAll("slot");if(!e)return;let o=Array.from(e);for(let s of o){let c=t.shift();c&&s.assign(c)}}hostUpdated(){this._refreshInternal()}hostConnected(){this._observer.observe(this._host,{childList:!0})}disconnect(){this._observer.disconnect()}};var Gn=Object.defineProperty,Jn=Object.getOwnPropertyDescriptor,ht=(n,t,e,o)=>{for(var i=o>1?void 0:o?Jn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Gn(t,e,i),i};const qe=a` <svg
    aria-hidden="true"
    class="chevron"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 40.4 23.82"
>
    <path
        fill="currentColor"
        d="m39.34,1.06c-1.41-1.41-3.7-1.41-5.12,0l-14.02,14.02L6.18,1.06C4.76-.35,2.47-.35,1.06,1.06s-1.41,3.7,0,5.12l16.58,16.58c1.41,1.41,3.7,1.41,5.12,0L39.34,6.18c1.41-1.41,1.41-3.7,0-5.12Z"
    ></path>
</svg>`;let j=class extends p{constructor(){super(),this.mode="",this.collapse="",this.open="false",this.label="Pages In This Section",this.isRoot=!0,this._level=0,this._observer=new Wn(this)}static get styles(){return w(qn)}connectedCallback(){var t;super.connectedCallback();let n=(t=this.parentElement)==null?void 0:t.closest("ilw-section-nav");n?(this.isRoot=!1,this._level=n._level+1):this.isRoot=!0}toggle(){this.open==="true"?this.open="false":this.open="true"}render(){return this.mode==="manual"?this._renderManual():this._renderAutomatic()}_renderAutomatic(){let n=[],t=!!this.getAttribute("data-simulated-hover"),e=!!this.getAttribute("data-simulated-focus");for(let i=0;i<this.children.length;i++){const r={"section-nav-item":!0,"section-nav-item--root":i===0&&this.isRoot},s=this.children.item(i+1),c=s&&s.tagName==="ILW-SECTION-NAV";let d;c?(d=a` <slot></slot>
                    <slot></slot>`,++i):d=a` <slot></slot>`,n.push(a` <li class=${_(r)}>${d}</li>`)}const o=a`
            <ul
                class="section-nav-list section-nav-list--level-${this._level}"
                id="section-nav--level-${this._level}"
                data-simulate-hover=${t?"true":b}
                data-simulate-focus=${e?"true":b}
            >
                ${n}
            </ul>
        `;if(this.isRoot){const i={"section-nav-top":!0,"auto-collapse":!this.collapse,"force-collapse":this.collapse==="true","prevent-collapse":this.collapse==="false","section-nav-full-width":!this.collapse,open:this.open==="true"};return a` <div class=${_(i)}>
                <nav aria-labelledby="section-nav-toggle">
                    <button
                        id="section-nav-toggle"
                        type="button"
                        @click="${this.toggle}"
                        aria-expanded=${this.open}
                        aria-controls="section-nav--level-${this._level}"
                    >
                        ${this.label} ${qe}
                    </button>
                    ${o}
                </nav>
            </div>`}return o}_renderManual(){let n=!!this.getAttribute("data-simulated-hover"),t=!!this.getAttribute("data-simulated-focus");const e={"section-nav-top":!0,"section-nav-manual":!0,"auto-collapse":!this.collapse,"force-collapse":this.collapse==="true","prevent-collapse":this.collapse==="false","section-nav-full-width":!this.collapse,open:this.open==="true"};return a` <div class=${_(e)}>
            <nav
                aria-labelledby="section-nav-toggle"
                data-simulate-hover=${n?"true":b}
                data-simulate-focus=${t?"true":b}
            >
                <button
                    id="section-nav-toggle"
                    type="button"
                    @click="${this.toggle}"
                    aria-expanded=${this.open}
                    aria-controls="section-nav--level-${this._level}"
                >
                    ${this.label} ${qe}
                </button>
                <div id="section-nav--level-${this._level}">
                    <slot></slot>
                </div>
            </nav>
        </div>`}};j.shadowRootOptions={...p.shadowRootOptions,slotAssignment:"manual"};ht([l()],j.prototype,"mode",2);ht([l()],j.prototype,"collapse",2);ht([l({reflect:!0})],j.prototype,"open",2);ht([l()],j.prototype,"label",2);ht([l({reflect:!0})],j.prototype,"isRoot",2);ht([T()],j.prototype,"_level",2);j=ht([v("ilw-section-nav")],j);var Yn=Object.defineProperty,Kn=Object.getOwnPropertyDescriptor,gi=(n,t,e,o)=>{for(var i=o>1?void 0:o?Kn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Yn(t,e,i),i};let ve=class extends p{constructor(){super(),this.height="20px",this.height="20px"}render(){return a`
        <div role="presentation" style="box-sizing: border-box; display: block; padding: 0 0 ${this.height} 0; margin: 0; background-color: transparent; visibility: hidden;"></div>
    `}};gi([l()],ve.prototype,"height",2);ve=gi([v("ilw-spacer")],ve);const Zn=".stat{color:var(--ilw-statistic--stat-color)}.source{font-style:italic}";var Qn=Object.defineProperty,Xn=Object.getOwnPropertyDescriptor,Vt=(n,t,e,o)=>{for(var i=o>1?void 0:o?Xn(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&Qn(t,e,i),i};let xt=class extends p{constructor(){super(),this.theme="white",this.accent="blue",this.size="medium",this.padding="",this.theme="white",this.accent="blue",this.size="medium",this.padding=""}static get styles(){return w(Zn)}get paddingStyle(){return this.padding==""?"":"padding: "+this.padding+";"}render(){return a`
        <div class="main" style="${this.paddingStyle}">
            <span class="top"></span><slot name="top"></slot></span><br>
            <span class="stat"> <slot name="stat"></slot></span><br>
            <span class="text"> <slot></slot></span><br>
            <span class="source"> <slot name="source"></slot></span>
        </div>
      `}};Vt([l({type:String})],xt.prototype,"theme",2);Vt([l({type:String})],xt.prototype,"accent",2);Vt([l({type:String})],xt.prototype,"size",2);Vt([l({type:String})],xt.prototype,"padding",2);xt=Vt([v("ilw-statistic")],xt);const tr=O`
    #container {
        display: var(--ilw-tabs--display);
        background: var(--ilw-color--background);
        column-gap: 60px;
        margin: 0 auto;
        max-width: var(--ilw-tabs--max-width);
        padding: 60px 30px 75px;
    }

    #outer.full, #outer.auto {
        left:50%;
        margin-left:-50vw;
        margin-right:-50vw;
        padding-left:0;
        padding-right:0;
        position:relative;
        right:50%;
        width:100vw;
    }

    #outer.page {
        background: var(--ilw-color--background);
    }

    #container.auto, #container.page {
        padding: 60px var(--ilw-content--main-margin, 0) 75px;
        max-width: 1200px;
    }

    .horizontal #tablist {
        border-bottom: var(--ilw-tabs--button-border);
        margin-bottom: 20px;
    }

    #tabpanels {
        width: 100%;
    }

    @container (max-width: 800px) {
        #container {
            --ilw-tabs--display: block;
            --ilw-tabs--tablist-display: flex;
            --ilw-tabs--tablist-width: auto;
            padding: 60px 20px 75px;
        }

        #tablist {
            margin-bottom: 20px;
        }

        .horizontal #tablist {
            border-bottom: none;
        }
     }
    
      #container.compact {
        --ilw-tabs--display: block;
        --ilw-tabs--tablist-display: flex;
        --ilw-tabs--tablist-width: auto;
        padding: 60px 20px 75px;
    }

    #container.compact #tablist {
        margin-bottom: 20px;
    }

    #container.compact .horizontal #tablist {
        border-bottom: none;
    }
`;var er=Object.defineProperty,ir=Object.getOwnPropertyDescriptor,At=(n,t,e,o)=>{for(var i=o>1?void 0:o?ir(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&er(t,e,i),i};let et=class extends p{constructor(){super(),this.theme="white",this.width="",this.default="",this.horizontal=!1,this.compact=!0,this.theme="white",this.width="",this.default="",this.horizontal=!1,this.handleMutation=this.handleMutation.bind(this),this.handleResize=this.handleResize.bind(this),this.handleTabClick=this.handleTabClick.bind(this),this.handleKeyPress=this.handleKeyPress.bind(this)}static get styles(){return tr}connectedCallback(){super.connectedCallback(),this.hasContainerSupport()||this.addResizeListeners(),this.addMutationObserver(),this.handleDocumentLoaded()}disconnectedCallback(){this.hasContainerSupport()||this.removeResizeListeners(),super.disconnectedCallback()}handleDocumentLoaded(){this.initializeTabs(),this.default==""?this.setActiveTab(this.querySelector('*[role="tab"]')):this.setActiveTab(this.querySelector(`*[role="tab"][aria-controls="${this.default}"`))}handleMutation(){this.initializeTabs()}handleResize(){this.classList[this.isCompact()?"add":"remove"]("ilw-compact")}handleTabClick(n){this.setActiveTab(n.currentTarget)}handleKeyPress(n){if(n.code=="Enter"||n.code=="Space")this.setActiveTab(n.currentTarget);else if(n.code=="ArrowUp"||n.code=="ArrowLeft"){let t=n.currentTarget.previousElementSibling;t instanceof HTMLElement&&(this.setActiveTab(t),t.focus())}else if(n.code=="ArrowDown"||n.code=="ArrowRight"){let t=n.currentTarget.nextElementSibling;t instanceof HTMLElement&&(this.setActiveTab(t),t.focus())}}addMutationObserver(){new MutationObserver(this.handleMutation).observe(this,{attributes:!1,childList:!0,subtree:!0})}addResizeListeners(){window.addEventListener("load",this.handleResize.bind(this)),window.addEventListener("resize",this.handleResize.bind(this))}getAllTabs(){return this.querySelectorAll('*[role="tab"]')}getTabPanel(n){const t=n==null?void 0:n.getAttribute("aria-controls");return t?document.getElementById(t):null}hasContainerSupport(){return CSS.supports("container-type","inline-size")}initializeTab(n){!this.tabIsInitialized(n)&&n instanceof HTMLElement&&(n.setAttribute("tabindex","-1"),n.setAttribute("data-ilw-initialized","1"),n.addEventListener("click",this.handleTabClick),n.addEventListener("keydown",this.handleKeyPress))}initializeTabs(){this.getAllTabs().forEach(n=>this.initializeTab(n))}isCompact(){return this.offsetWidth<800}removeResizeListeners(){window.removeEventListener("load",this.handleResize.bind(this)),window.removeEventListener("resize",this.handleResize.bind(this))}setActiveTab(n){this.getAllTabs().forEach(t=>{t===n?this.setTabAsActive(t):this.setTabAsInactive(t)})}setTabAsActive(n){const t=this.getTabPanel(n);t?(n.setAttribute("aria-selected","true"),n.setAttribute("tabindex","0"),t.setAttribute("data-ilw-tab-visible","1")):console.warn("Tab panel not found for tab:",n)}setTabAsInactive(n){const t=this.getTabPanel(n);t?(n.setAttribute("aria-selected","false"),n.setAttribute("tabindex","-1"),t.setAttribute("data-ilw-tab-visible","0")):console.warn("Tab panel not found for tab:",n)}tabIsInitialized(n){return n.hasAttribute("data-ilw-initialized")}render(){return a`
        <div id="outer" class="${this.theme} ${this.width} ${this.horizontal?"horizontal":""}">
            <div id="container" class="${this.theme} ${this.width}">
                <div id="tablist" role="tablist">
                    <slot name="tabs"></slot>
                </div>
                <div id="tabpanels">
                    <slot></slot>
                </div>
            </div>
        </div>`}};At([l({type:String})],et.prototype,"theme",2);At([l()],et.prototype,"width",2);At([l()],et.prototype,"default",2);At([l({type:Boolean})],et.prototype,"horizontal",2);At([l({type:Boolean,reflect:!0})],et.prototype,"compact",2);et=At([v("ilw-tabs")],et);const or='@layer base{:host{--ilw-tooltip--text-color: var(--ilw-color--text);--ilw-tooltip--background: var(--ilw-color--background);--ilw-tooltip--width: 200px;--ilw-tooltip--font: 400 1rem/1.375rem var(--il-font-sans);--ilw-tooltip--heading-font: 700 1rem/1.375rem var(--il-font-sans)}}:host{display:inline-block;position:relative}.tooltip{position:absolute;background:var(--ilw-tooltip--background);color:var(--ilw-tooltip--text-color);font:var(--ilw-tooltip--font);border-radius:.5rem;box-shadow:2px 0 4px 4px #0000001a;padding:8px 12px;z-index:1000;opacity:0;pointer-events:none;transition:opacity .2s;inline-size:max-content;max-inline-size:var(--ilw-tooltip--width);min-inline-size:min-content;white-space:normal;max-width:min(var(--ilw-tooltip--width),calc(100vw - 16px));box-sizing:border-box;overflow-wrap:break-word;word-break:break-word}:host([visible]) .tooltip{opacity:1;pointer-events:auto}.tooltip:after{content:"";position:absolute;width:0;height:0;filter:drop-shadow(2px 2px 4px rgba(0,0,0,.1))}::slotted(a){font:var(--ilw-tooltip--font);color:inherit}:host([arrow="top-center"]) .tooltip:after{left:50%;bottom:-6px;transform:translate(-50%);border-left:6px solid transparent;border-right:6px solid transparent;border-top:6px solid var(--ilw-tooltip--background)}:host([arrow="top-left"]) .tooltip:after{left:12px;bottom:-6px;border-left:6px solid transparent;border-right:6px solid transparent;border-top:6px solid var(--ilw-tooltip--background)}:host([arrow="top-right"]) .tooltip{right:0}:host([arrow="top-right"]) .tooltip:after{right:12px;bottom:-6px;border-left:6px solid transparent;border-right:6px solid transparent;border-top:6px solid var(--ilw-tooltip--background)}:host([arrow="left"]) .tooltip:after{top:50%;right:-6px;transform:translateY(-50%);border-top:6px solid transparent;border-bottom:6px solid transparent;border-left:6px solid var(--ilw-tooltip--background)}:host([arrow="right"]) .tooltip:after{top:50%;left:-6px;transform:translateY(-50%);border-top:6px solid transparent;border-bottom:6px solid transparent;border-right:6px solid var(--ilw-tooltip--background)}:host([arrow="bottom-center"]) .tooltip:after{top:-6px;left:50%;transform:translate(-50%);border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:6px solid var(--ilw-tooltip--background)}:host([arrow="bottom-left"]) .tooltip:after{top:-6px;left:12px;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:6px solid var(--ilw-tooltip--background)}:host([arrow="bottom-right"]) .tooltip:after{top:-6px;right:12px;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:6px solid var(--ilw-tooltip--background)}';var nr=Object.defineProperty,rr=Object.getOwnPropertyDescriptor,Ft=(n,t,e,o)=>{for(var i=o>1?void 0:o?rr(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&nr(t,e,i),i};let it=class extends p{constructor(){super(),this.theme="",this.arrow="top-center",this.visible=!1,this._longPressTimer=null,this._touchMoved=!1,this._ignoreNextPointerDown=!1,this._tooltipId="tooltip-"+Math.random().toString(36).substring(2,10)}firstUpdated(){const n=this.querySelector('[slot="trigger"]'),t=this.querySelector('[slot="content"]');n&&t&&(t.id||(t.id=this._tooltipId),n.hasAttribute("aria-describedby")||n.setAttribute("aria-describedby",t.id),n.setAttribute("tabindex",n.getAttribute("tabindex")||"0"),n.addEventListener("mouseenter",this._showTooltip.bind(this)),n.addEventListener("mouseleave",this._maybeHideTooltip.bind(this)),n.addEventListener("focus",this._showTooltip.bind(this)),n.addEventListener("blur",this._maybeHideTooltip.bind(this)),n.addEventListener("touchstart",this._onTouchStart.bind(this),{passive:!1}),n.addEventListener("touchmove",this._onTouchMove.bind(this),{passive:!1}),n.addEventListener("touchend",this._onTouchEnd.bind(this),{passive:!1}),n.addEventListener("touchcancel",this._onTouchCancel.bind(this),{passive:!1})),document.addEventListener("keydown",this._onEscape.bind(this)),document.addEventListener("pointerdown",this._onDocumentClick.bind(this))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._onEscape.bind(this)),document.removeEventListener("pointerdown",this._onDocumentClick.bind(this))}_onDocumentClick(n){const t=this.querySelector('[slot="trigger"]'),e=this.tooltipElement;if(this._ignoreNextPointerDown){this._ignoreNextPointerDown=!1;return}const o=t&&t.contains(n.target),i=e&&e.contains(n.target);!o&&!i&&(this._hideTooltip(),document.activeElement===t&&t.blur())}async _showTooltip(){this.visible=!0,this._ignoreNextPointerDown=!0,await this.updateComplete,this._positionTooltip()}_hideTooltip(){this.visible&&(this.visible=!1,this._ignoreNextPointerDown=!1)}_onEscape(n){n.key==="Escape"&&this._hideTooltip()}_onTouchStart(n){this._touchMoved=!1,this._longPressTimer&&(clearTimeout(this._longPressTimer),this._longPressTimer=null),this._longPressTimer=setTimeout(()=>{this._showTooltip(),n.preventDefault(),n.stopPropagation()},500)}_onTouchMove(n){this._touchMoved=!0,this._longPressTimer&&(clearTimeout(this._longPressTimer),this._longPressTimer=null)}_onTouchEnd(n){this._longPressTimer&&(clearTimeout(this._longPressTimer),this._longPressTimer=null)}_onTouchCancel(n){this._longPressTimer&&(clearTimeout(this._longPressTimer),this._longPressTimer=null)}_maybeHideTooltip(){requestAnimationFrame(()=>{const n=this.querySelector('[slot="trigger"]'),t=n==null?void 0:n.matches(":hover"),e=document.activeElement===n;!t&&!e&&this._hideTooltip()})}_positionTooltip(){const n=this.querySelector('[slot="trigger"]'),t=this.tooltipElement;if(!n||!t)return;const e=12,o=this.getAttribute("arrow");let i=0,r=0;const{offsetTop:s,offsetLeft:c,offsetWidth:d,offsetHeight:h}=n;t.style.left="0px",t.style.right="auto";const g=t.getBoundingClientRect();switch(o){case"top-left":i=s-g.height-e,r=c;break;case"top-right":i=s-g.height-e,r=c+d-g.width;break;case"top-center":i=s-g.height-e,r=c+(d-g.width)/2;break;case"bottom-left":i=s+h+e,r=c;break;case"bottom-right":i=s+h+e,r=c+d-g.width;break;case"bottom-center":i=s+h+e,r=c+(d-g.width)/2;break;case"left":i=s+(h-g.height)/2,r=c-g.width-e;break;case"right":i=s+(h-g.height)/2,r=c+d+e;break}t.style.top=`${i}px`,t.style.left=`${r}px`,t.style.right="auto";const u=8,x=document.documentElement.clientWidth,m=t.getBoundingClientRect();let f=0;if(m.left<u&&(f+=u-m.left),m.right>x-u&&(f-=m.right-(x-u)),f!==0){const re=Number.parseFloat(t.style.left||"0")||0;t.style.left=`${re+f}px`,t.style.right="auto"}}render(){return a`
      <slot name="trigger"></slot>
      <div class="tooltip" role="tooltip" aria-hidden=${!this.visible}>
        <slot name="content"></slot>
      </div>
    `}};it.styles=w(or);Ft([l({type:String,attribute:!0})],it.prototype,"theme",2);Ft([l({type:String,reflect:!0})],it.prototype,"arrow",2);Ft([l({type:Boolean,reflect:!0})],it.prototype,"visible",2);Ft([ot(".tooltip")],it.prototype,"tooltipElement",2);it=Ft([v("ilw-tooltip")],it);const sr='.aspectratio{position:relative;aspect-ratio:var(--ilw-video--aspect-ratio)}.aspectratio:before{display:top;padding-top:calc(var(--ilw-video--aspect-ratio, .5625) * 100%);content:""}.aspectratio>::slotted(iframe),.aspectratio>::slotted(embed),.aspectratio>::slotted(object){position:absolute;top:0;left:0;width:100%;height:100%}';let lr=class{};class ar extends lr{constructor(t,e){super(),this._videoId=t.split("/").pop(),this._videoCode="26883701",this._videoType="",this._videoUrl="";let o=t.toLowerCase();if(o=="")this._videoType="blank";else if(o.includes("youtube")||o.includes("youtu.be")){const i=t.split("v=");i.length>1&&(this._videoId=i[1]),this._videoType="youtube",this._videoUrl=`https://www.youtube.com/embed/${this._videoId}`}else if(o.includes("mediaspace")){if(e=="vertical"&&(this._videoCode="44666331"),this._videoType="mediaspace",o.includes("embed/secure")){this._videoCode=this._videoId;let i=t.split("/");this._videoId=i[i.length-3]}this._videoUrl=`https://mediaspace.illinois.edu/embed/secure/iframe/entryId/${this._videoId}/uiConfId/${this._videoCode}`}else o.includes("vimeo")&&(this._videoType="vimeo",this._videoUrl=`https://player.vimeo.com/video/${this._videoId}`)}get videoType(){return this._videoType}get videoId(){return this._videoId}get videoCode(){return this._videoCode}get videoUrl(){return this._videoUrl}}const cr={UrlItem:ar};class dr{}class zt extends dr{static convertAspectRatio(t){switch(t){case"tv":return console.warn('Legacy aspect ratio "tv" is deprecated. Converting to 16/9.'),"16/9";case"vertical":return console.warn('Legacy aspect ratio "vertical" is deprecated. Converting to 9/16.'),"9/16";default:return t}}static pixelate(t){return isNaN(t)?t:t+"px"}}var hr=Object.defineProperty,pr=Object.getOwnPropertyDescriptor,G=(n,t,e,o)=>{for(var i=o>1?void 0:o?pr(t,e):t,r=n.length-1,s;r>=0;r--)(s=n[r])&&(i=(o?s(t,e,i):s(i))||i);return o&&i&&hr(t,e,i),i};let P=class extends p{static get styles(){return w(sr)}constructor(){super(),this.aspectratio="",this.title="",this.height="",this.width=""}render(){const n=this.aspectratio?`--ilw-video--aspect-ratio: ${zt.convertAspectRatio(this.aspectratio)}`:"";if(this.src!==void 0){const t=this.getIframeDimensions(null);this.height=this.height?this.height:t.height,this.width=this.width?this.width:t.width;const e=this.generateIframe(this.src??"",this.title,this.view??"");return a`
                <div class="video">
                    <div class="aspectratio" style="${n} max-height: ${zt.pixelate(this.height)}; max-width: ${zt.pixelate(this.width)};">
                        <slot>${e}</slot>
                    </div>
                </div>
                `}return a`
            <div class="video">
                <div class="aspectratio" style="${n} max-height: ${zt.pixelate(this.height)}; max-width: ${zt.pixelate(this.width)};">
                    <slot @slotchange=${this.handleSlotChange}></slot>
                </div>
            </div>
            `}generateIframe(n,t,e){console.warn(`Generating iframe for ${t}`);let o=new cr.UrlItem(n,e);return o.videoType=="youtube"?a`<iframe title='${t} (video)' style='position: absolute; top: 0; left: 0; width: 100%; height: 100%;' src='${o.videoUrl}' frameborder='0' allowfullscreen></iframe>`:o.videoType=="mediaspace"?a`<iframe title='${t} (video)' id='kaltura_player_${o.videoId}' class='kmsembed' style='position: absolute; top: 0; left: 0; width: 100%; height: 100%;' src='${o.videoUrl}' style='float: left; margin: 10px 10px 10px 0;' allowfullscreen webkitallowfullscreen mozAllowFullScreen allow='autoplay *; fullscreen *; encrypted-media *' frameborder='0'></iframe>`:o.videoType=="vimeo"?a`<iframe title='${t} (video)' style='position: absolute; top: 0; left: 0; width: 100%; height: 100%;' src='${o.videoUrl}' frameborder='0' allowfullscreen></iframe>`:o.videoType=="blank"?a`<div style='position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: black; color: white; display: flex; justify-content: center; align-items: center; font-weight: bold;'>${t}</div>`:a``}getIframeDimensions(n){const t=(n==null?void 0:n.getAttribute("height"))??"100%",e=(n==null?void 0:n.getAttribute("width"))??"100%";return{height:t,width:e}}handleSlotChange(n){if(this.embed===void 0||this.embed.length<=0)return;const t=this.embed[0],e=this.getIframeDimensions(t);this.height=this.height?this.height:e.height,this.width=this.width?this.width:e.width}};G([ke()],P.prototype,"embed",2);G([l({attribute:!0})],P.prototype,"aspectratio",2);G([l({attribute:!0,reflect:!0})],P.prototype,"height",2);G([l({attribute:!0})],P.prototype,"src",2);G([l({attribute:!0})],P.prototype,"title",2);G([l({attribute:!0})],P.prototype,"view",2);G([l({attribute:!0,reflect:!0})],P.prototype,"width",2);P=G([v("ilw-video")],P);customElements.get("ilw-video")||customElements.define("ilw-video",P);
