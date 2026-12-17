/* weather-station-flex-card 2026.12.17.116 — https://github.com/Ltek/weather-station-flex-card */
import{A as ve,B as Ot,F as Tr,G as Pt,H as xe,I as qe,J as Cr,K as zr,L as Ar,M as Ke,N as ft,P as ke,Q as pe,R as $e,S as Mr,T as Dr,U as ee,V as Ee,W as we,X as Se,Y as Rr,Z as ht,_ as Nr,a as Ve,b as yr,c as R,d as Q,e as S,f as mt,g as Be,i as _r,j as de,k as vt,l as br,m as vr,n as xr,o as kr,p as te,q as Xe,r as Lt,s as $r,t as Er,u as Je,v as Sr,w as xt,x as Fr,y as Ge,z as Ct}from"./wsfc-c-XIWU6KFK.js";import{a as ks}from"./wsfc-c-QGAYPBAQ.js";import{b as gr,c as xs,d as x,f as he,g as Zt,j as d,k as j,m,n as J}from"./wsfc-c-VLB6LRAJ.js";var Ir=`:host{--sun-size: var(--weather-forecast-card-effects-sun-size, 140px);--sun-spin-duration: var( --weather-forecast-card-effects-sun-spin-duration, 100s );--moon-size: var(--weather-forecast-card-effects-moon-size, 100px);--sky-visibility: var( --weather-forecast-card-effects-sky-visibility, visible );--drop-color-start: transparent;--drop-color-end: var(--rain-color);--drop-height: var(--weather-forecast-card-effects-drop-height, 20px);--drop-start-pos-diff-y: 50px;--snow-glow-color: var(--snow-color);--container-height: 0px;display:block;position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;box-sizing:border-box;border-radius:var(--ha-card-border-radius, var(--ha-border-radius-lg))}:host(.light){--sun-color: var(--weather-forecast-card-effects-sun-color, #facc15);--sun-ray-color: var( --weather-forecast-card-effects-sun-ray-color, rgba(253, 224, 71, .4) );--sun-ray-opacity: .25;--moon-color: var( --weather-forecast-card-effects-moon-color, rgba(220, 220, 230, 1) );--moon-shadow-color: var( --weather-forecast-card-effects-moon-shadow-color, rgba(28, 32, 54, .6) );--moon-glow-color: var( --weather-forecast-card-effects-moon-glow-color, rgba(214, 224, 255, .5) );--star-color: var(--weather-forecast-card-effects-star-color, #ffffff);--snow-color: var(--weather-forecast-card-effects-snow-color, #cbd5e1);--glow-intensity: .9;--rain-color: var(--weather-forecast-card-effects-rain-color, #2563eb);--clear-sky-color: var( --weather-forecast-card-effects-clear-sky-color, rgba(30, 130, 230, .6) );--clear-sky-accent: var( --weather-forecast-card-effects-clear-sky-accent, rgba(100, 180, 240, .45) );--clear-sky-horizon: var( --weather-forecast-card-effects-clear-sky-horizon, rgba(210, 235, 255, .3) );--clear-night-sky-color: var( --weather-forecast-card-effects-clear-night-sky-color, rgba(49, 46, 129, .7) );--clear-night-sky-accent: var( --weather-forecast-card-effects-clear-night-sky-accent, rgba(88, 28, 135, .55) );--clear-night-horizon: var( --weather-forecast-card-effects-clear-night-horizon, rgba(236, 72, 153, .4) );--overcast-sky-color: var( --weather-forecast-card-effects-overcast-sky-color, rgba(118, 132, 148, .42) );--overcast-sky-accent: var( --weather-forecast-card-effects-overcast-sky-accent, rgba(152, 165, 180, .34) );--overcast-sky-horizon: var( --weather-forecast-card-effects-overcast-sky-horizon, rgba(196, 206, 216, .24) );--overcast-night-color: var( --weather-forecast-card-effects-overcast-night-color, rgba(38, 44, 56, .8) );--overcast-night-accent: var( --weather-forecast-card-effects-overcast-night-accent, rgba(55, 62, 76, .65) );--overcast-night-horizon: var( --weather-forecast-card-effects-overcast-night-horizon, rgba(78, 86, 100, .45) );--cloud-color: var(--weather-forecast-card-effects-cloud-color, #f4f7fb)}:host(.dark){--sun-color: var(--weather-forecast-card-effects-sun-color, #fbbf24);--sun-ray-color: var( --weather-forecast-card-effects-sun-ray-color, rgba(251, 191, 36, .5) );--sun-ray-opacity: .15;--moon-color: var( --weather-forecast-card-effects-moon-color, rgba(220, 220, 230, 1) );--moon-shadow-color: var( --weather-forecast-card-effects-moon-shadow-color, rgba(8, 10, 24, .72) );--moon-glow-color: var( --weather-forecast-card-effects-moon-glow-color, rgba(214, 224, 255, .55) );--star-color: var(--weather-forecast-card-effects-star-color, #ffffff);--snow-color: var(--weather-forecast-card-effects-snow-color, #ffffff);--glow-intensity: .6;--rain-color: var(--weather-forecast-card-effects-rain-color, #6cb4ee);--clear-sky-color: var( --weather-forecast-card-effects-clear-sky-color, rgba(3, 105, 161, .8) );--clear-sky-accent: var( --weather-forecast-card-effects-clear-sky-accent, rgba(7, 89, 133, .6) );--clear-sky-horizon: var( --weather-forecast-card-effects-clear-sky-horizon, rgba(12, 74, 110, .4) );--clear-night-sky-color: var( --weather-forecast-card-effects-clear-night-sky-color, rgba(10, 15, 40, .85) );--clear-night-sky-accent: var( --weather-forecast-card-effects-clear-night-sky-accent, rgba(20, 30, 80, .6) );--clear-night-horizon: var( --weather-forecast-card-effects-clear-night-horizon, rgba(40, 25, 100, .4) );--overcast-sky-color: var( --weather-forecast-card-effects-overcast-sky-color, rgba(60, 70, 82, .55) );--overcast-sky-accent: var( --weather-forecast-card-effects-overcast-sky-accent, rgba(78, 89, 102, .45) );--overcast-sky-horizon: var( --weather-forecast-card-effects-overcast-sky-horizon, rgba(102, 113, 126, .3) );--overcast-night-color: var( --weather-forecast-card-effects-overcast-night-color, rgba(16, 20, 28, .88) );--overcast-night-accent: var( --weather-forecast-card-effects-overcast-night-accent, rgba(30, 36, 47, .7) );--overcast-night-horizon: var( --weather-forecast-card-effects-overcast-night-horizon, rgba(48, 55, 68, .5) );--cloud-color: var(--weather-forecast-card-effects-cloud-color, #dfe6ee)}@supports (color: color-mix(in srgb,red,blue)){:host{--drop-color-start: color-mix(in srgb, var(--rain-color), transparent 100%);--drop-color-end: color-mix(in srgb, var(--rain-color), transparent 40%)}}.snowflake-path{position:absolute;left:var(--pos-x);top:-50px;transform:rotate(var(--fall-angle, 0deg));transform-origin:top center}.snowflake{position:absolute;background:var(--snow-color);width:var(--flake-size);height:var(--flake-size);border-radius:50%;opacity:var(--flake-opacity);filter:blur(var(--flake-blur));box-shadow:0 0 1px var(--snow-glow-color),0 0 calc(var(--flake-shadow-spread) * var(--glow-intensity)) var(--snow-glow-color);left:0;animation:snowflake var(--duration) linear infinite;animation-delay:var(--delay)}.raindrop-path{position:absolute;left:var(--pos-x);top:calc(-1 * var(--drop-height) - var(--drop-start-pos-diff-y));transform:rotate(var(--fall-angle, 0deg));transform-origin:top center}.raindrop{position:absolute;width:1px;height:var(--drop-height);background:linear-gradient(to bottom,var(--drop-color-start),var(--drop-color-end));border-radius:1px;left:0;top:0;animation:raindrop var(--duration) linear infinite;animation-delay:var(--delay)}.splat{content:"";position:absolute;width:15px;height:10px;border-top:2px dotted rgba(255,255,255,.2);border-radius:50%;left:-7.5px;top:calc(var(--landing-pos-y) + var(--drop-height) + 50px - 5px);opacity:1;transform:scale(0);animation:splat var(--duration) linear infinite;animation-delay:var(--delay)}.lightning-flash{position:absolute;inset:0;z-index:100;background:#fff;opacity:0;pointer-events:none;border-radius:inherit;overflow:hidden;mix-blend-mode:overlay;animation:lightning-loop 20s infinite}.sky{position:absolute;visibility:var(--sky-visibility);z-index:0;top:0;left:0;right:0;height:100%;border-radius:inherit;background:linear-gradient(180deg,var(--clear-sky-color) 0%,var(--clear-sky-accent) 55%,var(--clear-sky-horizon) 100%)}.sky:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 65% 15%,rgba(255,255,255,.25) 0%,transparent 50%);pointer-events:none}.sky.overcast{background:linear-gradient(180deg,var(--overcast-sky-color) 0%,var(--overcast-sky-accent) 55%,var(--overcast-sky-horizon) 100%)}.sky.overcast:before{background:radial-gradient(circle at 50% 10%,rgba(255,255,255,.18) 0%,transparent 55%)}.sun{position:absolute;top:calc(var(--sun-size) * -.95);right:35%;transform:translate(50%);width:var(--sun-size);height:var(--sun-size);border-radius:50%;background:#f5fee0;box-shadow:0 0 20px 2px #fff7ed,0 0 40px 10px var(--sun-color),0 0 100px 30px #fdba744d;filter:drop-shadow(0 0 5px rgba(0,0,0,.1))}.sun-ray{background:linear-gradient(to bottom,transparent 0%,var(--sun-ray-color) 50%,transparent 100%);border-radius:50% 50% 10% 10%;position:absolute;top:50%;left:50%;transform-origin:top center;opacity:var(--sun-ray-opacity);box-shadow:0 0 15px var(--sun-ray-color)}.ray-box{position:absolute;margin:auto;inset:0;width:var(--sun-size);animation:spin var(--sun-spin-duration) linear infinite}.night-sky{position:absolute;visibility:var(--sky-visibility);z-index:0;top:0;left:0;right:0;height:100%;border-radius:inherit;background:linear-gradient(180deg,var(--clear-night-sky-color) 0%,var(--clear-night-sky-accent) 50%,var(--clear-night-horizon) 100%)}.night-sky:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 70% 20%,rgba(255,255,255,.15) 0%,transparent 60%);pointer-events:none}.night-sky.overcast{background:linear-gradient(180deg,var(--overcast-night-color) 0%,var(--overcast-night-accent) 55%,var(--overcast-night-horizon) 100%)}.night-sky.overcast:before{background:none}.moon-body{position:absolute;top:calc(var(--moon-size) * -.32);right:30%;transform:translate(50%);width:var(--moon-size);height:var(--moon-size)}.moon-glow{position:absolute;inset:calc(var(--moon-size) * -.25);z-index:0;overflow:visible;filter:blur(calc(var(--moon-size) * .06));transform:translateZ(0);pointer-events:none}.moon-glow svg{position:absolute;top:calc(var(--moon-size) * .25);left:calc(var(--moon-size) * .25);width:var(--moon-size);height:var(--moon-size)}.moon-glow path{fill:var(--moon-glow-color)}.moon{position:absolute;inset:0;z-index:1;border-radius:50%;background-color:var(--moon-color);background-image:var( --weather-forecast-card-effects-moon-image, var(--moon-texture) );background-size:cover;background-position:center}.moon-phase{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:blur(calc(var(--moon-size) * .045));clip-path:circle(50%);pointer-events:none}.moon-phase path{fill:var(--moon-shadow-color)}.star{position:absolute;background:var(--star-color);border-radius:50%;animation:twinkle 3s ease-in-out infinite;box-shadow:0 0 3px 1px var(--star-color)}.cloud-defs{position:absolute;width:0;height:0}.cloud-track{position:absolute;inset:0;width:200%;z-index:0;animation:cloud-drift var(--cloud-drift-duration, 80s) linear infinite;will-change:transform}.cloud-track.drift-right{animation-direction:reverse}.cloud-set{position:absolute;top:0;bottom:0;left:0;width:50%}.cloud-set-second{left:50%}.cloud{position:absolute;filter:url(#wsfc-cloud-rough)}.cloud.night{filter:url(#wsfc-cloud-rough) brightness(.5)}.cloud-puffs{position:absolute;inset:0;filter:blur(6px) contrast(22)}.cloud-puffs:before{content:"";position:absolute;inset:0;background-repeat:no-repeat}.cloud-shape-1 .cloud-puffs:before{background:radial-gradient(28% 42% at 22% 58%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(34% 60% at 42% 46%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(30% 50% at 62% 52%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(24% 38% at 80% 60%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(90% 26% at 50% 74%,var(--cloud-color) 0 60%,transparent 64%)}.cloud-shape-2 .cloud-puffs:before{background:radial-gradient(30% 55% at 28% 50%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(26% 44% at 50% 58%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(34% 60% at 70% 47%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(20% 32% at 90% 62%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(92% 24% at 50% 76%,var(--cloud-color) 0 60%,transparent 64%)}.cloud-shape-3 .cloud-puffs:before{background:radial-gradient(20% 34% at 14% 62%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(32% 64% at 35% 40%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(26% 48% at 56% 54%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(22% 40% at 75% 56%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(94% 24% at 50% 75%,var(--cloud-color) 0 60%,transparent 64%)}.cloud-shape-4 .cloud-puffs:before{background:radial-gradient(34% 66% at 34% 44%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(38% 70% at 62% 42%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(22% 40% at 84% 58%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(74% 26% at 48% 76%,var(--cloud-color) 0 60%,transparent 64%)}.cloud-shape-5 .cloud-puffs:before{background:radial-gradient(18% 32% at 12% 60%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(22% 44% at 30% 52%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(24% 46% at 48% 50%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(22% 42% at 66% 52%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(18% 34% at 84% 58%,var(--cloud-color) 0 60%,transparent 62%),radial-gradient(96% 22% at 50% 76%,var(--cloud-color) 0 60%,transparent 64%)}.cloud.grey .cloud-puffs:before{filter:brightness(.86) saturate(.55)}.cloud-shade{position:absolute;inset:0;background:radial-gradient(55% 45% at 50% 92%,#5a647380,#5a647300 70%),radial-gradient(50% 45% at 38% 26%,#ffffffd9,#fff0 70%);mix-blend-mode:soft-light}@keyframes cloud-drift{0%{transform:translate(0)}to{transform:translate(-50%)}}@keyframes twinkle{0%,to{opacity:var(--star-opacity, 1)}50%{opacity:.3}}@keyframes snowflake{0%{transform:translateZ(0)}12.5%{transform:translate3d(calc(var(--drift-amplitude, 15px) * .707),calc((var(--container-height) + var(--drop-start-pos-diff-y)) * .125),0)}25%{transform:translate3d(var(--drift-amplitude, 15px),calc((var(--container-height) + var(--drop-start-pos-diff-y)) * .25),0)}37.5%{transform:translate3d(calc(var(--drift-amplitude, 15px) * .707),calc((var(--container-height) + var(--drop-start-pos-diff-y)) * .375),0)}50%{transform:translate3d(0,calc((var(--container-height) + var(--drop-start-pos-diff-y)) * .5),0)}62.5%{transform:translate3d(calc(var(--drift-amplitude, 15px) * -.707),calc((var(--container-height) + var(--drop-start-pos-diff-y)) * .625),0)}75%{transform:translate3d(calc(var(--drift-amplitude, 15px) * -1),calc((var(--container-height) + var(--drop-start-pos-diff-y)) * .75),0)}87.5%{transform:translate3d(calc(var(--drift-amplitude, 15px) * -.707),calc((var(--container-height) + var(--drop-start-pos-diff-y)) * .875),0)}to{opacity:.2;transform:translate3d(0,calc(var(--container-height) + var(--drop-start-pos-diff-y)),0)}}@keyframes raindrop{0%{opacity:1;transform:translateZ(0)}65%{opacity:1}75%{opacity:0;transform:translate3d(0,calc(var(--landing-pos-y) + var(--drop-start-pos-diff-y)),0)}to{opacity:0;transform:translate3d(0,calc(var(--landing-pos-y) + var(--drop-start-pos-diff-y)),0)}}@keyframes splat{0%{opacity:0;transform:scale(0)}80%{opacity:0;transform:scale(0)}90%{opacity:.5;transform:scale(1)}to{opacity:1;transform:scale(1.5)}}@keyframes spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes lightning-loop{0%,90%{opacity:0}90.1%{opacity:.4}90.2%{opacity:0}90.3%{opacity:0}90.4%{opacity:.8}90.7%{opacity:.1}91%{opacity:0}91.1%{opacity:.3}91.3%{opacity:0}to{opacity:0}}
`;var Hr="data:image/webp;base64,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";var Lr=Zt`
  ${he(Ir)}

  :host {
    --moon-texture: url("${he(Hr)}");
  }
`;var me=10,Es=3,Fe=14,Ss=75,Fs=75,Ts=4,Cs=3,Or=2,zs=[1.45,.7],Pr=90,As=50,Ms=.15,dt=class extends J{constructor(){super(...arguments);this._isDark=!1;this._containerHeight=0;this._particles=[];this._cloudParticles=[]}connectedCallback(){super.connectedCallback(),this._resizeObserver?.disconnect(),this._resizeObserver=new ResizeObserver(r=>{let o=r[0],a=Math.round(o?.contentRect.height||0);this._containerHeight!==a&&(this._containerHeight=a,this._particles=this.computeParticles())}),this._resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect()}willUpdate(r){if(r.has("hass")){let o=r.get("hass"),a=this.hass?.themes?.darkMode;o?.themes?.darkMode!==a&&(this._isDark=a??!1)}(r.has("config")||r.has("weatherEntity")||r.has("currentForecast"))&&(this._particles=this.computeParticles())}updated(r){r.has("hass")&&this.onThemeChanged(),this.toggleAttribute("has-clouds",this.getActiveEffects().includes("cloud"))}render(){let r=this.getActiveEffects();return r.length?d`
      ${r.map(o=>{switch(o){case"sky":return this.renderSky();case"moon":return this.renderMoon();case"sun":return this.renderSun();case"rain":return this.renderRain();case"snow":return this.renderSnow();case"lightning":return this.renderLightning();case"cloud":return this.renderClouds();default:return m}})}
    `:m}computeParticles(){let r=[];return this.getActiveEffects().forEach(a=>{switch(a){case"rain":r.push(...this.computeRainParticles());break;case"snow":r.push(...this.computeSnowParticles());break;case"moon":r.push(...this.computeStarParticles());break;case"sun":r.push(...this.computeSunRayParticles());break;case"cloud":r.push(...this.getStableCloudParticles());break;default:break}}),r}computeSnowParticles(){let r=this.computeIntensity(),o=[],a=Math.round(r/me*Ss),h=Math.max(5,a),f=115/h;for(let g=0;g<h;g++){let E=-15+g*f+R(0,f*.5),k=Math.random(),A=k*5+2,O=4.5/(k+.5)+R(0,.8),N=R(0,5,!0).toFixed(1),U=k*.7+.5,P=k<.3?1.5-k*3:k>.9?.5:0,nt=A*.9,yt=(10+k*25).toFixed(0),Ut=(2+Math.random()*2).toFixed(2);o.push({type:"snow",x:`${E.toFixed(1)}%`,delay:N,duration:O.toFixed(1),size:A.toFixed(0),opacity:U.toFixed(1),blur:P.toFixed(1),shadowSpread:nt.toFixed(1),driftAmplitude:yt,driftFrequency:Ut})}return o}computeRainParticles(){let r=this.computeIntensity(),o=[],a=Math.round(r/me*Fs),h=Math.max(10,a),f=100/h;for(let g=0;g<h;g++){let E=g*f+R(0,f*.8),k=R(.2,.5,!0),A=R(.4,.7,!0),O=R(.85,1,!0),N=this._containerHeight*O;o.push({type:"rain",x:`${E.toFixed(1)}%`,delay:k.toFixed(2),duration:A.toFixed(2),landingPosY:N.toFixed(0)})}return o}computeStarParticles(){let r=[];for(let f=0;f<30;f++){let g=f%6,E=Math.floor(f/6),k=100/6,A=30/5,O=R(g*k+k*.15,(g+1)*k-k*.15),N=R(E*A+A*.15,(E+1)*A-A*.15),U=R(1,3),P=R(.3,1,!0),nt=R(0,5,!0);r.push({type:"star",x:`${O.toFixed(0)}`,y:`${N.toFixed(0)}`,size:`${U}`,opacity:P.toFixed(2),delay:nt.toFixed(1)})}return r}getActiveEffects(){let r=this.weatherEntity?.state,o=this.config.show_condition_effects;if(!o||!r)return[];let a=new Set,h=k=>o===!0?!0:Array.isArray(o)?o.includes(k):!1;(r.includes("rainy")||r==="pouring")&&h("rain")&&a.add("rain"),r.includes("snowy")&&h("snow")&&a.add("snow"),r.includes("lightning")&&h("lightning")&&a.add("lightning");let f=r==="sunny"||r==="clear-night",g=r==="cloudy",E=r==="partlycloudy";return(f||E||g)&&h("sky")&&a.add("sky"),(f||E)&&(this.isNightTime()?h("moon")&&a.add("moon"):h("sun")&&a.add("sun")),(g||E)&&h("cloud")&&a.add("cloud"),Array.from(a)}isNightTime(){return this.weatherEntity?.state==="clear-night"?!0:this.config.forecast?.show_sun_times?Lt(this.hass,new Date)?.isNightTime??!1:!1}renderSky(){let r=this.isNightTime()?"night-sky":"sky",o=this.weatherEntity?.state==="cloudy";return d`<div class="${o?`${r} overcast`:r}"></div>`}renderSun(){let r=this._particles.filter(o=>o.type==="sunray");return d`
      <div class="sun">
        <div class="ray-box">
          ${r.map(o=>d`<div
                class="sun-ray"
                style="${ht({transform:`translate(-50%, 0) rotate(${o.angle}deg)`,height:`${o.height}px`,width:`${o.width}px`})}"
              ></div>`)}
        </div>
      </div>
    `}computeSunRayParticles(){return Array.from({length:30}).map(()=>({type:"sunray",angle:`${R(0,360)}`,height:`${R(100,200)}`,width:`${R(5,15)}`}))}getStableCloudParticles(){let o=`${this.weatherEntity?.state==="cloudy"?"overcast":"partly"}:${this.isNightTime()}`;return(o!==this._cloudSignature||!this._cloudParticles.length)&&(this._cloudParticles=this.computeCloudParticles(),this._cloudSignature=o),this._cloudParticles}computeCloudParticles(){let r=this.weatherEntity?.state==="cloudy",o=this.isNightTime(),a=r?Ts:Cs,h=100/a,f=[];for(let g=0;g<a;g++){let E=g%Or,k=E===0,A=g*h+R(0,h*.5)-h*.25,O=r?k?R(140,200):R(215,285):k?R(110,165):R(180,240),N=O*R(.38,.5,!0),U=r?k?R(-26,-12):R(-16,-2):k?R(-10,4):R(-4,12),P=r?k?R(.36,.5,!0):R(.5,.64,!0):k?R(.68,.8,!0):R(.82,.92,!0);o&&(P*=.7),f.push({type:"cloud",variant:r?"grey":"white",night:o,layer:E,shape:R(1,5),flip:R(0,1)===1,x:A.toFixed(1),y:U.toFixed(0),width:O.toFixed(0),height:N.toFixed(0),opacity:P.toFixed(2)})}return f}computeCloudDrift(){let r=this.currentForecast,o=r&&pe(this.hass,this.weatherEntity,r)||0,a=Math.min(o,Fe)/Fe,h=r?$e(r):void 0,f=h!==void 0?-Math.sin(h*Math.PI/180):0,g=Math.max(Ms,a*Math.abs(f));return{duration:Pr-g*(Pr-As),driftRight:f>=0}}renderCloudFilter(){return d`
      <svg class="cloud-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <filter
            id="wsfc-cloud-rough"
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
            color-interpolation-filters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="5"
              seed="7"
              stitchTiles="stitch"
              result="noise"
            ></feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="42"
              xChannelSelector="R"
              yChannelSelector="G"
              result="disp"
            ></feDisplacementMap>
            <feGaussianBlur in="disp" stdDeviation="0.6"></feGaussianBlur>
          </filter>
        </defs>
      </svg>
    `}renderClouds(){let r=this._particles.filter(f=>f.type==="cloud");if(!r.length)return m;let{duration:o,driftRight:a}=this.computeCloudDrift(),h=f=>{let g=["cloud",`cloud-shape-${f.shape}`,f.variant==="grey"?"grey":"",f.night?"night":""].filter(Boolean).join(" ");return d`<div
        class="${g}"
        style="${ht({left:`${f.x}%`,top:`${f.y}px`,width:`${f.width}px`,height:`${f.height}px`,opacity:f.opacity,transform:f.flip?"scaleX(-1)":"none"})}"
      >
        <div class="cloud-puffs"></div>
        <div class="cloud-shade"></div>
      </div>`};return d`
      ${this.renderCloudFilter()}
      ${Array.from({length:Or},(f,g)=>{let E=r.filter(A=>A.layer===g);if(!E.length)return m;let k=Math.round(o*(zs[g]??1)/5)*5;return d`<div
          class="cloud-track ${a?"drift-right":""}"
          style="${ht({"--cloud-drift-duration":`${k}s`})}"
        >
          <div class="cloud-set">${E.map(h)}</div>
          <div class="cloud-set cloud-set-second">
            ${E.map(h)}
          </div>
        </div>`})}
    `}renderSnow(){return this.style.setProperty("--container-height",`${this._containerHeight}px`),this.style.setProperty("--fall-angle",`${this.computeFallingAngle()}deg`),this._particles.filter(r=>r.type==="snow").map(r=>d`
        <div
          class="snowflake-path"
          style="${ht({"--duration":`${r.duration}s`,"--delay":`${r.delay}s`,"--pos-x":r.x,"--flake-size":`${r.size}px`,"--flake-opacity":r.opacity,"--flake-blur":`${r.blur}px`,"--flake-shadow-spread":`${r.shadowSpread}px`,"--drift-amplitude":`${r.driftAmplitude}px`,"--drift-frequency":r.driftFrequency})}"
        >
          <div class="snowflake"></div>
        </div>
      `)}renderRain(){return this.style.setProperty("--container-height",`${this._containerHeight}px`),this.style.setProperty("--fall-angle",`${this.computeFallingAngle(!0)}deg`),this._particles.filter(r=>r.type==="rain").map(r=>d`
        <div
          class="raindrop-path"
          style="${ht({"--duration":`${r.duration}s`,"--delay":`${r.delay}s`,"--pos-x":r.x,"--landing-pos-y":`${r.landingPosY}px`})}"
        >
          <div class="raindrop"></div>
          <div class="splat"></div>
        </div>
      `)}renderLightning(){return d` <div class="lightning-flash"></div> `}renderMoon(){let r=this.config.show_moon_phase===!1?null:$r(this.hass,new Date);return d`
      ${this._particles.filter(o=>o.type==="star").map(o=>d`
          <div
            class="star"
            style="${ht({left:`${o.x}%`,top:`${o.y}%`,width:`${o.size}px`,height:`${o.size}px`,opacity:o.opacity,animationDelay:`${o.delay}s`})}"
          ></div>
        `)}
      <div class="moon-body">
        ${this.renderMoonGlow(r)}
        <div class="moon">${this.renderMoonPhase(r)}</div>
      </div>
    `}renderMoonGlow(r){let o=r?Je(r.fraction,r.litRight):Je(1,!0);return d`
      <div class="moon-glow">
        <svg
          viewBox="0 0 100 100"
          width="100"
          height="100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d=${o}></path>
        </svg>
      </div>
    `}renderMoonPhase(r){return r?d`
      <svg
        class="moon-phase"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d=${Er(r.fraction,r.litRight)}></path>
      </svg>
    `:m}computeIntensity(){let r=this.currentForecast?.precipitation||0;if(r>0){let o=xe(this.hass,this.weatherEntity,"precipitation"),a=ke(o,"hourly");if(a>0){let h=r/a*me;return Math.min(me,Math.ceil(h))}}return this.weatherEntity?.state==="pouring"?me:Es}computeFallingAngle(r=!1){let o=this.currentForecast;if(o?.wind_bearing===void 0||o?.wind_speed===void 0)return 0;let a=pe(this.hass,this.weatherEntity,o)||0,h=r?15:35,f=Math.min(a,Fe)/Fe,g=o.wind_bearing*Math.PI/180,E=Math.sin(g),A=Math.pow(f,r?.8:.5);return E*A*h}onThemeChanged(){this.classList.toggle("dark",this._isDark),this.classList.toggle("light",!this._isDark)}};dt.styles=Lr,x([S({attribute:!1})],dt.prototype,"hass",2),x([S({attribute:!1})],dt.prototype,"weatherEntity",2),x([S({attribute:!1})],dt.prototype,"currentForecast",2),x([S({attribute:!1})],dt.prototype,"config",2),x([mt()],dt.prototype,"_isDark",2),x([mt()],dt.prototype,"_containerHeight",2),dt=x([Q("wsfc-animation-provider")],dt);var Ws={};gr(Ws,{WeatherForecastCard:()=>V});var Ur=`:host{--wfc-wind-low: var( --weather-forecast-card-wind-low-color, var(--success-color, #43a047) );--wfc-wind-medium: var( --weather-forecast-card-wind-medium-color, var(--warning-color, #ffa600) );--wfc-wind-high: var( --weather-forecast-card-wind-high-color, var(--error-color, #db4437) );--wfc-temp-cold: var(--weather-forecast-card-temp-cold-color, #2196f3);--wfc-temp-freezing: var( --weather-forecast-card-temp-freezing-color, #4fb3ff );--wfc-temp-chilly: var(--weather-forecast-card-temp-chilly-color, #ffeb3b);--wfc-temp-mild: var(--weather-forecast-card-temp-mild-color, #4caf50);--wfc-temp-warm: var(--weather-forecast-card-temp-warm-color, #ff9800);--wfc-temp-hot: var(--weather-forecast-card-temp-hot-color, #f44336);--wfc-chart-temp-low-line-color: var( --weather-forecast-card-chart-temp-low-line-color, var(--wfc-temp-cold) );--wfc-chart-temp-high-line-color: var( --weather-forecast-card-chart-temp-high-line-color, var(--wfc-temp-warm) );--wfc-chart-label-color: var( --weather-forecast-card-chart-label-color, var(--primary-text-color, #000) );--wfc-chart-temp-high-label-color: var( --weather-forecast-card-chart-temp-high-label-color, var(--wfc-chart-label-color) );--wfc-chart-temp-low-label-color: var( --weather-forecast-card-chart-temp-low-label-color, var(--secondary-text-color, #9b9b9b) );--wfc-chart-precipitation-label-color: var( --weather-forecast-card-chart-precipitation-label-color, var(--wfc-chart-label-color) );--wfc-chart-grid-color: var( --weather-forecast-card-chart-grid-color, rgba(var(--rgb-primary-text-color, 0, 0, 0), .15) );--wfc-precipitation-bar-color: var( --weather-forecast-card-precipitation-bar-color, rgba(33, 150, 243, .4) );--wfc-chart-humidity-line-color: var( --weather-forecast-card-chart-humidity-line-color, var(--blue-color, #2196f3) );--wfc-chart-pressure-line-color: var( --weather-forecast-card-chart-pressure-line-color, var(--cyan-color, #00bcd4) );--wfc-chart-uv-bar-color: var( --weather-forecast-card-chart-uv-bar-color, var(--amber-color, #ffc107) );--wfc-uv-low: var(--weather-forecast-card-uv-low-color, #289500);--wfc-uv-moderate: var(--weather-forecast-card-uv-moderate-color, #f7e400);--wfc-uv-high: var(--weather-forecast-card-uv-high-color, #f85900);--wfc-uv-very-high: var(--weather-forecast-card-uv-very-high-color, #d8001d);--wfc-uv-extreme: var(--weather-forecast-card-uv-extreme-color, #6b49c8);--wfc-chart-font-size: var(--weather-forecast-card-chart-font-size, 12px);--wfc-sunrise-color: var( --weather-forecast-card-sunrise-color, var(--orange-color, #ff9800) );--wfc-sunset-color: var( --weather-forecast-card-sunset-color, var(--purple-color, #926bc7) );--wfc-day-indicator-color: var( --weather-forecast-card-day-indicator-color, #056bb8 );--wfc-day-indicator-text-color: var( --weather-forecast-card-day-indicator-text-color, #ffffff );--wfc-component-gap: var(--ha-space-3, 12px);--wfc-min-item-width-simple: var( --weather-forecast-card-min-item-width-simple, 65px );--wfc-min-item-width-chart: var( --weather-forecast-card-min-item-width-chart, 55px );--forecast-item-width: var( --wfc-min-item-width-simple );--forecast-item-gap: 0px;--forecast-precipitation-bar-max-height: calc( var(--ha-font-size-s, 12px) + 2px );--fade-width: 15px;--forecast-conditions-icon-size: var( --weather-forecast-card-forecast-conditions-icon-size, 36px );--current-conditions-icon-size: var( --weather-forecast-card-current-conditions-icon-size, 64px );--indicator-width: 20px;--wfc-effects-text-shadow: var( --weather-forecast-card-effects-text-shadow, 0 1px 2px rgba(0, 0, 0, .5), 0 0 4px rgba(0, 0, 0, .35) );--wfc-effects-text-shadow-secondary: var( --weather-forecast-card-effects-text-shadow-secondary, 0 1px 2px rgba(0, 0, 0, .55) )}@supports (color: color-mix(in srgb,red,blue)){:host{--wfc-chart-grid-color: var( --weather-forecast-card-chart-grid-color, color-mix(in srgb, var(--primary-text-color, #000) 15%, transparent) );--wfc-precipitation-bar-color: var( --weather-forecast-card-precipitation-bar-color, color-mix(in srgb, var(--blue-color, #2196f3) 40%, transparent) )}}ha-card{position:relative;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;width:100%;height:100%;min-width:0;padding:var(--card-padding, 16px)}.wsfc-container{position:relative;box-sizing:border-box;z-index:1;border-radius:var(--ha-card-border-radius, var(--ha-border-radius-lg));max-width:100%;width:100%;display:flex;flex-direction:column;gap:var(--wfc-component-gap);container-type:inline-size;container-name:wsfc-container}.wsfc-current-weather-container{pointer-events:auto}.wsfc-current-weather{display:flex;flex-wrap:nowrap;flex-direction:column;gap:var(--wfc-component-gap);user-select:none;-webkit-user-select:none;cursor:pointer;min-width:0;width:100%}.wsfc-current-conditions{display:flex;flex-direction:row;align-items:center;min-width:0;width:100%}.wsfc-name,.wsfc-name-state,.wsfc-current-state{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}.wsfc-name-state{flex:1;display:flex;flex-direction:column}.wsfc-weather-condition-icon-slot.wsfc-current-icon{width:var(--current-conditions-icon-size);height:var(--current-conditions-icon-size);margin-right:16px}.wsfc-weather-condition-icon-slot.wsfc-current-icon svg{width:100%;height:100%}.wsfc-current-primary-secondary{display:flex;flex-direction:column;align-items:flex-end}.wsfc-current-secondary-info{display:flex;align-items:center}.wsfc-current-secondary-icon{width:var(--ha-font-size-xl, 20px);height:var(--ha-font-size-xl, 20px);--mdc-icon-size: var(--ha-font-size-xl, 20px)}.wsfc-current-secondary-value{padding-left:4px}.wsfc-current-secondary-icon svg{width:100%!important;height:100%!important}.wsfc-current-state,.wsfc-current-temperature{font-size:var(--ha-font-size-3xl);line-height:var(--ha-line-height-condensed);white-space:nowrap}wsfc-animation-provider[has-clouds]~.wsfc-container .wsfc-current-state,wsfc-animation-provider[has-clouds]~.wsfc-container .wsfc-current-temperature{text-shadow:var(--wfc-effects-text-shadow)}wsfc-animation-provider[has-clouds]~.wsfc-container .wsfc-name,wsfc-animation-provider[has-clouds]~.wsfc-container .wsfc-current-secondary-value{text-shadow:var(--wfc-effects-text-shadow-secondary)}wsfc-animation-provider[has-clouds]~.wsfc-container .wsfc-current-secondary-icon{filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.5))}.wsfc-current-attributes{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:0;width:100%}.wsfc-current-attribute{display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:var(--ha-space-1, 4px);font-size:var(--ha-font-size-m, 14px);line-height:var(--ha-line-height-condensed);color:var(--primary-text-color, #212121);white-space:nowrap}.wsfc-current-attribute-icon{color:var(--state-icon-color, #616161);padding-left:var(--ha-space-2, 8px)}.wsfc-current-attribute-value,.wsfc-current-attribute-name{overflow:hidden;white-space:nowrap}.wsfc-current-attribute-name{text-overflow:ellipsis;padding-left:var(--ha-space-4, 16px);flex:1}.wsfc-forecast-container{pointer-events:auto}.wsfc-mask-container.is-scrollable{--mask: linear-gradient( to right, rgba(0, 0, 0, 0) 0, rgba(0, 0, 0, 1) var(--fade-width), rgba(0, 0, 0, 1) calc(100% - var(--fade-width)), rgba(0, 0, 0, 0) 100% );-webkit-mask:var(--mask);mask:var(--mask)}.wsfc-mask-container{width:100%}.wsfc-scroll-container{width:100%;min-width:0;max-width:100%;scroll-snap-type:x mandatory;scroll-behavior:smooth;overflow-x:auto;overflow-y:clip;scrollbar-width:none;-ms-overflow-style:none;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:pan-x pan-y;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}.wsfc-scroll-container.is-dragging{cursor:grabbing!important}.wsfc-scroll-container.no-snap{scroll-snap-type:none!important;scroll-behavior:auto!important}.wsfc-scroll-container::-webkit-scrollbar{display:none}.wsfc-forecast{position:relative;display:flex;flex-direction:row;justify-content:flex-start;column-gap:var(--forecast-item-gap)}.wsfc-forecast-slot{position:relative;display:flex;flex-direction:column;align-items:center;min-width:var(--forecast-item-width);max-width:var(--forecast-item-width);gap:var(--ha-space-1, 4px);scroll-snap-align:start}.wsfc-label{font-size:var(--ha-font-size-m, 14px);color:var(--secondary-text-color, #9b9b9b)}.wsfc-secondary{font-size:var(--ha-font-size-m, 14px);line-height:var(--ha-line-height-condensed);color:var(--secondary-text-color, #9b9b9b)}.wsfc-day-indicator-container{display:flex;justify-content:center;align-items:start;position:sticky;left:0;z-index:4;pointer-events:none;min-width:var(--forecast-item-width);max-width:var(--forecast-item-width);margin-right:calc((var(--forecast-item-width) + var(--forecast-item-gap)) * -1)}.wsfc-day-indicator{background-color:var(--wfc-day-indicator-color);color:var(--wfc-day-indicator-text-color);min-width:var(--indicator-width);height:20px;line-height:20px;padding:0 8px;border-radius:12px;display:block;text-align:center}.wsfc-forecast-slot-time.wsfc-sunrise{color:var(--wfc-sunrise-color)}.wsfc-forecast-slot-time.wsfc-sunset{color:var(--wfc-sunset-color)}.wsfc-forecast-slot-time{color:var(--secondary-text-color, #9b9b9b);height:calc(var(--ha-font-size-m, 14px) + 6px);line-height:calc(var(--ha-font-size-m, 14px) + 6px);display:flex;align-items:center;justify-content:center;text-align:center}.wsfc-forecast-slot-time.wsfc-two-rows{flex-direction:column;height:auto;gap:2px}.wsfc-forecast-slot-time-primary{color:var(--primary-text-color, #212121);font-size:var(--ha-font-size-m, 14px);height:calc(var(--ha-font-size-m, 14px) + 6px);line-height:calc(var(--ha-font-size-m, 14px) + 6px)}.wsfc-forecast-slot-time-secondary{color:var(--secondary-text-color, #9b9b9b);font-size:var(--ha-font-size-s, 12px);line-height:var(--ha-line-height-condensed, 1.2)}.wsfc-forecast-slot-time.wsfc-sunrise .wsfc-forecast-slot-time-primary,.wsfc-forecast-slot-time.wsfc-sunset .wsfc-forecast-slot-time-primary{color:inherit}.wsfc-forecast-slot-time-primary ha-icon{--mdc-icon-size: 18px}.wsfc-forecast-slot-temperature{display:flex;align-items:center;justify-content:center;white-space:nowrap;flex-wrap:nowrap;min-height:20px}.wsfc-forecast-temperature-low,.wsfc-forecast-temperature-high{font-size:var(--ha-font-size-l, 16px);line-height:var(--ha-line-height-condensed, 1.2);color:var(--primary-text-color, #212121)}.wsfc-forecast-temperature-low{color:var(--secondary-text-color, #9b9b9b)}.wsfc-forecast-temperature-low.wsfc-small,.wsfc-forecast-temperature-high.wsfc-small{font-size:var(--ha-font-size-m, 14px);line-height:var(--ha-line-height-condensed, 1.2)}.wsfc-forecast-temperature-low.wsfc-small{font-size:var(--ha-font-size-m, 14px)}.wsfc-forecast-temperature-separator{color:var(--secondary-text-color, #9b9b9b);margin:0 1px}.wsfc-weather-condition-icon-slot{width:var(--forecast-conditions-icon-size);height:var(--forecast-conditions-icon-size);padding:2px 0;pointer-events:none;cursor:grab}.wsfc-weather-condition-icon-slot .rain{fill:var(--weather-icon-rain-color, #30b3ff)}.wsfc-weather-condition-icon-slot .sun{fill:var(--weather-icon-sun-color, #fdd93c)}.wsfc-weather-condition-icon-slot .moon{fill:var(--weather-icon-moon-color, #fcf497)}.wsfc-weather-condition-icon-slot .cloud-back{fill:var(--weather-icon-cloud-back-color, #d4d4d4)}.wsfc-weather-condition-icon-slot .cloud-front{fill:var(--weather-icon-cloud-front-color, #f9f9f9)}.wsfc-weather-condition-icon-slot .snow{fill:var(--weather-icon-snow-color, #f9f9f9);stroke:var(--weather-icon-snow-stroke-color, #d4d4d4);stroke-width:1;paint-order:stroke}.wsfc-forecast-slot-info{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-1, 4px);min-width:40px}.wsfc-forecast-precip-amount-container{position:relative;pointer-events:none;display:flex;align-items:flex-end;justify-content:center;height:15px}.wsfc-forecast-precip-amount-container.wsfc-not-available{visibility:hidden}.wsfc-forecast-precip-amount-bar{position:absolute;pointer-events:none;width:30px;height:var(--forecast-precipitation-bar-height-pct);background:var(--wfc-precipitation-bar-color);border-radius:4px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;z-index:1}.wsfc-forecast-precip-amount{position:relative;pointer-events:none;z-index:2;font-size:var(--ha-font-size-s, 12px);line-height:var(--forecast-precipitation-bar-max-height);font-weight:500;color:var(--blue-color, #2196f3)}.wsfc-forecast-precip-probability{font-size:var(--ha-font-size-s, 12px)}.wsfc-forecast-chart{height:130px;width:var(--wfc-forecast-chart-width, auto)}.wsfc-forecast-chart-footer,.wsfc-forecast-chart-header{display:flex;flex-direction:row;justify-content:flex-start;column-gap:var(--forecast-item-gap);width:100%!important;min-width:var(--wfc-forecast-chart-width, auto)}.wsfc-forecast-chart-settings{position:relative;width:100%;display:flex;justify-content:space-between;align-items:center;z-index:5}.wsfc-forecast-chart-settings.has-selector{margin-bottom:var(--wfc-component-gap)}.wsfc-forecast-chart-settings span{font-size:var(--ha-font-size-xl, 16px);line-height:var(--ha-line-height-condensed, 1.2);color:var(--primary-text-color, #212121);user-select:none;-webkit-user-select:none;padding-left:var(--ha-space-2, 8px)}.wsfc-forecast-chart-attribute-selector{position:relative;display:flex;align-items:center}wsfc-wind-indicator,wsfc-current-weather,wsfc-current-weather-attributes,wsfc-forecast-header-items,wsfc-weather-condition-icon-provider{display:contents}@supports not (container-type: inline-size){@media(max-width:375px){.wsfc-current-state,.wsfc-current-temperature{font-size:var(--ha-font-size-xl, 20px)}}}@container wsfc-container (max-width: 375px){.wsfc-current-state,.wsfc-current-temperature{font-size:var(--ha-font-size-xl, 20px)}}
`;var Yr=Zt`
  ${he(Ur)}
`;var zt=class extends J{createRenderRoot(){return this}render(){if(!this.forecast)return m;let y=this.forecast.precipitation||0,r=this.computePrecipitationBarHeight(y),o=zr(this.forecast);return d`
      <div class="wsfc-forecast-slot-temperature">
        <span class="wsfc-forecast-temperature-high wsfc-small">
          ${Math.round(this.forecast.temperature)}°</span
        >${this.forecast.templow!==void 0?d`<span
              class="wsfc-forecast-temperature-low wsfc-secondary wsfc-small"
              >/${Math.round(this.forecast.templow)}°</span
            >`:m}
      </div>
      <div
        class=${Se({"wsfc-forecast-precip-amount-container":!0,"wsfc-not-available":!o})}
      >
        <div
          class="wsfc-forecast-precip-amount-bar"
          style="--forecast-precipitation-bar-height-pct: ${r}%;"
        ></div>
        <span class="wsfc-forecast-precip-amount">
          ${y.toFixed(1)}
        </span>
      </div>
    `}computePrecipitationBarHeight(y){if(y<.1)return 0;if(y<.2)return 10;let r=this.maxPrecipitation||10,o=y/r*100;return Math.round(Math.min(o,100))}};x([S({attribute:!1})],zt.prototype,"hass",2),x([S({attribute:!1})],zt.prototype,"forecast",2),x([S({attribute:!1})],zt.prototype,"config",2),x([S({attribute:!1})],zt.prototype,"maxPrecipitation",2),zt=x([Q("wsfc-forecast-details")],zt);var pt=class extends J{constructor(){super(...arguments);this.size=35;this.radius=20;this.type="bearing"}render(){if(!this.hass||!this.forecast||!this.weatherEntity)return m;let r=this.forecast.wind_speed||0,o=$e(this.forecast),a=this.radius,h=4,f=10,g=a+f,E=a+f,k=2*(a+f),A=Math.round(r),O=this.computeLineColor(),N=o;N!==void 0&&this.type==="direction"&&(N=(N+180)%360);let U=Number.isFinite(N),P=E-a,nt=a*.55,yt=P-nt,Ut=a*.45;return d`
      <svg
        width="${this.size}"
        height="${this.size}"
        viewBox="0 0 ${k} ${k}"
        role="img"
        aria-label="${U?`Wind speed: ${A}, bearing: ${N} degrees`:`Wind speed: ${A}`}"
      >
        <circle
          cx="${g}"
          cy="${E}"
          r="${a}"
          stroke="${O}"
          stroke-width="${h}"
          fill="none"
        />
        ${U?j` <g transform="rotate(${N} ${g} ${E})">
              <polygon
                points="${g-Ut},${P} ${g+Ut},${P} ${g},${yt}"
                fill="${O}"
              />
            </g>`:m}
        <text x="${g}" y="${E}" dy="0.1em">${A}</text>
      </svg>
    `}computeLineColor(){let r=pe(this.hass,this.weatherEntity,this.forecast);return!r||r<=3?"var(--wfc-wind-low)":r<=8?"var(--wfc-wind-medium)":"var(--wfc-wind-high)"}};pt.styles=Zt`:host{display:inline-block}text{font-size:calc(var(--ha-font-size-l,16px) * 1.4);fill:var(--primary-text-color);font-weight:600;text-anchor:middle;dominant-baseline:middle}`,x([S({attribute:!1})],pt.prototype,"hass",2),x([S({attribute:!1})],pt.prototype,"weatherEntity",2),x([S({attribute:!1})],pt.prototype,"forecast",2),x([S({attribute:!1})],pt.prototype,"size",2),x([S({attribute:!1})],pt.prototype,"radius",2),x([S({attribute:!1})],pt.prototype,"type",2),pt=x([Q("wsfc-wind-indicator")],pt);var At=class extends J{createRenderRoot(){return this}render(){return this.forecast?d`
      <div class="wsfc-forecast-slot-info">
        ${this.getExtraInfo()??m}
      </div>
    `:m}getExtraInfo(){let y=this.config?.forecast?.extra_attribute;if(!y)return null;if(y==="precipitation_probability"){let r=Math.round(this.forecast.precipitation_probability||0);return r>0?d`
            <span class="wsfc-forecast-precip-probability wsfc-secondary">
              ${r<10?"<10%":`${r}%`}
            </span>
          `:null}else if(y==="uv_index"){let r=this.forecast.uv_index;if(r==null)return null;let o=Math.round(r),a=Nr(r);return d`
        <span
          class="wsfc-forecast-extra-uv-index wsfc-secondary"
          style=${ht({color:`var(${a})`})}
          >${String(o)}</span
        >
      `}else{if(y==="wind_bearing"||y==="wind_direction")return d`<wsfc-wind-indicator
        .hass=${this.hass}
        .weatherEntity=${this.weatherEntity}
        .forecast=${this.forecast}
        .type="${y==="wind_direction"?"direction":"bearing"}"
      ></wsfc-wind-indicator>`;xt.warn(`Unsupported forecast.extra_attribute: ${y}`)}return null}};x([S({attribute:!1})],At.prototype,"hass",2),x([S({attribute:!1})],At.prototype,"weatherEntity",2),x([S({attribute:!1})],At.prototype,"forecast",2),x([S({attribute:!1})],At.prototype,"config",2),At=x([Q("wsfc-forecast-info")],At);var wt=class extends J{constructor(){super(...arguments);this.forecast=[];this.isTwiceDailyEntity=!1;this.isScrollable=!1;this._selectedForecastIndex=null;this._scrollController=new Rr(this,{selector:".wsfc-scroll-container",childSelector:".wsfc-forecast-slot"});this._onPointerDown=r=>{let a=r.target?.closest(".wsfc-forecast-slot");this._selectedForecastIndex=a?.dataset.index?Number(a.dataset.index):null};this._onForecastAction=r=>{if(this._scrollController.isScrolling()||this._selectedForecastIndex===null)return;r.preventDefault(),r.stopPropagation();let o=this.forecast[this._selectedForecastIndex];if(!o)return;let a={selectedForecast:o,action:r.detail.action};_r(this,"action",a)}}createRenderRoot(){return this}render(){if(!this.forecast?.length)return m;let r=[],o=ke(xe(this.hass,this.weatherEntity,"precipitation"),this.forecastType),a;return this.forecast.forEach((h,f)=>{if(h.datetime){if(this.forecastType==="hourly"){let g=kr(this.hass,h.datetime);a!==g&&(a=g,r.push(d`<div class="wsfc-day-indicator-container">
              <div class="wsfc-day-indicator wsfc-label">${g}</div>
            </div>`))}r.push(d`
        <div class="wsfc-forecast-slot" data-index=${f}>
          <wsfc-forecast-header-items
            .hass=${this.hass}
            .forecast=${h}
            .forecastType=${this.forecastType}
            .isTwiceDailyEntity=${this.isTwiceDailyEntity}
            .config=${this.config}
          ></wsfc-forecast-header-items>
          <wsfc-forecast-details
            .hass=${this.hass}
            .forecast=${h}
            .maxPrecipitation=${o}
            .config=${this.config}
          ></wsfc-forecast-details>
          <wsfc-forecast-info
            .hass=${this.hass}
            .weatherEntity=${this.weatherEntity}
            .forecast=${h}
            .config=${this.config}
          ></wsfc-forecast-info>
        </div>
      `)}}),d`
      <div
        class="${Se({"wsfc-mask-container":!0,"is-scrollable":this.isScrollable})}"
      >
        <div
          class="wsfc-forecast wsfc-scroll-container"
          .actionHandler=${Ct({hasHold:this.config.forecast_action?.hold_action!==void 0,hasDoubleClick:this.config.forecast_action?.double_tap_action!==void 0,stopPropagation:!0})}
          @action=${this._onForecastAction}
          @pointerdown=${this._onPointerDown}
        >
          ${r}
        </div>
      </div>
    `}};x([S({attribute:!1})],wt.prototype,"hass",2),x([S({attribute:!1})],wt.prototype,"weatherEntity",2),x([S({attribute:!1})],wt.prototype,"forecast",2),x([S({attribute:!1})],wt.prototype,"forecastType",2),x([S({attribute:!1})],wt.prototype,"isTwiceDailyEntity",2),x([S({attribute:!1})],wt.prototype,"config",2),x([S({attribute:!1})],wt.prototype,"isScrollable",2),wt=x([Q("wsfc-forecast-simple")],wt);var Mt=class extends J{constructor(){super(...arguments);this.isNightTime=!1;this.state="exceptional";this.getCustomWeatherIconPath=()=>{let r=Wr.has(this.state)?this.state:"exceptional";return this.isNightTime&&(this.state==="partlycloudy"?r="partlycloudy-night":this.state==="sunny"&&(r="clear-night")),{path:`${this.config.icons_path?.trim().replace(/\/$/,"")}/${r}.svg`,state:r}}}createRenderRoot(){return this}render(){if(!this.state||!this.config)return m;let r=this.getClasses(),o=this.getWeatherStateIcon();return d`
      <div class="${r}" data-condition="${this.state}">${o}</div>
    `}getClasses(){return this.classes?`wsfc-weather-condition-icon-slot ${this.classes}`:"wsfc-weather-condition-icon-slot"}getWeatherStateIcon(){if(this.config?.icons_path?.trim()){let{path:o,state:a}=this.getCustomWeatherIconPath();return d` <img src="${o}" alt="${a}" /> `}let r=getComputedStyle(this).getPropertyValue(`--weather-icon-${this.state}`);return r?d`
        <div
          style="background-size: cover;${ht({"background-image":r})}"
        ></div>
      `:Wr.has(this.state)?d`${Os(this.state,this.isNightTime)}`:m}};x([S({attribute:!1})],Mt.prototype,"config",2),x([S({attribute:!1})],Mt.prototype,"classes",2),x([S({attribute:!1})],Mt.prototype,"isNightTime",2),x([S({attribute:!1})],Mt.prototype,"state",2),Mt=x([Q("wsfc-weather-condition-icon-provider")],Mt);var Wr=new Set(["clear-night","cloudy","exceptional","fog","lightning","lightning-rainy","partlycloudy","pouring","rainy","hail","snowy","snowy-rainy","sunny","windy","windy-variant"]),Rs=new Set(["partlycloudy","cloudy","fog","windy","windy-variant","hail","rainy","snowy","snowy-rainy","pouring","lightning","lightning-rainy"]),Ns=new Set(["hail","rainy","pouring"]),Is=new Set(["windy","windy-variant"]),Hs=new Set(["snowy","snowy-rainy"]),Ls=new Set(["lightning","lightning-rainy"]),Os=(b,y)=>j`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 17 17"
  >
  ${b==="sunny"&&y?j`
          <path
            class="moon"
            d="m 13.502891,11.382935 c -1.011285,1.859223 -2.976664,3.121381 -5.2405751,3.121381 -3.289929,0 -5.953329,-2.663833 -5.953329,-5.9537625 0,-2.263911 1.261724,-4.228856 3.120948,-5.240575 -0.452782,0.842738 -0.712753,1.806363 -0.712753,2.832381 0,3.289928 2.663833,5.9533275 5.9533291,5.9533275 1.026017,0 1.989641,-0.259969 2.83238,-0.712752"
          />
        `:b==="sunny"?j`
          <path
            class="sun"
            d="m 14.39303,8.4033507 c 0,3.3114723 -2.684145,5.9956173 -5.9956169,5.9956173 -3.3114716,0 -5.9956168,-2.684145 -5.9956168,-5.9956173 0,-3.311471 2.6841452,-5.995617 5.9956168,-5.995617 3.3114719,0 5.9956169,2.684146 5.9956169,5.995617"
          />
        `:""}
  ${b==="clear-night"?j`
          <path
            class="moon"
            d="m 13.502891,11.382935 c -1.011285,1.859223 -2.976664,3.121381 -5.2405751,3.121381 -3.289929,0 -5.953329,-2.663833 -5.953329,-5.9537625 0,-2.263911 1.261724,-4.228856 3.120948,-5.240575 -0.452782,0.842738 -0.712753,1.806363 -0.712753,2.832381 0,3.289928 2.663833,5.9533275 5.9533291,5.9533275 1.026017,0 1.989641,-0.259969 2.83238,-0.712752"
          />
        `:""}
  ${b==="partlycloudy"&&y?j`
          <path
            class="moon"
            d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484"
          />
        `:b==="partlycloudy"?j`
          <path
            class="sun"
            d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484"
          />
        `:""}
  ${Rs.has(b)?j`
          <path
            class="cloud-back"
            d="m3.8863 5.035c-0.54892 0.16898-1.04 0.46637-1.4372 0.8636-0.63077 0.63041-1.0206 1.4933-1.0206 2.455 0 1.9251 1.5589 3.4682 3.4837 3.4682h6.9688c1.9251 0 3.484-1.5981 3.484-3.5232 0-1.9251-1.5589-3.5232-3.484-3.5232h-1.0834c-0.25294-1.6916-1.6986-2.9083-3.4463-2.9083-1.7995 0-3.2805 1.4153-3.465 3.1679"
          />
          <path
            class="cloud-front"
            d="m4.1996 7.6995c-0.33902 0.10407-0.64276 0.28787-0.88794 0.5334-0.39017 0.38982-0.63147 0.92322-0.63147 1.5176 0 1.1896 0.96414 2.1431 2.1537 2.1431h4.3071c1.1896 0 2.153-0.98742 2.153-2.1777 0-1.1896-0.96344-2.1777-2.153-2.1777h-0.66992c-0.15593-1.0449-1.0499-1.7974-2.1297-1.7974-1.112 0-2.0274 0.87524-2.1417 1.9586"
          />
        `:""}
  ${Ns.has(b)?j`
          <path
            class="rain"
            d="m5.2852 14.734c-0.22401 0.24765-0.57115 0.2988-0.77505 0.11395-0.20391-0.1845-0.18732-0.53481 0.036689-0.78281 0.14817-0.16298 0.59126-0.32914 0.87559-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.065617 0.2921-0.18732 0.74965-0.33514 0.91299"
          />
          <path
            class="rain"
            d="m11.257 14.163c-0.22437 0.24765-0.57115 0.2988-0.77505 0.11395-0.2039-0.1845-0.18768-0.53481 0.03669-0.78281 0.14817-0.16298 0.59126-0.32914 0.8756-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.06562 0.2921-0.18732 0.74965-0.33514 0.91299"
          />
          <path
            class="rain"
            d="m8.432 15.878c-0.15452 0.17039-0.3937 0.20567-0.53446 0.07867-0.14041-0.12735-0.12876-0.36865 0.025753-0.53975 0.10195-0.11218 0.40711-0.22684 0.60325-0.29175 0.085725-0.02858 0.15628 0.03563 0.13652 0.12382-0.045508 0.20108-0.12912 0.51647-0.23107 0.629"
          />
          <path
            class="rain"
            d="m7.9991 14.118c-0.19226 0.21237-0.49001 0.25612-0.66499 0.09737-0.17462-0.15804-0.16051-0.45861 0.03175-0.67098 0.12665-0.14005 0.50729-0.28293 0.75071-0.36336 0.10689-0.03563 0.19473 0.0441 0.17004 0.15346-0.056092 0.25082-0.16051 0.64347-0.28751 0.78352"
          />
        `:""}
  ${b==="pouring"?j`
          <path
            class="rain"
            d="m10.648 16.448c-0.19226 0.21449-0.49001 0.25894-0.66499 0.09878-0.17498-0.16016-0.16087-0.4639 0.03175-0.67874 0.12665-0.14146 0.50694-0.2854 0.75071-0.36724 0.10689-0.03563 0.19473 0.0448 0.17004 0.15558-0.05645 0.25365-0.16051 0.65017-0.28751 0.79163"
          />
          <path
            class="rain"
            d="m5.9383 16.658c-0.22437 0.25012-0.5715 0.30162-0.77505 0.11501-0.20391-0.18627-0.18768-0.54046 0.036689-0.79093 0.14817-0.1651 0.59126-0.33267 0.87559-0.42827 0.12418-0.04127 0.22648 0.05221 0.19791 0.18168-0.065617 0.29528-0.18732 0.75741-0.33514 0.92251"
          />
        `:""}
  ${Is.has(b)?j`
          <path
            class="cloud-back"
            d="m 13.59616,15.30968 c 0,0 -0.09137,-0.0071 -0.250472,-0.0187 -0.158045,-0.01235 -0.381353,-0.02893 -0.64382,-0.05715 -0.262466,-0.02716 -0.564444,-0.06385 -0.877358,-0.124531 -0.156986,-0.03034 -0.315383,-0.06844 -0.473781,-0.111478 -0.157691,-0.04551 -0.313266,-0.09842 -0.463902,-0.161219 l -0.267406,-0.0949 c -0.09984,-0.02646 -0.205669,-0.04904 -0.305153,-0.06738 -0.193322,-0.02716 -0.3838218,-0.03316 -0.5640912,-0.02011 -0.3626556,0.02611 -0.6847417,0.119239 -0.94615,0.226483 -0.2617611,0.108656 -0.4642556,0.230364 -0.600075,0.324203 -0.1358195,0.09419 -0.2049639,0.160514 -0.2049639,0.160514 0,0 0.089958,-0.01623 0.24765,-0.04445 0.1559278,-0.02575 0.3764139,-0.06174 0.6367639,-0.08714 0.2596444,-0.02646 0.5591527,-0.0441 0.8678333,-0.02328 0.076905,0.0035 0.1538111,0.01658 0.2321278,0.02293 0.077611,0.01058 0.1534581,0.02893 0.2314221,0.04022 0.07267,0.01834 0.1397,0.03986 0.213078,0.05644 l 0.238125,0.08925 c 0.09207,0.03281 0.183444,0.07055 0.275872,0.09878 0.09243,0.0261 0.185208,0.05327 0.277636,0.07161 0.184856,0.0388 0.367947,0.06174 0.543983,0.0702 0.353131,0.01905 0.678745,-0.01341 0.951442,-0.06456 0.27305,-0.05292 0.494595,-0.123119 0.646642,-0.181681 0.152047,-0.05785 0.234597,-0.104069 0.234597,-0.104069"
          />
          <path
            class="cloud-back"
            d="m 4.7519154,13.905801 c 0,0 0.091369,-0.0032 0.2511778,-0.0092 0.1580444,-0.0064 0.3820583,-0.01446 0.6455833,-0.03281 0.2631722,-0.01729 0.5662083,-0.04269 0.8812389,-0.09137 0.1576916,-0.02434 0.3175,-0.05609 0.4776611,-0.09384 0.1591027,-0.03951 0.3167944,-0.08643 0.4699,-0.14358 l 0.2702277,-0.08467 c 0.1008945,-0.02222 0.2074334,-0.04127 0.3072695,-0.05574 0.1943805,-0.01976 0.3848805,-0.0187 0.5651499,0.0014 0.3608917,0.03951 0.67945,0.144639 0.936625,0.261761 0.2575278,0.118534 0.4554364,0.247297 0.5873754,0.346781 0.132291,0.09913 0.198966,0.168275 0.198966,0.168275 0,0 -0.08925,-0.01976 -0.245886,-0.05397 C 9.9423347,14.087088 9.7232597,14.042988 9.4639681,14.00736 9.2057347,13.97173 8.9072848,13.94245 8.5978986,13.95162 c -0.077258,7.06e-4 -0.1541638,0.01058 -0.2328333,0.01411 -0.077964,0.0078 -0.1545166,0.02328 -0.2331861,0.03175 -0.073025,0.01588 -0.1404055,0.03422 -0.2141361,0.04798 l -0.2420055,0.08008 c -0.093486,0.02963 -0.1859139,0.06421 -0.2794,0.0889 C 7.3028516,14.23666 7.2093653,14.2603 7.116232,14.27512 6.9303181,14.30722 6.7465209,14.3231 6.5697792,14.32486 6.2166487,14.33046 5.8924459,14.28605 5.6218654,14.224318 5.3505793,14.161565 5.1318571,14.082895 4.9822793,14.01869 4.8327015,13.95519 4.7519154,13.905801 4.7519154,13.905801"
          />
        `:""}
  ${Hs.has(b)?j`
          <path
            class="snow"
            d="m 8.4319893,15.348341 c 0,0.257881 -0.209197,0.467079 -0.467078,0.467079 -0.258586,0 -0.46743,-0.209198 -0.46743,-0.467079 0,-0.258233 0.208844,-0.467431 0.46743,-0.467431 0.257881,0 0.467078,0.209198 0.467078,0.467431"
          />
          <path
            class="snow"
            d="m 11.263878,14.358553 c 0,0.364067 -0.295275,0.659694 -0.659695,0.659694 -0.364419,0 -0.6596937,-0.295627 -0.6596937,-0.659694 0,-0.364419 0.2952747,-0.659694 0.6596937,-0.659694 0.36442,0 0.659695,0.295275 0.659695,0.659694"
          />
          <path
            class="snow"
            d="m 5.3252173,13.69847 c 0,0.364419 -0.295275,0.660047 -0.659695,0.660047 -0.364067,0 -0.659694,-0.295628 -0.659694,-0.660047 0,-0.364067 0.295627,-0.659694 0.659694,-0.659694 0.36442,0 0.659695,0.295627 0.659695,0.659694"
          />
        `:""}
  ${Ls.has(b)?j`
          <path
            class="sun"
            d="m 9.9252695,10.935875 -1.6483986,2.341014 1.1170184,0.05929 -1.2169864,2.02141 3.0450261,-2.616159 H 9.8864918 L 10.97937,11.294651 10.700323,10.79794 h -0.508706 l -0.2663475,0.137936"
          />
        `:""}
  </svg>`;var Dt=class extends J{constructor(){super(...arguments);this.attributeConfigs=[];this.localize=r=>this.hass.formatEntityAttributeName(this.weatherEntity,r)||this.hass.localize(Ps(r))||Ve(r).replace(/_/g," ")}createRenderRoot(){return this}render(){if(!this.hass||!this.weatherEntity||this.attributeConfigs.length===0)return m;let r=this.attributeConfigs.map(o=>this._renderAttribute(o)).filter(o=>o!==m);return r.length===0?m:d`
      <div class="wsfc-current-attributes">${r}</div>
    `}_renderAttribute(r){if(!r||!r.name&&!r.entity)return m;let{name:o,entity:a,label:h,icon:f}=r,g;if(a?g=Ee(this.hass,this.weatherEntity,this.config,o,a):o&&(g=ee(this.hass,this.weatherEntity,this.config,o)),!g)return m;let E=a?this.hass.states[a]||this.weatherEntity:this.weatherEntity,k=a?this.hass.states[a]:void 0,A=k&&!o?d`
            <ha-state-icon
              class="wsfc-current-attribute-icon"
              .hass=${this.hass}
              .stateObj=${k}
              .icon=${f}
            ></ha-state-icon>
          `:d`
            <ha-attribute-icon
              class="wsfc-current-attribute-icon"
              .hass=${this.hass}
              .stateObj=${E}
              .attribute=${o}
              .icon=${Dr(o,f,k)}
            ></ha-attribute-icon>
          `;return d`
      <div class="wsfc-current-attribute">
        ${A}
        <span class="wsfc-current-attribute-name">
          ${this.resolveLabel(o,h,k)}
        </span>
        <span class="wsfc-current-attribute-value">${g}</span>
      </div>
    `}resolveLabel(r,o,a){return o||(r&&Ot.includes(r)?this.localize(r):a?.attributes?.friendly_name??(r?Ve(r).replace(/_/g," "):""))}};x([S({attribute:!1})],Dt.prototype,"hass",2),x([S({attribute:!1})],Dt.prototype,"weatherEntity",2),x([S({attribute:!1})],Dt.prototype,"attributeConfigs",2),x([S({attribute:!1})],Dt.prototype,"config",2),Dt=x([Q("wsfc-current-weather-attributes")],Dt);var Ps=vr(b=>b==="pressure"?"ui.card.weather.attributes.air_pressure":`ui.card.weather.attributes.${b}`);var Qe={...Pt,precipitation:"mdi:weather-rainy"},Z=class extends J{constructor(){super(...arguments);this.onAction=r=>{let o=this.config.current?.temperature_entity,a=o?{...this.config,entity:o}:this.config;de(this,this.hass,a,r.detail.action)}}createRenderRoot(){return this}render(){if(!this.hass||!this.weatherEntity)return m;let{state:r}=this.weatherEntity,o=this.getTemperature(),a=this.getSecondaryWeatherAttribute(),h=this.isNightTime(),f=this.getConfiguredAttributes(),g=this.config.name||this.weatherEntity.attributes.friendly_name;return d`
      <div class="wsfc-current-weather">
        <div class="wsfc-current-conditions">
          <wsfc-weather-condition-icon-provider
            .config=${this.config}
            .state=${r}
            .isNightTime=${h}
            .classes=${"wsfc-current-icon"}
          ></wsfc-weather-condition-icon-provider>
          <div class="wsfc-name-state">
            <span class="wsfc-current-state">
              ${this.hass.formatEntityState(this.weatherEntity)}
            </span>
            ${g?d`<span class="wsfc-name wsfc-secondary">${g}</span>`:m}
          </div>
          <div class="wsfc-current-primary-secondary">
            ${o!==null?d`
                  <div
                    class="wsfc-current-temperature"
                    .actionHandler=${Ct({stopPropagation:!0,hasHold:vt(this.config.hold_action),hasDoubleClick:vt(this.config.double_tap_action)})}
                    @action=${this.onAction}
                  >
                    ${o}
                  </div>
                `:m}
            ${a?d`
                  <div class="wsfc-current-secondary-info">
                    ${a.stateObj?d`
                          <ha-state-icon
                            class="wsfc-current-secondary-icon wsfc-secondary"
                            .hass=${this.hass}
                            .stateObj=${a.stateObj}
                            .icon=${a.icon}
                          ></ha-state-icon>
                        `:a.icon?d`
                            <ha-attribute-icon
                              class="wsfc-current-secondary-icon wsfc-secondary"
                              .hass=${this.hass}
                              .icon=${a.icon}
                            ></ha-attribute-icon>
                          `:m}
                    <span class="wsfc-current-secondary-value wsfc-secondary"
                      >${a.value}</span
                    >
                  </div>
                `:m}
          </div>
        </div>
        ${f.length>0?d`<wsfc-current-weather-attributes
              .hass=${this.hass}
              .weatherEntity=${this.weatherEntity}
              .config=${this.config}
              .attributeConfigs=${f}
            ></wsfc-current-weather-attributes>`:m}
      </div>
    `}isNightTime(){let r=Lt(this.hass,new Date);return this.config.forecast?.show_sun_times&&r?r.isNightTime:!1}getConfiguredAttributes(){let r=this.config.current?.show_attributes;return r==null?[]:typeof r=="boolean"?r?Ot.map(o=>({name:o})):[]:typeof r=="string"?[{name:r}]:!Array.isArray(r)&&typeof r=="object"?r.name||r.entity?[r]:[]:Array.isArray(r)?r.filter(o=>o!=null).map(o=>typeof o=="string"?{name:o}:o).filter(o=>!!o.name||!!o.entity):[]}getTemperature(){let r=this.config.current?.temperature_entity;if(r){let o=this.hass.states[r];if(o)return we(this.hass,this.weatherEntity,o.state,this.config.current?.temperature_precision)}return this.weatherEntity.attributes.temperature!=null?we(this.hass,this.weatherEntity,this.weatherEntity.attributes.temperature,this.config.current?.temperature_precision):null}getSecondaryWeatherAttribute(){let r=this.hourlyForecast,o=this.config.current?.secondary_info_attribute;if(o){let E=typeof o=="string"?{name:o}:o,{name:k,entity:A,icon:O}=E;if(A){let N=Ee(this.hass,this.weatherEntity,this.config,k,A);if(N!=null){let U=this.hass.states[A];return k?{icon:O??U?.attributes?.icon??Qe[k],value:N}:{stateObj:U,icon:O,value:N}}}else if(k&&k in this.weatherEntity.attributes){let U=Qe[k],P=ee(this.hass,this.weatherEntity,this.config,k);if(P!=null)return{icon:O??U,value:P}}}let a=this.getTemperatureExtrema();if(a)return{value:`${a.high} / ${a.low}`};let h,f;if(r&&r.length&&r[0]?.precipitation!=null)h=r[0].precipitation,f="precipitation";else if("humidity"in this.weatherEntity.attributes)h=this.weatherEntity.attributes.humidity,f="humidity";else return null;return{icon:Qe[f],value:this.hass.formatEntityAttributeValue(this.weatherEntity,f,h)}}getTemperatureExtrema(){if(!this.hourlyForecast?.length||!this.dailyForecast?.length)return null;let r=te(new Date().toISOString()),o=this.dailyForecast[0]?.templow??this.dailyForecast[0]?.temperature??1/0,a=this.dailyForecast[0]?.temperature??-1/0;for(let h of this.hourlyForecast)if(te(h.datetime)===r){let f=h.templow??h.temperature,g=h.temperature;f!=null&&f<o&&(o=f),g!=null&&g>a&&(a=g)}return o===1/0||a===-1/0?null:{high:we(this.hass,this.weatherEntity,a,this.config.current?.temperature_precision),low:we(this.hass,this.weatherEntity,o,this.config.current?.temperature_precision)}}};x([S({attribute:!1})],Z.prototype,"hass",2),x([S({attribute:!1})],Z.prototype,"weatherEntity",2),x([S({attribute:!1})],Z.prototype,"hourlyForecast",2),x([S({attribute:!1})],Z.prototype,"dailyForecast",2),x([S({attribute:!1})],Z.prototype,"config",2),Z=x([Q("wsfc-current-weather")],Z);var jr={type:"custom:weather-forecast-card",show_current:!0,show_forecast:!0,default_forecast:"daily",forecast_types:"both",forecast:{mode:"simple",show_sun_times:!0,use_color_thresholds:!0,scroll_to_selected:!0},forecast_action:{tap_action:{action:"toggle-forecast"},hold_action:{action:"select-forecast-attribute"}},tap_action:{action:"more-info"}},Ys=1e3,V=class extends J{constructor(){super(...arguments);this._currentForecastType="daily";this._isScrollable=!1;this._subscriptionRequestId=0;this._subscriptionGeneration=0;this._subscribed=!1;this._resizeObserver=null;this.handleVisibilityChange=()=>{document.hidden?this.suspendForecastSubscriptions():this.resumeForecastSubscriptions()};this.onForecastAction=r=>{if(!this.config)return;let o=r.detail.action;o==="tap"&&this.config.forecast_action?.tap_action?.action==="toggle-forecast"||o==="hold"&&this.config.forecast_action?.hold_action?.action==="toggle-forecast"||o==="double_tap"&&this.config.forecast_action?.double_tap_action?.action==="toggle-forecast"?this._toggleForecastView(r.detail.selectedForecast??void 0):de(this,this.hass,{entity:this.config.entity,tap_action:this.config.forecast_action?.tap_action,hold_action:this.config.forecast_action?.hold_action,double_tap_action:this.config.forecast_action?.double_tap_action},r.detail.action)};this.onCardAction=r=>{de(this,this.hass,this.config,r.detail.action)}}static async getConfigElement(){return document.createElement("wsfc-flex-core-editor")}static getStubConfig(r){let o=Object.keys(r?.states??{}).filter(h=>h.startsWith("weather.")),a=o.find(h=>h==="weather.home")||o[0]||"";return{...jr,entity:a}}setConfig(r){if(!r||!r.entity)throw new Error("entity is required");if(r.show_current===!1&&r.show_forecast===!1)throw new Error("At least one of show_current or show_forecast must be true");if(r.forecast?.daily_slots!=null&&r.forecast.daily_slots<=0)throw new Error("daily_slots must be greater than 0");if(r.forecast?.hourly_slots!=null&&r.forecast.hourly_slots<=0)throw new Error("hourly_slots must be greater than 0");if(r.current?.temperature_precision!=null&&(r.current.temperature_precision<0||r.current.temperature_precision>ve)||r.forecast?.temperature_precision!=null&&(r.forecast.temperature_precision<0||r.forecast.temperature_precision>ve))throw new Error(`temperature_precision must be 0 or greater and at most ${ve}`);let o={...r};r.temperature_entity&&(r.current?.temperature_entity||(o.current={...r.current,temperature_entity:r.temperature_entity}),delete o.temperature_entity),this.config=yr({},jr,o),this._currentForecastType=this.config.default_forecast||"daily"}getGridOptions(){let{rows:r,minRows:o,minColumns:a}=this.computeRowSizing();return{columns:12,rows:r,min_rows:o,min_columns:a}}getCardSize(){return this.computeRowSizing().rows}computeRowSizing(){let r=this.config?.show_current!==!1,o=this.config?.show_forecast!==!1,a=this.config?.forecast?.mode==="chart",h=1,f=1;return r&&(h+=2,f+=2,this.config?.current?.show_attributes&&(h+=1)),o&&(a?(h+=3,f+=3):(h+=2,f+=2)),{rows:h,minRows:f,minColumns:r&&o?6:4}}connectedCallback(){super.connectedCallback(),this.clearDisconnectUnsubscribeTimer(),document.addEventListener("visibilitychange",this.handleVisibilityChange),this._minForecastItemWidth=this.computeInitialMinForecastItemWidth(),this.waitForLayout(),this.hasUpdated&&this.config&&this.hass&&!this._subscribed&&!document.hidden&&this.subscribeForecastEvents()}disconnectedCallback(){super.disconnectedCallback(),this.scheduleDisconnectUnsubscribe(),this._resizeObserver?.disconnect(),this._resizeObserver=null,this._currentItemWidth=0}shouldUpdate(r){return br(this,r,!1)||this.hasReferencedCurrentEntityChanged(r)||r.has("_dailyForecastEvent")||r.has("_hourlyForecastEvent")||r.has("_currentForecastType")||r.has("_currentItemWidth")||r.has("_isScrollable")}updated(r){super.updated(r),!(!this.config||!this.hass)&&this.isConnected&&(this.haveForecastSubscriptionInputsChanged(r)&&(this._subscribed=!1),!this._subscribed&&!document.hidden&&this.subscribeForecastEvents(),r.has("_currentForecastType")&&this._forecastContainer&&this.layoutForecastItems(this._forecastContainer.clientWidth))}render(){if(!this.config||!this.hass)return m;let r=this.config.entity,o=this.hass.states[r];if(!o)return d`<hui-warning>
        ${xr(this.hass,r)}
      </hui-warning>`;let a=ft(o)==="twice_daily",h=this.config.forecast?.mode==="chart",f=this.getCurrentForecast();return d`
      <ha-card>
        ${this.config.show_condition_effects?d`<wsfc-animation-provider
              .hass=${this.hass}
              .weatherEntity=${o}
              .config=${this.config}
              .currentForecast=${this._hourlyForecastData?.[0]}
            ></wsfc-animation-provider>`:m}
        <div class="wsfc-container">
          ${this.config.show_current?d`<div
                class="wsfc-current-weather-container"
                .actionHandler=${Ct({hasHold:vt(this.config.hold_action),hasDoubleClick:vt(this.config.double_tap_action)})}
                @action=${this.onCardAction}
              >
                <wsfc-current-weather
                  .hass=${this.hass}
                  .weatherEntity=${o}
                  .config=${this.config}
                  .hourlyForecast=${this._hourlyForecastData}
                  .dailyForecast=${this._dailyForecastData}
                ></wsfc-current-weather>
              </div>`:m}
          ${this.config.show_forecast===!1?m:d`<div class="wsfc-forecast-container">
                ${h?d`<wsfc-forecast-chart
                      @action=${this.onForecastAction}
                      .hass=${this.hass}
                      .config=${this.config}
                      .weatherEntity=${o}
                      .forecast=${f}
                      .forecastType=${this._currentForecastType}
                      .isTwiceDailyEntity=${a}
                      .itemWidth=${this._currentItemWidth}
                      .isScrollable=${this._isScrollable}
                    ></wsfc-forecast-chart>`:d`<wsfc-forecast-simple
                      @action=${this.onForecastAction}
                      .hass=${this.hass}
                      .config=${this.config}
                      .weatherEntity=${o}
                      .forecast=${f}
                      .forecastType=${this._currentForecastType}
                      .isTwiceDailyEntity=${a}
                      .isScrollable=${this._isScrollable}
                    ></wsfc-forecast-simple>`}
              </div>`}
        </div>
      </ha-card>
    `}waitForLayout(){if(!this.isConnected)return;(this._forecastContainer?.clientWidth||0)>0?this.initResizeObserver():requestAnimationFrame(()=>this.waitForLayout())}initResizeObserver(){this._resizeObserver||!this._forecastContainer||(this._resizeObserver=new ResizeObserver(r=>{for(let o of r)o.contentRect.width>0&&this.layoutForecastItems(o.contentRect.width)}),this._resizeObserver.observe(this._forecastContainer),this.layoutForecastItems(this._forecastContainer.clientWidth))}computeInitialMinForecastItemWidth(){let r=getComputedStyle(this),o=parseInt(r.getPropertyValue("--wfc-min-item-width-simple"))||65,a=parseInt(r.getPropertyValue("--wfc-min-item-width-chart"))||55;return this.config?.forecast?.mode==="simple"?o:a}processForecastData(){if(!this._dailyForecastEvent&&!this._hourlyForecastEvent)return;let r=this.hass.states[this.config.entity],{attributes:o}=r;if(!o)return;let a=this._hourlyForecastData?.length,h=this._dailyForecastData?.length,f=qe(o,this._hourlyForecastEvent,"hourly"),g=qe(o,this._dailyForecastEvent,ft(r));if(!f&&!g)return;this._dailyForecastData=g?.forecast,this._dailyForecastData&&this.config?.forecast?.daily_slots!=null&&(this._dailyForecastData=this._dailyForecastData.slice(0,this.config.forecast.daily_slots));let E=this.config?.forecast?.hourly_group_size||0;E>1&&f?.forecast?this._hourlyForecastData=Mr(f.forecast,E):this._hourlyForecastData=f?.forecast,this._hourlyForecastData&&this.config?.forecast?.hourly_slots!=null&&(this._hourlyForecastData=this._hourlyForecastData.slice(0,this.config.forecast.hourly_slots));let k=this.getCurrentForecast();if(!k||k.length===0){let N=this._dailyForecastEvent!=null&&this._hourlyForecastEvent!=null,U=ft(r),P=U!==void 0,nt=this._currentForecastType==="daily"||this._currentForecastType==="twice_daily";(N||this._currentForecastType==="hourly"&&!Ke(r,"hourly")||nt&&!P)&&(this._currentForecastType==="hourly"&&this._dailyForecastData?(xt.debug("No hourly forecast data available, switching to daily forecast"),this._currentForecastType=U||"daily"):nt&&this._hourlyForecastData&&(xt.debug("No daily forecast data available, switching to hourly forecast"),this._currentForecastType="hourly"))}let A=this.getCurrentForecast().length,O=(this._currentForecastType==="hourly"?a:h)??0;A!==O&&this._forecastContainer&&this.layoutForecastItems(this._forecastContainer.clientWidth)}_toggleForecastView(r){let o=this._currentForecastType==="daily"||this._currentForecastType==="twice_daily",a=o,h=a?this._hourlyForecastData:this._dailyForecastData,f=this.hass?.states[this.config.entity],g=ft(f)||"daily";if(!h||h.length===0){xt.debug(`Cannot toggle to ${a?"hourly":g} forecast - no data available`);return}this._currentForecastType=o?"hourly":g,!(!r||!this.config?.forecast?.scroll_to_selected)&&requestAnimationFrame(()=>{if(a)this.scrollToForecastItem(r);else{let E=this._dailyForecastData?.[0];E&&this.scrollToForecastItem(E,"instant")}})}scrollToForecastItem(r,o="smooth"){if(!this._forecastContainer)return;let a=this._forecastContainer.querySelector(".wsfc-scroll-container");if(!a)return;let h=te(r.datetime),f=this.getCurrentForecast(),g=f.findIndex(O=>te(O.datetime)===h),E=g!==-1?g:f.length-1,k=this._currentItemWidth||0,A=E*k;a.scrollTo({left:A,behavior:o})}async unsubscribeForecastEvents(){this.clearDisconnectUnsubscribeTimer(),this._subscriptionGeneration+=1;let r=this._dailySubscription,o=this._hourlySubscription;this._subscribed=!1,this._dailySubscription=void 0,this._hourlySubscription=void 0,this.isConnected||document.removeEventListener("visibilitychange",this.handleVisibilityChange),await Promise.all([this.unsubscribeForecastSubscription(r,"daily"),this.unsubscribeForecastSubscription(o,"hourly")])}scheduleDisconnectUnsubscribe(){this.clearDisconnectUnsubscribeTimer(),this._disconnectUnsubscribeTimer=window.setTimeout(()=>{this._disconnectUnsubscribeTimer=void 0,this._subscriptionRequestId+=1,this.unsubscribeForecastEvents()},Ys)}clearDisconnectUnsubscribeTimer(){this._disconnectUnsubscribeTimer!==void 0&&(window.clearTimeout(this._disconnectUnsubscribeTimer),this._disconnectUnsubscribeTimer=void 0)}suspendForecastSubscriptions(){!this._subscribed&&this._disconnectUnsubscribeTimer===void 0||(this._subscriptionRequestId+=1,this.unsubscribeForecastEvents())}resumeForecastSubscriptions(){this.isConnected&&this.config&&this.hass&&!this._subscribed&&this.subscribeForecastEvents()}async unsubscribeForecastSubscription(r,o){if(r)try{let a=await r;if(!a)return;await a()}catch(a){if(Ge(a))return;xt.warn(`Error unsubscribing from ${o} forecast:`,a)}}createForecastSubscription(r,o,a){return Promise.resolve(Cr(this.hass,this.config.entity,r,o)).catch(h=>{if(Fr(h)){setTimeout(a,2e3);return}Ge(h)||xt.warn(`Error subscribing to ${r} forecast:`,h)})}async subscribeForecastEvents(){let r=++this._subscriptionRequestId;if(await this.unsubscribeForecastEvents(),r!==this._subscriptionRequestId)return;let o=this._subscriptionGeneration;if(!this.isConnected||!this.hass||!this.config||!this.hass.config.components.includes("weather")||!this.hass.states[this.config.entity]||this.config.show_forecast===!1)return;if(!Ar(this.hass.states[this.config.entity])){xt.warn("Weather entity does not support forecast. Cannot display forecast data.");return}this._subscribed=!0;let a=this.hass.states[this.config.entity],h=this.config.forecast_types??"both",f=h!=="hourly",g=h!=="daily",E=ft(a);E==="twice_daily"&&this._currentForecastType==="daily"&&(this._currentForecastType="twice_daily"),!f&&this._currentForecastType!=="hourly"?this._currentForecastType="hourly":!g&&this._currentForecastType==="hourly"&&(this._currentForecastType=E||"daily"),E&&f&&(this._dailySubscription=this.createForecastSubscription(E,k=>{this.shouldHandleForecastEvent(o)&&(this._dailyForecastEvent=k,this.processForecastData())},()=>{this._dailyForecastEvent=void 0})),g&&Ke(a,"hourly")&&(this._hourlySubscription=this.createForecastSubscription("hourly",k=>{this.shouldHandleForecastEvent(o)&&(this._hourlyForecastEvent=k,this.processForecastData())},()=>{this._hourlyForecastEvent=void 0}))}getCurrentForecast(){return(this._currentForecastType==="hourly"?this._hourlyForecastData:this._dailyForecastData)||[]}layoutForecastItems(r){if(r<=0||!this._minForecastItemWidth||!this._haCard)return;let o=this.getCurrentForecast();if(!o.length)return;let a=Math.max(1,Math.floor(r/this._minForecastItemWidth)),h=Math.floor(r/a),f=o.length,g=f*h,E=r-g,k=E>0?E/(f-1):0;this._currentItemWidth=h+k,this._isScrollable=o.length>a,this._haCard.style.setProperty("--forecast-item-gap",`${k}px`),this._haCard.style.setProperty("--forecast-item-width",`${h}px`)}haveWeatherUnitsChanged(r){if(!r.has("hass")||!this.config?.entity)return!1;let o=r.get("hass"),a=this.hass;if(!o||!a)return!1;let h=o.states[this.config.entity],f=a.states[this.config.entity];return!h||!f?!1:Object.values(Tr).some(g=>h.attributes[g]!==f.attributes[g])}haveForecastSubscriptionInputsChanged(r){return r.has("config")||this.haveWeatherUnitsChanged(r)||this.haveForecastFeaturesChanged(r)||this.hasWeatherEntityAvailabilityChanged(r)||this.hasConnectionBeenReestablished(r)}hasConnectionBeenReestablished(r){if(!r.has("hass"))return!1;let o=r.get("hass"),a=this.hass;return o?.connected===!1&&a?.connected===!0}shouldHandleForecastEvent(r){return this._subscribed&&r===this._subscriptionGeneration}haveForecastFeaturesChanged(r){if(!r.has("hass")||!this.config?.entity)return!1;let o=r.get("hass"),a=this.hass;if(!o||!a)return!1;let h=o.states[this.config.entity],f=a.states[this.config.entity];return!h||!f?!1:h.attributes.supported_features!==f.attributes.supported_features}hasWeatherEntityAvailabilityChanged(r){if(!r.has("hass")||!this.config?.entity)return!1;let o=r.get("hass"),a=this.hass;if(!a)return!1;let h=o?.states[this.config.entity],f=a.states[this.config.entity];return!!h!=!!f}hasReferencedCurrentEntityChanged(r){if(!r.has("hass")||!this.config)return!1;let o=r.get("hass"),a=this.hass;return!o||!a?!1:Sr(this.config).some(h=>o.states[h]!==a.states[h])}};V.styles=Yr,x([S({attribute:!1})],V.prototype,"hass",2),x([mt()],V.prototype,"config",2),x([mt()],V.prototype,"_dailyForecastEvent",2),x([mt()],V.prototype,"_hourlyForecastEvent",2),x([mt()],V.prototype,"_currentItemWidth",2),x([mt()],V.prototype,"_currentForecastType",2),x([mt()],V.prototype,"_isScrollable",2),x([Be("ha-card")],V.prototype,"_haCard",2),x([Be(".wsfc-forecast-container")],V.prototype,"_forecastContainer",2);var ei={};gr(ei,{deviceEntities:()=>er,entityValue:()=>qr,findHealthEntity:()=>qs,findStationEntity:()=>Js,healthDevices:()=>Gr,integrationOf:()=>ti,metricChain:()=>Ze,metricSensor:()=>tr,metricValue:()=>js,pick:()=>Bs,sourceDefault:()=>Qs,stationDeviceEntities:()=>Jr,stationDevices:()=>Te,stationStatus:()=>Ks});var gt=xs(ks(),1);(()=>{"use strict";let b="2026.10.11.85",y=[{id:"current",label:"Current Weather Header"},{id:"details",label:"Current Weather Metrics"},{id:"hourly",label:"Hourly Forecast"},{id:"daily",label:"Daily Forecast"},{id:"sun_position",label:"Sky Bar"},{id:"sun_arc",label:"Sun Position"}],r=y.map(t=>t.id),o=Object.fromEntries(y.map(t=>[t.id,t.label])),a={humidity:{label:"Humidity",icon:"mdi:water-percent",kind:"attr"},pressure:{label:"Pressure",icon:"mdi:gauge",kind:"attr"},wind_speed:{label:"Wind",icon:"mdi:weather-windy",kind:"attr"},visibility:{label:"Visibility",icon:"mdi:eye",kind:"attr"},apparent_temperature:{label:"Feels like",icon:"mdi:thermometer",kind:"attr"},dew_point:{label:"Dew point",icon:"mdi:water-thermometer-outline",kind:"attr"},uv_index:{label:"UV index",icon:"mdi:weather-sunny-alert",kind:"attr"},cloud_coverage:{label:"Cloud cover",icon:"mdi:cloud-outline",kind:"attr"},ozone:{label:"Ozone",icon:"mdi:molecule",kind:"attr"},sunrise:{label:"Sunrise",icon:"mdi:weather-sunset-up",kind:"sunrise"},sunset:{label:"Sunset",icon:"mdi:weather-sunset-down",kind:"sunset"}},h=["humidity","wind_speed","pressure","visibility","sunrise","sunset"],f=(t,s,e)=>Math.min(e,Math.max(s,t)),g=t=>typeof t=="number"&&isFinite(t),E={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant",exceptional:"mdi:alert-circle-outline"};function k(t){return E[t]||"mdi:weather-cloudy"}let A=["temps","icons","extra"],O={temps:"Temperatures",icons:"Condition icons",extra:"Extra metric"};function N(t){let s=Array.isArray(t.forecast_row_order)?t.forecast_row_order.filter(e=>A.includes(e)):null;(!s||!s.length)&&(s=(t.forecast_stack||"temps_out")==="icons_out"?["icons","temps","extra"]:["temps","icons","extra"]);for(let e of A)s.includes(e)||s.push(e);return s}let U={precipitation_probability:{icon:"mdi:water-percent",unit:"%",label:"Precipitation probability"},uv_index:{icon:"mdi:weather-sunny-alert",unit:"",label:"UV index"},wind_speed:{icon:"mdi:weather-windy",unit:"",label:"Wind speed"},wind_bearing:{icon:"mdi:navigation",unit:"",arrow:!0,label:"Wind direction (arrow)"},humidity:{icon:"mdi:water",unit:"%",label:"Humidity"},cloud_coverage:{icon:"mdi:cloud-outline",unit:"%",label:"Cloud cover"}},P=Object.keys(U);function nt(t){let s=t&&t.forecast_extra,e;Array.isArray(s)?e=s:typeof s=="string"&&s&&s!=="none"?e=[s]:e=[];let i=new Set(e.filter(n=>U[n]));return P.filter(n=>i.has(n))}let yt=["temps","icons",...P],Ut=Object.assign({temps:"Temperatures",icons:"Condition icons"},Object.fromEntries(P.map(t=>[t,U[t].label]))),Kr=[{value:"hidden",label:"Hide"},{value:"above",label:"Above bar"},{value:"below",label:"Below bar"},{value:"overlay",label:"Overlay on bar"}];function rr(t){t=t||{};let s={},e;if(Array.isArray(t.forecast_metric_order)&&t.forecast_metric_order.length){e=t.forecast_metric_order.filter(n=>yt.includes(n));let i=t.forecast_metric_pos||{};for(let n of yt)s[n]=i[n]||"hidden"}else{s.temps=t.forecast_temps||"hidden",s.icons=t.forecast_icons||"hidden";let i=nt(t),n=s.temps!=="hidden"?s.temps:s.icons!=="hidden"?s.icons:"below";for(let c of P)s[c]=i.includes(c)?n:"hidden";let l=N(t);e=[];for(let c of l)c==="extra"?e.push(...P):e.push(c)}for(let i of yt)e.includes(i)||e.push(i);for(let i of yt)s[i]||(s[i]="hidden");return e.map(i=>({key:i,pos:s[i]}))}function Qr(t,s){if(!t||!s)return null;let e=U[t],i=s[t];return t==="wind_direction"&&(i=s.wind_direction!=null?s.wind_direction:s.wind_bearing),i==null||i===""?null:e&&e.arrow?"":(typeof i=="number"&&(i=Math.round(i)),i+(e&&e.unit||""))}function Zr(t,s){if(t==="wind_direction")return(U.wind_bearing||{}).icon;let e=U[t];return e?e.icon:""}let ts={wind_speed:"wind_speed",wind_bearing:"wind_speed",uv_index:"uv_index",humidity:"humidity",cloud_coverage:"cloud_coverage"};function es(t,s){if(s){let e=ts[t];if(e&&a[e]&&a[e].icon)return a[e].icon}return Zr(t)}function rs(t){return t==="below"||t==null?0:t==="above"?100:t==="mid"?50:f(Number(t)||0,0,100)}function Ce(t,s){s=s||0;let e="  ".repeat(s),i=n=>{if(n==null)return"null";if(typeof n=="boolean"||typeof n=="number")return String(n);let l=String(n);return l===""||/[:#\-?*&!|>'"%@`{}\[\],]/.test(l)||/^\s|\s$/.test(l)||/^(true|false|null|yes|no|~)$/i.test(l)||/^[\d.+-]/.test(l)?'"'+l.replace(/\\/g,"\\\\").replace(/"/g,'\\"')+'"':l};if(Array.isArray(t))return t.length?t.map(n=>{if(n&&typeof n=="object"){let l=Ce(n,s+1).replace(/^\s+/,"");return e+"- "+l}return e+"- "+i(n)}).join(`
`):e+"[]";if(t&&typeof t=="object"){let n=Object.keys(t);return n.length?n.map(l=>{let c=t[l];return c&&typeof c=="object"&&(Array.isArray(c)?c.length:Object.keys(c).length)?e+l+`:
`+Ce(c,s+1):c&&typeof c=="object"?e+l+": "+(Array.isArray(c)?"[]":"{}"):e+l+": "+i(c)}).join(`
`):e+"{}"}return e+i(t)}function re(t){try{return typeof Xe=="function"&&Xe(t)||t.language||navigator.language||"en"}catch{return"en"}}function ze(t){let s=t&&t.config||{};return{lat:s.latitude,lng:s.longitude}}function ss(t,s){if(!(s instanceof Date)||isNaN(s))return"--";try{return s.toLocaleTimeString(re(t),{hour:"2-digit",minute:"2-digit"})}catch{return s.toTimeString().slice(0,5)}}function ye(t,s){let e=s instanceof Date?s:new Date;try{if(typeof Lt=="function"){let l=Lt(t,e);if(l&&l.sunrise&&l.sunset)return{sunrise:new Date(l.sunrise),sunset:new Date(l.sunset)}}}catch{}let{lat:i,lng:n}=ze(t);if(g(i)&&g(n)&&typeof gt=="object"&&gt.getTimes)try{let l=gt.getTimes(e,i,n);return{sunrise:l.sunrise,sunset:l.sunset}}catch{}return{sunrise:null,sunset:null}}function is(t,s){let{lat:e,lng:i}=ze(t);if(!g(e)||!g(i)||typeof gt!="object"||!gt.getPosition)return null;try{return gt.getPosition(s,e,i).altitude}catch{return null}}function os(t){if(t==null)return .5;let s=t*180/Math.PI;return s>=0?f(.42+.58*Math.sin(t),.42,1):s>-12?f(.42*(s+12)/12,0,.42):0}let kt=[{at:0,c:[11,16,38]},{at:.18,c:[40,52,92]},{at:.34,c:[92,96,140]},{at:.5,c:[140,168,214]},{at:.72,c:[176,205,240]},{at:1,c:[206,227,255]}];function ns(t){t=f(t,0,1);let s=kt[0],e=kt[kt.length-1];for(let c=0;c<kt.length-1;c++)if(t>=kt[c].at&&t<=kt[c+1].at){s=kt[c],e=kt[c+1];break}let i=e.at-s.at||1,n=(t-s.at)/i,l=c=>Math.round(s.c[c]+(e.c[c]-s.c[c])*n);return[l(0),l(1),l(2)]}function sr(t){if(typeof t!="string")return null;let s=t.trim().replace(/^#/,"");return s.length===3&&(s=s.split("").map(e=>e+e).join("")),/^[0-9a-fA-F]{6}$/.test(s)?[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]:null}let as=t=>`rgb(${Math.round(t[0])}, ${Math.round(t[1])}, ${Math.round(t[2])})`,ir=(t,s,e)=>t.map((i,n)=>i+(s[n]-i)*e);function cs(t,s){t=f(t,0,1);let e,i=s&&sr(s.day_color),n=s&&sr(s.night_color);i||n?e=ir(n||[11,16,38],i||[206,227,255],t):e=ns(t);let l=s&&g(s.cloud)?f(s.cloud,0,1):0;if(l>0){let c=.5*(e[0]+e[1]+e[2]),u=[c*.75+40,c*.75+42,c*.78+48];e=ir(e,u,l*.6)}return as(e)}function ls(){return{divider_above:!1,divider_above_width:1,divider_above_length:100,divider_above_style:"solid",divider_below:!1,divider_below_width:1,divider_below_length:100,divider_below_style:"solid",divider_color:""}}function fs(){return{background_enabled:!1,background_color:"",background_opacity:80}}function ri(t){return{font_size:t,font_weight:"400",color:""}}function us(){return{title_show:!1,title_text:"",title_icon:"",title_text_align:"left",title_icon_align:"left",title_icon_color:"",title_icon_size:20,title_color:"",title_font_size:15,title_font_weight:"600",title_indent:0}}function hs(){return{clock_show_time:!1,clock_placement:"right",clock_date_placement:"with_time",clock_align:"center",clock_format:"auto",clock_show_seconds:!1,clock_show_date:!1,clock_font_size:28,clock_font_weight:"500",clock_color:"",clock_font_family:"",clock_date_font_size:12,clock_date_color:"",clock_date_format:"auto",clock_contrast:"none",clock_date_contrast:"none"}}function Ae(t,s){if(t==="shadow")return"0 1px 3px rgba(0,0,0,0.75)";let e=i=>`0 0 2px ${i}, 0 0 4px ${i}, 1px 1px 2px ${i}`;return t==="outline"?e("rgba(0,0,0,0.85)"):t==="auto"?e(s?"rgba(0,0,0,0.9)":"rgba(255,255,255,0.95)"):""}let Me=[{value:"auto",label:"Auto (locale)",opts:{weekday:"short",month:"short",day:"numeric"}},{value:"weekday_long",label:"Weekday, Month D, YYYY (Monday, June 3, 2026)",opts:{weekday:"long",year:"numeric",month:"long",day:"numeric"}},{value:"weekday_med",label:"Wkdy, Mon D (Mon, Jun 3)",opts:{weekday:"short",month:"short",day:"numeric"}},{value:"month_d_yyyy",label:"Month D, YYYY (June 3, 2026)",opts:{year:"numeric",month:"long",day:"numeric"}},{value:"mon_d_yyyy",label:"Mon D, YYYY (Jun 3, 2026)",opts:{year:"numeric",month:"short",day:"numeric"}},{value:"us_slash",label:"MM/DD/YYYY (US)",pattern:"MM/DD/YYYY"},{value:"us_slash_short",label:"M/D/YY (US short)",pattern:"M/D/YY"},{value:"eu_slash",label:"DD/MM/YYYY (UK/EU)",pattern:"DD/MM/YYYY"},{value:"eu_dot",label:"DD.MM.YYYY (DE/EU)",pattern:"DD.MM.YYYY"},{value:"iso",label:"YYYY-MM-DD (ISO 8601)",pattern:"YYYY-MM-DD"},{value:"d_month_yyyy",label:"D Month YYYY (3 June 2026)",pattern:"D MONTH YYYY"},{value:"dmy_dashes",label:"DD-MM-YYYY",pattern:"DD-MM-YYYY"},{value:"day_only",label:"Weekday (Monday)",opts:{weekday:"long"}}];function or(t){let s=t&&t.show_forecast!==!1,e=t&&t.default_forecast||"daily",i=h.map(u=>({key:u,show:!0})),n=ls,l=us,c=fs;return{order:r.slice(),card:{border_enabled:!1,border_color:"",border_width:1,border_radius:12,border_top:!0,border_bottom:!0,border_left:!0,border_right:!0,corner_tl:!0,corner_tr:!0,corner_br:!0,corner_bl:!0,bg_color:"",glow_enabled:!1,glow_color:"",glow_intensity:1,glow_borders_only:!0,shadow_enabled:!1,shadow_color:"#000000",shadow_x:0,shadow_y:4,shadow_blur:16,shadow_spread:0,shadow_opacity:35},current:{show:t?t.show_current!==!1:!0,header_state_size:0,header_temp_size:0,header_icon_size:0,header_secondary_size:0,...hs(),...l(),...n(),...c()},details:{show:!1,details_layout:"grid",columns:2,global_icon_color:"",global_icon_size:22,global_text_color:"",global_text_size:14,chips:!1,chip_bg:"",chip_border_color:"",chip_text_color:"",chip_icon_color:"",chip_text_size:"",chip_icon_size:"",chip_scale:1,chip_show_icon:!0,chip_icon_source:"auto",chip_show_name:!1,chip_hide_when_off:!1,chip_layout:"wrap",chip_columns:0,chip_pill:!0,chip_radius:8,items:i,...l(),...n(),...c()},hourly:{show:s&&e==="hourly",...l(),...n(),...c()},daily:{show:s&&e!=="hourly",...l(),...n(),...c()},sun_position:{show:!1,height:44,flush_top:!1,flush_bottom:!1,flush_edges:!1,timeframe_mode:"hours",timeframe_hours:24,timeframe_anchor:"now_left",times_position:"below",ticks_position:"hidden",ticks_every:0,times_font_size:11,times_font_weight:"400",times_color:"",day_color:"",night_color:"",weather_adjust:!0,marker_color:"",marker_opacity:100,ss_markers_position:"hidden",ss_markers_color:"",ss_markers_opacity:100,forecast_temps:"hidden",forecast_icons:"hidden",forecast_stack:"temps_out",forecast_every:3,forecast_font_size:11,forecast_color:"",forecast_temp_color:"",forecast_icon_color:"",forecast_icon_size:22,forecast_extra:[],forecast_extra_color:"",forecast_metric_detail_icons:!1,forecast_temp_with_icon:!1,...l(),...n(),...c()},sun_arc:{show:!1,height:90,flush_top:!1,flush_bottom:!1,flush_edges:!1,timeframe_mode:"sunrise_sunset",timeframe_hours:24,timeframe_anchor:"now_left",time_format:"auto",labels_position:0,time_font_size:13,time_font_weight:"600",time_color:"",caption_font_size:11,caption_font_weight:"400",caption_color:"",sun_icon:"",night_moon:!1,moon_icon:"mdi:weather-night",show_arc_ticks:!1,show_base_ticks:!0,sunrise_sunset_ticks:"none",tick_color:"",show_times:!0,show_captions:!0,show_ss_icons:!1,sunrise_icon:"mdi:weather-sunset-up",sunset_icon:"mdi:weather-sunset-down",ss_icon_color:"",ss_icon_size:20,ss_icon_position:"left",baseline_mode:"line",...l(),...n(),...c()}}}function se(t){let s=or(t),e=t&&t.wfc||{},i={order:Array.isArray(e.order)&&e.order.length?e.order.slice():s.order,card:{...s.card,...e.card||{}},current:{...s.current,...e.current||{}},details:{...s.details,...e.details||{}},hourly:{...s.hourly,...e.hourly||{}},daily:{...s.daily,...e.daily||{}},sun_position:{...s.sun_position,...e.sun_position||{}},sun_arc:{...s.sun_arc,...e.sun_arc||{}},editor_accordion:e.editor_accordion!==!1},n=Array.isArray(e.details&&e.details.items)?e.details.items.slice():s.details.items.slice();n=n.filter(c=>c&&a[c.key]),i.details.items=n.length?n:s.details.items,i.details.columns=f(parseInt(i.details.columns,10)||2,1,4);let l=new Set(i.details.items.map(c=>c.key));return Object.keys(a).forEach(c=>{l.has(c)||i.details.items.push({key:c,show:!1})}),["sun_position","sun_arc"].forEach(c=>{let u=e[c]||{};u.flush!==void 0&&(u.flush_top===void 0&&(i[c].flush_top=!!u.flush),u.flush_bottom===void 0&&(i[c].flush_bottom=!!u.flush),u.flush_edges===void 0&&(i[c].flush_edges=!!u.flush))}),r.forEach(c=>{i.order.includes(c)||i.order.push(c)}),i.order=i.order.filter(c=>r.includes(c)),i}let $=V.prototype;if(typeof Z<"u"&&Z&&Z.prototype&&Z.prototype.getSecondaryWeatherAttribute){let t=Z.prototype.getSecondaryWeatherAttribute;Z.prototype.getSecondaryWeatherAttribute=function(){let s=this.config&&this.config.current&&this.config.current.secondary_info_attribute;if(s==="__wfc_none__")return null;if(typeof s=="string"&&s&&this.weatherEntity&&$._wfcMetricEntityChain){let e={config:this.config,hass:this.hass,_wfcSources:$._wfcSources,_wfcSlotEntityForKey:$._wfcSlotEntityForKey,_wfcMetricEntityChain:$._wfcMetricEntityChain},i=null;try{i=($._wfcMetricEntityChain.call(e,s)||[]).find(n=>!String(n).startsWith("weather.")&&this.hass&&this.hass.states[n])}catch{i=null}if(i){let n={...this.config,current:{...this.config.current,secondary_info_attribute:{name:s,entity:i}}};return t.call(Object.create(this,{config:{value:n}}))}if(!(s in(this.weatherEntity.attributes||{})))return null}return t.call(this)}}let ds=$.setConfig;$.setConfig=function(t){let s=se(t),e=s.sun_position||{},i=e.forecast_extra,l=!!(!!(e.show||s.sun_arc&&s.sun_arc.show&&s.sun_arc.baseline_mode==="sky")&&(e.weather_adjust!==!1||[e.forecast_temps,e.forecast_icons].some(D=>D&&D!=="hidden")||(Array.isArray(i)?i.length:i&&i!=="none")||Object.values(e.forecast_metric_pos||{}).some(D=>D&&D!=="hidden"))),c=t.current&&t.current.secondary_info_attribute,u=!!(s.current.show&&(c==null||c==="")),p=!!(s.hourly.show||l||u),_=!!(s.daily.show||u),v=!!(p||_),C=p&&_?"both":p?"hourly":"daily",z={...t,show_current:s.current.show||!v,show_forecast:v};v&&(C==="both"||!t.forecast_types||l||u)&&(z.forecast_types=C),ds.call(this,z),this.config.show_current=!!s.current.show,this.config.show_forecast=v,z.forecast_types&&(this.config.forecast_types=z.forecast_types),this.__wfcCfgSrc=void 0};let nr=$.updated;$.updated=function(t){nr&&nr.call(this,t),this.isConnected&&this._wfcSyncForecastSources()};let ar=$.disconnectedCallback;$.disconnectedCallback=function(){ar&&ar.call(this),this._wfcTeardownForecastSources()};let cr=$.shouldUpdate;$.shouldUpdate=function(t){if(cr&&cr.call(this,t))return!0;if(t&&t.has("hass")&&this.config){let s=t.get("hass"),e=this.hass;if(s&&e){let i=new Set;for(let n of this._wfcSources())if(n.overrides&&Object.values(n.overrides).forEach(l=>l&&i.add(l)),ie(n.ref)){let l=Ne(this.config,this.hass,_e(n.ref));Object.values(l).forEach(c=>c&&i.add(c))}else n.ref&&i.add(n.ref);for(let n of i)if(s.states[n]!==e.states[n])return!0}}return!1},$._wfc=function(){return this.__wfcCfgSrc!==this.config&&(this.__wfcCfgSrc=this.config,this.__wfcCfg=se(this.config)),this.__wfcCfg},$.computeRowSizing=function(){let t=this._wfc(),s=this.config&&this.config.forecast&&this.config.forecast.mode==="chart",e={current:()=>2+(this.config&&this.config.current&&this.config.current.show_attributes?1:0),details:()=>{let c=(t.details.items||[]).filter(u=>u.show).length;return Math.max(1,Math.ceil(c/2))},hourly:()=>s?3:2,daily:()=>s?3:2,sun_position:()=>Math.max(1,Math.ceil(((Number(t.sun_position.height)||44)+20)/56)),sun_arc:()=>Math.max(2,Math.ceil(((Number(t.sun_arc.height)||90)+24)/56))},i=1,n=4;t.order.filter(c=>t[c]&&t[c].show&&e[c]).forEach(c=>{i+=e[c](),(c==="hourly"||c==="daily")&&(n=6)});let l=Math.max(1,i-1);return{rows:i,minRows:l,minColumns:n}},$.render=function(){if(!this.config||!this.hass)return m;let t=this.config.entity,s=this.hass.states[t];if(!s){let p=this.hass,_=p?p.config&&p.config.state!=="NOT_RUNNING"?`${p.localize("ui.card.common.entity_not_found")}: ${t}`:p.localize("ui.panel.lovelace.warning.starting"):"Home Assistant instance is not available.";return d`<hui-warning>${_}</hui-warning>`}let e=this._wfc(),i=typeof ft=="function"&&ft(s)==="twice_daily",n=this.config.forecast&&this.config.forecast.mode==="chart",l={stateObj:s,isTwice:i,chart:n},u=e.order.filter(p=>e[p]&&e[p].show).map(p=>{let _=this._wfcRenderSection(p,e,l);if(_===m||_==null)return null;let v=e[p]||{},C="wsfc-section";v.flush_top&&(C+=" wsfc-flush-top"),v.flush_bottom&&(C+=" wsfc-flush-bottom"),v.flush_edges&&(C+=" wsfc-flush-edges");let z=this._wfcBackgroundStyle(v);return d`<div class=${C} data-section-id=${p} style=${z}>
          ${this._wfcRenderTitle(v)}${_}
        </div>`}).filter(Boolean);return d`
      <ha-card>
        ${this.config.show_condition_effects?d`<wsfc-animation-provider
              .hass=${this.hass}
              .weatherEntity=${s}
              .config=${this.config}
              .currentForecast=${this._hourlyForecastData&&this._hourlyForecastData[0]}
            ></wsfc-animation-provider>`:m}
        ${this._wfcStyleTag()}
        ${this._wfcDividerStyle(e)}
        ${this._wfcCardAppearanceStyle(e)}
        <div class="wsfc-container">${u}</div>
      </ha-card>
    `},$._wfcDividerStyle=function(t){let s=[];return t.order.forEach(e=>{let i=t[e];if(!i||!i.show||!i.divider_above&&!i.divider_below)return;let n=`.wsfc-section[data-section-id="${e}"]`,l=i.divider_color||"var(--divider-color, #4a4a4a)",c=`${n}{position:relative;}`,u=p=>["solid","dashed","dotted","double"].includes(p)?p:"solid";if(i.divider_above){let p=Number(i.divider_above_width)||1,_=f(Number(i.divider_above_length)||100,1,100),v=u(i.divider_above_style);c+=`${n}{margin-top:calc(var(--wfc-component-gap) / 2);padding-top:calc(var(--wfc-component-gap) / 2);}${n}::before{content:'';position:absolute;top:0;left:50%;transform:translateX(-50%);width:${_}%;border-top:${p}px ${v} ${l};}`}if(i.divider_below){let p=Number(i.divider_below_width)||1,_=f(Number(i.divider_below_length)||100,1,100),v=u(i.divider_below_style);c+=`${n}{margin-bottom:calc(var(--wfc-component-gap) / 2);padding-bottom:calc(var(--wfc-component-gap) / 2);}${n}::after{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:${_}%;border-bottom:${p}px ${v} ${l};}`}s.push(c)}),s.length?d`<style>${s.join("")}</style>`:m},$._wfcCardAppearanceStyle=function(t){let s=t&&t.card||{},e=[];if(s.border_enabled){let n=Math.max(0,Number(s.border_width)||1),l=s.border_color||"var(--primary-color, #2196f3)",c=u=>u!==!1?`${n}px solid ${l}`:"none";e.push(`border-top:${c(s.border_top)}`),e.push(`border-bottom:${c(s.border_bottom)}`),e.push(`border-left:${c(s.border_left)}`),e.push(`border-right:${c(s.border_right)}`)}if(s.border_radius!==""&&s.border_radius!=null){let n=`${Number(s.border_radius)}px`,l=c=>c!==!1?n:"0";e.push(`border-radius:${l(s.corner_tl)} ${l(s.corner_tr)} ${l(s.corner_br)} ${l(s.corner_bl)}`)}s.bg_color&&e.push(`background:${s.bg_color}`);let i=[];if(s.glow_enabled){let n=s.glow_color||"var(--primary-color, #2196f3)",l=f(Number(s.glow_intensity)||1,.2,3),c=(12*l).toFixed(1),u=(-4*l).toFixed(1),p=(4*l).toFixed(1);s.glow_borders_only===!1||!s.border_enabled?i.push(`0 0 ${c}px ${u}px ${n}`):(s.border_top!==!1&&i.push(`0 -${p}px ${c}px ${u}px ${n}`),s.border_bottom!==!1&&i.push(`0 ${p}px ${c}px ${u}px ${n}`),s.border_left!==!1&&i.push(`-${p}px 0 ${c}px ${u}px ${n}`),s.border_right!==!1&&i.push(`${p}px 0 ${c}px ${u}px ${n}`))}if(s.shadow_enabled){let n=lr(s.shadow_color||"#000000",f((Number(s.shadow_opacity)||0)/100,0,1))||s.shadow_color||"rgba(0,0,0,0.35)";i.push(`${Number(s.shadow_x)||0}px ${Number(s.shadow_y)||0}px ${Number(s.shadow_blur)||0}px ${Number(s.shadow_spread)||0}px ${n}`)}return i.length&&e.push(`box-shadow:${i.join(", ")}`),e.length?d`<style>ha-card{${e.join(";")};}</style>`:m},$._wfcBackgroundStyle=function(t){if(!t||!t.background_enabled)return"";let s=f(t.background_opacity==null?80:Number(t.background_opacity),0,100),e=(100-s)/100,i=100-s,n=t.background_color||"",l;n?l=lr(n,e)||`color-mix(in srgb, ${n} ${i}%, transparent)`:l=`color-mix(in srgb, var(--card-background-color, #1c1c1c) ${i}%, transparent)`;let c=t.flush_edges?"0":"8px";return`background-color:${l};border-radius:${c};`};function lr(t,s){if(typeof t!="string")return null;let e=t.trim().replace(/^#/,"");if(e.length===3&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]),!/^[0-9a-fA-F]{6}$/.test(e))return null;let i=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),l=parseInt(e.slice(4,6),16);return`rgba(${i}, ${n}, ${l}, ${s})`}$._wfcRenderTitle=function(t){if(!t||!t.title_show)return m;let s=t.title_text||"",e=t.title_icon||"",i=t.title_text_align||"left",n=t.title_icon_align||"left",l=!!s&&i!=="hide",c=!!e&&n!=="hide";if(!l&&!c)return m;let u=(t.title_icon_color?`color:${t.title_icon_color};`:"")+(t.title_icon_size?`--mdc-icon-size:${t.title_icon_size}px;width:${t.title_icon_size}px;height:${t.title_icon_size}px;`:""),p=(t.title_color?`color:${t.title_color};`:"")+(t.title_font_size?`font-size:${t.title_font_size}px;`:"")+(t.title_font_weight?`font-weight:${t.title_font_weight};`:""),_=c?d`<ha-icon class="wsfc-title-icon" .icon=${e} style=${u}></ha-icon>`:m,v=l?d`<span class="wsfc-title-text" style=${p}>${s}</span>`:m,C=D=>{let I=[];return c&&n===D&&I.push(_),l&&i===D&&I.push(v),I},z=Number(t.title_indent)||0;return d`<div class="wsfc-title-row" style="padding-left:${z}px;">
      <span class="wsfc-title-zone wsfc-title-left">${C("left")}</span>
      <span class="wsfc-title-zone wsfc-title-center">${C("center")}</span>
      <span class="wsfc-title-zone wsfc-title-right">${C("right")}</span>
    </div>`},$._wfcRenderSection=function(t,s,e){switch(t){case"current":return this._wfcRenderCurrent(e);case"details":return this._wfcRenderDetails(s,e);case"hourly":return this._wfcRenderForecast("hourly",e);case"daily":return this._wfcRenderForecast("daily",e);case"sun_position":return this._wfcRenderSunPosition(s,e);case"sun_arc":return this._wfcRenderSunArc(s,e);default:return m}},$._wfcRenderCurrent=function(t){let e=this._wfc().current||{},i=Number(e.header_state_size)||0,n=Number(e.header_temp_size)||0,l=Number(e.header_icon_size)||0,c=Number(e.header_secondary_size)||0,u=(c?`--wfc-hdr-sec:${c}px;`:"")+(l?`--current-conditions-icon-size:${l}px;`:"")+(i||n?`--wfc-hdr-state:${i?i+"px":"inherit"};--wfc-hdr-temp:${n?n+"px":"inherit"};`:""),p=d`
      <div
        class="wsfc-current-weather-container${i||n?" wsfc-hdr-sized":""}${c?" wsfc-hdr-secsized":""}"
        style=${u||m}
        .actionHandler=${Ct({hasHold:vt(this.config.hold_action),hasDoubleClick:vt(this.config.double_tap_action)})}
        @action=${this.onCardAction}
      >
        <wsfc-current-weather
          class=${(this.config.current&&this.config.current.secondary_info_attribute)==="__wfc_none__"?"wsfc-hide-secondary":""}
          .hass=${this.hass}
          .weatherEntity=${this._wfcMainTempEntity(this._wfcMergedCurrentEntity(t.stateObj),e)}
          .config=${this._wfcMainTempConfig(e)}
          .hourlyForecast=${this._hourlyForecastData}
          .dailyForecast=${this._dailyForecastData}
        ></wsfc-current-weather>
      </div>
    `,_=!!e.clock_show_time,v=!!e.clock_show_date;if(!_&&!v)return p;this._wfcEnsureClockTimer();let C=q=>q==="above"?"above-center":q==="below"?"below-center":q||"right",z=C(e.clock_placement),D=e.clock_date_placement==="with_time"||!e.clock_date_placement?z:C(e.clock_date_placement),I=_?this._wfcRenderClockTime(e):null,Y=v?this._wfcRenderClockDate(e):null,K=_&&v&&(e.clock_date_placement==="with_time"||!e.clock_date_placement),W={},B=(q,at)=>{at&&(W[q]=W[q]||[]).push(at)};if(K){let q=e.clock_align==="left"||e.clock_align==="right"?" wsfc-clock-al-"+e.clock_align:"";B(z,d`<div class="wsfc-clock${q}">${I}${Y}</div>`)}else I&&B(z,d`<div class="wsfc-clock">${I}</div>`),Y&&B(D,d`<div class="wsfc-clock">${Y}</div>`);let G=q=>{let at=[];return["left","center","right"].forEach(St=>{let tt=q+"-"+St;W[tt]&&at.push(d`<div class="wsfc-clock-band-cell wsfc-cb-${St}">${W[tt]}</div>`)}),at.length?d`<div class="wsfc-clock-band">${at}</div>`:m},ot=G("above"),Yt=G("below"),Wt=W.left||m,Rt=[].concat(W.right||[],W.center||[]),Et=W.left&&W.left.length||Rt.length?d`<div class="wsfc-cur-row wsfc-cur-row-clocked">
          ${Wt}
          <div class="wsfc-cur-grow">${p}</div>
          ${Rt.length?Rt:m}
        </div>`:p;return d`<div class="wsfc-cur-stack">${ot}${Et}${Yt}</div>`},$._wfcEnsureClockTimer=function(){this.__wfcClockTimer||(this.__wfcClockTimer=setInterval(()=>{let t=this.__wfcCfg||(this.config?se(this.config):null),s=t&&t.current;this.isConnected&&s&&(s.clock_show_time||s.clock_show_date)?(this.__wfcClockTick=(this.__wfcClockTick||0)+1,this.requestUpdate()):this.isConnected||(clearInterval(this.__wfcClockTimer),this.__wfcClockTimer=null)},1e3))},$._wfcRenderClockTime=function(t){let s=new Date,e=re(this.hass),i={hour:"2-digit",minute:"2-digit"};t.clock_show_seconds&&(i.second="2-digit"),t.clock_format==="12"?i.hour12=!0:t.clock_format==="24"&&(i.hour12=!1);let n;try{n=s.toLocaleTimeString(e,i)}catch{n=s.toTimeString().slice(0,t.clock_show_seconds?8:5)}t.clock_format==="12"&&(n=n.replace(/^0/,""));let l=!!(this.hass&&this.hass.themes&&this.hass.themes.darkMode),c=Ae(t.clock_contrast,l),u=`font-size:${Number(t.clock_font_size)>0?f(Number(t.clock_font_size),8,100)+"px":"var(--wfc-clock-auto, 28px)"};font-weight:${t.clock_font_weight||"500"};`+(t.clock_color?`color:${t.clock_color};`:"")+(t.clock_font_family?`font-family:${t.clock_font_family};`:"")+(c?`text-shadow:${c};`:"");return d`<div class="wsfc-clock-time" style=${u}>${n}</div>`};function ps(t,s,e){let i=p=>p<10?"0"+p:""+p,n=t.toLocaleDateString(e,{month:"long"}),l=t.toLocaleDateString(e,{month:"short"}),c=t.toLocaleDateString(e,{weekday:"long"}),u={YYYY:""+t.getFullYear(),YY:i(t.getFullYear()%100),MONTH:n,MON:l,WDAY:c,MM:i(t.getMonth()+1),M:""+(t.getMonth()+1),DD:i(t.getDate()),D:""+t.getDate()};return s.replace(/YYYY|MONTH|WDAY|YY|MON|MM|DD|M|D/g,p=>u[p]!=null?u[p]:p)}$._wfcRenderClockDate=function(t){let s=new Date,e=re(this.hass),i=Me.find(_=>_.value===t.clock_date_format)||Me[0],n;try{n=i.pattern?ps(s,i.pattern,e):s.toLocaleDateString(e,i.opts)}catch{n=s.toDateString()}let l=!!(this.hass&&this.hass.themes&&this.hass.themes.darkMode),c=t.clock_date_contrast!=null?t.clock_date_contrast:t.clock_contrast,u=Ae(c,l),p=`font-size:${Number(t.clock_date_font_size)>0?f(Number(t.clock_date_font_size),8,100)+"px":"var(--wfc-clock-date-auto, 12px)"};`+(t.clock_date_color?`color:${t.clock_date_color};`:"")+(u?`text-shadow:${u};`:"");return d`<div class="wsfc-clock-date" style=${p}>${n}</div>`},$._wfcForecastConfigFor=function(t){let s=this.config&&this.config.forecast||{},e=s[`${t}_mode`]||s.mode||"simple",i=s[`${t}_extra_attribute`]!=null?s[`${t}_extra_attribute`]:s.extra_attribute;(i==="none"||i==="")&&(i=void 0);let n=s[`${t}_chart_attribute`]!=null?s[`${t}_chart_attribute`]:s.default_chart_attribute,l={...s,mode:e};return i==null?delete l.extra_attribute:l.extra_attribute=i,n!=null&&(l.default_chart_attribute=n),["show_sun_times","use_color_thresholds","show_attribute_selector"].forEach(u=>{let p=s[`${t}_${u}`];p!=null&&(l[u]=p)}),{config:{...this.config,forecast:l},chart:e==="chart"}},$._wfcRenderForecast=function(t,s){let e=t==="hourly"?this._hourlyForecastData:this._dailyForecastData;if(!e||!e.length)return m;let i=this._wfcMergeForecast(e,t),{config:n,chart:l}=this._wfcForecastConfigFor(t),c=l?d`<wsfc-forecast-chart
          @action=${this.onForecastAction}
          .hass=${this.hass}
          .config=${n}
          .weatherEntity=${s.stateObj}
          .forecast=${i}
          .forecastType=${t}
          .isTwiceDailyEntity=${s.isTwice}
          .itemWidth=${this._currentItemWidth}
          .isScrollable=${this._isScrollable}
        ></wsfc-forecast-chart>`:d`<wsfc-forecast-simple
          @action=${this.onForecastAction}
          .hass=${this.hass}
          .config=${n}
          .weatherEntity=${s.stateObj}
          .forecast=${i}
          .forecastType=${t}
          .isTwiceDailyEntity=${s.isTwice}
          .isScrollable=${this._isScrollable}
        ></wsfc-forecast-simple>`;return d`<div class="wsfc-forecast-container" data-forecast-type=${t}>${c}</div>`};let De="device:",ie=t=>typeof t=="string"&&t.indexOf(De)===0,_e=t=>ie(t)?t.slice(De.length):null,Re=[{key:"temperature",label:"Temperature"},{key:"apparent_temperature",label:"Feels like"},{key:"dew_point",label:"Dew point"},{key:"humidity",label:"Humidity"},{key:"pressure",label:"Pressure"},{key:"wind_speed",label:"Wind speed"},{key:"wind_gust_speed",label:"Wind gust"},{key:"wind_bearing",label:"Wind bearing"},{key:"visibility",label:"Visibility"},{key:"cloud_coverage",label:"Cloud cover"},{key:"uv_index",label:"UV index"},{key:"ozone",label:"Ozone"},{key:"solar_radiation",label:"Solar radiation",extra:!0},{key:"illuminance",label:"Illuminance / Lux",extra:!0},{key:"precipitation",label:"Rain / Precipitation",extra:!0}],ws=Re.map(t=>t.key),ms=[{re:/feels?[\s_-]?likes?|apparent|wind[\s_-]?chill|windchill|heat[\s_-]?index/i,key:"apparent_temperature"},{re:/dew[\s_-]?point/i,key:"dew_point"},{re:/gust/i,key:"wind_gust_speed"},{re:/wind[\s_-]?(direction|dir|bearing|azimuth|heading)/i,key:"wind_bearing"},{re:/\buv(_?index)?\b/i,key:"uv_index"},{re:/visibility/i,key:"visibility"},{re:/ozone/i,key:"ozone"},{re:/cloud/i,key:"cloud_coverage"},{re:/solar[\s_-]?(radiation|irradiance)|irradiance/i,key:"solar_radiation"},{re:/\blux\b|illuminance|solar[\s_-]?lux/i,key:"illuminance"},{re:/rain[\s_-]?rate|precip/i,key:"precipitation"},{re:/wind[\s_-]?speed/i,key:"wind_speed"},{re:/humidity/i,key:"humidity"}],fr=new WeakMap;function be(t,s){if(!t||!s||!t.entities)return[];let e=fr.get(t.entities);if(e&&e.hass!==t&&(e.hass=t,Object.keys(t.entities).length!==e.size0&&(e=null)),!e){e=new Map;for(let i in t.entities){let n=t.entities[i]&&t.entities[i].device_id;n&&(e.has(n)||e.set(n,[]),e.get(n).push(i))}e.size0=Object.keys(t.entities).length,e.hass=t,fr.set(t.entities,e)}return e.get(s)||[]}function gs(t,s){let e=t&&t.states[s];if(!e)return null;let i=e.attributes&&e.attributes.device_class,n=(s+" "+(e.attributes&&e.attributes.friendly_name||"")).toLowerCase(),l=null;for(let u of ms)if(u.re.test(n)){l=u.key;break}if(l||(i==="temperature"?l="temperature":i==="humidity"?l="humidity":i==="pressure"||i==="atmospheric_pressure"?l="pressure":i==="wind_speed"?l="wind_speed":i==="irradiance"?l="solar_radiation":i==="illuminance"?l="illuminance":i==="precipitation_intensity"?l="precipitation":/(^|[\s_-])temperature/.test(n)?l="temperature":/pressure/.test(n)&&(l="pressure")),!l||ws.indexOf(l)===-1)return null;let c=0;if(/indoor|inside/.test(n)||l==="uv_index"&&!/index|\buvi\b/.test(n))return null;if(l==="apparent_temperature"&&/chill|heat[\s_-]?index/.test(n)&&(c+=10),/globe|wbgt|soil|water|pool|probe|leaf|\bch[\s_-]?\d|(temperature|humidity)[\s_-]?\d|_\d+$/.test(n.replace(/_2$/,""))&&(c+=40),/outdoor/.test(n)&&(c-=2),/avg|average|10m|max|daily|weekly|monthly|yearly|\bmin\b/.test(n)&&(c+=20),l==="pressure"){if(/deficit|vpd|vapou?r/.test(n))return null;/absolute/.test(n)&&(c+=50),/relative|sea/.test(n)&&(c-=5)}return l==="precipitation"&&(/rate/.test(n)&&(c-=5),/event|hourly|24h|total/.test(n)&&(c+=10)),{key:l,penalty:c}}let ur=new WeakMap;function hr(t,s){let e=t&&t.devices||{},i=ur.get(e);return i||(i=new Map,ur.set(e,i)),i.has(s)||i.set(s,ys(e,s)),i.get(s)}function ys(t,s){let e=t[s],i=e&&e.config_entries||[];return i.length?Object.keys(t).filter(n=>n!==s&&(t[n].config_entries||[]).some(l=>i.includes(l))):[]}let dr=new WeakMap;function pr(t,s){if(!t||!t.entities)return wr(t,s);let e=dr.get(t.entities);e||(e=new Map,dr.set(t.entities,e));let i=[s,...hr(t,s)],n="";for(let p of i)for(let _ of be(t,p))t.states[_]&&(n+=_.length+",");let l=s+"|"+i.length+"|"+n,c=e.get(s);if(c&&c.key===l&&c.devices===t.devices)return c.map;let u=wr(t,s);return e.set(s,{key:l,devices:t.devices,map:u}),u}function wr(t,s){let e={},i={},n=be(t,s).map(c=>[c,0]),l=hr(t,s).flatMap(c=>be(t,c).map(u=>[u,15]));for(let[c,u]of[...n,...l]){let p=gs(t,c);if(!p)continue;let _={key:p.key,penalty:p.penalty+u};(i[_.key]==null||_.penalty<i[_.key])&&(i[_.key]=_.penalty,e[_.key]=c)}return e}function Ne(t,s,e){let i={...pr(s,e)},n=t&&t.metric_sources&&t.metric_sources.device_map&&t.metric_sources.device_map[e]||{};for(let l in n)n[l]&&(i[l]=n[l]);return i}function mr(t,s){let e=t&&t.metric_sources||{};if(Array.isArray(e.sources))return e.sources.filter(p=>p&&p.ref).map(p=>({ref:p.ref,overrides:{...p.overrides||{}},disabled:!!p.disabled}));let i=[],n=e.device_map||{},l=e.custom||{},c=p=>ie(p)?{...n[_e(p)]||{}}:{},u=e.primary||t&&t.entity;return u&&i.push({ref:u,overrides:{...c(u),...l}}),e.fallback&&e.fallback!==u&&i.push({ref:e.fallback,overrides:c(e.fallback)}),i}$._wfcMetricSources=function(){return this.config&&this.config.metric_sources||{}},$._wfcSources=function(){return mr(this.config,this.hass)},$._wfcSlotEntityForKey=function(t,s){return t?ie(t)?Ne(this.config,this.hass,_e(t))[s]||null:t:null},$._wfcMetricEntityChain=function(t){let s=[],e=i=>{i&&!s.includes(i)&&this.hass&&this.hass.states[i]&&s.push(i)};for(let i of this._wfcSources())i.disabled||(i.overrides&&i.overrides[t]&&e(i.overrides[t]),e(this._wfcSlotEntityForKey(i.ref,t)));if(typeof V.__wsfcExtraEntity=="function")try{e(V.__wsfcExtraEntity(t,this.hass,this.config))}catch{}return e(this.config&&this.config.entity),s},$._wfcCurrentMetric=function(t){for(let s of this._wfcMetricEntityChain(t)){let e=this.hass.states[s];if(e)if(s.startsWith("weather."))try{let i=ee(this.hass,e,this.config,t);if(i!=null&&i!=="")return i}catch{}else{let i=e.state;if(i!=null&&i!==""&&i!=="unknown"&&i!=="unavailable"){let n=e.attributes&&e.attributes.unit_of_measurement;try{return this.hass.formatEntityState?this.hass.formatEntityState(e):n?`${i} ${n}`:`${i}`}catch{return n?`${i} ${n}`:`${i}`}}}}return null},$._wfcCurrentMetricRaw=function(t){if(!this.hass)return null;for(let s of this._wfcMetricEntityChain(t)){let e=this.hass.states[s];if(e)if(s.startsWith("weather.")){let i=e.attributes?e.attributes[t]:null;if(i!=null&&i!=="")return i}else{let i=e.state;if(i!=null&&i!==""&&i!=="unknown"&&i!=="unavailable"){let n=Number(i);return isNaN(n)?i:n}}}return null},$._wfcMergedCurrentEntity=function(t){try{if(!t||!t.attributes)return t;let s=this.config&&this.config.entity;if(!this._wfcSources().some(u=>u.ref!==s||u.overrides&&Object.keys(u.overrides).length))return t;let n={...t.attributes},l=!1,c=["temperature",...typeof Ot<"u"?Ot:[]];for(let u of c){let p=this._wfcCurrentMetricRaw(u);p!=null&&p!==n[u]&&(n[u]=p,l=!0)}return l?{...t,attributes:n}:t}catch{return t}},$._wfcFeelsLike=function(t){let s=null;try{s=this._wfcCurrentMetricRaw("apparent_temperature")}catch{s=null}s==null&&(s=t&&t.attributes?t.attributes.apparent_temperature:null);let e=Number(s);return s==null||s===""||!Number.isFinite(e)?null:e},$._wfcMainTempEntity=function(t,s){if(!s||s.main_temperature!=="feels_like"||!t||!t.attributes)return t;let e=this._wfcFeelsLike(t);return e==null?t:{...t,attributes:{...t.attributes,temperature:e}}},$._wfcMainTempConfig=function(t){if(!t||t.main_temperature!=="feels_like"||!this.config.current||!this.config.current.temperature_entity)return this.config;if(this._wfcFeelsLike(this.hass&&this.config.entity?this.hass.states[this.config.entity]:null)==null)return this.config;let s={...this.config.current};if(delete s.temperature_entity,this.__wfcMtCfg&&this.__wfcMtCfg.src===this.config)return this.__wfcMtCfg.cfg;let e={...this.config,current:s};return this.__wfcMtCfg={src:this.config,cfg:e},e},$._wfcDetailValue=function(t,s){let e=a[t];if(!e)return null;if(e.kind==="sunrise"||e.kind==="sunset"){let i=ye(this.hass),n=e.kind==="sunrise"?i.sunrise:i.sunset;return n?ss(this.hass,n):null}try{let i=this._wfcCurrentMetric(t);return i??null}catch{return null}},$._wfcRenderDetails=function(t,s){let e=t.details||{},i=(e.items||[]).filter(u=>u.show);if(e.chips)return this._wfcRenderDetailChips(e,i,s);let n=[];if(i.forEach(u=>{let p=a[u.key];if(!p)return;let _=this._wfcDetailValue(u.key,s);if(_==null||_==="")return;let v=u.mode==="custom",C=v?u.icon_color:e.global_icon_color,z=v?u.icon_size:e.global_icon_size,D=v?u.text_color:e.global_text_color,I=v?u.text_size:e.global_text_size,Y=u.icon||p.icon||Pt&&Pt[u.key]||"mdi:information-outline",K=(C?`color:${C};`:"")+(z?`--mdc-icon-size:${z}px;width:${z}px;height:${z}px;`:""),W=(D?`color:${D};`:"")+(I?`font-size:${I}px;`:"");n.push(d`
        <div class="wsfc-detail">
          <ha-icon class="wsfc-detail-icon" .icon=${Y} style=${K}></ha-icon>
          <span class="wsfc-detail-value" style=${W}>${_}</span>
        </div>
      `)}),!n.length)return m;if((e.details_layout||"grid")==="wrap")return d`<div class="wsfc-details-section">
        <div class="wsfc-details-wrap">${n}</div>
      </div>`;let l=f(parseInt(t.details.columns,10)||2,1,4),c=`grid-template-columns:repeat(${l}, minmax(0, 1fr));`;return d`<div class="wsfc-details-section">
      <div class="wsfc-details-grid wsfc-cols-${l}" style=${c}>${n}</div>
    </div>`},$._wfcRenderDetailChips=function(t,s,e){let i=f(Number(t.chip_scale)||1,.5,2.5),l=(t.chip_pill!=null?!!t.chip_pill:t.chip_shape!=="rounded"&&t.chip_shape!=="square")?999:t.chip_radius==null?8:Number(t.chip_radius),c=t.chip_icon_source||"auto",u=t.chip_show_icon!==!1,p=t.chip_layout||"wrap",_=Math.max(0,parseInt(t.chip_columns,10)||0),v=t.chip_text_size?`${Number(t.chip_text_size)}px`:`calc(var(--ha-font-size-m, 14px) * 0.95 * ${i})`,C=t.chip_icon_size?`${Number(t.chip_icon_size)}px`:`calc(var(--ha-font-size-m, 14px) * 1.1 * ${i})`,z=`--wfc-chip-scale:${i};--wfc-chip-radius:${l}px;--wfc-chip-font:${v};--wfc-chip-icon-size:${C};`+(t.chip_bg?`--wfc-chip-bg:${t.chip_bg};`:"")+(t.chip_border_color?`--wfc-chip-border:${t.chip_border_color};`:"")+(t.chip_text_color?`--wfc-chip-text:${t.chip_text_color};`:"")+(t.chip_icon_color?`--wfc-chip-icon:${t.chip_icon_color};`:"");p==="grid"&&_>0&&(z+=`grid-template-columns:repeat(${_}, minmax(0, 1fr));`);let D=[];return s.forEach(I=>{let Y=a[I.key];if(!Y)return;let K=this._wfcDetailValue(I.key,e);if(t.chip_hide_when_off&&(K==null||K===""||K==="unknown"||K==="unavailable"))return;let W=K==null||K===""?"\u2014":K,B=Y.label||I.key,G=t.chip_show_name?`${B}: ${W}`:W,ot="";u&&c!=="none"&&(ot=c==="entity"&&I.icon||Y.icon,ot=ot||Pt&&Pt[I.key]||"mdi:information-outline"),D.push(d`
        <span class="wsfc-chip">
          ${ot?d`<ha-icon .icon=${ot}></ha-icon>`:m}
          <span class="wsfc-chip-text">${G}</span>
        </span>
      `)}),D.length?d`<div class="wsfc-details-section">
      <div class="wsfc-chips wsfc-chips-${p}" style=${z}>${D}</div>
    </div>`:m},$._wfcHourlySource=function(){let t=this._hourlyForecastEvent,s=t&&Array.isArray(t.forecast)&&t.forecast.length?t.forecast:this._hourlyForecastData;return this._wfcMergeForecast(s,"hourly")},$._wfcExtraForecastEntities=function(){let t=this.config&&this.config.entity,s=new Set,e=i=>{i&&i!==t&&typeof i=="string"&&i.startsWith("weather.")&&this.hass&&this.hass.states[i]&&s.add(i)};for(let i of this._wfcSources())i.disabled||(e(i.ref),i.overrides&&Object.values(i.overrides).forEach(e));return[...s]},$._wfcSyncForecastSources=function(){try{if(!this.hass||!this.config)return;this.__wfcSrc=this.__wfcSrc||{};let t=new Set(this._wfcExtraForecastEntities());for(let n of Object.keys(this.__wfcSrc))if(!t.has(n)){try{this.__wfcSrc[n].unsub&&this.__wfcSrc[n].unsub()}catch{}delete this.__wfcSrc[n]}let s=this.config.forecast_types||"both",e=s!=="daily",i=s!=="hourly";t.forEach(n=>{if(this.__wfcSrc[n])return;let l={unsub:null,hourly:null,daily:null};this.__wfcSrc[n]=l;let c=(u,p)=>{try{let _=this.hass.connection.subscribeMessage(v=>{l[p]=v&&Array.isArray(v.forecast)?v.forecast:null,this.requestUpdate&&this.requestUpdate()},{type:"weather/subscribe_forecast",forecast_type:u,entity_id:n},{resubscribe:!1});Promise.resolve(_).then(v=>{if(this.__wfcSrc[n]!==l){try{v&&v()}catch{}return}let C=l.unsub;l.unsub=()=>{try{C&&C()}catch{}try{v&&v()}catch{}}}).catch(()=>{})}catch{}};e&&c("hourly","hourly"),i&&c(ft&&typeof ft=="function"&&ft(this.hass.states[n])||"daily","daily")})}catch{}},$._wfcTeardownForecastSources=function(){if(this.__wfcSrc){for(let t of Object.keys(this.__wfcSrc))try{this.__wfcSrc[t].unsub&&this.__wfcSrc[t].unsub()}catch{}this.__wfcSrc={}}},$._wfcSourceForecast=function(t,s){let e=this.__wfcSrc&&this.__wfcSrc[t];return e&&e[s]||null},$._wfcMergeForecast=function(t,s){try{if(!Array.isArray(t)||!t.length)return t;let e=this.config&&this.config.entity,i=this._wfcExtraForecastEntities();if(!i.length)return t;let n={};if(i.forEach(p=>{let _=this._wfcSourceForecast(p,s);Array.isArray(_)&&_.length&&(n[p]=_.map(v=>({t:new Date(v.datetime).getTime(),fc:v})).filter(v=>!isNaN(v.t)))}),!Object.keys(n).length)return t;let l=(p,_)=>{let v=n[p];if(!v)return null;let C=null,z=1/0;for(let D of v){let I=Math.abs(D.t-_);I<z&&(z=I,C=D.fc)}return z<=90*6e4?C:null},c=Re.map(p=>p.key),u={};return c.forEach(p=>{u[p]=this._wfcMetricEntityChain(p).filter(_=>_===e||n[_])}),t.map(p=>{let _=new Date(p.datetime).getTime();if(isNaN(_))return p;let v=p;return c.forEach(C=>{for(let z of u[C]){if(z===e){if(p[C]!=null)break;continue}let D=l(z,_);if(D&&D[C]!=null){v===p&&(v={...p}),v[C]=D[C];break}}}),v})}catch{return t}},$._wfcCloudAt=function(t){let s=this._wfcHourlySource();if(!s||!s.length)return null;let e=null,i=1/0;for(let n=0;n<s.length;n++){let l=new Date(s[n].datetime);if(isNaN(l))continue;let c=Math.abs(l.getTime()-t.getTime());c<i&&(i=c,e=s[n])}return!e||i>90*6e4?null:g(e.cloud_coverage)?e.cloud_coverage/100:g(e.precipitation_probability)?e.precipitation_probability/100:null},$._wfcForecastAt=function(t){let s=this._wfcHourlySource();if(!s||!s.length)return null;let e=null,i=1/0;for(let n=0;n<s.length;n++){let l=new Date(s[n].datetime);if(isNaN(l))continue;let c=Math.abs(l.getTime()-t.getTime());c<i&&(i=c,e=s[n])}return e&&i<=90*6e4?e:null},$._wfcSunHours=function(t){t=t||{};let s=new Date(Date.now()+(Number(t.timeframe_offset_hours)||0)*36e5),e,i;if(t.timeframe_mode==="day")e=new Date(s),e.setHours(0,0,0,0),i=new Date(e.getTime()+24*36e5);else if(t.timeframe_mode==="match_arc"){let u=ye(this.hass,s);u.sunrise&&u.sunset?(e=new Date(u.sunrise.getTime()-60*6e4),i=new Date(u.sunset.getTime()+60*6e4)):(e=new Date(s),e.setHours(0,0,0,0),i=new Date(e.getTime()+24*36e5))}else{let u=f(Number(t.timeframe_hours)||24,1,72)*36e5;t.timeframe_anchor==="now_center"?(e=new Date(s.getTime()-u/2),i=new Date(s.getTime()+u/2)):(e=new Date(s),e.setMinutes(0,0,0),i=new Date(e.getTime()+u))}let n=i.getTime()-e.getTime(),l=f(Math.round(n/36e5),2,72),c=[];for(let u=0;u<=l;u++){let p=new Date(e.getTime()+n*u/l);c.push({date:p,cloud:this._wfcCloudAt(p)})}return c},$._wfcFmtTime=function(t,s){if(!(t instanceof Date)||isNaN(t))return"--";let e=re(this.hass);try{return s==="12"?t.toLocaleTimeString(e,{hour:"numeric",minute:"2-digit",hour12:!0}).replace(/^0/,""):s==="24"?t.toLocaleTimeString(e,{hour:"2-digit",minute:"2-digit",hour12:!1}):t.toLocaleTimeString(e,{hour:"2-digit",minute:"2-digit"})}catch{return t.toTimeString().slice(0,5)}},$._wfcSkyGradient=function(t){let s=this._wfcSunHours(t);if(s.length<2)return null;let{lat:e,lng:i}=ze(this.hass);if(!g(e)||!g(i))return null;let n=t.weather_adjust!==!1,l=s.length,c=[];for(let u=0;u<l;u++){let p=os(is(this.hass,s[u].date)),_=(u/(l-1)*100).toFixed(2),v=cs(p,{day_color:t.day_color,night_color:t.night_color,cloud:n?s[u].cloud:0});c.push(`${v} ${_}%`)}return{gradient:`linear-gradient(to right, ${c.join(", ")})`,hours:s}},$._wfcSunMarker=function(t,s){if(s==null)return m;let e=t.marker_color||"var(--primary-text-color)",i=f(Number(t.marker_opacity==null?100:t.marker_opacity),0,100)/100;return d`<div class="wsfc-sunpos-now" style="left:${s.toFixed(2)}%;background:${e};opacity:${i};"></div>`},$._wfcSunRiseSetMarkers=function(t,s,e,i){let{sunrise:n,sunset:l}=ye(this.hass);if(!n||!l||e<=s)return m;let c=t.ss_markers_color||"var(--wfc-sunrise-color, var(--warning-color, #ffb300))",u=f(Number(t.ss_markers_opacity==null?100:t.ss_markers_opacity),0,100)/100,p=[];return[n.getTime(),l.getTime()].forEach(_=>{if(_<s||_>e)return;let v=((_-s)/(e-s)*100).toFixed(2);p.push(d`<span class="wsfc-sunpos-ssmark" style="left:${v}%;background:${c};opacity:${u};"></span>`)}),p.length?d`<div class="wsfc-sunpos-ssmarks wsfc-sunpos-ss-${i}">${p}</div>`:m},$._wfcRenderSunPosition=function(t,s){let e=t.sun_position,i=this._wfcSkyGradient(e);if(!i)return m;let{gradient:n,hours:l}=i,c=l.length,u=e.times_position||"below";u==="center"&&(u="overlay");let p=e.ticks_position||"hidden",_=u!=="hidden",v=p!=="hidden",C=f(parseInt(e.ticks_every,10)||0,0,24),z;if(C>0&&c>1){let w=(l[c-1].date.getTime()-l[0].date.getTime())/36e5,F=w>0?w/(c-1):1;z=Math.max(1,Math.round(C/F))}else z=Math.max(1,Math.round((c-1)/8));let D=w=>(w/(c-1)*100).toFixed(2),I=[];if(_)for(let w=0;w<c;w+=z){let F;try{F=l[w].date.toLocaleTimeString(re(this.hass),{hour:"numeric"})}catch{F=l[w].date.getHours()+""}I.push(d`<span class="wsfc-sunpos-tick" style="left:${D(w)}%">${F}</span>`)}let Y=e.times_color||"var(--secondary-text-color, #9e9e9e)",K=[];if(v)for(let w=0;w<c;w+=z)K.push(d`<span class="wsfc-sunpos-mark" style="left:${D(w)}%;background:${Y};"></span>`);let W=Date.now(),B=l[0].date.getTime(),G=l[c-1].date.getTime(),Yt=W>=B&&W<=G&&G>B?f((W-B)/(G-B)*100,0,100):null,Wt=Number(e.height)||44,Rt=`font-size:${Number(e.times_font_size)||11}px;font-weight:${e.times_font_weight||"400"};`+(e.times_color?`color:${e.times_color};`:""),$t=w=>d`<div class="wsfc-sunpos-ticks${w||""}" style=${Rt}>${I}</div>`,Et=w=>d`<div class="wsfc-sunpos-marks${w||""}">${K}</div>`,q=e.ss_markers_position||"hidden",at=q!=="hidden",St=rr(e),tt={};St.forEach(w=>tt[w.key]=w.pos);let Nt=tt.temps&&tt.temps!=="hidden",jt=tt.icons&&tt.icons!=="hidden",oe=e.forecast_temp_color||e.forecast_color||"",Vt=e.forecast_icon_color||e.forecast_color||"",Bt=e.forecast_extra_color||e.forecast_color||"",Ie=!!(this.hass&&this.hass.themes&&this.hass.themes.darkMode),st=e.forecast_metric_style||{},Xt=w=>st[w]&&st[w].text_color||(w==="temps"?oe:Bt),It=w=>st[w]&&st[w].icon_color||Vt,He=w=>st[w]&&st[w].icon_size||e.forecast_icon_size,Le=w=>st[w]&&st[w].text_size||e.forecast_font_size||11,ne=w=>Ae(st[w]&&st[w].contrast||"",Ie),Jt=w=>{let F=Xt(w),M=ne(w);return`font-size:${Number(Le(w))||11}px;`+(F?`color:${F};`:"")+(M?`text-shadow:${M};`:"")},Gt=w=>{let F=It(w),M=He(w),L=ne(w);return(F?`color:${F};`:"")+(M?`--mdc-icon-size:${M}px;width:${M}px;height:${M}px;`:"")+(L?`filter:drop-shadow(${L});`:"")},ae=P.some(w=>tt[w]&&tt[w]!=="hidden"),Ft=[];if(Nt||jt||ae){let w=this._wfcHourlySource()||[];for(let F of w){let M=new Date(F.datetime);if(isNaN(M))continue;let L=M.getTime();L<B||L>G||Ft.push({t:L,fc:F})}Ft.sort((F,M)=>F.t-M.t)}let qt=G-B,ce=w=>qt>0?((w-B)/qt*100).toFixed(2):"0",Kt=(w,F)=>{let M=null,L=1/0;for(let rt of Ft){let lt=Math.abs(rt.t-w);lt<L&&(L=lt,M=rt.fc)}return L<=F?M:null},Ht={},X=w=>{let F=w==null?"":String(w);if(Ht[F])return Ht[F];let M=[];if(Ft.length||w==="ticks"||w==="midticks"){let L=w==="all"||w==="0",rt=w==="ticks",lt=w==="midticks";if(rt||lt){let bt=qt>0&&c>1?qt/(c-1)*z:36e5,ue=Math.max(bt/2,90*6e4),Ye=lt?z/2:0;for(let ut=Ye;ut<=c-1;ut+=z){let We=Math.floor(ut),_s=Math.min(c-1,Math.ceil(ut)),bs=ut-We,je=l[We].date.getTime()+(l[_s].date.getTime()-l[We].date.getTime())*bs;if(je<B||je>G)continue;let vs=(ut/(c-1)*100).toFixed(2);M.push({pct:vs,fc:Kt(je,ue)})}}else if(L)for(let bt of Ft)M.push({pct:ce(bt.t),fc:bt.fc});else{let bt=f(parseInt(w,10)||3,1,6),ue=null,Ye=bt*36e5;for(let ut of Ft)(ue==null||ut.t-ue>=Ye-6e4)&&(M.push({pct:ce(ut.t),fc:ut.fc}),ue=ut.t)}}return Ht[F]=M,M},Tt=w=>{let F=st[w]&&st[w].every;return F!=null&&F!==""?F:e.forecast_every},le=w=>{let F=X(Tt("temps"));return d`<div class="wsfc-sunpos-fc${w||""}" style=${Jt("temps")}>${F.map(M=>{let L=M.fc&&M.fc.temperature!=null?Math.round(M.fc.temperature)+"\xB0":"";return L?d`<span class="wsfc-sunpos-fc-item" style="left:${M.pct}%">${L}</span>`:m})}</div>`},Oe=w=>{let F=Gt("icons"),M=X(Tt("icons"));return d`<div class="wsfc-sunpos-fc wsfc-sunpos-fc-icons${w||""}">${M.map(L=>{let rt=L.fc&&L.fc.condition?k(L.fc.condition):"";return rt?d`<span class="wsfc-sunpos-fc-item" style="left:${L.pct}%"><ha-icon .icon=${rt} style=${F}></ha-icon></span>`:m})}</div>`},Pe=!!e.forecast_metric_detail_icons,T=(w,F)=>{let M=Gt(w),L=X(Tt(w));return d`<div class="wsfc-sunpos-fc wsfc-sunpos-fc-extra${F||""}" style=${Jt(w)}>${L.map(rt=>{let lt=rt.fc?Qr(w,rt.fc):null;if(lt==null)return m;let bt=es(w,Pe);return d`<span class="wsfc-sunpos-fc-item" style="left:${rt.pct}%">${bt?d`<ha-icon .icon=${bt} style=${M}></ha-icon>`:m}<span class="wsfc-sunpos-fc-extra-val">${lt}</span></span>`})}</div>`},H=w=>{let F=Gt("icons"),M=X(Tt("icons"));return d`<div class="wsfc-sunpos-fc wsfc-sunpos-fc-icontemp${w||""}" style=${Jt("temps")}>${M.map(L=>{let rt=L.fc&&L.fc.condition?k(L.fc.condition):"",lt=L.fc&&L.fc.temperature!=null?Math.round(L.fc.temperature)+"\xB0":"";return!rt&&!lt?m:d`<span class="wsfc-sunpos-fc-item" style="left:${L.pct}%">${rt?d`<ha-icon .icon=${rt} style=${F}></ha-icon>`:m}${lt?d`<span class="wsfc-sunpos-fc-temp-val">${lt}</span>`:m}</span>`})}</div>`},et=!!e.forecast_temp_with_icon&&Nt&&jt&&tt.temps===tt.icons,it=(w,F)=>et&&w==="icons"?H(F):w==="temps"?le(F):w==="icons"?Oe(F):T(w,F),ct=w=>St.filter(F=>F.pos===w&&!(et&&F.key==="temps")).map(F=>F.key),_t=ct("overlay"),Qt=[];_t.length===1?Qt.push(it(_t[0]," wsfc-sunpos-fc-ovl wsfc-sunpos-fc-ovl-center")):_t.forEach((w,F)=>{let M=F===0?" wsfc-sunpos-fc-ovl-top":F===_t.length-1?" wsfc-sunpos-fc-ovl-bottom":" wsfc-sunpos-fc-ovl-center";Qt.push(it(w," wsfc-sunpos-fc-ovl"+M))});let fe=ct("above").map(w=>it(w)),Ue=ct("below").reverse().map(w=>it(w));return d`
      <div class="wsfc-sunpos-section">
        ${fe}
        ${at&&q==="above"?this._wfcSunRiseSetMarkers(e,B,G,"row"):m}
        ${v&&p==="above"?Et():m}
        ${_&&u==="above"?$t():m}
        <div class="wsfc-sunpos-bar" style="height:${Wt}px;background:${n}">
          ${at&&q==="overlay"?this._wfcSunRiseSetMarkers(e,B,G,"overlay"):m}
          ${this._wfcSunMarker(e,Yt)}
          ${v&&p==="overlay"?Et(" wsfc-sunpos-marks-center"):m}
          ${_&&u==="overlay"?$t(" wsfc-sunpos-ticks-center"):m}
          ${Qt}
        </div>
        ${_&&u==="below"?$t():m}
        ${v&&p==="below"?Et():m}
        ${at&&q==="below"?this._wfcSunRiseSetMarkers(e,B,G,"row"):m}
        ${Ue}
      </div>
    `},$._wfcArcWindow=function(t,s,e){let i=t.timeframe_mode||"sunrise_sunset",n=Date.now()+(Number(t.timeframe_offset_hours)||0)*36e5;if(i==="day"){let l=new Date(n);return l.setHours(0,0,0,0),{t0:l.getTime(),t1:l.getTime()+24*36e5}}if(i==="hours"){let l=f(Number(t.timeframe_hours)||24,1,72)*36e5;if(t.timeframe_anchor==="now_center")return{t0:n-l/2,t1:n+l/2};let c=new Date(n);return c.setMinutes(0,0,0),{t0:c.getTime(),t1:c.getTime()+l}}return{t0:s,t1:e}},$._wfcRenderSunArc=function(t,s){let e=t.sun_arc,{sunrise:i,sunset:n}=ye(this.hass,new Date(Date.now()+(Number(e.timeframe_offset_hours)||0)*36e5));if(!i||!n)return m;let l=Date.now(),c=i.getTime(),u=n.getTime(),p=u-c,_;if(e.baseline_mode==="sky"&&t.sun_position){let T=this._wfcSunHours(t.sun_position);T&&T.length>=2&&(_={t0:T[0].date.getTime(),t1:T[T.length-1].date.getTime()})}_||(_=this._wfcArcWindow(e,c,u));let v=_.t0,C=_.t1,z=C-v||1,D=T=>f((T-v)/z,0,1),I=100,Y=78,K=14,W=D(c),B=D(u),G=B-W,ot=T=>{if(G<=0||T<=W||T>=B)return Y;let H=(T-W)/G;return Y-(Y-K)*(1-Math.pow(2*H-1,2))},Yt=96,Wt="";for(let T=0;T<=Yt;T++){let H=T/Yt;Wt+=(T===0?"M":"L")+(H*I).toFixed(2)+" "+ot(H).toFixed(2)+" "}let Rt=l>=v&&l<=C,$t=l>=c&&l<=u,Et=D(l),q=(Et*100).toFixed(2),at=(ot(Et)/I*100).toFixed(2),St=Number(e.height)||90,tt=e.time_format||"auto",Nt=e.tick_color||"var(--secondary-text-color, #9e9e9e)",jt=[];{let T=new Date(v);T.setMinutes(0,0,0),T.getTime()<v&&T.setTime(T.getTime()+36e5);for(let H=T.getTime();H<=C;H+=36e5)jt.push(D(H))}let oe=[];e.show_arc_ticks&&jt.forEach(T=>{if(T<=0||T>=1)return;let H=(T*I).toFixed(2),et=ot(T);oe.push(j`<line x1="${H}" y1="${(et-2.5).toFixed(2)}" x2="${H}" y2="${(et+2.5).toFixed(2)}" stroke="${Nt}" stroke-width="0.6"></line>`)});let Vt=[];e.show_base_ticks&&jt.forEach(T=>{let H=(T*I).toFixed(2);Vt.push(j`<line x1="${H}" y1="${Y}" x2="${H}" y2="${Y+3}" stroke="${Nt}" stroke-width="0.6"></line>`)});let Bt=e.sunrise_sunset_ticks||"none",Ie=Bt==="arc"||Bt==="both",st=Bt==="base"||Bt==="both",Xt=[];c>=v&&c<=C&&Xt.push(D(c)),u>=v&&u<=C&&Xt.push(D(u)),Ie&&Xt.forEach(T=>{let H=(T*I).toFixed(2),et=ot(T);oe.push(j`<line x1="${H}" y1="${(et-4.5).toFixed(2)}" x2="${H}" y2="${(et+4.5).toFixed(2)}" stroke="${Nt}" stroke-width="1.4"></line>`)}),st&&Xt.forEach(T=>{let H=(T*I).toFixed(2);Vt.push(j`<line x1="${H}" y1="${(Y-2).toFixed(2)}" x2="${H}" y2="${Y+6}" stroke="${Nt}" stroke-width="1.4"></line>`)});let It=m;if(Rt){let T="wsfc-sunarc-sun"+($t?"":" wsfc-sunarc-sun-night"),H=`left:${q}%;top:${at}%;`;if(!$t&&e.night_moon&&e.moon_icon==="phase"){let et=gt.getMoonIllumination(new Date).phase,it=10,ct=11,_t=Math.cos(et*2*Math.PI),Qt=Math.abs(_t)*it,fe=et<.5?1:0,Ue=`M${ct} ${ct-it} A${it} ${it} 0 0 ${fe} ${ct} ${ct+it} A${Qt} ${it} 0 0 ${_t>0?1-fe:fe} ${ct} ${ct-it} Z`;It=d`<span class="${T} wsfc-sunarc-sun-icon wsfc-sunarc-moon-icon" style=${H}><svg viewBox="0 0 22 22" width="22" height="22" style="display:block"><circle cx="11" cy="11" r="10" fill="#2b2f36" stroke="rgba(255,255,255,.35)" stroke-width=".8"></circle><path d=${Ue} fill="#e9e6d6"></path></svg></span>`}else if(!$t&&e.night_moon){let et=e.moon_icon||"mdi:weather-night";It=d`<ha-icon class="${T} wsfc-sunarc-sun-icon wsfc-sunarc-moon-icon" .icon=${et} style=${H}></ha-icon>`}else e.sun_icon?It=d`<ha-icon class="${T} wsfc-sunarc-sun-icon" .icon=${e.sun_icon} style=${H}></ha-icon>`:It=d`<span class="${T} wsfc-sunarc-sun-dot" style=${H}></span>`}let He=`font-size:${Number(e.time_font_size)||13}px;font-weight:${e.time_font_weight||"600"};`+(e.time_color?`color:${e.time_color};`:""),Le=`font-size:${Number(e.caption_font_size)||11}px;font-weight:${e.caption_font_weight||"400"};`+(e.caption_color?`color:${e.caption_color};`:""),ne=e.show_times!==!1,Jt=e.show_captions!==!1,Gt=!!e.show_ss_icons,ae=e.ss_icon_position||"left",Ft=(e.ss_icon_color?`color:${e.ss_icon_color};`:"")+(e.ss_icon_size?`--mdc-icon-size:${e.ss_icon_size}px;width:${e.ss_icon_size}px;height:${e.ss_icon_size}px;`:""),qt=T=>{if(!Gt)return m;let H=T==="sunrise"?e.sunrise_icon||"mdi:weather-sunset-up":e.sunset_icon||"mdi:weather-sunset-down";return d`<ha-icon class="wsfc-sunarc-ssicon" .icon=${H} style=${Ft}></ha-icon>`},ce=(T,H,et,it)=>{let ct=d`<div class="wsfc-sunarc-endtext">
        ${ne?d`<div class="wsfc-sunarc-time" style=${He}>${T}</div>`:m}
        ${Jt?d`<div class="wsfc-sunarc-cap" style=${Le}>${H}</div>`:m}
      </div>`,_t=qt(it);return d`<div class="wsfc-sunarc-end${et?" wsfc-sunarc-right":""}">
        <div class="wsfc-sunarc-endinner" style="flex-direction:${ae==="above"?"column":ae==="below"?"column-reverse":ae==="right"?"row-reverse":"row"};">${_t}${ct}</div>
      </div>`},Kt=ne||Jt||Gt,Ht=Kt?d`<div class="wsfc-sunarc-labels">
          ${ce(this._wfcFmtTime(i,tt),"sunrise",!1,"sunrise")}
          ${ce(this._wfcFmtTime(n,tt),"sunset",!0,"sunset")}
        </div>`:m,X=e.labels_position;X==="below"||X==null?X=0:X==="above"?X=100:X==="mid"?X=50:X=f(Number(X),0,100);let Tt=e.baseline_mode==="sky"&&t.sun_position,le=Tt?this._wfcRenderSunPosition(t,s):m,Oe=Tt&&le!==m?m:j`<line class="wsfc-sunarc-horizon" x1="0" y1="${Y}" x2="${I}" y2="${Y}"></line>`,Pe=d`
      <div class="wsfc-sunarc-svg-wrap" style="height:${St}px">
        <svg class="wsfc-sunarc-svg" viewBox="0 0 ${I} 100" preserveAspectRatio="none">
          ${Oe}
          <path class="wsfc-sunarc-path" d=${Wt.trim()}></path>
          ${oe}
          ${Vt}
        </svg>
        ${It}
        ${Kt&&X>0&&X<100?d`<div class="wsfc-sunarc-overlay" style="top:${(100-X).toFixed(1)}%;transform:translateY(-50%);">${Ht}</div>`:m}
      </div>
    `;return d`
      <div class="wsfc-sunarc-section">
        ${Kt&&X>=100?Ht:m}
        ${Pe}
        ${Tt&&le!==m?d`<div class="wsfc-sunarc-skywrap" style="margin-top:${(-((100-Y)/100)*St).toFixed(1)}px;">${le}</div>`:m}
        ${Kt&&X<=0?Ht:m}
      </div>
    `},$._wfcStyleTag=function(){return d`<style>
      /* The stock card centers content vertically (justify-content:center); with
         our variable number of sections that makes content spill out the top of
         the ha-card. Pin to the top and let height grow naturally. */
      ha-card {
        justify-content: flex-start !important;
        height: auto !important;
      }
      .wsfc-container { height: auto; }
      /* "None" for the sub-header metric: hide the base secondary-info line
         outright (bulletproof regardless of the base component internals). */
      wsfc-current-weather.wsfc-hide-secondary .wsfc-current-secondary-info { display: none !important; }
      .wsfc-details-section { pointer-events: auto; padding: 0 var(--ha-space-4, 16px); }
      .wsfc-details-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px 24px;
        color: var(--primary-text-color);
      }
      /* Wrap layout: metrics flow left-to-right and wrap. */
      .wsfc-details-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 24px;
        color: var(--primary-text-color);
      }
      .wsfc-detail { display: flex; align-items: center; gap: 8px; min-width: 0; }
      /* In a 2-column layout, mirror the right column (icon on the outside),
         matching the classic weather-card look. Other column counts stay
         left-aligned for legibility. */
      .wsfc-details-grid.wsfc-cols-2 .wsfc-detail:nth-child(2n) {
        flex-direction: row-reverse;
        text-align: right;
      }
      .wsfc-detail-icon { color: var(--paper-item-icon-color, var(--state-icon-color)); flex: 0 0 auto; }
      .wsfc-detail-value {
        font-weight: 300;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Weather Metrics "chips" display (easy-entity-styler-card style). One
         shared style set; layout wrap / column / grid. */
      .wsfc-chips { display: flex; flex-direction: row; flex-wrap: wrap; align-items: center; gap: 8px; }
      /* Grid: auto-fit columns by default; a fixed count is applied inline via
         grid-template-columns when the user sets one. */
      .wsfc-chips.wsfc-chips-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        align-items: center;
      }
      .wsfc-chips.wsfc-chips-grid .wsfc-chip { width: 100%; justify-content: center; box-sizing: border-box; }
      .wsfc-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: var(--wfc-chip-font, calc(var(--ha-font-size-m, 14px) * 0.95 * var(--wfc-chip-scale, 1)));
        font-weight: 600;
        padding: calc(3px * var(--wfc-chip-scale, 1)) calc(10px * var(--wfc-chip-scale, 1));
        border-radius: var(--wfc-chip-radius, 999px);
        background: var(--wfc-chip-bg, var(--secondary-background-color, rgba(255,255,255,0.06)));
        border: 1px solid var(--wfc-chip-border, var(--divider-color, #444));
        color: var(--wfc-chip-text, var(--primary-text-color, #e1e1e1));
        flex-shrink: 0;
      }
      .wsfc-chip ha-icon {
        --mdc-icon-size: var(--wfc-chip-icon-size, calc(var(--ha-font-size-m, 14px) * 1.1 * var(--wfc-chip-scale, 1)));
        color: var(--wfc-chip-icon, var(--wfc-chip-text, var(--paper-item-icon-color, var(--state-icon-color))));
      }
      .wsfc-chip-text { white-space: nowrap; }

      .wsfc-sunpos-section { pointer-events: auto; padding: 0 var(--ha-space-4, 16px); }
      .wsfc-sunpos-bar {
        position: relative;
        width: 100%;
        border-radius: 8px;
        overflow: hidden;
      }
      .wsfc-sunpos-now {
        position: absolute;
        top: -2px;
        bottom: -2px;
        width: 2px;
        transform: translateX(-1px);
        background: var(--primary-text-color);
        box-shadow: 0 0 4px rgba(0, 0, 0, 0.6);
      }
      .wsfc-sunpos-ticks {
        position: relative;
        height: 16px;
        margin-top: 2px;
        font-size: 11px;
        color: var(--secondary-text-color);
      }
      .wsfc-sunpos-ticks-center {
        position: absolute;
        inset: 0;
        height: auto;
        margin: 0;
        display: flex;
        align-items: center;
        color: #fff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
        pointer-events: none;
      }
      .wsfc-sunpos-ticks-center .wsfc-sunpos-tick { top: 50%; transform: translate(-50%, -50%); }
      .wsfc-sunpos-tick {
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
      }
      /* Actual tick MARKS (short vertical lines), independent of the text labels. */
      .wsfc-sunpos-marks {
        position: relative;
        height: 6px;
        margin: 2px 0;
      }
      .wsfc-sunpos-marks-center { position: absolute; inset: 0; height: auto; margin: 0; pointer-events: none; }
      .wsfc-sunpos-mark {
        position: absolute;
        top: 0;
        width: 1px;
        height: 6px;
        transform: translateX(-50%);
        background: var(--secondary-text-color, #9e9e9e);
      }
      .wsfc-sunpos-marks-center .wsfc-sunpos-mark { top: 50%; height: 40%; transform: translate(-50%, -50%); }
      /* Sunrise & sunset markers on the Sky bar. */
      .wsfc-sunpos-ssmarks { position: relative; height: 8px; margin: 2px 0; }
      .wsfc-sunpos-ss-overlay { position: absolute; inset: 0; height: auto; margin: 0; pointer-events: none; }
      .wsfc-sunpos-ssmark {
        position: absolute;
        top: 0;
        width: 2px;
        height: 8px;
        transform: translateX(-50%);
        border-radius: 1px;
        background: var(--wfc-sunrise-color, var(--warning-color, #ffb300));
      }
      .wsfc-sunpos-ss-overlay .wsfc-sunpos-ssmark { top: 0; bottom: 0; height: auto; }
      /* Forecast temps / condition icons aligned along the bar. */
      .wsfc-sunpos-fc {
        position: relative;
        height: 18px;
        margin: 2px 0;
        color: var(--primary-text-color);
      }
      .wsfc-sunpos-fc.wsfc-sunpos-fc-icons { height: 26px; }
      .wsfc-sunpos-fc-item {
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
        display: flex;
        align-items: center;
      }
      .wsfc-sunpos-fc-item ha-icon { color: var(--paper-item-icon-color, var(--state-icon-color)); }
      /* Extra-attribute row: small icon + value pair per sample point. */
      .wsfc-sunpos-fc-extra { height: 20px; }
      .wsfc-sunpos-fc-extra .wsfc-sunpos-fc-item { gap: 2px; }
      .wsfc-sunpos-fc-extra-val { line-height: 1; }
      /* Combined condition-icon + temperature row. */
      .wsfc-sunpos-fc-icontemp { height: 26px; }
      .wsfc-sunpos-fc-icontemp .wsfc-sunpos-fc-item { gap: 3px; }
      .wsfc-sunpos-fc-temp-val { line-height: 1; }
      /* Overlay-on-bar forecast rows: absolutely positioned inside the bar,
         with a readable shadow so text/icons stand out against the gradient. */
      .wsfc-sunpos-fc-ovl {
        position: absolute;
        left: 0;
        right: 0;
        height: auto;
        margin: 0;
        pointer-events: none;
        color: #fff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
      }
      .wsfc-sunpos-fc-ovl.wsfc-sunpos-fc-icons { height: auto; }
      .wsfc-sunpos-fc-ovl .wsfc-sunpos-fc-item { top: 50%; transform: translate(-50%, -50%); }
      .wsfc-sunpos-fc-ovl .wsfc-sunpos-fc-item ha-icon {
        color: #fff;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.8));
      }
      .wsfc-sunpos-fc-ovl-top { top: 4px; }
      .wsfc-sunpos-fc-ovl-top .wsfc-sunpos-fc-item { top: 0; transform: translate(-50%, 0); }
      .wsfc-sunpos-fc-ovl-bottom { bottom: 4px; }
      .wsfc-sunpos-fc-ovl-bottom .wsfc-sunpos-fc-item { top: auto; bottom: 0; transform: translate(-50%, 0); }
      .wsfc-sunpos-fc-ovl-center { top: 50%; }
      .wsfc-sunpos-fc-ovl-center .wsfc-sunpos-fc-item { top: 0; transform: translate(-50%, -50%); }

      .wsfc-sunarc-section { pointer-events: auto; padding: 0 var(--ha-space-4, 16px); }
      .wsfc-sunarc-svg-wrap { position: relative; width: 100%; }
      .wsfc-sunarc-svg { width: 100%; height: 100%; display: block; overflow: visible; position: absolute; inset: 0; }
      .wsfc-sunarc-horizon { stroke: var(--divider-color, #b9b9b9); stroke-width: 1; }
      .wsfc-sunarc-path {
        fill: none;
        stroke: var(--secondary-text-color, #9e9e9e);
        stroke-width: 1.5;
        stroke-dasharray: 2 4;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
      }
      /* Sun marker as an HTML overlay so it stays a perfect circle regardless
         of the SVG's non-uniform horizontal stretch (fixes the oval sun). */
      .wsfc-sunarc-sun {
        position: absolute;
        transform: translate(-50%, -50%);
        pointer-events: none;
        color: var(--wfc-sunrise-color, var(--warning-color, #ffb300));
      }
      .wsfc-sunarc-sun-night { color: var(--secondary-text-color, #9e9e9e); }
      .wsfc-sunarc-sun-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: currentColor;
      }
      .wsfc-sunarc-sun-icon { --mdc-icon-size: 22px; width: 22px; height: 22px; }
      /* Sky-brightness baseline strip (replaces the horizon line when enabled). */
      .wsfc-sunarc-skybase {
        position: absolute;
        left: 0;
        right: 0;
        height: 10px;
        transform: translateY(-50%);
        border-radius: 3px;
      }
      .wsfc-sunarc-labels {
        display: flex;
        justify-content: space-between;
        margin-top: 2px;
      }
      .wsfc-sunarc-end { text-align: left; }
      .wsfc-sunarc-right { text-align: right; }
      .wsfc-sunarc-time { font-weight: 600; color: var(--primary-text-color); font-size: 13px; }
      .wsfc-sunarc-cap { font-size: 11px; color: var(--secondary-text-color); }
      .wsfc-sunarc-endinner { display: flex; align-items: center; gap: 6px; }
      .wsfc-sunarc-right .wsfc-sunarc-endinner { justify-content: flex-end; }
      .wsfc-sunarc-ssicon { color: var(--wfc-sunrise-color, var(--warning-color, #ffb300)); flex: 0 0 auto; }
      /* Overlaid (mid) labels. */
      .wsfc-sunarc-overlay {
        position: absolute;
        left: 0;
        right: 0;
        pointer-events: none;
        padding: 0 var(--ha-space-4, 16px);
      }
      .wsfc-sunarc-overlay .wsfc-sunarc-labels { margin: 0; }

      /* Sky-Brightness bar used as the arc's baseline. Strip the nested section's
         own horizontal padding so the bar spans the FULL arc width (the upward
         margin that closes the gap under the baseline is applied inline, since
         it depends on the arc height). */
      .wsfc-sunarc-skywrap .wsfc-sunpos-section { padding-left: 0; padding-right: 0; }

      /* Flush (edge-to-edge) sections. Three INDEPENDENT axes, each on the
         section WRAPPER so the negative margins cancel the flex gap (top/bottom)
         or the card's horizontal padding (edges). None implies the others. */
      .wsfc-flush-top { margin-top: calc(-1 * var(--wfc-component-gap, 12px)); }
      .wsfc-flush-bottom { margin-bottom: calc(-1 * var(--wfc-component-gap, 12px)); }
      .wsfc-flush-edges {
        margin-left: calc(-1 * var(--card-padding, 16px));
        margin-right: calc(-1 * var(--card-padding, 16px));
      }
      /* First/last flush section also reaches the card's own top/bottom padding. */
      .wsfc-container > .wsfc-flush-top:first-child { margin-top: calc(-1 * var(--card-padding, 16px)); }
      .wsfc-container > .wsfc-flush-bottom:last-child { margin-bottom: calc(-1 * var(--card-padding, 16px)); }
      /* Edge flush drops the inner section's side padding + bar rounding. */
      .wsfc-flush-edges .wsfc-sunpos-section,
      .wsfc-flush-edges .wsfc-sunarc-section {
        padding-left: 0 !important;
        padding-right: 0 !important;
      }
      .wsfc-flush-edges .wsfc-sunpos-bar { border-radius: 0; }

      /* Per-section Title row. */
      .wsfc-title-row {
        display: flex;
        align-items: center;
        padding: 0 var(--ha-space-4, 16px);
      }
      .wsfc-title-zone { display: flex; align-items: center; gap: 8px; }
      .wsfc-title-left { flex: 1 1 0; justify-content: flex-start; }
      .wsfc-title-center { flex: 1 1 0; justify-content: center; }
      .wsfc-title-right { flex: 1 1 0; justify-content: flex-end; }
      .wsfc-title-icon { color: var(--paper-item-icon-color, var(--state-icon-color)); flex: 0 0 auto; }
      .wsfc-title-text { color: var(--primary-text-color); }

      /* Explicit current-weather header sizes (override the base container-query
         that otherwise shrinks state/temperature). Applied only when the user
         sets a size. !important beats the base @container rule. */
      .wsfc-hdr-sized .wsfc-current-state { font-size: var(--wfc-hdr-state, inherit) !important; }
      .wsfc-hdr-sized .wsfc-current-temperature { font-size: var(--wfc-hdr-temp, inherit) !important; }
      .wsfc-hdr-secsized .wsfc-current-secondary-info { font-size: var(--wfc-hdr-sec) !important; line-height: 1.2; }
      .wsfc-hdr-secsized .wsfc-current-secondary-info .wsfc-current-secondary-value { font-size: inherit !important; line-height: inherit; }
      .wsfc-hdr-secsized .wsfc-current-secondary-icon { width: 1.25em !important; height: 1.25em !important; --mdc-icon-size: 1.25em !important; }

      /* Digital clock in the Current Weather section. */
      .wsfc-cur-stack { display: flex; flex-direction: column; gap: 6px; width: 100%; }
      .wsfc-cur-row { display: flex; align-items: center; gap: 12px; width: 100%; }
      .wsfc-cur-grow { flex: 1; min-width: 0; }
      /* When a clock shares the current row, keep the weather block compact and
         LEFT-packed: icon, then condition text, then temperature — all grouped
         to the left so the temperature no longer stretches to the block's right
         edge and collide with the clock. */
      .wsfc-cur-row-clocked .wsfc-current-conditions {
        justify-content: flex-start;
        gap: 10px;
      }
      /* Don't let the name/state cell grow and shove the temperature rightward. */
      .wsfc-cur-row-clocked .wsfc-name-state { flex: 0 1 auto; min-width: 0; }
      /* Temperature sits right after the condition, left-aligned, not far-right. */
      .wsfc-cur-row-clocked .wsfc-current-primary-secondary { align-items: flex-start; flex: 0 0 auto; }
      /* Above/below bands: a 3-cell row (left / center / right). */
      .wsfc-clock-band { display: flex; width: 100%; align-items: center; }
      .wsfc-clock-band-cell { display: flex; align-items: center; }
      .wsfc-cb-left { flex: 1; justify-content: flex-start; }
      .wsfc-cb-center { flex: 1; justify-content: center; }
      .wsfc-cb-right { flex: 1; justify-content: flex-end; }
      .wsfc-clock { display: flex; flex-direction: column; align-items: center; line-height: 1.05; flex: 0 0 auto; }
      .wsfc-clock.wsfc-clock-al-left { align-items: flex-start; text-align: left; }
      .wsfc-clock.wsfc-clock-al-right { align-items: flex-end; text-align: right; }
      .wsfc-clock-time { color: var(--primary-text-color); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .wsfc-clock-date { color: var(--secondary-text-color); white-space: nowrap; }
    </style>`},globalThis.__wsfcSectionsScope={WFC_BUILD:b,WFC_DATE_FORMATS:Me,WFC_DETAILS:a,WFC_DEVICE_PREFIX:De,WFC_LABEL:o,WFC_METRIC_CATALOG:Re,WFC_METRIC_LABELS:Ut,WFC_METRIC_POSITIONS:Kr,WFC_SKY_EXTRA_KEYS:P,clamp:f,wfcAutoMapDevice:pr,wfcDefaultConfig:or,wfcDeviceEntities:be,wfcDeviceIdOf:_e,wfcExtraKeys:nt,wfcIsDeviceRef:ie,wfcLabelsPosNum:rs,wfcMetrics:rr,wfcNormalizeSources:mr,wfcResolve:se,wfcResolveDeviceMap:Ne,wfcToYaml:Ce},console.info(`%cWEATHER-STATION-FLEX-CARD%c flex sections loaded (Weather Flex sections ${b})`,"color: orange; font-weight: bold; background: black","color: white; font-weight: bold; background: dimgray"),window.__WSFC_SECTIONS_BUILD=b,V.__wfcResolve=se,V.__wfcBuild=b})();var ge=V.prototype,Xr=(b,y)=>({config:b,hass:y,_wfcSources:ge._wfcSources,_wfcSlotEntityForKey:ge._wfcSlotEntityForKey,_wfcMetricEntityChain:ge._wfcMetricEntityChain});function Ze(b,y,r){return!b||!y?[]:ge._wfcMetricEntityChain.call(Xr(b,y),r)}function tr(b,y,r){return Ze(b,y,r).find(o=>!o.startsWith("weather."))||null}function js(b,y,r){for(let o of Ze(b,y,r)){let a=y.states[o];if(a){if(o.startsWith("weather.")){let h=a.attributes?.[r];if(h!=null&&h!=="")return{value:Number(h),unit:Vs(a,r),entity:o}}else if(!["unknown","unavailable",""].includes(a.state)){let h=Number(a.state);return{value:isNaN(h)?a.state:h,unit:a.attributes?.unit_of_measurement||"",entity:o}}}}return null}function Vs(b,y){let r=b.attributes||{};return/temperature|dew_point/.test(y)?r.temperature_unit||"":/wind/.test(y)&&y!=="wind_bearing"?r.wind_speed_unit||"":y==="pressure"?r.pressure_unit||"":y==="humidity"||y==="cloud_coverage"?"%":""}function Bs(b,y,r,o,a=o){return b?.entities?.[a]||tr(y,r,o)}var Vr=new WeakMap;function Te(b,y){let r=y?.devices||{},o=JSON.stringify(b?.metric_sources?.sources||[]),a=Vr.get(r);return a&&a.hass!==y&&(a.hass=y,Object.keys(r).length!==a.size0&&(a=null)),a||(a=new Map,a.size0=Object.keys(r).length,a.hass=y,Vr.set(r,a)),a.has(o)||a.set(o,Xs(b,y)),a.get(o)}function Xs(b,y){let r=[],o=y?.devices||{};for(let a of b?.metric_sources?.sources||[]){if(a.disabled||typeof a.ref!="string"||!a.ref.startsWith("device:"))continue;let h=a.ref.slice(7);r.includes(h)||r.push(h);let f=o[h]?.config_entries||[];for(let[g,E]of Object.entries(o))!r.includes(g)&&(E.config_entries||[]).some(k=>f.includes(k))&&r.push(g)}return r}var Br=new WeakMap;function er(b,y){let r=b?.entities;if(!r)return[];let o=Br.get(r);if(o&&o.hass!==b&&(o.hass=b,Object.keys(r).length!==o.size0&&(o=null)),!o){o=new Map;for(let a in r){let h=r[a]?.device_id;h&&(o.has(h)||o.set(h,[]),o.get(h).push(a))}o.size0=Object.keys(r).length,o.hass=b,Br.set(r,o)}return o.get(y)||[]}function Jr(b,y){return Te(b,y).flatMap(r=>er(y,r))}function Js(b,y,r){let o=Jr(b,y).filter(a=>{let h=y.states[a];return h&&r.test(`${a} ${h.attributes?.friendly_name||""}`)});return o.find(a=>!/indoor|inside/i.test(a))||o[0]||null}var Gs=new Set(["ecowitt","ecowitt_local","ha_ecowitt_iot"]);function Gr(b,y,r={}){let o=[...Te(b,y)];for(let a of Array.isArray(r.devices)?r.devices:[])a&&!o.includes(a)&&o.push(a);if(r.include_ecowitt!==!1){let a=y?.entities||{};for(let h in a){let f=a[h];f?.device_id&&Gs.has(f.platform)&&!o.includes(f.device_id)&&o.push(f.device_id)}}return o}function qs(b,y,r,{unit:o,avoid:a}={}){let h=new Set(Te(b,y)),f=null,g=-1;for(let E of Gr(b,y))for(let k of er(y,E)){let A=y.states[k];if(!A)continue;let O=`${k} ${A.attributes?.friendly_name||""}`;if(!r.test(O)||a&&a.test(O))continue;let N=0;k.startsWith("binary_sensor.")||(N+=4),o&&o.test(A.attributes?.unit_of_measurement||"")&&(N+=2),h.has(E)&&(N+=1),/indoor|inside/i.test(O)&&(N-=3),["unavailable","unknown"].includes(A.state)&&(N-=1),N>g&&(f=k,g=N)}return f}function qr(b,y){let r=y&&b?.states?.[y];if(!r||["unknown","unavailable",""].includes(r.state))return null;let o=Number(r.state);return{value:isNaN(o)?r.state:o,unit:r.attributes?.unit_of_measurement||"",entity:y}}function Ks(b,y){let o=["temperature","humidity","wind_speed","pressure"].map(h=>tr(b,y,h)).filter(Boolean);if(!o.length)return"unconfigured";let a=o.filter(h=>qr(y,h)!=null).length;return a===o.length?"online":a?"partial":"offline"}function Qs(b,y,r,o){return!r||!y?null:ge._wfcSlotEntityForKey.call(Xr(b,y),r,o)||null}var Zs={ecowitt:"Ecowitt",ecowitt_local:"Ecowitt Local",ha_ecowitt_iot:"Ecowitt Official",openweathermap:"OpenWeatherMap",pirateweather:"Pirate Weather",nws:"National Weather Service",met:"Met.no",accuweather:"AccuWeather",wunderground:"Weather Underground",weatherunderground:"Weather Underground",wundergroundpws:"Weather Underground PWS",tomorrowio:"Tomorrow.io",template:"Template",airnow:"AirNow",pollenlevels:"Pollen Levels (Google)",kleenex_pollenradar:"Kleenex Pollen Radar",silam_pollen:"SILAM Pollen"};function ti(b,y){let r=y&&b?.entities?.[y]?.platform;return r?Zs[r]||r.replace(/_/g," ").replace(/\b\w/g,o=>o.toUpperCase()):""}export{dt as a,V as b,Ws as c,tr as d,js as e,Bs as f,er as g,Jr as h,Js as i,Gr as j,qs as k,qr as l,Ks as m,ti as n,ei as o};
