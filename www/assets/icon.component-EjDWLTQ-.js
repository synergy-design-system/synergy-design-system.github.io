import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,h as n,t as r}from"./lit-CHM2bYch.js";import{d as i}from"./static-html-xI6Yvsxg.js";import{t as a}from"./directive-helpers-CBRb7Poq.js";import{a as o,i as s,n as c,t as l}from"./library-BqhZ68bK.js";import{a as u,i as d,n as f,t as p}from"./utility-DeF324oz.js";import{_ as m,a as h,h as g,n as _,o as v,r as y,s as b,t as x}from"./synergy-element-Cu_pXlKy.js";import{n as S}from"./watch-B40nufxp.js";var C;function w(){return(w=e((()=>{r(),C=n`
  :host {
    box-sizing: content-box !important;
    display: inline-block;
    height: 1em;
    width: 1em;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`})))()}var T,E;function D(){return(D=e((()=>{c(),d(),r(),a(),b(),v(),_(),w(),T=new Map,E=class extends x{constructor(...e){super(...e),this.initialRender=!1,this.svg=null,this.label=``,this.library=`default`}static{this.styles=[h,C]}async resolveIcon(e,n){if(n?.spriteSheet){let n=T.get(e);return n||(n=t`<svg part="svg">
          <use part="use" href="${e}" width="100%" height="100%"></use>
        </svg>`,T.set(e,n),this.svg=n),n}return u(e,this.library===`system`)}connectedCallback(){super.connectedCallback(),o(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),s(this)}getIconSource(){let e=l(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?l(this.library):void 0;if(!e){this.svg=null;return}let r=this.resolveIcon(e,n);if(!this.initialRender)return;let a=await r;if(e===this.getIconSource().url){if(i(a)){if(this.svg=a,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}}else switch(a){case f:case p:this.svg=null,this.emit(`syn-error`);break;default:this.svg=a.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`syn-load`)}}}render(){return this.svg}},y([g()],E.prototype,`svg`,void 0),y([m({reflect:!0})],E.prototype,`name`,void 0),y([m()],E.prototype,`src`,void 0),y([m()],E.prototype,`label`,void 0),y([m({reflect:!0})],E.prototype,`library`,void 0),y([S(`label`)],E.prototype,`handleLabelChange`,null),y([S([`name`,`src`,`library`])],E.prototype,`setIcon`,null)})))()}export{D as n,E as t};