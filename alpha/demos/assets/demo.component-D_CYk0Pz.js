/* empty css              */import{I as d,b as s,a as l,T as a}from"./opentiny-tiny-robot-angular-DuRvwKjH.js";import{s as i,ɵ as m,a as c,b as p,c as u,e as g,f as h,h as b,C as f,i as _}from"./debug_node-HNpntem3.js";import"./core-4pXWPHf5.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-CFPkEFLD.js";import"./index-CfJQmTso.js";import"./common_module-DdIAQmOW.js";class e{model=i("general-pro",...ngDevMode?[{debugName:"model"}]:[]);models=[{id:"general-pro",label:"通用模型 Pro",description:"适合问答、写作和代码生成",group:"通用模型",icon:d},{id:"general-fast",label:"通用模型 Fast",description:"低延迟，适合高频交互",group:"通用模型",icon:s},{id:"reasoning-pro",label:"推理模型 Pro",description:"适合数学和复杂分析",group:"推理模型",icon:l},{id:"reasoning-preview",label:"推理模型 Preview",description:"当前工作区暂不可用",group:"推理模型",disabled:!0,icon:l}];static ɵfac=function(o){return new(o||e)};static ɵcmp=m({type:e,selectors:[["demo-model-selector-search-and-group"]],decls:2,vars:3,consts:[[1,"model-selector-search-demo"],["searchPlaceholder","搜索名称、能力或分组",3,"modelValueChange","modelValue","models","searchable"]],template:function(o,r){o&1&&(c(0,"div",0)(1,"tr-model-selector",1),p("modelValueChange",function(t){return r.model.set(t)}),u()()),o&2&&(g(),h("modelValue",r.model())("models",r.models)("searchable",!0))},dependencies:[a],styles:[`.model-selector-search-demo[_ngcontent-%COMP%] {
      display: flex;
      min-height: 120px;
      align-items: center;
      padding: 20px;
      border: 1px solid var(--tr-border-color-default);
      border-radius: 12px;
      background: var(--tr-container-bg-default);
    }`]})}(typeof ngDevMode>"u"||ngDevMode)&&b(e,[{type:f,args:[{selector:"demo-model-selector-search-and-group",standalone:!0,imports:[a],template:`
    <div class="model-selector-search-demo">
      <tr-model-selector
        [modelValue]="model()"
        [models]="models"
        [searchable]="true"
        searchPlaceholder="搜索名称、能力或分组"
        (modelValueChange)="model.set($event)"
      />
    </div>
  `,styles:[`
    .model-selector-search-demo {
      display: flex;
      min-height: 120px;
      align-items: center;
      padding: 20px;
      border: 1px solid var(--tr-border-color-default);
      border-radius: 12px;
      background: var(--tr-container-bg-default);
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&_(e,{className:"Demo",filePath:"model-selector/search-and-group/demo.component.ts",lineNumber:33});export{e as Demo};
