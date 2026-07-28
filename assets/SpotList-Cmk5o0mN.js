import{t as e}from"./jsx-runtime-DRb7TsrA.js";import{t}from"./arrow-left-KW6sw0WH.js";import{t as n}from"./loader-CpJKGM0u.js";import{J as r,Y as i}from"./index-BANSLv9p.js";var a=e();function o(){let e=i(),o=r().state?.cityName||`未知城市`;return(0,a.jsxs)(`div`,{className:`spot-list-page`,children:[(0,a.jsxs)(`div`,{className:`page-header`,children:[(0,a.jsxs)(`button`,{className:`back-btn`,onClick:()=>{e(-1)},children:[(0,a.jsx)(t,{size:20}),`返回`]}),(0,a.jsxs)(`div`,{className:`header-content`,children:[(0,a.jsx)(`h1`,{children:o}),(0,a.jsx)(`p`,{children:`景点列表`})]})]}),(0,a.jsx)(`div`,{className:`collecting-container`,children:(0,a.jsxs)(`div`,{className:`collecting-content`,children:[(0,a.jsx)(n,{size:64,className:`spin`}),(0,a.jsx)(`h2`,{children:`景点数据收集中`}),(0,a.jsx)(`p`,{children:`该城市的景点数据正在整理中...`}),(0,a.jsx)(`p`,{className:`sub-text`,children:`即将上线，敬请期待`})]})}),(0,a.jsx)(`style`,{children:`
        .collecting-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 60vh;
          padding: 40px 20px;
        }
        .collecting-content {
          text-align: center;
          color: #666;
        }
        .collecting-content h2 {
          margin: 20px 0 10px;
          color: #333;
        }
        .collecting-content p {
          margin: 5px 0;
        }
        .sub-text {
          font-size: 14px;
          color: #999;
          margin-top: 20px !important;
        }
        .spin {
          animation: spin 1s linear infinite;
          color: #1890ff;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `})]})}export{o as default};