import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-9JtENZtb.js";import{A as p}from"./chunk-5FJJ6DJQ-D1oSScgM.js";/* empty css              */import{i as o,o as c}from"./chapters-BEyd6qWn.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./chunk-BCIFJUDM-DGjWUGrl.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-CFPkEFLD.js";function y(){const[s,n]=i.useState(null),[a,r]=i.useState("");return e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",onClick:()=>r(""),children:"清空搜索"}),e.jsxs("div",{className:"chapter-frame",children:[e.jsx("div",{ref:n,className:"chapters",children:o.map(t=>e.jsxs("section",{"data-anchor-id":t.id,children:[e.jsx("strong",{children:t.label}),e.jsx("p",{children:t.text})]},t.id))}),e.jsx(p,{items:o,scrollContainer:s,activeOffset:0,expandTrigger:"manual",expanded:!0,searchOptions:c,searchQuery:a,onSearchQueryChange:r,emptyText:"未找到章节"})]}),e.jsx("style",{children:`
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
      `})]})}export{y as default};
