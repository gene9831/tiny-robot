import{c as _}from"./opentiny-tiny-robot-angular-DuRvwKjH.js";/* empty css              */import{s as f,ɵ as x,j as y,a as r,b as m,d as p,c as a,k as v,l as b,e as s,m as C,f as w,n as D,o as l,p as h,q as d,h as M,C as O,i as T}from"./debug_node-HNpntem3.js";import"./core-4pXWPHf5.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-CFPkEFLD.js";import"./index-CfJQmTso.js";import"./common_module-DdIAQmOW.js";const q=[{id:"plan",label:"计划",text:"确认版本范围与负责人。"},{id:"test",label:"验证",text:"检查关键流程，记录测试结果。"},{id:"ship",label:"发布",searchText:"回滚",text:"准备回滚方案，分批上线。"}],k={placeholder:"搜索章节"},P=(c,n)=>n.id;function Q(c,n){if(c&1&&(r(0,"section")(1,"strong"),p(2),a(),r(3,"p"),p(4),a()()),c&2){const e=n.$implicit;D("data-anchor-id",e.id),s(2),l(e.label),s(2),l(e.text)}}class i{items=q;options=k;query=f("",...ngDevMode?[{debugName:"query"}]:[]);static ɵfac=function(e){return new(e||i)};static ɵcmp=x({type:i,selectors:[["demo-anchor"]],decls:8,vars:6,consts:[["container",""],["type","button",3,"click"],[1,"chapter-frame"],[1,"chapters"],["expandTrigger","manual","emptyText","未找到章节",3,"searchQueryChange","items","scrollContainer","activeOffset","expanded","searchOptions","searchQuery"]],template:function(e,t){if(e&1){const o=y();r(0,"button",1),m("click",function(){return h(o),d(t.query.set(""))}),p(1,"清空搜索"),a(),r(2,"div",2)(3,"div",3,0),v(5,Q,5,3,"section",null,P),a(),r(7,"tr-anchor",4),m("searchQueryChange",function(g){return h(o),d(t.query.set(g))}),a()()}if(e&2){const o=b(4);s(5),C(t.items),s(2),w("items",t.items)("scrollContainer",o)("activeOffset",0)("expanded",!0)("searchOptions",t.options)("searchQuery",t.query())}},dependencies:[_],styles:[`.chapter-frame[_ngcontent-%COMP%] {
      position: relative;
      height: 240px;
      margin-top: 12px;
      --tr-anchor-width-expanded: min(168px, 48vw);
    }

    .chapters[_ngcontent-%COMP%] {
      height: 100%;
      overflow: auto;
    }

    .chapters[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] {
      box-sizing: border-box;
      min-height: 100%;
      padding: 12px min(180px, 51vw) 12px 8px;
    }

    .chapters[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
      font-size: 14px;
      line-height: 1.6;
    }`]})}(typeof ngDevMode>"u"||ngDevMode)&&M(i,[{type:O,args:[{selector:"demo-anchor",imports:[_],template:`
    <button type="button" (click)="query.set('')">清空搜索</button>
    <div class="chapter-frame">
      <div #container class="chapters">
        @for (item of items; track item.id) {
          <section [attr.data-anchor-id]="item.id">
            <strong>{{ item.label }}</strong>
            <p>{{ item.text }}</p>
          </section>
        }
      </div>
      <tr-anchor
        [items]="items"
        [scrollContainer]="container"
        [activeOffset]="0"
        expandTrigger="manual"
        [expanded]="true"
        [searchOptions]="options"
        [searchQuery]="query()"
        (searchQueryChange)="query.set($event)"
        emptyText="未找到章节"
      />
    </div>
  `,styles:[`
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&T(i,{className:"Demo",filePath:"anchor/search/demo.component.ts",lineNumber:58});export{i as Demo};
