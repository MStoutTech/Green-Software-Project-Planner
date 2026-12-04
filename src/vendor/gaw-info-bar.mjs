// @greenweb/gaw-info-bar v1.2.1 — Apache-2.0 — The Green Web Foundation
// Upstream: https://github.com/thegreenwebfoundation/gaw-web-component
// Retrieved: 2026-12-03 from https://esm.sh/@greenweb/gaw-info-bar@1.2.1/es2022/gaw-info-bar.bundle.mjs
// Vendored unmodified. It makes no network request: the grid level is supplied
// by this page through the data-gaw-level attribute. See src/data/grid.ts.
/* esm.sh - @greenweb/gaw-info-bar@1.2.1 */
var x=globalThis,F=x.ShadowRoot&&(x.ShadyCSS===void 0||x.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,K=Symbol(),J=new WeakMap,le=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==K)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(F&&t===void 0){let o=e!==void 0&&e.length===1;o&&(t=J.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&J.set(e,t))}return t}toString(){return this.cssText}},Ne=t=>new le(typeof t=="string"?t:t+"",void 0,K),pe=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((a,n,i)=>a+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[i+1],t[0]);return new le(o,t,K)},ge=(t,e)=>{if(F)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let a=document.createElement("style"),n=x.litNonce;n!==void 0&&a.setAttribute("nonce",n),a.textContent=o.cssText,t.appendChild(a)}},Z=F?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let a of e.cssRules)o+=a.cssText;return Ne(o)})(t):t;var{is:ze,defineProperty:Se,getOwnPropertyDescriptor:Ae,getOwnPropertyNames:ve,getOwnPropertySymbols:fe,getPrototypeOf:Ce}=Object,f=globalThis,j=f.trustedTypes,we=j?j.emptyScript:"",Y=f.reactiveElementPolyfillSupport,E=(t,e)=>t,B={toAttribute(t,e){switch(e){case Boolean:t=t?we:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},he=(t,e)=>!ze(t,e),q={attribute:!0,type:String,converter:B,reflect:!1,useDefault:!1,hasChanged:he};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),f.litPropertyMetadata??(f.litPropertyMetadata=new WeakMap);var v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=q){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let o=Symbol(),a=this.getPropertyDescriptor(t,o,e);a!==void 0&&Se(this.prototype,t,a)}}static getPropertyDescriptor(t,e,o){let{get:a,set:n}=Ae(this.prototype,t)??{get(){return this[e]},set(i){this[e]=i}};return{get:a,set(i){let r=a?.call(this);n?.call(this,i),this.requestUpdate(t,r,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??q}static _$Ei(){if(this.hasOwnProperty(E("elementProperties")))return;let t=Ce(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(E("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(E("properties"))){let e=this.properties,o=[...ve(e),...fe(e)];for(let a of o)this.createProperty(a,e[a])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[o,a]of e)this.elementProperties.set(o,a)}this._$Eh=new Map;for(let[e,o]of this.elementProperties){let a=this._$Eu(e,o);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let a of o)e.unshift(Z(a))}else t!==void 0&&e.push(Z(t));return e}static _$Eu(t,e){let o=e.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(e=>e(this))}addController(t){var e;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((e=t.hostConnected)==null||e.call(t))}removeController(t){var e;(e=this._$EO)==null||e.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ge(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(e=>{var o;return(o=e.hostConnected)==null?void 0:o.call(e)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(e=>{var o;return(o=e.hostDisconnected)==null?void 0:o.call(e)})}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){var o;let a=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,a);if(n!==void 0&&a.reflect===!0){let i=(((o=a.converter)==null?void 0:o.toAttribute)!==void 0?a.converter:B).toAttribute(e,a.type);this._$Em=t,i==null?this.removeAttribute(n):this.setAttribute(n,i),this._$Em=null}}_$AK(t,e){var o,a;let n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),h=typeof r.converter=="function"?{fromAttribute:r.converter}:((o=r.converter)==null?void 0:o.fromAttribute)!==void 0?r.converter:B;this._$Em=i,this[i]=h.fromAttribute(e,r.type)??((a=this._$Ej)==null?void 0:a.get(i))??null,this._$Em=null}}requestUpdate(t,e,o){var a;if(t!==void 0){let n=this.constructor,i=this[t];if(o??(o=n.getPropertyOptions(t)),!((o.hasChanged??he)(i,e)||o.useDefault&&o.reflect&&i===((a=this._$Ej)==null?void 0:a.get(t))&&!this.hasAttribute(n._$Eu(t,o))))return;this.C(t,e,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:a,wrapped:n},i){o&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,i??e??this[t]),n!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),a===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var t;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[n,i]of this._$Ep)this[n]=i;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[n,i]of a){let{wrapped:r}=i,h=this[n];r!==!0||this._$AL.has(n)||h===void 0||this.C(n,void 0,i,h)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),(t=this._$EO)==null||t.forEach(a=>{var n;return(n=a.hostUpdate)==null?void 0:n.call(a)}),this.update(o)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(o)}willUpdate(t){}_$AE(t){var e;(e=this._$EO)==null||e.forEach(o=>{var a;return(a=o.hostUpdated)==null?void 0:a.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[E("elementProperties")]=new Map,v[E("finalized")]=new Map,Y?.({ReactiveElement:v}),(f.reactiveElementVersions??(f.reactiveElementVersions=[])).push("2.1.0");var I=globalThis,T=I.trustedTypes,Q=T?T.createPolicy("lit-html",{createHTML:t=>t}):void 0,de="$lit$",p=`lit$${Math.random().toFixed(9).slice(2)}$`,ce="?"+p,ye=`<${ce}>`,A=document,$=()=>A.createComment(""),U=t=>t===null||typeof t!="object"&&typeof t!="function",V=Array.isArray,be=t=>V(t)||typeof t?.[Symbol.iterator]=="function",L=`[ 	
\f\r]`,b=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,X=/-->/g,ee=/>/g,g=RegExp(`>|${L}(?:([^\\s"'>=/]+)(${L}*=${L}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),te=/'/g,oe=/"/g,me=/^(?:script|style|textarea|title)$/i,Ee=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),ae=Ee(1),C=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),ne=new WeakMap,z=A.createTreeWalker(A,129);function ue(t,e){if(!V(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Q!==void 0?Q.createHTML(e):e}var $e=(t,e)=>{let o=t.length-1,a=[],n,i=e===2?"<svg>":e===3?"<math>":"",r=b;for(let h=0;h<o;h++){let s=t[h],d,m,l=-1,u=0;for(;u<s.length&&(r.lastIndex=u,m=r.exec(s),m!==null);)u=r.lastIndex,r===b?m[1]==="!--"?r=X:m[1]!==void 0?r=ee:m[2]!==void 0?(me.test(m[2])&&(n=RegExp("</"+m[2],"g")),r=g):m[3]!==void 0&&(r=g):r===g?m[0]===">"?(r=n??b,l=-1):m[1]===void 0?l=-2:(l=r.lastIndex-m[2].length,d=m[1],r=m[3]===void 0?g:m[3]==='"'?oe:te):r===oe||r===te?r=g:r===X||r===ee?r=b:(r=g,n=void 0);let N=r===g&&t[h+1].startsWith("/>")?" ":"";i+=r===b?s+ye:l>=0?(a.push(d),s.slice(0,l)+de+s.slice(l)+p+N):s+p+(l===-2?h:N)}return[ue(t,i+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},_=class t{constructor({strings:e,_$litType$:o},a){let n;this.parts=[];let i=0,r=0,h=e.length-1,s=this.parts,[d,m]=$e(e,o);if(this.el=t.createElement(d,a),z.currentNode=this.el.content,o===2||o===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(n=z.nextNode())!==null&&s.length<h;){if(n.nodeType===1){if(n.hasAttributes())for(let l of n.getAttributeNames())if(l.endsWith(de)){let u=m[r++],N=n.getAttribute(l).split(p),P=/([.?@])?(.*)/.exec(u);s.push({type:1,index:i,name:P[2],strings:N,ctor:P[1]==="."?O:P[1]==="?"?H:P[1]==="@"?G:y}),n.removeAttribute(l)}else l.startsWith(p)&&(s.push({type:6,index:i}),n.removeAttribute(l));if(me.test(n.tagName)){let l=n.textContent.split(p),u=l.length-1;if(u>0){n.textContent=T?T.emptyScript:"";for(let N=0;N<u;N++)n.append(l[N],$()),z.nextNode(),s.push({type:2,index:++i});n.append(l[u],$())}}}else if(n.nodeType===8)if(n.data===ce)s.push({type:2,index:i});else{let l=-1;for(;(l=n.data.indexOf(p,l+1))!==-1;)s.push({type:7,index:i}),l+=p.length-1}i++}}static createElement(e,o){let a=A.createElement("template");return a.innerHTML=e,a}};function w(t,e,o=t,a){var n,i;if(e===C)return e;let r=a!==void 0?(n=o._$Co)==null?void 0:n[a]:o._$Cl,h=U(e)?void 0:e._$litDirective$;return r?.constructor!==h&&((i=r?._$AO)==null||i.call(r,!1),h===void 0?r=void 0:(r=new h(t),r._$AT(t,o,a)),a!==void 0?(o._$Co??(o._$Co=[]))[a]=r:o._$Cl=r),r!==void 0&&(e=w(t,r._$AS(t,e.values),r,a)),e}var R=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:a}=this._$AD,n=(e?.creationScope??A).importNode(o,!0);z.currentNode=n;let i=z.nextNode(),r=0,h=0,s=a[0];for(;s!==void 0;){if(r===s.index){let d;s.type===2?d=new k(i,i.nextSibling,this,e):s.type===1?d=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(d=new W(i,this,e)),this._$AV.push(d),s=a[++h]}r!==s?.index&&(i=z.nextNode(),r++)}return z.currentNode=A,n}p(e){let o=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,o),o+=a.strings.length-2):a._$AI(e[o])),o++}},k=class t{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,o,a,n){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=a,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=w(this,e,o),U(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==C&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):be(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&U(this._$AH)?this._$AA.nextSibling.data=e:this.T(A.createTextNode(e)),this._$AH=e}$(e){var o;let{values:a,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=_.createElement(ue(n.h,n.h[0]),this.options)),n);if(((o=this._$AH)==null?void 0:o._$AD)===i)this._$AH.p(a);else{let r=new R(i,this),h=r.u(this.options);r.p(a),this.T(h),this._$AH=r}}_$AC(e){let o=ne.get(e.strings);return o===void 0&&ne.set(e.strings,o=new _(e)),o}k(e){V(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,a,n=0;for(let i of e)n===o.length?o.push(a=new t(this.O($()),this.O($()),this,this.options)):a=o[n],a._$AI(i),n++;n<o.length&&(this._$AR(a&&a._$AB.nextSibling,n),o.length=n)}_$AR(e=this._$AA.nextSibling,o){var a;for((a=this._$AP)==null?void 0:a.call(this,!1,!0,o);e&&e!==this._$AB;){let n=e.nextSibling;e.remove(),e=n}}setConnected(e){var o;this._$AM===void 0&&(this._$Cv=e,(o=this._$AP)==null||o.call(this,e))}},y=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,a,n,i){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=o,this._$AM=n,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=c}_$AI(e,o=this,a,n){let i=this.strings,r=!1;if(i===void 0)e=w(this,e,o,0),r=!U(e)||e!==this._$AH&&e!==C,r&&(this._$AH=e);else{let h=e,s,d;for(e=i[0],s=0;s<i.length-1;s++)d=w(this,h[a+s],o,s),d===C&&(d=this._$AH[s]),r||(r=!U(d)||d!==this._$AH[s]),d===c?e=c:e!==c&&(e+=(d??"")+i[s+1]),this._$AH[s]=d}r&&!n&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},O=class extends y{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},H=class extends y{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},G=class extends y{constructor(e,o,a,n,i){super(e,o,a,n,i),this.type=5}_$AI(e,o=this){if((e=w(this,e,o,0)??c)===C)return;let a=this._$AH,n=e===c&&a!==c||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,i=e!==c&&(a===c||n);n&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var o;typeof this._$AH=="function"?this._$AH.call(((o=this.options)==null?void 0:o.host)??this.element,e):this._$AH.handleEvent(e)}},W=class{constructor(e,o,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){w(this,e)}},ie=I.litHtmlPolyfillSupport;ie?.(_,k),(I.litHtmlVersions??(I.litHtmlVersions=[])).push("3.3.0");var Ue=(t,e,o)=>{let a=o?.renderBefore??e,n=a._$litPart$;if(n===void 0){let i=o?.renderBefore??null;a._$litPart$=n=new k(e.insertBefore($(),i),i,void 0,o??{})}return n._$AI(t),n};var M=globalThis,S=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let o=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=o.firstChild),o}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ue(o,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return C}},re;S._$litElement$=!0,S.finalized=!0,(re=M.litElementHydrateSupport)==null||re.call(M,{LitElement:S});var se=M.litElementPolyfillSupport;se?.({LitElement:S});(M.litElementVersions??(M.litElementVersions=[])).push("4.2.0");var _e={AD:{zoneName:"Andorra"},AE:{zoneName:"United Arab Emirates"},AF:{zoneName:"Afghanistan"},AG:{zoneName:"Antigua and Barbuda"},AL:{zoneName:"Albania"},AM:{zoneName:"Armenia"},AO:{zoneName:"Angola"},AR:{zoneName:"Argentina"},AT:{zoneName:"Austria"},AU:{zoneName:"Australia"},"AU-LH":{zoneName:"Lord Howe Island"},"AU-NSW":{zoneName:"New South Wales"},"AU-NT":{zoneName:"Northern Territory"},"AU-QLD":{zoneName:"Queensland"},"AU-SA":{zoneName:"South Australia"},"AU-TAS":{zoneName:"Tasmania"},"AU-TAS-CBI":{zoneName:"Cape Barren Island"},"AU-TAS-FI":{zoneName:"Flinders Island"},"AU-TAS-KI":{zoneName:"King Island"},"AU-VIC":{zoneName:"Victoria"},"AU-WA":{zoneName:"Western Australia"},"AU-WA-RI":{zoneName:"Rottnest Island"},AW:{zoneName:"Aruba"},AX:{zoneName:"\xC5land Islands"},AZ:{zoneName:"Azerbaijan"},BA:{zoneName:"Bosnia and Herzegovina"},BB:{zoneName:"Barbados"},BD:{zoneName:"Bangladesh"},BE:{zoneName:"Belgium"},BF:{zoneName:"Burkina Faso"},BG:{zoneName:"Bulgaria"},BH:{zoneName:"Bahrain"},BI:{zoneName:"Burundi"},BJ:{zoneName:"Benin"},BM:{zoneName:"Bermuda"},BN:{zoneName:"Brunei"},BO:{zoneName:"Bolivia"},BR:{zoneName:"Brazil"},"BR-CS":{zoneName:"Central Brazil"},"BR-N":{zoneName:"North Brazil"},"BR-NE":{zoneName:"North-East Brazil"},"BR-S":{zoneName:"South Brazil"},BS:{zoneName:"Bahamas"},BT:{zoneName:"Bhutan"},BW:{zoneName:"Botswana"},BY:{zoneName:"Belarus"},BZ:{zoneName:"Belize"},CA:{zoneName:"Canada"},"CA-AB":{zoneName:"Alberta"},"CA-BC":{zoneName:"British Columbia"},"CA-MB":{zoneName:"Manitoba"},"CA-NB":{zoneName:"New Brunswick"},"CA-NL":{zoneName:"Newfoundland and Labrador"},"CA-NS":{zoneName:"Nova Scotia"},"CA-NT":{zoneName:"Northwest Territories"},"CA-NU":{zoneName:"Nunavut"},"CA-ON":{zoneName:"Ontario"},"CA-PE":{zoneName:"Prince Edward Island"},"CA-QC":{zoneName:"Qu\xE9bec"},"CA-SK":{zoneName:"Saskatchewan"},"CA-YT":{zoneName:"Yukon"},CD:{zoneName:"Democratic Republic of the Congo"},CF:{zoneName:"Central African Republic"},CG:{zoneName:"Congo"},CH:{zoneName:"Switzerland"},CI:{zoneName:"Ivory Coast"},"CL-CHP":{zoneName:"Easter Island"},"CL-SEA":{zoneName:"Sistema El\xE9ctrico de Ays\xE9n",shortname:"Chile - Ays\xE9n"},"CL-SEM":{zoneName:"Sistema El\xE9ctrico de Magallanes",shortname:"Chile - Magallanes"},"CL-SEN":{zoneName:"Sistema El\xE9ctrico Nacional",shortname:"Chile"},CM:{zoneName:"Cameroon"},CN:{zoneName:"China"},CO:{zoneName:"Colombia"},CR:{zoneName:"Costa Rica"},CU:{zoneName:"Cuba"},CV:{zoneName:"Cabo Verde"},CW:{zoneName:"Cura\xE7ao"},CY:{zoneName:"Cyprus"},CZ:{zoneName:"Czechia"},DE:{zoneName:"Germany"},DJ:{zoneName:"Djibouti"},DK:{zoneName:"Denmark"},"DK-BHM":{zoneName:"Bornholm"},"DK-DK1":{zoneName:"West Denmark"},"DK-DK2":{zoneName:"East Denmark"},DM:{zoneName:"Dominica"},DO:{zoneName:"Dominican Republic"},DZ:{zoneName:"Algeria"},EC:{zoneName:"Ecuador"},EE:{zoneName:"Estonia"},EG:{zoneName:"Egypt"},EH:{zoneName:"Western Sahara"},ER:{zoneName:"Eritrea"},ES:{zoneName:"Spain"},"ES-CE":{zoneName:"Ceuta"},"ES-CN-FV":{zoneName:"Fuerteventura"},"ES-CN-GC":{zoneName:"Gran Canaria"},"ES-CN-HI":{zoneName:"El Hierro"},"ES-CN-IG":{zoneName:"Isla de la Gomera"},"ES-CN-LP":{zoneName:"La Palma"},"ES-CN-LZ":{zoneName:"Lanzarote"},"ES-CN-TE":{zoneName:"Tenerife"},"ES-IB-FO":{zoneName:"Formentera"},"ES-IB-IZ":{zoneName:"Ibiza"},"ES-IB-MA":{zoneName:"Mallorca"},"ES-IB-ME":{zoneName:"Menorca"},"ES-ML":{zoneName:"Melilla"},ET:{zoneName:"Ethiopia"},FI:{zoneName:"Finland"},FJ:{zoneName:"Fiji"},FK:{zoneName:"Falkland Islands"},FM:{zoneName:"Micronesia"},FO:{zoneName:"Faroe Islands"},"FO-MI":{zoneName:"Main Islands"},"FO-SI":{zoneName:"South Island"},FR:{zoneName:"France"},"FR-COR":{zoneName:"Corsica"},GA:{zoneName:"Gabon"},GB:{zoneName:"Great Britain"},"GB-NIR":{zoneName:"Northern Ireland"},"GB-ORK":{zoneName:"Orkney Islands"},"GB-ZET":{zoneName:"Shetland Islands"},GE:{zoneName:"Georgia"},GF:{zoneName:"French Guiana"},GG:{zoneName:"Guernsey"},GH:{zoneName:"Ghana"},GI:{zoneName:"Gibraltar"},GL:{zoneName:"Greenland"},GM:{zoneName:"Gambia"},GN:{zoneName:"Guinea"},GP:{zoneName:"Guadeloupe"},GQ:{zoneName:"Equatorial Guinea"},GR:{zoneName:"Greece"},GS:{zoneName:"South Georgia and the South Sandwich Islands",shortName:"SGSSI"},GT:{zoneName:"Guatemala"},GU:{zoneName:"Guam"},GW:{zoneName:"Guinea-Bissau"},GY:{zoneName:"Guyana"},HK:{zoneName:"Hong Kong"},HM:{zoneName:"Heard Island and McDonald Islands",shortName:"HIMI"},HN:{zoneName:"Honduras"},HR:{zoneName:"Croatia"},HT:{zoneName:"Haiti"},HU:{zoneName:"Hungary"},ID:{zoneName:"Indonesia"},IE:{zoneName:"Ireland"},IL:{zoneName:"Israel"},IM:{zoneName:"Isle of Man"},IN:{zoneName:"Mainland India"},"IN-AN":{zoneName:"Andaman and Nicobar Islands"},"IN-DL":{shortName:"India DL"},"IN-EA":{zoneName:"Eastern India"},"IN-HP":{zoneName:"Himachal Pradesh"},"IN-KA":{zoneName:"Unknown",shortName:"India KA"},"IN-MH":{zoneName:"Unknown",shortName:"India MH"},"IN-NE":{zoneName:"North Eastern India"},"IN-NO":{zoneName:"Northern India"},"IN-PB":{zoneName:"Unknown",shortName:"India PB"},"IN-SO":{zoneName:"Southern India"},"IN-UP":{zoneName:"Uttar Pradesh"},"IN-UT":{zoneName:"Uttarakhand"},"IN-WE":{zoneName:"Western India"},IQ:{zoneName:"Iraq"},IR:{zoneName:"Iran"},IS:{zoneName:"Iceland"},IT:{zoneName:"Italy"},"IT-CNO":{zoneName:"Central North Italy"},"IT-CSO":{zoneName:"Central South Italy"},"IT-NO":{zoneName:"North Italy"},"IT-SAR":{zoneName:"Sardinia"},"IT-SIC":{zoneName:"Sicily"},"IT-SO":{zoneName:"South Italy"},JE:{zoneName:"Jersey"},JM:{zoneName:"Jamaica"},JO:{zoneName:"Jordan"},JP:{zoneName:"Japan"},"JP-CB":{zoneName:"Ch\u016Bbu"},"JP-CG":{zoneName:"Ch\u016Bgoku"},"JP-HKD":{zoneName:"Hokkaid\u014D"},"JP-HR":{zoneName:"Hokuriku"},"JP-KN":{zoneName:"Kansai"},"JP-KY":{zoneName:"Ky\u016Bsh\u016B"},"JP-ON":{zoneName:"Okinawa"},"JP-SK":{zoneName:"Shikoku"},"JP-TH":{zoneName:"T\u014Dhoku"},"JP-TK":{zoneName:"T\u014Dky\u014D"},KE:{zoneName:"Kenya"},KG:{zoneName:"Kyrgyzstan"},KH:{zoneName:"Cambodia"},KM:{zoneName:"Comoros"},KP:{zoneName:"North Korea"},KR:{zoneName:"South Korea"},KW:{zoneName:"Kuwait"},KY:{zoneName:"Cayman Islands"},KZ:{zoneName:"Kazakhstan"},LA:{zoneName:"Laos"},LB:{zoneName:"Lebanon"},LC:{zoneName:"Saint Lucia"},LI:{zoneName:"Liechtenstein"},LK:{zoneName:"Sri Lanka"},LR:{zoneName:"Liberia"},LS:{zoneName:"Lesotho"},LT:{zoneName:"Lithuania"},LU:{zoneName:"Luxembourg"},LV:{zoneName:"Latvia"},LY:{zoneName:"Libya"},MA:{zoneName:"Morocco"},MC:{zoneName:"Monaco"},MD:{zoneName:"Moldova"},ME:{zoneName:"Montenegro"},MG:{zoneName:"Madagascar"},MK:{zoneName:"North Macedonia"},ML:{zoneName:"Mali"},MM:{zoneName:"Myanmar"},MN:{zoneName:"Mongolia"},MO:{zoneName:"Macao"},MQ:{zoneName:"Martinique"},MR:{zoneName:"Mauritania"},MT:{zoneName:"Malta"},MU:{zoneName:"Mauritius"},MV:{zoneName:"Maldives"},MW:{zoneName:"Malawi"},MX:{zoneName:"Mexico"},MY:{zoneName:"Malaysia"},"MY-EM":{zoneName:"Borneo"},"MY-WM":{zoneName:"Peninsula",shortName:"Malaysia Peninsula"},MZ:{zoneName:"Mozambique"},NA:{zoneName:"Namibia"},NC:{zoneName:"New Caledonia"},NE:{zoneName:"Niger"},NG:{zoneName:"Nigeria"},NI:{zoneName:"Nicaragua"},NL:{zoneName:"Netherlands"},NO:{zoneName:"Norway"},"NO-NO1":{zoneName:"Southeast Norway"},"NO-NO2":{zoneName:"Southwest Norway"},"NO-NO3":{zoneName:"Middle Norway"},"NO-NO4":{zoneName:"North Norway"},"NO-NO5":{zoneName:"West Norway"},NP:{zoneName:"Nepal"},NZ:{zoneName:"New Zealand"},"NZ-NZA":{zoneName:"Auckland Islands"},"NZ-NZC":{zoneName:"Chatham Islands"},"NZ-NZST":{zoneName:"Stewart Island"},OM:{zoneName:"Oman"},PA:{zoneName:"Panama"},PE:{zoneName:"Peru"},PF:{zoneName:"French Polynesia"},PG:{zoneName:"Papua New Guinea"},PH:{zoneName:"Philippines"},"PH-LU":{zoneName:"Luzon"},"PH-MI":{zoneName:"Mindanao"},"PH-VI":{zoneName:"Visayas"},PK:{zoneName:"Pakistan"},PL:{zoneName:"Poland"},PM:{zoneName:"Saint Pierre and Miquelon"},PR:{zoneName:"Puerto Rico"},PS:{zoneName:"State of Palestine"},PT:{zoneName:"Portugal"},"PT-AC":{zoneName:"Azores"},"PT-MA":{zoneName:"Madeira"},PW:{zoneName:"Palau"},PY:{zoneName:"Paraguay"},QA:{zoneName:"Qatar"},RE:{zoneName:"R\xE9union"},RO:{zoneName:"Romania"},RS:{zoneName:"Serbia"},RU:{zoneName:"Russia"},"RU-1":{zoneName:"Europe-Ural"},"RU-2":{zoneName:"Siberia"},"RU-AS":{zoneName:"East"},"RU-EU":{zoneName:"Arctic"},"RU-FE":{zoneName:"Far East"},"RU-KGD":{zoneName:"Kaliningrad"},RW:{zoneName:"Rwanda"},SA:{zoneName:"Saudi Arabia"},SB:{zoneName:"Solomon Islands"},SC:{zoneName:"Seychelles"},SD:{zoneName:"Sudan"},SE:{zoneName:"Sweden"},"SE-SE1":{zoneName:"North Sweden"},"SE-SE2":{zoneName:"North Central Sweden"},"SE-SE3":{zoneName:"South Central Sweden"},"SE-SE4":{zoneName:"South Sweden"},SG:{zoneName:"Singapore"},SI:{zoneName:"Slovenia"},SJ:{zoneName:"Svalbard and Jan Mayen"},SK:{zoneName:"Slovakia"},SL:{zoneName:"Sierra Leone"},SN:{zoneName:"Senegal"},SO:{zoneName:"Somalia"},SR:{zoneName:"Suriname"},SS:{zoneName:"South Sudan"},ST:{zoneName:"S\xE3o Tom\xE9 and Pr\xEDncipe"},SV:{zoneName:"El Salvador"},SY:{zoneName:"Syria"},SZ:{zoneName:"Eswatini"},TD:{zoneName:"Chad"},TF:{zoneName:"French Southern Territories"},TG:{zoneName:"Togo"},TH:{zoneName:"Thailand"},TJ:{zoneName:"Tajikistan"},TL:{zoneName:"Timor-Leste"},TM:{zoneName:"Turkmenistan"},TN:{zoneName:"Tunisia"},TO:{zoneName:"Tonga"},TR:{zoneName:"Turkey"},TT:{zoneName:"Trinidad and Tobago"},TW:{zoneName:"Taiwan"},TZ:{zoneName:"Tanzania"},UA:{zoneName:"Ukraine"},"UA-CR":{zoneName:"Crimea"},UG:{zoneName:"Uganda"},US:{zoneName:"United States"},"US-AK":{zoneName:"Alaska"},"US-AK-SEAPA":{zoneName:"Southeast Alaska Power Agency",shortName:"USA - Alaska"},"US-CAL-BANC":{zoneName:"Balancing Authority of Northern California",shortName:"USA - California"},"US-CAL-CISO":{zoneName:"CAISO",shortName:"USA - California"},"US-CAL-IID":{zoneName:"Imperial Irrigation District",shortName:"USA - California"},"US-CAL-LDWP":{zoneName:"Los Angeles Department of Water and Power",shortName:"USA - Los Angeles"},"US-CAL-TIDC":{zoneName:"Turlock Irrigation District",shortName:"USA - California"},"US-CAR-CPLE":{zoneName:"Duke Energy Progress East",shortName:"USA - North Carolina"},"US-CAR-CPLW":{zoneName:"Duke Energy Progress West",shortName:"USA - North Carolina"},"US-CAR-DUK":{zoneName:"Duke Energy Carolinas",shortName:"USA - Carolinas"},"US-CAR-SC":{zoneName:"South Carolina Public Service Authority",shortName:"USA - South Carolina"},"US-CAR-SCEG":{zoneName:"South Carolina Electric & Gas Company",shortName:"USA - South Carolina"},"US-CAR-YAD":{zoneName:"Alcoa Power Generating, Inc. Yadkin Division",shortName:"USA - North Carolina"},"US-CENT-SPA":{zoneName:"Southwestern Power Administration",shortName:"USA - Central"},"US-CENT-SWPP":{zoneName:"Southwest Power Pool",shortName:"USA - Central"},"US-FLA-FMPP":{zoneName:"Florida Municipal Power Pool",shortName:"USA - Florida"},"US-FLA-FPC":{zoneName:"Duke Energy Florida",shortName:"USA - Florida"},"US-FLA-FPL":{zoneName:"Florida Power and Light Company",shortName:"USA - Florida"},"US-FLA-GVL":{zoneName:"Gainesville Regional Utilities",shortName:"USA - Gainesville"},"US-FLA-HST":{zoneName:"City of Homestead",shortName:"USA - Homestead"},"US-FLA-JEA":{zoneName:"Jacksonville Electric Authority",shortName:"USA - Jacksonville"},"US-FLA-SEC":{zoneName:"Seminole Electric Cooperative",shortName:"USA - Seminole"},"US-FLA-TAL":{zoneName:"City of Tallahassee",shortName:"USA - Tallahassee"},"US-FLA-TEC":{zoneName:"Tampa Electric Company",shortName:"USA - Tampa"},"US-HI":{zoneName:"Hawaii"},"US-MIDA-PJM":{zoneName:"PJM Interconnection",shortName:"USA - Mid Atlantic"},"US-MIDW-AECI":{zoneName:"Associated Electric Cooperative",shortName:"USA - Midwest"},"US-MIDW-LGEE":{zoneName:"Louisville Gas and Electric Company and Kentucky Utilities",shortName:"USA - Louisville"},"US-MIDW-MISO":{zoneName:"Midcontinent ISO",shortName:"USA - Midcontinent"},"US-NE-ISNE":{zoneName:"ISO New England",shortName:"USA - New England"},"US-NW-AVA":{zoneName:"Avista Corporation",shortName:"USA - Avista"},"US-NW-BPAT":{zoneName:"Bonneville Power Administration",shortName:"USA - Bonneville"},"US-NW-CHPD":{zoneName:"Chelan County",shortName:"USA - Chelan County"},"US-NW-DOPD":{zoneName:"Douglas County",shortName:"USA - Douglas County"},"US-NW-GCPD":{zoneName:"Grant County",shortName:"USA - Grant County"},"US-NW-GRID":{zoneName:"Gridforce Energy Management",shortName:"USA - Northwest"},"US-NW-IPCO":{zoneName:"Idaho Power Company",shortName:"USA - Idaho"},"US-NW-NEVP":{zoneName:"Nevada Power Company",shortName:"USA - Nevada"},"US-NW-NWMT":{zoneName:"Northwestern Energy",shortName:"USA - Northwest"},"US-NW-PACE":{zoneName:"Pacificorp East",shortName:"USA - Northwest"},"US-NW-PACW":{zoneName:"Pacificorp West",shortName:"USA - Northwest"},"US-NW-PGE":{zoneName:"Portland General Electric Company",shortName:"USA - Portland"},"US-NW-PSCO":{zoneName:"Public Service Company of Colorado",shortName:"USA - Colorado"},"US-NW-PSEI":{zoneName:"Puget Sound Energy",shortName:"USA - Puget Sound"},"US-NW-SCL":{zoneName:"Seattle City Light",shortName:"USA - Seattle"},"US-NW-TPWR":{zoneName:"City of Tacoma",shortName:"USA - Tacoma"},"US-NW-WACM":{zoneName:"Western Area Power Administration - Rocky Mountain Region",shortName:"USA - Rocky Mountains"},"US-NW-WAUW":{zoneName:"Western Area Power Administration - Upper Great Plains West",shortName:"USA - Upper Great Plains"},"US-NY-NYIS":{zoneName:"New York ISO",shortName:"USA - New York"},"US-SE-SEPA":{zoneName:"Southeastern Power Administration",shortName:"USA - Southeastern"},"US-SE-SOCO":{zoneName:"Southern Company Services",shortName:"USA - Southeastern"},"US-SW-AZPS":{zoneName:"Arizona Public Service Company",shortName:"USA - Arizona"},"US-SW-EPE":{zoneName:"El Paso Electric Company",shortName:"USA - El Paso"},"US-SW-PNM":{zoneName:"Public Service Company of New Mexico",shortName:"USA - New Mexico"},"US-SW-SRP":{zoneName:"Salt River Project",shortName:"USA - Salt River"},"US-SW-TEPC":{zoneName:"Tucson Electric Power Company",shortName:"USA - Tucson"},"US-SW-WALC":{zoneName:"Western Area Power Administration - Desert Southwest Region",shortname:"USA - Desert Southwest"},"US-TEN-TVA":{zoneName:"Tennessee Valley Authority",shortName:"USA - Tennessee"},"US-TEX-ERCO":{zoneName:"Electric Reliability Council of Texas",shortName:"USA - Texas"},UY:{zoneName:"Uruguay"},UZ:{zoneName:"Uzbekistan"},VC:{zoneName:"Saint Vincent and the Grenadines",shortName:"Saint Vincent"},VE:{zoneName:"Venezuela"},VI:{zoneName:"Virgin Islands"},VN:{zoneName:"Vietnam"},VU:{zoneName:"Vanuatu"},WS:{zoneName:"Samoa"},XK:{zoneName:"Kosovo"},XX:{zoneName:"Northern Cyprus"},YE:{zoneName:"Yemen"},YT:{zoneName:"Mayotte"},ZA:{zoneName:"South Africa"},ZM:{zoneName:"Zambia"},ZW:{zoneName:"Zimbabwe"}},D=class extends S{static get properties(){return{location:{type:String},gridLevelText:{type:String},learnMoreLink:{type:String},autoMode:{type:Boolean}}}constructor(){super(),this.location="Location unknown",this.circleFill="#B0AA9C",this.autoMode=!0,this.gridLevelText="Your local grid: Data unavailable",this.ignoreCookie="gaw-ignore",this.ignoreCookieMaxAge="86400",this.manualVersion="low",this.learnMoreLink="#",this.defaultView="low",this.views=["low","moderate","high"],this.popoverText="This site changes its design based on the quantity of fossil fuels on your nearest energy grid.",this.addEventListener("load",this._init())}render(){return ae`
      <div class="outer-container">
        <div class="inner-container">
          <div class="holder grid-status">
            <div class="divider">
              <svg
                class="icon"
                viewBox="0 0 100 100"
                width="100%"
                height="100%"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="50" cy="50" r="40" fill="${this.circleFill}" />
              </svg>
            </div>

            <div class="split-content">
              <p>${this.gridLevelText}</p>
            </div>
            <button id="expander" @click=${this._toggleExpandClick}>
              <span class="caret"></span>
            </button>
          </div>

          <div class="holder location">
            <div class="divider">
              <svg
                class="icon size-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
            </div>
            <p>${this.location}</p>
          </div>

          <div id="gaw-info-controls" class="controls">
            <div class="holder">
              <div id="gaw-info-bar-manual" class="spaced divider">
                ${this.views.map(e=>ae`
                    <button
                      id="gaw-manual-${e.toLowerCase()}"
                      ?disabled="${this.autoMode}"
                      @click=${this._handleManualModeChange}
                      ?data-active=${this._checkIsActive(e.toLowerCase())}
                    >
                      ${e}
                    </button>
                  `)}
              </div>
              <div id="gaw-info-bar-auto">
                <p id="toggle-label-text">Grid-aware mode</p>
                <label class="toggle-switch" for="auto-toggle">
                  <input
                    type="checkbox"
                    ?checked="${this.autoMode}"
                    id="auto-toggle"
                    @change="${this._handleAutoToggleChange}"
                    @keydown="${this._handleToggleKeydown}"
                    aria-labelledby="toggle-label-text"
                    role="switch"
                    aria-checked="${this.autoMode?"true":"false"}"
                  />
                  <span class="toggle-slider" aria-hidden="true"></span>
                  <span class="toggle-label">Auto</span>
                </label>
                <div class="popover-wrapper">
                  <button popovertarget="mypopover">
                    <svg
                      class="icon size-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div class="popover-content" id="mypopover" popover>
              <p class="popover-message">
                ${this.popoverText}
                <a href="${this.learnMoreLink}">Learn more</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    `}_formatLocation(e){if(!e)return"Location unknown";try{let o=e.toString(),a=_e[o];return a!=null&&a.shortName?a.shortName:a!=null&&a.zoneName?a.zoneName:e.toString()}catch(o){return console.error(o),"Location unknown"}}_handleAutoToggleChange(e){this.autoMode=e.target.checked,e.target.setAttribute("aria-checked",this.autoMode?"true":"false"),this.autoMode?(document.cookie=`${this.ignoreCookie}=false; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`,this.views.forEach(o=>{document.cookie=`gaw-manual-view=${o.toLowerCase()}; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`}),document.cookie=`gaw-user-opt-in=true; path=/; max-age=${this.ignoreCookieMaxAge}; SameSite=lax`,window.location.reload()):(document.cookie=`${this.ignoreCookie}=true; path=/; max-age=${this.ignoreCookieMaxAge}; SameSite=lax;`,document.cookie=`gaw-manual-view=${this.defaultView.toLowerCase()}; path=/; max-age=${this.ignoreCookieMaxAge}; SameSite=lax;`,document.cookie=`gaw-user-opt-in=false; path=/; max-age=${this.ignoreCookieMaxAge}; SameSite=lax;`,window.location.reload())}_handleManualModeChange(e){let o=e.target.id.split("-").pop();document.cookie=`gaw-manual-view=${o}; path=/; max-age=${this.ignoreCookieMaxAge}; SameSite=lax;`,window.location.reload()}_handleToggleKeydown(e){(e.key===" "||e.key==="Enter")&&(e.preventDefault(),this.autoMode=!this.autoMode,e.target.checked=this.autoMode,e.target.setAttribute("aria-checked",this.autoMode?"true":"false"),this._handleAutoToggleChange({target:e.target}))}_checkIsActive(e){return this._getCookieValue("gaw-manual-view")===e?!0:this._hasCookie("gaw-manual-view")?!1:this.defaultView.toLowerCase()===e}_hasCookie(e){return document.cookie.split(";").some(o=>o.trim().startsWith(`${e}=`))}_getCookieValue(e){let o=document.cookie.split("; ");for(let a=0;a<o.length;a++){let n=o[a],i=n.indexOf("=");if((i>-1?n.substr(0,i):n)===e)return decodeURIComponent(n.substring(i+1))}return null}_toggleExpandClick(e){let o=e.currentTarget;o.hasAttribute("data-expand")?o.removeAttribute("data-expand"):o.setAttribute("data-expand","");let a=o.parentElement.parentElement.parentElement;a.style.display="none",a.offsetHeight,a.style.display="block"}_init(){var e;let o=this.dataset.gawLevel||this.level;this.location=this.dataset.gawLocation||this.location,this.ignoreCookieMaxAge=this.dataset.ignoreCookieMaxAge||this.ignoreCookieMaxAge,this.ignoreCookie=this.dataset.ignoreCookie||this.ignoreCookie,this.learnMoreLink=this.dataset.learnMoreLink||this.learnMoreLink,this.popoverText=this.dataset.popoverText||this.popoverText,this.autoMode=this._getCookieValue("gaw-user-opt-in")!=="false",this.defaultView=this.dataset.defaultView||this.defaultView,this.views=((e=this.dataset.views)==null?void 0:e.split(",").map(a=>a.trim()))||this.views;try{let a=this._formatLocation(this.location);this.location=a}catch(a){console.log("Error formatting location:",a)}try{o==="low"?(this.circleFill="#86CA7A",this.gridLevelText="Your local grid: Cleaner than average."):o==="moderate"?(this.circleFill="#ECA75D",this.gridLevelText="Your local grid: Around average emissions."):o==="high"&&(this.circleFill="#E4A08A",this.gridLevelText="Your local grid: Dirtier than average.")}catch(a){console.log(a)}this._hasCookie(this.ignoreCookie)&&(this.autoMode=!1)}static get styles(){return pe`
      .outer-container {
        container-type: inline-size;
        container-name: wrapper;
      }

      .inner-container {
        padding: 0.5rem 0;
        font-family: monospace;
        font-size: 0.8em;
        text-transform: uppercase;
        color: inherit;
        /* flex-wrap: wrap-reverse; */
        container-type: inline-size;
        display: grid;
        grid-template-areas:
          "location status"
          ". controls";
      }

      .inner-container:has(input[checked]) .controls {
        display: none;
      }

      .inner-container:has([data-expand]):has(input[checked]) .controls {
        display: flex;
      }

      .inner-container:has(input[checked]) #gaw-info-bar-manual {
        display: none;
      }

      #expander {
        margin-inline-start: auto;
      }

      .caret {
        transform: translateY(-50%);
        display: inline-block;
        height: 10px;
        position: relative;
        transition: 0.4s ease;
        transform: rotate(0);
        width: 13px;
        color: currentColor;
      }

      .caret:after,
      .caret:before {
        background-color: transparent;
        border-bottom: 9px solid currentColor;
        box-sizing: content-box;
        content: "";
        display: inline-block;
        height: 8px;
        left: 0;
        position: absolute;
        top: 0;
        transition: 0.4s ease;
        width: 1px;
      }

      .caret:before {
        transform: rotate(-135deg);
      }
      .caret:after {
        transform: rotate(135deg);
      }

      .inner-container:has([data-expand]) .caret {
        transform: rotate(0);
        transform: translate(0, -6px);
      }

      .inner-container:has([data-expand]) .caret:before {
        transform: rotate(-90deg);
      }

      .inner-container:has([data-expand]) .caret:after {
        transform: rotate(90deg);
      }

      .controls {
        grid-area: controls;
      }

      .location {
        grid-area: location;
      }

      .grid-status {
        grid-area: status;
      }

      .holder {
        position: relative;
        display: flex;
        align-items: center;
        column-gap: 0.5rem;
        border: 0.5px solid #b8bcb5;
      }

      .holder > * {
        padding-block: 0.25rem;
        padding-inline: 0.75rem;
      }

      .icon {
        width: 1.5em;
        height: 1.5em;
        position: relative;
      }

      div.divider,
      #gaw-info-bar-auto {
        position: relative;
        display: flex;
        align-items: center;
      }

      #gaw-info-bar-auto {
        gap: 0.5rem;
      }

      div.divider:after {
        content: "";
        position: absolute;
        height: calc(100% - 0.8em);
        width: 1px;
        background-color: #b8bcb5;
        top: 0.4em;
        right: -0.25em;
      }

      .split-content {
        postion: relative;
        display: flex;
        flex-direction: row;
        align-items: center;
        /* gap: 1rem; */
        /* justify-content: center; */
      }

      .split-content > * {
        /* padding-inline: 0.25rem; */
        position: relative;
      }

      .divider:has(input) {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1rem;
      }

      div.divider:has(input):after {
        height: calc(100% - 1.5rem);
        top: 0.75rem;
      }

      div.divider:has(input[checked]):after {
        display: none;
      }

      .spaced {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;
      }

      button {
        background: none;
        border: none;
        font-family: inherit;
        padding: 0.5rem 0.75rem;
      }

      /* Toggle Switch Styles */
      .toggle-switch {
        position: relative;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
        user-select: none;
        min-height: 28px; /* Ensure minimum touch target size */
      }

      .toggle-switch input {
        opacity: 0;
        width: 0;
        height: 0;
        position: absolute;
      }

      .toggle-slider {
        position: relative;
        display: inline-block;
        width: 3.75em;
        height: 2.25em;
        background-color: #ccc;
        border-radius: 1.25em;
        transition: all 0.4s ease;
        box-sizing: border-box;
        border: 1px solid transparent;
      }

      .toggle-slider:before {
        position: absolute;
        content: "";
        height: 1.75em;
        width: 1.75em;
        left: 0.15em;
        bottom: 0.2em;
        background-color: currentColor;
        border-radius: 50%;
        transition: 0.4s;
      }

      /* On state */
      .toggle-switch input:checked + .toggle-slider {
        background-color: #86ca7a;
      }

      /* Hover state */
      .toggle-switch:hover .toggle-slider {
        background-color: #b3b3b3;
      }

      .toggle-switch:hover input:checked + .toggle-slider {
        background-color: #75b369;
      }

      /* Active/pressed state */
      .toggle-switch:active .toggle-slider {
        background-color: #999999;
      }

      .toggle-switch:active input:checked + .toggle-slider {
        background-color: #5d9a53;
      }

      /* Focus states for accessibility */
      .toggle-switch input:focus + .toggle-slider {
        box-shadow: 0 0 2px 2px rgba(77, 144, 254, 0.5);
      }

      .toggle-switch input:checked + .toggle-slider:before {
        transform: translateX(1.55em);
      }

      .toggle-label {
        user-select: none;
      }

      /* For visual accessibility */
      .toggle-switch input:focus-visible + .toggle-slider {
        outline: 2px solid #4d90fe;
        outline-offset: 1px;
      }

      /* High contrast mode support */
      @media (forced-colors: active) {
        .toggle-slider {
          border: 1px solid CanvasText;
        }
        .toggle-slider:before {
          background-color: CanvasText;
        }
        .toggle-switch input:checked + .toggle-slider {
          background-color: Highlight;
        }
      }

      /* Keyboard accessibility improvements */
      .toggle-switch:focus-within {
        outline: 2px solid transparent;
      }

      /* Improve toggle interactive states */
      .toggle-switch input:disabled + .toggle-slider {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .toggle-slider {
        cursor: pointer;
      }

      /* Improve touch target size for mobile accessibility */
      @media (pointer: coarse) {
        .toggle-slider {
          width: 2.8em;
          height: 1.5em;
        }

        .toggle-slider:before {
          height: 1.1em;
          width: 1.1em;
          bottom: 0.2em;
        }

        .toggle-switch input:checked + .toggle-slider:before {
          transform: translateX(1.3em);
        }
      }

      /* Reduce motion preference support */
      @media (prefers-reduced-motion: reduce) {
        .toggle-slider,
        .toggle-slider:before {
          transition-duration: 0.1s;
        }

        .caret,
        .caret:before,
        .caret:after {
          transition-duration: 0.1s;
        }
      }

      /* Support for Windows High Contrast Mode */
      @media screen and (-ms-high-contrast: active) {
        .toggle-slider {
          background-color: WindowText;
          border: 1px solid WindowText;
        }

        .toggle-slider:before {
          background-color: Window;
        }

        .toggle-switch input:checked + .toggle-slider {
          background-color: Highlight;
        }
      }

      :host
        .inner-container:has(#gaw-info-controls label > input:not([checked]))
        > .holder:not(#gaw-info-controls) {
        display: none;
      }

      button:not(:disabled) {
        background: none;
        border: none;
        font-family: inherit;
        padding: 0.5rem 0.75rem;
        cursor: pointer;
      }

      button#gaw-manual-low {
        --activeButtonBackgroundColor: #86ca7a;
      }

      button#gaw-manual-moderate {
        --activeButtonBackgroundColor: #eca75d;
      }

      button#gaw-manual-high {
        --activeButtonBackgroundColor: #e4a08a;
      }

      button:not(#gaw-manual-low):not(#gaw-manual-moderate):not(
          #gaw-manual-high
        ):not(:disabled)[data-active] {
        border: 1px solid currentColor;
      }

      button:not(:disabled)[data-active] {
        background: var(--activeButtonBackgroundColor);
      }

      .popover-wrapper {
        position: relative;
        cursor: pointer;
      }

      .popover-wrapper button {
      }

      .popover-content {
        width: 100%;
        max-width: 40ch;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }

      .popover-content::backdrop {
        background-color: rgba(0, 0, 0, 0.5);
      }

      @supports (position-try: most-height flip-block) {
        .popover-content {
          width: anchor-size(width);
          position: fixed; /* Essential for CSS Anchor Positioning */
          position-anchor: --infoAnchor;

          left: 0;
          top: 0;
          transform: translate(0, 0);

          /* Default position (first attempt: below the anchor) */
          position-area: bottom center;
          margin-top: 8px;
          top: anchor(bottom);
          left: anchor(left);
          position-try: most-height flip-block;
        }

        .popover-content::backdrop {
          background-color: transparent;
        }
      }

      .popover-message {
        padding-inline: 1em;
        text-align: center;
        line-height: 1.65;
      }

      .controls .divider {
        flex-wrap: wrap;
        justify-content: flex-start;
        row-gap: 0;
      }

      .controls > .holder {
        flex-wrap: wrap-reverse;
        width: 100%;
        anchor-name: --infoAnchor;
      }

      @container wrapper (width < 40em) {
        .inner-container {
          grid-template-areas:
            "status"
            "location"
            "controls";
        }

        .inner-container:has(input[checked]) .location {
          display: none;
        }

        .inner-container:has([data-expand]):has(input[checked]) .location {
          display: flex;
        }

        #gaw-info-bar-manual
          button:first-child:not(:disabled):not([data-active]) {
          padding-inline-start: 0;
        }
      }

      @container wrapper (width < 30.625em) {
        .controls .divider:after {
          display: none;
        }
      }

      @container wrapper (width > 45em) {
        .inner-container {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .location {
          order: 1;
        }
        .grid-status {
          order: 2;
        }
        .controls {
          order: 3;
          flex-grow: 1;
          display: flex;
          justify-content: flex-end;
        }

        .controls .holder {
          width: auto;
        }

        .inner-container:has(input[checked]) .location,
        .inner-container:has(input[checked]) .controls {
          display: flex;
        }

        .holder {
          border: 1px solid #b8bcb5;
        }

        #expander {
          display: none;
        }
      }
    `}};customElements.define("gaw-info-bar",D);export{D as GawInfoBar,D as default};
/*! Bundled license information:

@greenweb/gaw-info-bar/dist/gaw-info-bar.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=gaw-info-bar.bundle.mjs.map