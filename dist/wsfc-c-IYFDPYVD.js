/* weather-station-flex-card 2026.12.17.116 — https://github.com/Ltek/weather-station-flex-card */
import{a as q,b as X,c as j,d as M,e as Y,f as J,g as K,k as Q,l as tt,m as et}from"./wsfc-c-ML4HKTXW.js";import{C as H,D as N,G as L,H as E,O as U,P as G,W as O,X as F,Y as W,Z as P,_ as Z,b as A,d as S,e as f,f as D,g as R,i as k,o as z,w as I,z as B}from"./wsfc-c-XIWU6KFK.js";import"./wsfc-c-QGAYPBAQ.js";import{d as c,g as V,j as _,m as T,n as x}from"./wsfc-c-VLB6LRAJ.js";var v=class extends x{constructor(){super(...arguments);this.open=!1;this.options=[];this._boundOnClickOutside=this._onClickOutside.bind(this)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this._boundOnClickOutside,!0)}updated(t){super.updated(t),t.has("open")&&(this.open?requestAnimationFrame(()=>{document.addEventListener("pointerdown",this._boundOnClickOutside,!0)}):document.removeEventListener("pointerdown",this._boundOnClickOutside,!0))}render(){return this.open?_`
      <div class="dropdown">
        ${this.options.map(t=>this._renderOption(t))}
      </div>
    `:T}_renderOption(t){let e=this.value===t.value;return _`
      <div
        class="menu-item ${e?"selected":""}"
        @click=${r=>this._onSelected(r,t.value)}
      >
        <div class="item-content">
          <ha-icon class="option-icon" .icon=${t.icon}></ha-icon>
          <span>${t.label}</span>
        </div>
      </div>
    `}_onSelected(t,e){if(t.preventDefault(),t.stopPropagation(),this.value===e){this.dispatchEvent(new CustomEvent("closed"));return}this.value=e,this.dispatchEvent(new CustomEvent("selected",{detail:{value:e}}))}_onClickOutside(t){let e=t.composedPath();e.includes(this)||e.some(a=>a instanceof Element&&a.classList.contains("wsfc-settings-toggle-button"))||this.dispatchEvent(new CustomEvent("closed"))}};v.styles=V`:host{position:absolute;top:110%;right:0}.dropdown{z-index:999;background-color:var(--card-background-color,#fff);box-shadow:var( --ha-box-shadow-l,0 5px 5px -3px rgba(0,0,0,0.2),0 8px 10px 1px rgba(0,0,0,0.14),0 3px 14px 2px rgba(0,0,0,0.12) );border-radius:10px;border-style:solid;border-width:1px;border-color:var(--ha-card-border-color,var(--divider-color,#e0e0e0));padding:var(--ha-space-2,8px) 0;width:max-content;display:flex;flex-direction:column}.menu-item{padding:0 16px;height:48px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-family:var( --mdc-typography-subtitle1-font-family,Roboto,sans-serif );font-size:var(--mdc-typography-subtitle1-font-size,1rem);font-weight:var(--mdc-typography-subtitle1-font-weight,400);color:var(--primary-text-color);transition:background-color 0.1s;white-space:nowrap}.item-content{display:flex;align-items:center;gap:8px}.menu-item:hover{background-color:rgba(var(--rgb-primary-text-color,0,0,0),0.04)}.menu-item.selected{color:var(--primary-color,#6200ee);background-color:rgba(var(--rgb-primary-color,98,0,238),0.12)}.option-icon{color:var(--state-icon-color,#616161)}`,c([f({type:Boolean})],v.prototype,"open",2),c([f({attribute:!1})],v.prototype,"options",2),c([f({attribute:!1})],v.prototype,"value",2),v=c([S("wsfc-chart-attribute-selector")],v);M.register(X,K,j,Y,J,tt,Q,et);var rt=16384,ot=6,$=12,st=10,nt=10,ct=130,d=class extends x{constructor(){super(...arguments);this.forecast=[];this.isTwiceDailyEntity=!1;this.itemWidth=0;this.isScrollable=!1;this._settingsOpen=!1;this._selectedAttribute=N;this._lastChartEvent=null;this._chart=null;this._temperatureColors=null;this._scrollController=new W(this,{selector:".wsfc-scroll-container",childSelector:".wsfc-forecast-slot"});this._onForecastAction=t=>{if(this._scrollController.isScrolling())return;if(this.config.forecast_action?.hold_action?.action==="select-forecast-attribute"&&t.detail.action==="hold"){t.preventDefault(),t.stopPropagation(),this._settingsOpen=!0;return}if(!this._chart||!this._lastChartEvent)return;let e=this._lastChartEvent;this._lastChartEvent=null,t.preventDefault(),t.stopPropagation();let r=q(e,this._chart),a=this._chart.scales.x;if(!a)return;let i=a.getValueForPixel(r.x);if(i==null)return;let o=a.getLabelForValue(i),l=this._chart.data.labels?.indexOf(o)??-1;if(l===-1)return;let m=this.safeForecast[l];if(!m)return;let u={selectedForecast:m,action:t.detail.action};k(this,"action",u)}}createRenderRoot(){return this}disconnectedCallback(){super.disconnectedCallback(),this._chart?.destroy(),this._chart=null}firstUpdated(){this.config?.forecast?.default_chart_attribute&&(this._selectedAttribute=this.config.forecast.default_chart_attribute),this.initChart()}updated(t){if(super.updated(t),(t.has("forecast")||t.has("weatherEntity")||t.has("hass")||t.has("forecastType")||t.has("itemWidth"))&&this.itemWidth>0&&this.forecast?.length)if(!this._chart)this.initChart();else{let r=t.has("forecastType")||t.has("itemWidth");this.updateChartData(r)}}render(){let t=this.safeForecast;if(!t?.length||this.itemWidth<=0)return T;let e=t.length,r=Math.max(e-1,0),a=this._getChartFontSize(),i=parseFloat(getComputedStyle(this).getPropertyValue("--wsfc-chart-scale"))||1,o=Math.round((ct+Math.max(0,a-$))*i),m={"--wfc-forecast-chart-width":`calc(${e} * var(--forecast-item-width) + ${r} * var(--forecast-item-gap))`},u={width:"var(--wfc-forecast-chart-width)",overflow:"hidden"},g={width:"calc(var(--wfc-forecast-chart-width) + var(--forecast-item-gap))",marginLeft:"calc(var(--forecast-item-gap) / -2)",display:"block",height:`${o}px`};return _`
      <div
        class="${F({"wsfc-forecast-chart-settings":!0,"has-selector":!!this.config.forecast?.show_attribute_selector})}"
      >
        ${this.config.forecast?.show_attribute_selector?_`<span>${this._localizeSelectedAttribute()}</span>
              <div class="wsfc-forecast-chart-attribute-selector">
                <ha-button
                  class="wsfc-settings-toggle-button"
                  size="small"
                  appearance="filled"
                  variant="brand"
                  @click=${this._onSettingsToggle}
                >
                  <ha-icon
                    .icon=${this._settingsOpen?"mdi:close":this._selectedAttribute==="temperature_and_precipitation"?"mdi:water-thermometer":L[this._selectedAttribute]}
                  ></ha-icon>
                </ha-button>
              </div>`:T}
        <wsfc-chart-attribute-selector
          .open=${this._settingsOpen}
          .options=${this._getChartOptions()}
          .value=${this._selectedAttribute}
          @selected=${this._onAttributesSelected}
          @closed=${this._onSettingsClosed}
        ></wsfc-chart-attribute-selector>
      </div>
      <div
        class="${F({"wsfc-mask-container":!0,"is-scrollable":this.isScrollable})}"
      >
        <div
          class="wsfc-scroll-container"
          style=${P(m)}
          .actionHandler=${B({hasHold:this.config.forecast_action?.hold_action!==void 0,hasDoubleClick:this.config.forecast_action?.double_tap_action!==void 0,stopPropagation:!0})}
          @pointerdown=${this._onPointerDown}
          @action=${this._onForecastAction}
        >
          <div class="wsfc-forecast-chart-header">
            ${this.renderHeaderItems(t)}
          </div>

          <div class="wsfc-chart-clipper" style=${P(u)}>
            <div
              class="wsfc-forecast-chart"
              id="chart-container"
              style=${P(g)}
            >
              <canvas id="forecast-canvas"></canvas>
            </div>
          </div>

          <div class="wsfc-forecast-chart-footer">
            ${t.map((b,h)=>_`
                <div class="wsfc-forecast-slot" data-index=${h}>
                  <wsfc-forecast-info
                    .hass=${this.hass}
                    .weatherEntity=${this.weatherEntity}
                    .forecast=${b}
                    .config=${this.config}
                    .hidePrecipitation=${!0}
                  ></wsfc-forecast-info>
                </div>
              `)}
          </div>
        </div>
      </div>
    `}initChart(){if(!this._canvas||!this.forecast?.length)return;let t=this.getChartConfig();t&&(this._chart=new M(this._canvas,t))}updateChartData(t=!1){if(!this._chart||!this.forecast?.length)return;let e=this.getChartConfig(),r=this._chart.config.type,a=e.type;if(r!==a){this._chart.destroy(),this._chart=null,this.initChart();return}this._chart.data=e.data,this._chart.options.scales&&e.options?.scales&&(this._chart.options.scales=e.options.scales),t&&this._chart.resize(),this._chart.update("none")}_getChartFontSize(){let e=getComputedStyle(this).getPropertyValue("--wfc-chart-font-size");if(e){let r=parseFloat(e);if(!isNaN(r))return r}return $}_getBarLabelOffset(){return-22-(this._getChartFontSize()-$)}getChartConfig(){let t=this.safeForecast,e=getComputedStyle(this),r=e.getPropertyValue("--wfc-chart-grid-color"),a=this._getChartFontSize(),i=a+nt,o=st+(a-$),l={responsive:!0,maintainAspectRatio:!1,plugins:{datalabels:{font:{size:a}}},layout:{autoPadding:!1,padding:{top:i,bottom:o,left:0,right:0}},elements:{line:{tension:.3}},scales:{x:{offset:!0,border:{color:r,dash:[4,4]},grid:{offset:!0,display:!0,color:r,drawTicks:!0},ticks:{display:!1}}}};switch(this._selectedAttribute){case"uv_index":return this._getUVIndexConfig(t,e,l);case"humidity":case"pressure":case"apparent_temperature":return this._getSelectedAttributeConfig(t,e,l);default:return this._getDefaultWeatherConfig(t,e,l)}}_getDefaultWeatherConfig(t,e,r){let{minTemp:a,maxTemp:i}=this.computeScaleLimits(t),o=e.getPropertyValue("--wfc-chart-temp-high-label-color"),l=e.getPropertyValue("--wfc-chart-temp-low-label-color"),m=e.getPropertyValue("--wfc-chart-precipitation-label-color"),u=e.getPropertyValue("--wfc-precipitation-bar-color"),g=G(E(this.hass,this.weatherEntity,"precipitation"),this.forecastType),b=this.getTemperatureLineStyle(e,"temperature"),h=this.getTemperatureLineStyle(e,"templow");return{type:"line",data:{labels:t.map(n=>n.datetime),datasets:[{data:t.map(n=>n.temperature),yAxisID:"yTemp",datalabels:{anchor:"end",align:"top",color:o,formatter:n=>n!=null?`${O(this.hass,this.weatherEntity,n,this.config.forecast?.temperature_precision,!0)}\xB0`:null},...b},{data:t.map(n=>n.templow??null),yAxisID:"yTemp",datalabels:{anchor:"start",align:"bottom",color:l,formatter:n=>n!=null?`${O(this.hass,this.weatherEntity,n,this.config.forecast?.temperature_precision,!0)}\xB0`:null},...h},{type:"bar",data:t.map(n=>n.precipitation&&n.precipitation!==0?n.precipitation:null),backgroundColor:u,yAxisID:"yPrecip",borderWidth:0,borderRadius:{topLeft:3,topRight:3},categoryPercentage:.6,barPercentage:.8,order:0,datalabels:{anchor:"start",align:"end",offset:this._getBarLabelOffset(),color:m,formatter:n=>U(n,E(this.hass,this.weatherEntity,"precipitation"))}}]},options:A({},r,{scales:{yTemp:{type:"linear",display:!1,min:a,max:i,position:"left",grid:{display:!1},ticks:{display:!1}},yPrecip:{type:"linear",display:!1,position:"right",beginAtZero:!0,suggestedMin:0,suggestedMax:g,grid:{display:!1,drawOnChartArea:!1},ticks:{display:!1}}}})}}_getUVIndexConfig(t,e,r){let a=e.getPropertyValue("--wfc-chart-label-color");return{type:"bar",data:{labels:t.map(i=>i.datetime),datasets:[{type:"bar",data:t.map(i=>i.uv_index!=null?Math.round(i.uv_index):0),backgroundColor:t.map(i=>e.getPropertyValue(Z(i.uv_index??null)).trim()),borderWidth:0,borderRadius:{topLeft:5,topRight:5},categoryPercentage:.6,barPercentage:.8,order:0,datalabels:{anchor:"start",align:"end",offset:this._getBarLabelOffset(),color:a}}]},options:A({},r,{scales:{y:{display:!1,beginAtZero:!0,suggestedMax:11}}})}}_getSelectedAttributeConfig(t,e,r){let a=this._selectedAttribute,i=a==="humidity"?"--wfc-chart-humidity-line-color":a==="pressure"?"--wfc-chart-pressure-line-color":"--wfc-chart-temp-high-line-color",o=e.getPropertyValue(i)||e.getPropertyValue("--wfc-chart-default-line-color"),l=e.getPropertyValue("--wfc-chart-label-color"),m=E(this.hass,this.weatherEntity,a),u=t.map(p=>p[a]??0),g=Math.max(...u),b=Math.min(...u),h=g-b||1,n=g+h*.2,w=b-h*.1;return{type:"line",data:{labels:t.map(p=>p.datetime),datasets:[{data:t.map(p=>p[a]??null),borderColor:o,pointBackgroundColor:o,fill:!1,datalabels:{anchor:"end",align:"top",color:l,formatter:(p,C)=>{if(p===null)return null;let s=`${p} ${m}`;return s.length>ot&&C.dataIndex%2!==0?null:s}}}]},options:A({},r,{scales:{y:{display:!1,min:w,max:n}}})}}getTemperatureLineStyle(t,e){let r=e==="temperature"?"--wfc-chart-temp-high-line-color":"--wfc-chart-temp-low-line-color",a=t.getPropertyValue(r),i=o=>this.computeTemperatureLineColor(o,t,a);return{borderColor:i,pointBorderColor:i,pointBackgroundColor:i,borderDash:this.config.forecast?.use_color_thresholds&&e==="templow"?[4,4]:void 0,fill:!1}}computeTemperatureLineColor(t,e,r){if(!this.config.forecast?.use_color_thresholds)return r;let a=t.chart,{ctx:i,chartArea:o,scales:l}=a;if(!o||!l.yTemp)return r;if(this._temperatureColors===null){let s=e;this._temperatureColors={cold:s.getPropertyValue("--wfc-temp-cold")||"#2196f3",freezing:s.getPropertyValue("--wfc-temp-freezing")||"#4fb3ff",chilly:s.getPropertyValue("--wfc-temp-chilly")||"#ffeb3b",mild:s.getPropertyValue("--wfc-temp-mild")||"#4caf50",warm:s.getPropertyValue("--wfc-temp-warm")||"#ff9800",hot:s.getPropertyValue("--wfc-temp-hot")||"#f44336"}}let m=l.yTemp,{min:u,max:g}=m;if(!Number.isFinite(u)||!Number.isFinite(g))return r;let b=i.createLinearGradient(0,o.bottom,0,o.top),h=s=>Math.max(0,Math.min(1,(s-u)/(g-u))),w=E(this.hass,this.weatherEntity,"temperature")==="\xB0F",p=s=>w?s*9/5+32:s,C=[{pos:h(p(-10)),color:this._temperatureColors.cold},{pos:h(p(0)),color:this._temperatureColors.freezing},{pos:h(p(8)),color:this._temperatureColors.chilly},{pos:h(p(18)),color:this._temperatureColors.mild},{pos:h(p(26)),color:this._temperatureColors.warm},{pos:h(p(34)),color:this._temperatureColors.hot}].sort((s,y)=>s.pos-y.pos);for(let s of C)b.addColorStop(s.pos,s.color);return b}computeScaleLimits(t){let e=t.map(y=>y.temperature),r=t.map(y=>y.templow??y.temperature),a=Math.min(...r),i=Math.max(...e),o=t.some(y=>y.templow!==void 0&&y.templow!==null),l=Math.max(i-a,10),m=.2,u=o?.35:.1,g=l*m,b=l*u,h=2,n=o?5:1,w=Math.max(g,h),p=Math.max(b,n),C=Math.floor(a-p),s=Math.ceil(i+w);return C>=s&&(s=C+1),{minTemp:C,maxTemp:s}}renderHeaderItems(t){let e=[],r;return t.forEach((a,i)=>{if(a.datetime){if(this.forecastType==="hourly"){let o=z(this.hass,a.datetime);r!==o&&(r=o,e.push(_`<div class="wsfc-day-indicator-container">
              <div class="wsfc-day-indicator wsfc-label">${o}</div>
            </div>`))}e.push(_`
        <div class="wsfc-forecast-slot" data-index=${i}>
          <wsfc-forecast-header-items
            .hass=${this.hass}
            .forecast=${a}
            .forecastType=${this.forecastType}
            .isTwiceDailyEntity=${this.isTwiceDailyEntity}
            .config=${this.config}
          ></wsfc-forecast-header-items>
        </div>
      `)}}),e}get safeForecast(){if(!this.forecast?.length||this.itemWidth<=0)return[];let t=this._getGapValue(),e=Math.floor((rt+t)/(this.itemWidth+t));return this.forecast.length>e?(I.debug(`Truncating forecast to ${e} items to stay under ${rt}px (including ${t}px gaps).`),this.forecast.slice(0,e)):this.forecast}_getGapValue(){let e=getComputedStyle(this).getPropertyValue("--forecast-item-gap").trim();return parseFloat(e)||0}_onPointerDown(t){this._lastChartEvent=t}_onSettingsToggle(t){t.stopPropagation(),t.preventDefault(),this._settingsOpen=!this._settingsOpen}_localizeSelectedAttribute(){return this._selectedAttribute==="temperature_and_precipitation"?this.hass.localize("ui.card.weather.forecast"):this.hass.formatEntityAttributeName(this.weatherEntity,this._selectedAttribute)||this.hass.localize("ui.card.weather.forecast")}_getChartOptions(){let t=this.forecast,e=r=>r==="temperature_and_precipitation"?!0:t.some(a=>a[r]!=null);return H.filter(e).map(r=>({label:r==="temperature_and_precipitation"?`${this.hass.formatEntityAttributeName(this.weatherEntity,"temperature")}, ${this.hass.localize("ui.card.weather.attributes.precipitation")}`:this.hass.formatEntityAttributeName(this.weatherEntity,r)||r,icon:r==="temperature_and_precipitation"?"mdi:water-thermometer":L[r],value:r}))}_onAttributesSelected(t){this._settingsOpen=!1,this._selectedAttribute=t.detail.value,this.updateChartData(!1)}_onSettingsClosed(){this._settingsOpen=!1}};c([f({attribute:!1})],d.prototype,"hass",2),c([f({attribute:!1})],d.prototype,"weatherEntity",2),c([f({attribute:!1})],d.prototype,"forecast",2),c([f({attribute:!1})],d.prototype,"config",2),c([f({attribute:!1})],d.prototype,"forecastType",2),c([f({attribute:!1})],d.prototype,"isTwiceDailyEntity",2),c([f({attribute:!1})],d.prototype,"itemWidth",2),c([f({attribute:!1})],d.prototype,"isScrollable",2),c([R("canvas")],d.prototype,"_canvas",2),c([D()],d.prototype,"_settingsOpen",2),c([D()],d.prototype,"_selectedAttribute",2),d=c([S("wsfc-forecast-chart")],d);export{d as WfcForecastChart};
