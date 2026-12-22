import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r}from"./index-9JtENZtb.js";import{A as p}from"./chunk-5FJJ6DJQ-D1oSScgM.js";/* empty css              */import{i}from"./chapters-COomT1G7.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./chunk-BCIFJUDM-DGjWUGrl.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-CFPkEFLD.js";function v(){const[s,o]=r.useState(null),[a,n]=r.useState("");return e.jsxs(e.Fragment,{children:[e.jsxs("output",{children:["最近选择：",a||"暂无"]}),e.jsxs("div",{className:"chapter-frame",children:[e.jsx("div",{ref:o,className:"chapters",children:i.map(t=>e.jsxs("section",{"data-anchor-id":t.id,children:[e.jsx("strong",{children:t.label}),e.jsx("p",{children:t.text})]},t.id))}),e.jsx(p,{items:i,scrollContainer:s,activeOffset:0,expandTrigger:"manual",expanded:!0,onSelect:t=>n(t.label)})]}),e.jsx("style",{children:`
        .chapter-frame {
          position: relative;
          height: 240px;
          margin-top: 12px;
          --tr-anchor-width-expanded: min(168px, 48vw);
        }

        .chapters {
          height: 100%;
          overflow: auto;
        }

        .chapters section {
          box-sizing: border-box;
          min-height: 100%;
          padding: 12px min(180px, 51vw) 12px 8px;
        }

        .chapters p {
          font-size: 14px;
          line-height: 1.6;
        }
      `})]})}export{v as default};
