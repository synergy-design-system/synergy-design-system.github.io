import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{c as n,t as r}from"./lit-CHM2bYch.js";import{d as i,f as a,i as o,p as s,u as c}from"./blocks-2nWLM9Kw.js";import{t as l}from"./react-DlPsW1c0.js";import{i as u,r as d}from"./utility-DeF324oz.js";import{n as f,r as p,t as m}from"./chromatic-config-BfkW4LtK.js";import{n as h,r as g,t as _}from"./component-iHqn-0Yj.js";import{n as v,t as y}from"./chart-series-documentation-BhkqEYJM.js";import{t as b}from"./taggedTemplateLiteral-CWT6dLlS.js";import{n as x,t as S}from"./formatter-DigzwySx.js";var C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=t((()=>{C=e(l(),1),r(),s(),u(),p(),x(),g(),v(),f(),window.formatter=S,window.getIconDataURL=d,k={component:`syn-chart`,parameters:{chromatic:{...m},docs:{description:{component:h(`chart`,`gauge-series-default`)},page:()=>C.createElement(C.Fragment,null,C.createElement(a,null),C.createElement(i,null),C.createElement(o,null),C.createElement(y,{section:`Gauge series presets`}),C.createElement(c,{title:``}))}},tags:[`Charting`,`Data Visualization`],title:`Charts/Series Types/Gauge Chart`},A={parameters:{docs:{description:{story:h(`chart`,`gauge-series-preset`)}}},render:()=>n(w||=b([`
    <syn-chart id="gauge-series-preset"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#gauge-series-preset');

      charts.forEach(chart => {
        chart.config = {
          series: [
            {
              type: 'synGauge',
              data: [45],
            }
          ]
        };
      });
    <\/script>
  `]))},j={parameters:{docs:{description:{story:h(`chart`,`gauge-series-sections`)}}},render:()=>n(T||=b([`
    <syn-chart id="gauge-sections"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#gauge-sections');

      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesGauge({
            sections: {
              boundaries: [0, 20, 70, 100],
              show: true,
            },
            value: 80,
        });
      });
    <\/script>
  `]))},M={parameters:{docs:{description:{story:h(`chart`,`gauge-series-trend`)}}},render:()=>n(E||=b([`
    <syn-chart id="gauge-trend"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#gauge-trend');

      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesGauge({
            trend: {
              show: true,
              value: '5',
            },
            value: 80,
          });
      });
    <\/script>
  `]))},N={parameters:{docs:{description:{story:h(`chart`,`gauge-series-icon`)}}},render:()=>n(D||=b([`
    <syn-chart id="gauge-icon"></syn-chart>
    <script type="module">
      // Import the formatter from the chart utilities
      //import { formatter } from '@synergy-design-system/components/components/chart/index.js';
      // Import the getIconDataURL utility from the icon-library module.
      // import { getIconDataURL } from '@synergy-design-system/components/utilities/icon-library.js'.

      const icon = await getIconDataURL('device_thermostat');
      const charts = document.querySelectorAll('#gauge-icon');

      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesGauge({
            icon,
            sections: {
              show: true,
            },
            value: 80,
            formatter: {
              max: formatter.unitFormatter('°C'),
              min: formatter.unitFormatter('°C'),
              value: formatter.unitFormatter('°C'),
            },
          });
      });
    <\/script>
  `]))},P={parameters:{docs:{description:{story:h(`chart`,`gauge-series-formatter`)}}},render:()=>n(O||=b([`
    <syn-chart id="gauge-formatter"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#gauge-formatter');

      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesGauge({
            value: 80,
            formatter: {
              max: (value) => Intl.NumberFormat(undefined, { minimumFractionDigits: 3 }).format(value),
              min: (value) => Intl.NumberFormat(undefined, { minimumFractionDigits: 3 }).format(value),
              value: (value) => Intl.NumberFormat(undefined, { minimumFractionDigits: 2 }).format(value),
            },
        });
      });
    <\/script>
  `]))},F=_({Default:A,Sections:j,TrendIndicator:M,Icon:N,ValueFormatting:P},700),I=[`Default`,`Sections`,`TrendIndicator`,`Icon`,`ValueFormatting`,`Screenshot`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'gauge-series-preset')
      }
    }
  },
  render: () => html\`
    <syn-chart id="gauge-series-preset"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#gauge-series-preset');

      charts.forEach(chart => {
        chart.config = {
          series: [
            {
              type: 'synGauge',
              data: [45],
            }
          ]
        };
      });
    <\/script>
  \`
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'gauge-series-sections')
      }
    }
  },
  render: () => html\`
    <syn-chart id="gauge-sections"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#gauge-sections');

      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesGauge({
            sections: {
              boundaries: [0, 20, 70, 100],
              show: true,
            },
            value: 80,
        });
      });
    <\/script>
  \`
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'gauge-series-trend')
      }
    }
  },
  render: () => html\`
    <syn-chart id="gauge-trend"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#gauge-trend');

      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesGauge({
            trend: {
              show: true,
              value: '5',
            },
            value: 80,
          });
      });
    <\/script>
  \`
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'gauge-series-icon')
      }
    }
  },
  render: () => html\`
    <syn-chart id="gauge-icon"></syn-chart>
    <script type="module">
      // Import the formatter from the chart utilities
      //import { formatter } from '@synergy-design-system/components/components/chart/index.js';
      // Import the getIconDataURL utility from the icon-library module.
      // import { getIconDataURL } from '@synergy-design-system/components/utilities/icon-library.js'.

      const icon = await getIconDataURL('device_thermostat');
      const charts = document.querySelectorAll('#gauge-icon');

      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesGauge({
            icon,
            sections: {
              show: true,
            },
            value: 80,
            formatter: {
              max: formatter.unitFormatter('°C'),
              min: formatter.unitFormatter('°C'),
              value: formatter.unitFormatter('°C'),
            },
          });
      });
    <\/script>
  \`
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'gauge-series-formatter')
      }
    }
  },
  render: () => html\`
    <syn-chart id="gauge-formatter"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#gauge-formatter');

      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesGauge({
            value: 80,
            formatter: {
              max: (value) => Intl.NumberFormat(undefined, { minimumFractionDigits: 3 }).format(value),
              min: (value) => Intl.NumberFormat(undefined, { minimumFractionDigits: 3 }).format(value),
              value: (value) => Intl.NumberFormat(undefined, { minimumFractionDigits: 2 }).format(value),
            },
        });
      });
    <\/script>
  \`
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`generateScreenshotStory({
  Default,
  Sections,
  TrendIndicator,
  Icon,
  ValueFormatting
}, 700)`,...F.parameters?.docs?.source}}}})))()}L();export{A as Default,N as Icon,F as Screenshot,j as Sections,M as TrendIndicator,P as ValueFormatting,I as __namedExportsOrder,k as default};