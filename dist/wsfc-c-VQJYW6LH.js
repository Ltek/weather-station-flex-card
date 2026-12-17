/* weather-station-flex-card 2026.12.17.116 — https://github.com/Ltek/weather-station-flex-card */
import{b as S,c as E}from"./wsfc-c-LTXFUEEB.js";import"./wsfc-c-AMVVBBWF.js";import{a as U}from"./wsfc-c-QGAYPBAQ.js";import{a as _,g as z}from"./wsfc-c-ZU6K4TGD.js";import{c as L,e as k,g as H,j as p,k as M,m as d,n as T}from"./wsfc-c-VLB6LRAJ.js";var i=L(U(),1);var P=180/Math.PI;var B=$=>$ instanceof Date&&!isNaN($),m=class extends T{render(){if(!this.hass)return d;let{latitude:l,longitude:r}=this.hass.config||{};if(l==null)return p`${z(this.config,"mdi:telescope","Astronomy")}<div class="note">Set your home location in Home Assistant.</div>`;let s=new Date,y=new Date(s);y.setHours(12,0,0,0);let o=i.getTimes(y,l,r),n=i.getMoonTimes(s,l,r),D=new Intl.DateTimeFormat(this.hass.locale?.language,{hour:"numeric",minute:"2-digit"}),v=a=>B(a)?D.format(a):"\u2014",c=[["Sun",o.sunrise,o.sunset,!0],["Civil twilight",o.dawn,o.dusk],["Nautical twilight",o.nauticalDawn,o.nauticalDusk],["Astronomical twilight",o.nightEnd,o.night],["Moon",n.rise,n.set,!0]],e=this.config||{};return p`
      ${z(e,"mdi:telescope","Astronomy")}
      ${e.fact_position==="above"?S(this.hass,e,void 0,!0):d}
      <div class="wrap">
        ${e.show_chart===!1?d:p`<div class="chart">${this._chart(l,r,s)}</div>`}
        <div class="side">
          ${e.show_table===!1?d:p`<table>
            <tr><th></th><th>Rise</th><th>Set</th></tr>
            ${c.map(([a,h,f,u])=>p`<tr class=${u?"main":""}><td>${a}</td>
              <td>${a==="Moon"&&n.alwaysUp?"up all day":a==="Moon"&&n.alwaysDown?"down all day":v(h)}</td>
              <td>${a==="Moon"&&(n.alwaysUp||n.alwaysDown)?"":v(f)}</td></tr>`)}
          </table>`}
          ${(e.fact_position||"below")==="below"?S(this.hass,e,void 0,!0):d}
        </div>
      </div>
    `}_chart(l,r,s){let c=new Date(s);c.setHours(0,0,0,0);let e=96,a=864e5/e,h=t=>70-t/90*58,f=t=>{let F="";for(let x=0;x<=e;x++){let I=new Date(c.getTime()+x*a);F+=`${x?"L":"M"}${(x/e*300).toFixed(1)} ${h(t(I)).toFixed(1)}`}return F},u=t=>i.getPosition(t,l,r).altitude*P,C=t=>i.getMoonPosition(t,l,r).altitude*P,w=(s-c)/864e5*300,W=u(s),N=C(s),A=[0,6,12,18,24],G=new Intl.DateTimeFormat(this.hass.locale?.language,{hour:"numeric"}),g="var(--wsfc-sun-color, #fdd835)",b="var(--wsfc-moon-color, #b0bec5)";return M`<svg viewBox="0 0 ${300} ${150}" role="img" aria-label="Sun and moon altitude today">
      <defs>
        <clipPath id="up"><rect x="0" y="0" width=${300} height=${70}></rect></clipPath>
        <linearGradient id="sk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#42a5f5" stop-opacity=".25"></stop><stop offset="1" stop-color="#42a5f5" stop-opacity="0"></stop></linearGradient>
      </defs>
      <rect x="0" y=${12} width=${300} height=${58} fill="url(#sk)"></rect>
      <line x1="0" x2=${300} y1=${70} y2=${70} stroke="var(--secondary-text-color)" stroke-opacity=".5"></line>
      ${A.map(t=>M`<line x1=${t/24*300} x2=${t/24*300} y1=${12} y2=${128} stroke="var(--secondary-text-color)" stroke-opacity=".12"></line>
        <text class="axis" x=${Math.min(290,Math.max(8,t/24*300))} y=${144} text-anchor="middle">${G.format(new Date(c.getTime()+t*36e5))}</text>`)}
      <path d=${f(C)} fill="none" stroke=${b} stroke-width="1.6" stroke-dasharray="4 3" opacity=".9"></path>
      <path d=${f(u)} fill="none" stroke=${g} stroke-width="2.2" opacity=".35"></path>
      <path d=${f(u)} fill="none" stroke=${g} stroke-width="2.2" clip-path="url(#up)"></path>
      <line x1=${w} x2=${w} y1=${12} y2=${128} stroke="var(--primary-color)" stroke-width="1"></line>
      <circle cx=${w} cy=${h(N)} r="5" fill=${b} stroke="#000" stroke-opacity=".3"></circle>
      <circle cx=${w} cy=${h(W)} r="7" fill=${g} stroke="#000" stroke-opacity=".3"></circle>
      <text class="lbl" x="4" y=${20} fill=${g}>Sun ${Math.round(W)}°</text>
      <text class="lbl" x="4" y=${32} fill=${b}>Moon ${Math.round(N)}°</text>
    </svg>`}};k(m,"properties",{hass:{attribute:!1},config:{attribute:!1},station:{attribute:!1}}),k(m,"styles",[_,E,H`.wrap{display:flex;gap:16px;flex-wrap:wrap;flex:1;align-items:flex-start}.chart{flex:1 1 260px;min-width:220px}.chart svg{width:100%;height:auto;display:block;overflow:visible}.side{flex:1 1 260px;min-width:240px;display:flex;flex-direction:column;gap:10px}table{border-collapse:collapse;width:100%;font-size:calc(13px * var(--wsfc-ts,1))}th{text-align:right;font-weight:500;color:var(--wsfc-muted);font-size:calc(11px * var(--wsfc-ts,1));padding:0 0 4px 8px}th:first-child{text-align:left;padding-left:0}td{padding:3px 0 3px 8px;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}td:first-child{text-align:left;padding-left:0;color:var(--wsfc-muted);white-space:normal}tr + tr td{border-top:1px solid var(--divider-color,rgba(127,127,127,0.2))}tr.main td{color:var(--primary-text-color);font-weight:500}.sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px 14px;font-size:calc(13px * var(--wsfc-ts,1))}.sum span{display:block;font-size:calc(11px * var(--wsfc-ts,1));color:var(--wsfc-muted)}.sum .d{font-size:calc(11px * var(--wsfc-ts,1));color:var(--wsfc-muted);margin-left:4px}.moon{display:flex;gap:10px;align-items:center}.moon svg{width:40px;height:40px;flex:0 0 auto}.axis{fill:var(--secondary-text-color);font-size:calc(9px * var(--wsfc-ts,1))}.lbl{font-size:calc(9px * var(--wsfc-ts,1));font-weight:600}`]);customElements.get("wsfc-panel-astronomy")||customElements.define("wsfc-panel-astronomy",m);
