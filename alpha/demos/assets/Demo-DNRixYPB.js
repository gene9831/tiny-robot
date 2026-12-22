import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";/* empty css              */import{r as t}from"./index-9JtENZtb.js";import{T as a,I as s,a as l,b as i}from"./chunk-TBR2QMWM-CZOXIjs_.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./chunk-BCIFJUDM-DGjWUGrl.js";import"./index-CFPkEFLD.js";import"./index-CfJQmTso.js";import"./index-aCbGg6Ov.js";const d=[{id:"general-model",label:"通用模型",icon:s},{id:"reasoning-model",label:"推理模型",icon:l},{id:"lightweight-model",label:"轻量模型",icon:i}];function j(){const[o,r]=t.useState("general-model");return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"model-selector-basic-demo",children:[e.jsx(a,{value:o,onValueChange:r,models:d}),e.jsxs("span",{className:"model-selector-basic-demo__status","aria-live":"polite",children:["当前模型：",o]})]}),e.jsx("style",{children:`
        .model-selector-basic-demo {
          display: flex;
          min-height: 96px;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          padding: 20px;
          border: 1px solid var(--tr-border-color-default);
          border-radius: 12px;
          background: var(--tr-container-bg-default);
        }

        .model-selector-basic-demo__status {
          color: var(--tr-text-secondary);
          font-size: 13px;
        }
      `})]})}export{j as default};
