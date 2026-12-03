import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{c as n,t as r}from"./lit-CHM2bYch.js";import{d as i,f as a,i as o,p as s,u as c}from"./blocks-2nWLM9Kw.js";import{t as l}from"./react-DlPsW1c0.js";import{n as u}from"./isChromatic-kEXqBFHh.js";import{n as d,r as f}from"./library-BqhZ68bK.js";import{i as p,r as m}from"./utility-DeF324oz.js";import{c as h,l as g,n as _,o as v,r as y,s as b,t as x}from"./chromatic-config-BfkW4LtK.js";import{n as S,r as ee,t as te}from"./component-iHqn-0Yj.js";import{n as C,t as w}from"./chart-series-documentation-BhkqEYJM.js";import{t as T}from"./taggedTemplateLiteral-CWT6dLlS.js";import{n as E,t as D}from"./formatter-DigzwySx.js";var O,k,A,j,M,N,P,F,I,L,ne,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{O=e(l(),1),r(),s(),g(),b(),y(),p(),d(),E(),ee(),C(),_(),{expect:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,window.ChartTokens=h,window.ComponentTokens=v,window.formatter=D,window.getIconDataURL=m,window.registerIconLibrary=f,B={component:`syn-chart`,parameters:{chromatic:{...x},docs:{description:{component:S(`chart`,`donut-series-default`)},page:()=>O.createElement(O.Fragment,null,O.createElement(a,null),O.createElement(i,null),O.createElement(o,null),O.createElement(w,{section:`Donut series presets`}),O.createElement(c,{title:``}))}},tags:[`Charting`,`Data Visualization`],title:`Charts/Series Types/Donut Chart`},V={parameters:{docs:{description:{story:S(`chart`,`donut-series-preset`)}}},render:()=>n(j||=T([`
    <syn-chart id="donut-series-preset"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-series-preset');

      charts.forEach(chart => {
        chart.config = {
          series: [
            {
              type: 'synDonut',
              data: [10, 20, 30, 40],
            }
          ]
        };
      });
    <\/script>
  `]))},H={parameters:{docs:{description:{story:S(`chart`,`donut-series-colors`)}}},render:()=>n(M||=T([`
    <syn-chart id="donut-colors"></syn-chart>
    <script type="module">
      // To use Synergy chart colors, import the resolved chart tokens. The chart
      // configuration currently requires hex values, which can be retrieved
      // directly from the chart tokens object:
      //
      // import { ResolvedTokens as ChartTokens } from '@synergy-design-system/tokens/charts/resolved';

      const charts = document.querySelectorAll('#donut-colors');
      const getChartColor = (token) => {
        return ChartTokens[token]['light'];
      };

      charts.forEach(chart => {
        chart.config = handle => handle
        .baseConfig({ 
          color: [
            getChartColor('SynChartSequential01_100'),
            getChartColor('SynChartSequential01_90'),
            getChartColor('SynChartSequential01_80'),
            getChartColor('SynChartSequential01_70'),
            getChartColor('SynChartSequential01_60'),
            getChartColor('SynChartSequential01_50'),
            getChartColor('SynChartSequential01_40')]
          })
        .seriesDonut({
          data: [ 15, 10, 20, 12, 18, 8, 17 ],
        });
      });
    <\/script>
  `]))},U={parameters:{docs:{description:{story:S(`chart`,`donut-series-label-formatting`)}}},render:()=>n(N||=T([`
    <syn-chart id="donut-label-formatting"></syn-chart>
    <script type="module">
      // Import the formatter from the chart utilities
      //import { formatter } from '@synergy-design-system/components/components/chart/index.js';

      const charts = document.querySelectorAll('#donut-label-formatting');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
            data: [
            {
              value: 2000,
              label: 'Custom string',
            },
            {
              value: 2000,
              label: undefined,
            },
            {
              value: 2000,
              label: formatter.unitFormatter('ms'),
            },
            {
              value: 2000,
              label: formatter.numberShorthandFormatter(),
            },
            {
              value: 2000,
              label: formatter.numberFormatter(undefined, { minimumFractionDigits: 2 }),
            },
          ],
        });
      });
    <\/script>
  `]))},W={parameters:{docs:{description:{story:S(`chart`,`donut-series-labels`)}}},render:()=>n(P||=T([`
    <syn-chart id="donut-labels"></syn-chart>
    <script type="module">
      // Register a custom icon library for chart framework icons.
      registerIconLibrary('chart-frameworks', {
        resolver: name => '/framework-icons/' + name + '.svg',
      });
      // Custom icons use a named library registered with the components icon-library utility.
      const [angularIcon, reactIcon, vueIcon] = await Promise.all([
        getIconDataURL('angular', 'chart-frameworks'),
        getIconDataURL('react', 'chart-frameworks'),
        getIconDataURL('vue', 'chart-frameworks'),
      ]);
      const charts = document.querySelectorAll('#donut-labels');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          data: [
            {
              value: 421,
              label: 'Angular',
              prefixIcon: angularIcon,
            },
            {
              value: 552,
              label: 'React',
              prefixIcon: reactIcon,
            },
            {
              value: 36,
              label: 'Vue',
              prefixIcon: vueIcon,
            },
          ],
        });
      });
    <\/script>
  `]))},G={parameters:{docs:{description:{story:S(`chart`,`donut-series-radius`)}}},render:()=>n(F||=T([`
    <syn-chart id="donut-radius"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-radius');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          radius: '90%',
          data: [10, 20, 30, 40],
        });
      });
    <\/script>
  `]))},K={parameters:{docs:{description:{story:S(`chart`,`donut-series-center`)}}},render:()=>n(I||=T([`
    <syn-chart id="donut-center"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-center');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          center: ['35%', '65%'],
          radius: '70',
          data: [10, 20, 30, 40],
        });
      });
    <\/script>
  `]))},q={parameters:{docs:{description:{story:S(`chart`,`donut-series-insets`)}}},render:()=>n(L||=T([`
    <syn-chart id="donut-insets"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-insets');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          top: 20,
          right: 120,
          bottom: '50%',
          left: 260,
          data: [10, 20, 30, 40],
        });
      });
    <\/script>
  `]))},J={parameters:{docs:{description:{story:S(`chart`,`donut-series-legend`)}}},render:()=>n(ne||=T([`
    <syn-chart id="donut-legend"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-legend');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          top: 60,
          data: [
            {
              value: 421,
              name: 'Angular',
            },
            {
              value: 552,
              name: 'React',
            },
            {
              value: 36,
              name: 'Vue',
            },
          ],
        })
        .legendShow();
      });
    <\/script>
  `]))},Y={parameters:{chromatic:{disableSnapshot:!1},docs:{description:{story:S(`chart`,`donut-series-tooltip`)}}},play:async({canvasElement:e})=>{if(!u())return;let t=e.querySelector(`#donut-tooltip`);if(!t)return;await A(async()=>{await k(t.getInstance()?.getOption()).toMatchObject({series:[{type:`synDonut`}]})},{timeout:5e3});let n=t.getInstance(),r=()=>{n.dispatchAction({dataIndex:0,seriesIndex:0,type:`showTip`})};n.on(`finished`,r),r()},render:()=>n(R||=T([`
    <syn-chart id="donut-tooltip"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-tooltip');
      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesDonut({
            data: [
              {
                value: 421,
                name: 'Angular',
              },
              {
                value: 552,
                name: 'React',
              },
              {
                value: 36,
                name: 'Vue',
              },
            ],
          })
          .tooltipShow();
      });
    <\/script>
  `]))},X={parameters:{docs:{description:{story:S(`chart`,`donut-series-status`)}}},render:()=>n(z||=T([`
    <syn-chart id="donut-status"></syn-chart>
    <script type="module">
      // To use Synergy chart colors, import the resolved chart tokens. The chart
      // configuration currently requires hex values, which can be retrieved
      // directly from the chart tokens object:
      //
      // import { ResolvedTokens as ChartTokens } from '@synergy-design-system/tokens/charts/resolved';
      const charts = document.querySelectorAll('#donut-status');
      const getColor = (token) => {
        return ComponentTokens[token]['light'];
      };

      charts.forEach(chart => {
        chart.config = handle => handle
        .baseConfig({ 
          color: [
            getColor('SynNamurErrorColor'),
            getColor('SynNamurWarningColor'),
            getColor('SynNamurSuccessColor'),
            getColor('SynNamurNeutralColor'),
          ]
        })
        .seriesDonut({
          top: 16,
          data: [
            {
              value: 220,
              name: 'Error',
            },
            {
              value: 50,
              name: 'Warning',
            },
            {
              value: 120,
              name: 'Success',
            },
            {
              value: 33,
              name: 'Neutral',
            },
          ],
        })
      .legendShow();
      });
    <\/script>
  `]))},Z=te({Default:V,CustomColors:H,LabelFormatting:U,LabelsWithIcons:W,Radius:G,AdjustCenterPosition:K,Insets:q,WithLegend:J,StatusDonut:X},700),Q=[`Default`,`CustomColors`,`LabelFormatting`,`LabelsWithIcons`,`Radius`,`AdjustCenterPosition`,`Insets`,`WithLegend`,`Tooltip`,`StatusDonut`,`Screenshot`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-preset')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-series-preset"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-series-preset');

      charts.forEach(chart => {
        chart.config = {
          series: [
            {
              type: 'synDonut',
              data: [10, 20, 30, 40],
            }
          ]
        };
      });
    <\/script>
  \`
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-colors')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-colors"></syn-chart>
    <script type="module">
      // To use Synergy chart colors, import the resolved chart tokens. The chart
      // configuration currently requires hex values, which can be retrieved
      // directly from the chart tokens object:
      //
      // import { ResolvedTokens as ChartTokens } from '@synergy-design-system/tokens/charts/resolved';

      const charts = document.querySelectorAll('#donut-colors');
      const getChartColor = (token) => {
        return ChartTokens[token]['light'];
      };

      charts.forEach(chart => {
        chart.config = handle => handle
        .baseConfig({ 
          color: [
            getChartColor('SynChartSequential01_100'),
            getChartColor('SynChartSequential01_90'),
            getChartColor('SynChartSequential01_80'),
            getChartColor('SynChartSequential01_70'),
            getChartColor('SynChartSequential01_60'),
            getChartColor('SynChartSequential01_50'),
            getChartColor('SynChartSequential01_40')]
          })
        .seriesDonut({
          data: [ 15, 10, 20, 12, 18, 8, 17 ],
        });
      });
    <\/script>
  \`
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-label-formatting')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-label-formatting"></syn-chart>
    <script type="module">
      // Import the formatter from the chart utilities
      //import { formatter } from '@synergy-design-system/components/components/chart/index.js';

      const charts = document.querySelectorAll('#donut-label-formatting');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
            data: [
            {
              value: 2000,
              label: 'Custom string',
            },
            {
              value: 2000,
              label: undefined,
            },
            {
              value: 2000,
              label: formatter.unitFormatter('ms'),
            },
            {
              value: 2000,
              label: formatter.numberShorthandFormatter(),
            },
            {
              value: 2000,
              label: formatter.numberFormatter(undefined, { minimumFractionDigits: 2 }),
            },
          ],
        });
      });
    <\/script>
  \`
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-labels')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-labels"></syn-chart>
    <script type="module">
      // Register a custom icon library for chart framework icons.
      registerIconLibrary('chart-frameworks', {
        resolver: name => '/framework-icons/' + name + '.svg',
      });
      // Custom icons use a named library registered with the components icon-library utility.
      const [angularIcon, reactIcon, vueIcon] = await Promise.all([
        getIconDataURL('angular', 'chart-frameworks'),
        getIconDataURL('react', 'chart-frameworks'),
        getIconDataURL('vue', 'chart-frameworks'),
      ]);
      const charts = document.querySelectorAll('#donut-labels');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          data: [
            {
              value: 421,
              label: 'Angular',
              prefixIcon: angularIcon,
            },
            {
              value: 552,
              label: 'React',
              prefixIcon: reactIcon,
            },
            {
              value: 36,
              label: 'Vue',
              prefixIcon: vueIcon,
            },
          ],
        });
      });
    <\/script>
  \`
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-radius')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-radius"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-radius');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          radius: '90%',
          data: [10, 20, 30, 40],
        });
      });
    <\/script>
  \`
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-center')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-center"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-center');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          center: ['35%', '65%'],
          radius: '70',
          data: [10, 20, 30, 40],
        });
      });
    <\/script>
  \`
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-insets')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-insets"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-insets');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          top: 20,
          right: 120,
          bottom: '50%',
          left: 260,
          data: [10, 20, 30, 40],
        });
      });
    <\/script>
  \`
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-legend')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-legend"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-legend');

      charts.forEach(chart => {
        chart.config = handle => handle
        .seriesDonut({
          top: 60,
          data: [
            {
              value: 421,
              name: 'Angular',
            },
            {
              value: 552,
              name: 'React',
            },
            {
              value: 36,
              name: 'Vue',
            },
          ],
        })
        .legendShow();
      });
    <\/script>
  \`
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    },
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-tooltip')
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    if (!isChromatic()) return;
    const chart = canvasElement.querySelector<SynChart>('#donut-tooltip');
    if (!chart) return;

    // Wait for the inline module's config and the switch to the SVG instance.
    await waitFor(async () => {
      await expect(chart.getInstance()?.getOption()).toMatchObject({
        series: [{
          type: 'synDonut'
        }]
      });
    }, {
      timeout: 5000
    });
    const instance = chart.getInstance()!;
    const showTooltip = () => {
      instance.dispatchAction({
        dataIndex: 0,
        seriesIndex: 0,
        type: 'showTip'
      });
    };

    // Storybook applies the theme after play, which redraws the chart and removes the tooltip.
    instance.on('finished', showTooltip);
    showTooltip();
  },
  render: () => html\`
    <syn-chart id="donut-tooltip"></syn-chart>
    <script type="module">
      const charts = document.querySelectorAll('#donut-tooltip');
      charts.forEach(chart => {
        chart.config = handle => handle
          .seriesDonut({
            data: [
              {
                value: 421,
                name: 'Angular',
              },
              {
                value: 552,
                name: 'React',
              },
              {
                value: 36,
                name: 'Vue',
              },
            ],
          })
          .tooltipShow();
      });
    <\/script>
  \`
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: generateStoryDescription('chart', 'donut-series-status')
      }
    }
  },
  render: () => html\`
    <syn-chart id="donut-status"></syn-chart>
    <script type="module">
      // To use Synergy chart colors, import the resolved chart tokens. The chart
      // configuration currently requires hex values, which can be retrieved
      // directly from the chart tokens object:
      //
      // import { ResolvedTokens as ChartTokens } from '@synergy-design-system/tokens/charts/resolved';
      const charts = document.querySelectorAll('#donut-status');
      const getColor = (token) => {
        return ComponentTokens[token]['light'];
      };

      charts.forEach(chart => {
        chart.config = handle => handle
        .baseConfig({ 
          color: [
            getColor('SynNamurErrorColor'),
            getColor('SynNamurWarningColor'),
            getColor('SynNamurSuccessColor'),
            getColor('SynNamurNeutralColor'),
          ]
        })
        .seriesDonut({
          top: 16,
          data: [
            {
              value: 220,
              name: 'Error',
            },
            {
              value: 50,
              name: 'Warning',
            },
            {
              value: 120,
              name: 'Success',
            },
            {
              value: 33,
              name: 'Neutral',
            },
          ],
        })
      .legendShow();
      });
    <\/script>
  \`
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`generateScreenshotStory({
  Default,
  CustomColors,
  LabelFormatting,
  LabelsWithIcons,
  Radius,
  AdjustCenterPosition,
  Insets,
  WithLegend,
  StatusDonut
}, 700)`,...Z.parameters?.docs?.source}}}})))()}$();export{K as AdjustCenterPosition,H as CustomColors,V as Default,q as Insets,U as LabelFormatting,W as LabelsWithIcons,G as Radius,Z as Screenshot,X as StatusDonut,Y as Tooltip,J as WithLegend,Q as __namedExportsOrder,B as default};