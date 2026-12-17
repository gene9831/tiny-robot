import{r as y}from"./index-yBjzXJbu.js";import{r as v}from"./index-9JtENZtb.js";/* empty css              */import"./_commonjsHelpers-Cpj98o6Y.js";var f={exports:{}},t={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _;function E(){if(_)return t;_=1;var u=y(),i=Symbol.for("react.element"),s=Symbol.for("react.fragment"),x=Object.prototype.hasOwnProperty,R=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function m(o,r,a){var e,n={},p=null,c=null;a!==void 0&&(p=""+a),r.key!==void 0&&(p=""+r.key),r.ref!==void 0&&(c=r.ref);for(e in r)x.call(r,e)&&!d.hasOwnProperty(e)&&(n[e]=r[e]);if(o&&o.defaultProps)for(e in r=o.defaultProps,r)n[e]===void 0&&(n[e]=r[e]);return{$$typeof:i,type:o,key:p,ref:c,props:n,_owner:R.current}}return t.Fragment=s,t.jsx=m,t.jsxs=m,t}var l;function O(){return l||(l=1,f.exports=E()),f.exports}var k=O();function S(){const[u,i]=v.useState(0);return k.jsxs("button",{type:"button",className:"framework-counter",onClick:()=>i(s=>s+1),children:["点击次数：",u]})}export{S as default};
