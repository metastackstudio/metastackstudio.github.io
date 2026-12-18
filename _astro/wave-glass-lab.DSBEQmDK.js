import{i as ea,W as ta,M as yo,O as Eo,r as Ga,p as aa,w as oa,a as qa,b as ra,d as Lo,c as Ha,e as yt,f as xo,g as ko,H as Ao,h as He,j as To,k as Ro,o as _o}from"./wave-glass-storage.u4pKp7Kv.js";const ae=12,$a=[{x:.72,y:.28,r:.55,g:.62,b:.95,falloff:28,strength:.5},{x:.22,y:.72,r:.92,g:.5,b:.42,falloff:22,strength:.4}];function $e(o){return o.map(t=>({...t}))}function Ae(o,t,n){const i=u=>Math.round(Math.min(1,Math.max(0,u))*255),c=u=>i(u).toString(16).padStart(2,"0");return`#${c(o)}${c(t)}${c(n)}`}function Et(o){const t=o.replace("#","").trim();if(t.length!==6)return[.5,.5,.5];const n=Number.parseInt(t,16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function Wa(o,t){const n=Math.random(),i=.45+.5*Math.abs(Math.sin(n*6.28)),c=.4+.45*Math.abs(Math.sin((n+.33)*6.28)),u=.4+.5*Math.abs(Math.sin((n+.66)*6.28));return{x:o,y:t,r:i,g:c,b:u,falloff:24,strength:.45}}function Mo(o){const t=Math.min(o.length,ae),n=new Float32Array(ae*2),i=new Float32Array(ae*3),c=new Float32Array(ae),u=new Float32Array(ae);for(let d=0;d<t;d++){const l=o[d];n[d*2]=l.x,n[d*2+1]=l.y,i[d*3]=l.r,i[d*3+1]=l.g,i[d*3+2]=l.b,c[d]=l.falloff,u[d]=l.strength}return{count:t,centers:n,colors:i,falloffs:c,strengths:u}}function wt(o,t,n){const i=o.getBoundingClientRect();if(!i.width||!i.height)return{x:.5,y:.5};const c=(t-i.left)/i.width,u=1-(n-i.top)/i.height;return{x:Math.min(1,Math.max(0,c)),y:Math.min(1,Math.max(0,u))}}function Xa(o,t,n){let c=-1,u=.06;for(let d=0;d<o.length;d++){const l=o[d],f=(t.x-l.x)*n,S=t.y-l.y,b=Math.hypot(f,S);b<u&&(u=b,c=d)}return c}const za=[{key:"x",label:"X",min:0,max:1,step:.005},{key:"y",label:"Y",min:0,max:1,step:.005},{key:"falloff",label:"Tightness",min:6,max:80,step:1},{key:"strength",label:"Strength",min:0,max:1,step:.01}];function ke(o,t,n,i,c,u){o.innerHTML="";const d=n();for(let l=0;l<d.length;l++){const f=d[l],S=document.createElement("details");S.className="orb-card",S.dataset.orbCard=String(l),S.open=l===i(),l===i()&&S.classList.add("orb-card--selected"),S.style.setProperty("--orb-accent",Ae(f.r,f.g,f.b));const b=document.createElement("summary");b.innerHTML=`<span class="orb-card__chev" aria-hidden="true"></span><span class="orb-card__badge" aria-hidden="true"><span class="orb-card__swatch"></span></span><span class="orb-card__meta"><span class="orb-card__title">Backdrop orb</span><span class="orb-card__sub">Gaussian color blob</span><span class="orb-card__peek" data-orb-peek="${l}"></span></span><span class="orb-card__chip" data-orb-chip="${l}">Active</span>`,b.addEventListener("click",()=>{c(l),u()});const x=document.createElement("div");x.className="orb-card__body";const h=document.createElement("label");h.className="orb-control orb-control--color",h.innerHTML='<span class="orb-control__name">Color</span>';const N=document.createElement("div");N.className="orb-control__color";const a=document.createElement("input");a.type="color",a.value=Ae(f.r,f.g,f.b),a.dataset.orb=String(l),a.dataset.field="color",a.setAttribute("aria-label",`Orb ${l+1} color`),a.addEventListener("input",()=>{const[T,D,E]=Et(a.value),V=n();V[l].r=T,V[l].g=D,V[l].b=E,S.style.setProperty("--orb-accent",a.value),u()});const C=document.createElement("span");C.className="orb-control__hex",C.dataset.orbHex=String(l),C.textContent=Ae(f.r,f.g,f.b).toUpperCase(),N.append(a,C),h.append(N),x.append(h);for(const T of za){const D=document.createElement("label");D.className="orb-control",D.innerHTML=`<span class="orb-control__name">${T.label}</span><output data-orb-output="${l}-${T.key}"></output>`;const E=document.createElement("input");E.type="range",E.min=String(T.min),E.max=String(T.max),E.step=String(T.step),E.value=String(f[T.key]),E.dataset.orb=String(l),E.dataset.field=T.key,E.addEventListener("input",()=>{const V=n();V[l][T.key]=Number(E.value),u()}),D.append(E),x.append(D)}const Q=document.createElement("div");Q.className="orb-card__footer";const y=document.createElement("button");y.type="button",y.className="orb-remove",y.textContent="Remove orb",y.addEventListener("click",()=>{const T=n();if(T.length<=1)return;T.splice(l,1);const D=i();c(D>=T.length?T.length-1:D>l?D-1:D),ke(o,t,n,i,c,u),u()}),Q.append(y),x.append(Q),S.append(b,x);const _=S.querySelector(".orb-card__swatch");_&&(_.style.background=Ae(f.r,f.g,f.b)),o.append(S)}}function St(o,t,n){for(let i=0;i<t.length;i++){const c=o.querySelector(`[data-orb-card="${i}"]`),u=t[i],d=Ae(u.r,u.g,u.b);c?.classList.toggle("orb-card--selected",i===n),c?.style.setProperty("--orb-accent",d);for(const h of za){const N=o.querySelector(`[data-orb="${i}"][data-field="${h.key}"]`),a=o.querySelector(`[data-orb-output="${i}-${h.key}"]`);N&&document.activeElement!==N&&(N.value=String(u[h.key])),a&&(a.value=h.key==="falloff"?String(Math.round(u[h.key])):Number(u[h.key]).toFixed(3))}const l=o.querySelector(`[data-orb="${i}"][data-field="color"]`);l&&document.activeElement!==l&&(l.value=Ae(u.r,u.g,u.b));const f=c?.querySelector(".orb-card__swatch");f&&(f.style.background=d);const S=o.querySelector(`[data-orb-peek="${i}"]`);S&&(S.textContent=`${Math.round(u.x*100)}% · ${Math.round(u.y*100)}% · tight ${Math.round(u.falloff)}`);const b=o.querySelector(`[data-orb-chip="${i}"]`);b&&(b.hidden=i!==n);const x=o.querySelector(`[data-orb-hex="${i}"]`);x&&(x.textContent=d.toUpperCase())}}async function Uo(o,t,n,i){const c=o.getExtension("KHR_parallel_shader_compile");if(!c||i.aborted)return null;const u=[],d=[];let l=!1;try{const f=(b,x)=>{const h=o.createShader(b);if(!h)throw new Error("Shader allocation failed");return u.push(h),o.shaderSource(h,x),o.compileShader(h),h},S=f(o.VERTEX_SHADER,t);for(const b of n){const x=f(o.FRAGMENT_SHADER,b),h=o.createProgram();if(!h)throw new Error("Program allocation failed");d.push(h),o.attachShader(h,S),o.attachShader(h,x),o.linkProgram(h)}for(;!i.aborted&&!o.isContextLost();){if(d.every(b=>o.getProgramParameter(b,c.COMPLETION_STATUS_KHR))){for(const b of d)if(!o.getProgramParameter(b,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(b)||"Shader linking failed");return l=!0,d}await new Promise(b=>{const x=()=>{clearTimeout(h),i.removeEventListener("abort",x),b()},h=setTimeout(x,50);i.addEventListener("abort",x,{once:!0})})}return null}finally{for(const f of u)o.deleteShader(f);if(!l)for(const f of d)o.deleteProgram(f)}}const Ka="metastack-wave-glass-dpr-change",Po="metastack-wave-glass-export-size-change";function Co(o){if(!o)return null;const t=/^(\d+)x(\d+)$/i.exec(o.trim());if(!t)return null;const n=Number(t[1]),i=Number(t[2]);return!Number.isFinite(n)||!Number.isFinite(i)||n<1||i<1?null:{width:Math.round(n),height:Math.round(i)}}function Fo(){const o=Object.getOwnPropertyDescriptor(window,"metastackWaveGlassDpr");if(o?.get||o?.set)return;let t=window.metastackWaveGlassDpr;Object.defineProperty(window,"metastackWaveGlassDpr",{configurable:!0,get:()=>t,set:n=>{if(n!==void 0&&(!Number.isFinite(n)||n<=0||n>4))throw new RangeError("metastackWaveGlassDpr must be greater than 0 and at most 4, or undefined");t=n,window.dispatchEvent(new Event(Ka))}})}const Le={timeScale:.55,spatial:.9,smooth:2.8,height:.48,refract:.016,chromatic:.12,fresnel:.28,grain:0,backdropGrain:0,seed:4.2,zoom:1,panX:0,panY:0,...Ao,...ko},Lt=[{key:"angleDeg",label:"Direction",min:0,max:360,step:1,unit:"°"},{key:"k",label:"Wavenumber",min:.5,max:14,step:.05},{key:"phaseDeg",label:"Phase",min:0,max:360,step:1,unit:"°"},{key:"amplitude",label:"Amplitude",min:0,max:1.5,step:.01},{key:"speed",label:"Speed",min:0,max:2,step:.01}],ja=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,We=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uFieldMetrics;
uniform float uTimeScale;
uniform float uSmooth;
uniform float uHeight;
uniform float uZoom;
uniform vec2 uPan;
uniform int uBackground;
uniform float uBackdropGrain;
uniform vec3 uBackdropColor;

const int ORB_MAX = ${ae};
uniform int uOrbCount;
uniform vec2 uOrbCenter[ORB_MAX];
uniform vec3 uOrbColor[ORB_MAX];
uniform float uOrbFalloff[ORB_MAX];
uniform float uOrbStrength[ORB_MAX];

uniform float uWaveKx[6];
uniform float uWaveKy[6];
uniform float uWavePhase[6];
uniform float uWaveAmp[6];
uniform float uWaveOmega[6];
uniform int uInteractionMode;
uniform vec2 uInteractionPointer;
uniform vec2 uInteractionVelocity;
uniform float uInteractionStrength;
uniform float uInteractionRadius;

const int WAVE_COUNT = 6;

vec2 fieldPos(vec2 uv) {
  vec2 p = vec2(uv.x * uFieldMetrics.x - uFieldMetrics.z * 0.5,
                (uv.y - 1.0) * uFieldMetrics.y + 0.5);
  return (p - vec2(uPan.x * uFieldMetrics.z, uPan.y)) / max(uZoom, 0.2);
}

vec3 lightBg(vec2 uv) {
  vec3 top = vec3(0.97, 0.97, 0.96);
  vec3 bottom = vec3(0.9, 0.91, 0.93);
  vec3 base = mix(bottom, top, uv.y);
  float grain = fract(sin(dot(uv * 520.0, vec2(12.9898, 78.233))) * 43758.5453);
  return base + (grain - 0.5) * 0.012;
}

vec3 graphicBg(vec2 uv) {
  vec3 col = uBackdropColor;
  for (int i = 0; i < ORB_MAX; i++) {
    if (i >= uOrbCount) break;
    vec2 c = uv - uOrbCenter[i];
    float blob = exp(-dot(c, c) * uOrbFalloff[i]) * uOrbStrength[i];
    col = mix(col, uOrbColor[i], blob);
  }
  return col;
}

vec3 contrastBg(vec2 uv) {
  float s = 36.0;
  float cx = floor(uv.x * s);
  float cy = floor(uv.y * s);
  float odd = mod(cx + cy, 2.0);
  vec3 a = vec3(0.92, 0.9, 0.86);
  vec3 b = vec3(0.14, 0.16, 0.2);
  return mix(a, b, odd);
}

vec3 solidBg(vec2 uv) {
  vec3 top = min(uBackdropColor * 1.04 + vec3(0.02), vec3(1.0));
  vec3 bottom = uBackdropColor * 0.92;
  return mix(bottom, top, uv.y);
}

${yo}

${Eo}

vec3 sampleBg(vec2 uv) {
  uv = clamp(uv, 0.0, 1.0);
  vec3 color;
  if (uBackground == 1) color = contrastBg(uv);
  else if (uBackground == 2) color = applyOrbDither(graphicBg(uv), uv);
  else if (uBackground == 3) color = modularBg(uv);
  else if (uBackground == 4) color = solidBg(uv);
  else color = lightBg(uv);
  float grain = fract(sin(dot(floor(uv * uResolution), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  return color + grain * uBackdropGrain;
}

void waveAt(vec2 p, out float amp, out float phase) {
  vec2 center = fieldPos(uInteractionPointer);
  vec2 delta = p - center;
  float radius = max(uInteractionRadius, 0.01);
  float dist = length(delta);
  float influence = exp(-dot(delta, delta) / (radius * radius)) * uInteractionStrength;
  vec2 direction = normalize(uInteractionVelocity + vec2(0.0001, 0.0));
  float speed = clamp(length(uInteractionVelocity), 0.0, 1.0);
  if (uInteractionMode == 1) {
    float directionalStrength = smoothstep(0.0, 0.15, speed);
    p += (delta * 0.7 + direction * dot(delta, direction) * 0.45 * directionalStrength) * influence;
  } else if (uInteractionMode == 2) {
    p += vec2(0.25, 0.10) * influence;
  } else if (uInteractionMode == 3) {
    p += normalize(delta + vec2(0.0001)) * sin(dist * 24.0 - uTime * 3.0) * influence * 0.06;
  } else if (uInteractionMode == 4) {
    float angle = influence * 1.1;
    p = center + mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * delta;
  } else if (uInteractionMode == 5) {
    p += direction * sin(dot(delta, direction) * 20.0) * influence * 0.09;
  } else if (uInteractionMode == 6) {
    p += delta * (0.8 - speed * 1.6) * influence;
  } else if (uInteractionMode == 7) {
    p.x += tanh(delta.y * 12.0 / radius) * influence * 0.18;
  } else if (uInteractionMode == 8) {
    p.x += smoothstep(-radius * 0.3, radius * 0.3, delta.x) * influence * 0.3;
  }
  float re = 0.0;
  float im = 0.0;
  float weight = 0.0;
  for (int i = 0; i < WAVE_COUNT; i++) {
    float w = uWaveAmp[i];
    if (w < 0.001) continue;
    vec2 k = vec2(uWaveKx[i], uWaveKy[i]);
    float arg = dot(k, p) - uWaveOmega[i] * uTimeScale * uTime + uWavePhase[i];
    re += w * cos(arg);
    im += w * sin(arg);
    weight += w * w;
  }
  weight = max(weight, 1e-4);
  amp = (re * re + im * im) / weight;
  phase = atan(im, re);
}

float ampAt(vec2 p) {
  float amp;
  float phase;
  waveAt(p, amp, phase);
  return pow(amp, 0.78);
}

float smoothedAmp(vec2 p) {
  if (uSmooth < 0.02) return ampAt(p);
  float r = uSmooth / min(uResolution.x, uResolution.y);
  return (
    ampAt(p) * 4.0
    + ampAt(p + vec2(r, 0.0))
    + ampAt(p - vec2(r, 0.0))
    + ampAt(p + vec2(0.0, r))
    + ampAt(p - vec2(0.0, r))
    + ampAt(p + vec2(r, r))
    + ampAt(p - vec2(r, r))
    + ampAt(p + vec2(r, -r))
    + ampAt(p + vec2(-r, r))
  ) / 12.0;
}

float waveHeight(vec2 p) {
  return uHeight * smoothedAmp(p);
}

void glassNormal(vec2 p, out vec3 normal, out float height, out float amp, out float phase) {
  float eps = 1.25 / min(uResolution.x, uResolution.y);
  height = waveHeight(p);
  float hx = waveHeight(p + vec2(eps, 0.0)) - waveHeight(p - vec2(eps, 0.0));
  float hy = waveHeight(p + vec2(0.0, eps)) - waveHeight(p - vec2(0.0, eps));
  normal = normalize(vec3(-hx / (2.0 * eps), -hy / (2.0 * eps), 1.0));
  waveAt(p, amp, phase);
  amp = pow(amp, 0.78);
}`,xt=`${We}
uniform float uRefract;
uniform float uChromatic;
uniform int uLockRgbRefraction;
uniform float uFresnel;
uniform float uGrain;
uniform int uView;

void main() {
  vec2 uv = vUv;
  vec2 p = fieldPos(uv);

  if (uView == 2) {
    float h = waveHeight(p) / max(uHeight, 0.001);
    fragColor = vec4(vec3(h), 1.0);
    return;
  }

  float amp;
  float phase;
  waveAt(p, amp, phase);
  amp = pow(amp, 0.78);

  vec3 normal;
  float height;
  glassNormal(p, normal, height, amp, phase);
  // Microscopic surface slopes scatter the refracted backdrop, rather than
  // adding brightness noise after the glass has been shaded.
  vec2 grainCell = floor(gl_FragCoord.xy);
  vec2 microSlope = vec2(
    fract(sin(dot(grainCell, vec2(12.9898, 78.233))) * 43758.5453),
    fract(sin(dot(grainCell, vec2(39.3468, 11.135))) * 24634.6345)
  ) * 2.0 - 1.0;
  normal = normalize(normal + vec3(microSlope * uGrain, 0.0));
  float facing = clamp(normal.z, 0.2, 1.0);
  vec2 offset = (normal.xy / facing) * uRefract;
  float offsetLen = length(offset);
  float maxOffset = uRefract * 2.2;
  if (offsetLen > maxOffset) offset *= maxOffset / offsetLen;
  float fres = pow(1.0 - facing, 3.0) * uFresnel;
  vec3 glass;
  if (uLockRgbRefraction != 0) {
    glass = sampleBg(uv + offset);
  } else {
    vec3 bgR = sampleBg(uv + offset * (1.0 + uChromatic));
    vec3 bgG = sampleBg(uv + offset);
    vec3 bgB = sampleBg(uv - offset * (1.0 + uChromatic));
    glass = vec3(bgR.r, bgG.g, bgB.b);
  }
  glass = mix(glass, vec3(1.0), fres * 0.22);
  fragColor = vec4(glass, 1.0);
}`;function na(o){if(o==="baseline")return xt;const t=["height","height-backdrop","separable","height-low"].includes(o),n=["backdrop","height-backdrop","separable","height-low"].includes(o);if(t||n){let c=xt;return t&&(c=c.replace("uniform float uRefract;",`uniform sampler2D uHeightTexture;
uniform float uRefract;`),c=c.replace("glassNormal(p, normal, height, amp, phase);",`
  float eps = 1.25 / min(uResolution.x, uResolution.y);
  vec2 duv = eps * max(uZoom, 0.2) / uFieldMetrics.xy;
  float hx = texture(uHeightTexture, uv + vec2(duv.x, 0.0)).r - texture(uHeightTexture, uv - vec2(duv.x, 0.0)).r;
  float hy = texture(uHeightTexture, uv + vec2(0.0, duv.y)).r - texture(uHeightTexture, uv - vec2(0.0, duv.y)).r;
  normal = normalize(vec3(-hx / (2.0 * eps), -hy / (2.0 * eps), 1.0));`)),n&&(c=c.replace("vec3 sampleBg(vec2 uv) {","vec3 proceduralBg(vec2 uv) {"),c=c.replace("void waveAt(vec2 p, out float amp, out float phase) {",`
uniform sampler2D uBackdropTexture;
vec3 sampleBg(vec2 uv) {
  uv = clamp(uv, 0.0, 1.0);
  float grain = fract(sin(dot(floor(uv * uResolution), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  return texture(uBackdropTexture, uv).rgb + grain * uBackdropGrain;
}
void waveAt(vec2 p, out float amp, out float phase) {`)),c}const i=o==="screen-raw"?"uHeight * ampAt(p)":"waveHeight(p)";return xt.replace("glassNormal(p, normal, height, amp, phase);",`height = ${i};
  vec2 fieldStep = vec2(dFdx(p.x), dFdy(p.y));
  vec2 slope = vec2(dFdx(height), dFdy(height)) / fieldStep;
  normal = normalize(vec3(-slope, 1.0));`)}const Do=`${We}
void main() { fragColor = vec4(waveHeight(fieldPos(vUv)), 0.0, 0.0, 1.0); }`,Io=`${We}
void main() { fragColor = vec4(ampAt(fieldPos(vUv)), 0.0, 0.0, 1.0); }`,ia=`${We}
void main() { fragColor = vec4(sampleBg(vUv), 1.0); }`,Oo=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uInput;
uniform sampler2D uAmplitude;
uniform vec2 uStep;
uniform float uHeight;
uniform int uVertical;
void main() {
  float sum = texture(uInput, vUv - uStep).r + texture(uInput, vUv).r + texture(uInput, vUv + uStep).r;
  float value = uVertical != 0 ? (sum + 3.0 * texture(uAmplitude, vUv).r) * uHeight / 12.0 : sum;
  fragColor = vec4(value, 0.0, 0.0, 1.0);
}`,Bo=Ro(We);function Va(o,t,n){const i=o.createShader(t);if(!i)throw new Error("Shader allocation failed");if(o.shaderSource(i,n),o.compileShader(i),!o.getShaderParameter(i,o.COMPILE_STATUS)){const c=o.getShaderInfoLog(i)??"unknown";throw o.deleteShader(i),new Error(c)}return i}function xe(o,t){const n=Va(o,o.VERTEX_SHADER,ja),i=Va(o,o.FRAGMENT_SHADER,t),c=o.createProgram();if(!c)throw new Error("Program allocation failed");if(o.attachShader(c,n),o.attachShader(c,i),o.linkProgram(c),o.deleteShader(n),o.deleteShader(i),!o.getProgramParameter(c,o.LINK_STATUS)){const u=o.getProgramInfoLog(c)??"unknown";throw o.deleteProgram(c),new Error(u)}return c}function ca(o,t){return{time:o.getUniformLocation(t,"uTime"),resolution:o.getUniformLocation(t,"uResolution"),fieldMetrics:o.getUniformLocation(t,"uFieldMetrics"),timeScale:o.getUniformLocation(t,"uTimeScale"),smooth:o.getUniformLocation(t,"uSmooth"),height:o.getUniformLocation(t,"uHeight"),zoom:o.getUniformLocation(t,"uZoom"),pan:o.getUniformLocation(t,"uPan"),background:o.getUniformLocation(t,"uBackground"),backdropGrain:o.getUniformLocation(t,"uBackdropGrain"),backdropColor:o.getUniformLocation(t,"uBackdropColor"),orbCount:o.getUniformLocation(t,"uOrbCount"),orbCenter:o.getUniformLocation(t,"uOrbCenter[0]"),orbColor:o.getUniformLocation(t,"uOrbColor[0]"),orbFalloff:o.getUniformLocation(t,"uOrbFalloff[0]"),orbStrength:o.getUniformLocation(t,"uOrbStrength[0]"),waveKx:o.getUniformLocation(t,"uWaveKx"),waveKy:o.getUniformLocation(t,"uWaveKy"),wavePhase:o.getUniformLocation(t,"uWavePhase"),waveAmp:o.getUniformLocation(t,"uWaveAmp"),waveOmega:o.getUniformLocation(t,"uWaveOmega"),modularTauScale:o.getUniformLocation(t,"uModularTauScale"),modularVivid:o.getUniformLocation(t,"uModularVivid"),modularTerms:o.getUniformLocation(t,"uModularTerms"),modularWeight:o.getUniformLocation(t,"uModularWeight"),modularPan:o.getUniformLocation(t,"uModularPan"),orbDither:o.getUniformLocation(t,"uOrbDither"),orbDitherStrength:o.getUniformLocation(t,"uOrbDitherStrength"),orbDitherScale:o.getUniformLocation(t,"uOrbDitherScale"),orbDitherLevels:o.getUniformLocation(t,"uOrbDitherLevels")}}function sa(o,t,n,i,c,u,d,l,f,S,b,x){o.uniform1f(t.time,i),o.uniform2f(t.resolution,n.width,n.height),o.uniform3f(t.fieldMetrics,...x),o.uniform1f(t.timeScale,c.timeScale),o.uniform1f(t.smooth,c.smooth),o.uniform1f(t.height,c.height),o.uniform1f(t.zoom,c.zoom),o.uniform2f(t.pan,c.panX,c.panY),o.uniform1fv(t.waveKx,d.kx),o.uniform1fv(t.waveKy,d.ky),o.uniform1fv(t.wavePhase,d.phase),o.uniform1fv(t.waveAmp,d.amp),o.uniform1fv(t.waveOmega,d.omega),o.uniform1i(t.background,Go[u]),o.uniform1f(t.backdropGrain,c.backdropGrain),o.uniform3f(t.backdropColor,b[0],b[1],b[2]);const h=Mo(l);o.uniform1i(t.orbCount,h.count),o.uniform2fv(t.orbCenter,h.centers),o.uniform3fv(t.orbColor,h.colors),o.uniform1fv(t.orbFalloff,h.falloffs),o.uniform1fv(t.orbStrength,h.strengths),o.uniform1f(t.modularTauScale,f.tauScale),o.uniform1f(t.modularVivid,f.vivid),o.uniform1f(t.modularTerms,f.terms),o.uniform1f(t.modularWeight,f.weight),o.uniform2f(t.modularPan,f.panX,f.panY),o.uniform1i(t.orbDither,_o(S)),o.uniform1f(t.orbDitherStrength,c.orbDitherStrength),o.uniform1f(t.orbDitherScale,c.orbDitherScale),o.uniform1f(t.orbDitherLevels,c.orbDitherLevels)}const No={glass:0,halftone:1,field:2},Go={light:0,contrast:1,graphic:2,modular:3,solid:4},qo=(o,t)=>o==="angleDeg"||o==="phaseDeg"?`${Math.round(t)}°`:t.toFixed(2),Ya=["#5a7d6a","#5f7294","#9a7358","#6d8a72","#75608f","#4f8580"],de=new WeakMap;function Ho(o){const t=o??document.querySelector("[data-wave-glass]");t&&(de.get(t)?.(),de.delete(t))}const $o={png:"image/png",webp:"image/webp",jpeg:"image/jpeg"};function Wo(o){return o==="jpeg"?"jpg":o}async function Xo(o,t){const n=t?.format??"png",i=$o[n],c=n==="png"?void 0:Math.min(1,Math.max(0,t?.quality??.92)),d=`${t?.filename?.replace(/\.(png|webp|jpe?g)$/i,"")??"hero-wave"}.${Wo(n)}`,l=await new Promise(b=>{o.toBlob(x=>b(x),i,c)});if(!l)throw new Error(`Could not encode ${n.toUpperCase()} in this browser.`);const f=URL.createObjectURL(l),S=document.createElement("a");S.href=f,S.download=d,S.rel="noopener",document.body.append(S),S.click(),S.remove(),URL.revokeObjectURL(f)}function jo(o,t="hero-wave.png"){Xo(o,{format:"png",filename:t})}function Vo(o,t){o.innerHTML="";for(let n=0;n<yt;n++){const i=document.createElement("details");i.className="wave-card",i.dataset.waveCard=String(n),i.style.setProperty("--wave-accent",Ya[n]??Ya[0]),i.open=n<2;const c=document.createElement("summary");c.innerHTML=`<span class="wave-card__chev" aria-hidden="true"></span><span class="wave-card__badge">${String(n+1).padStart(2,"0")}</span><span class="wave-card__meta"><span class="wave-card__title">Plane wave</span><span class="wave-card__sub">e<sup>i</sup>(k·x − ωt + φ)</span><span class="wave-card__peek" data-wave-peek="${n}"></span></span><label class="wave-card__toggle"><input type="checkbox" class="wave-card__check" data-wave="${n}" data-field="enabled" checked /><span class="wave-card__pill" data-wave-pill="${n}">On</span></label>`,i.append(c);const u=document.createElement("div");u.className="wave-card__body";for(const d of Lt){const l=document.createElement("label");l.className="wave-control",l.innerHTML=`<span class="wave-control__name">${d.label}</span><output data-wave-output="${n}-${d.key}"></output>`;const f=document.createElement("input");f.type="range",f.min=String(d.min),f.max=String(d.max),f.step=String(d.step),f.dataset.wave=String(n),f.dataset.field=d.key,l.append(f),f.addEventListener("input",t),u.append(l)}i.append(u),c.querySelector(".wave-card__toggle")?.addEventListener("click",d=>d.stopPropagation()),c.querySelector("input")?.addEventListener("change",t),o.append(i)}}async function Zo(o){const t=o?.root??document.querySelector("[data-wave-glass]"),n=t?.querySelector("[data-canvas]"),i=t?.querySelector("[data-status]"),c=t?.querySelector("[data-hero-overlay]");if(!t||!n)return;Ho(t);const u=t.dataset.waveGlassLayout??"lab",d=u==="fullscreen",l=u==="hero";l&&Fo();const f=t.classList.contains("wave-glass--embed"),S=t.dataset.waveGlassSettingsPriority??"storage",b=t.dataset.waveGlassStorage??"site-blocks-lab:wave-glass:v1",x=t.dataset.waveGlassSettings,h=l&&t.hasAttribute("data-wave-glass-static"),N=(o?.algorithmSelect?.value&&ea(o.algorithmSelect.value)?o.algorithmSelect.value:void 0)??(t.dataset.waveGlassAlgorithm&&ea(t.dataset.waveGlassAlgorithm)?t.dataset.waveGlassAlgorithm:void 0)??ta,a=n.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"low-power",preserveDrawingBuffer:!0});if(!a){i&&(i.textContent="WebGL2 unavailable in this browser.");return}let C,Q;try{if(h){const e=new AbortController,r=()=>e.abort();de.set(t,r);let s;try{s=await Uo(a,ja,[na(N),ia],e.signal)}finally{de.get(t)===r&&de.delete(t)}if(s)if(e.signal.aborted){for(const m of s)a.deleteProgram(m);return}else[C,Q]=s;else{if(e.signal.aborted)return;C=xe(a,na(N)),Q=xe(a,ia)}}else C=xe(a,xt)}catch(e){i&&(i.textContent=String(e));return}let y=null,_=null,T=null;const D=e=>({...ca(a,e),interactionMode:a.getUniformLocation(e,"uInteractionMode"),interactionPointer:a.getUniformLocation(e,"uInteractionPointer"),interactionVelocity:a.getUniformLocation(e,"uInteractionVelocity"),interactionStrength:a.getUniformLocation(e,"uInteractionStrength"),interactionRadius:a.getUniformLocation(e,"uInteractionRadius"),view:a.getUniformLocation(e,"uView"),refract:a.getUniformLocation(e,"uRefract"),chromatic:a.getUniformLocation(e,"uChromatic"),lockRgbRefraction:a.getUniformLocation(e,"uLockRgbRefraction"),fresnel:a.getUniformLocation(e,"uFresnel"),grain:a.getUniformLocation(e,"uGrain")});let E=D(C);const V=new Map([[h?N:"baseline",C]]),kt=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,kt),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),a.STATIC_DRAW);const Te=e=>{a.useProgram(e);const r=a.getAttribLocation(e,"aPos");a.bindBuffer(a.ARRAY_BUFFER,kt),a.enableVertexAttribArray(r),a.vertexAttribPointer(r,2,a.FLOAT,!1,0,0)},Re=new Map,Xe=new Map;Q&&Xe.set("backdrop",Q);let j=ta,At="",_e="";const la=(e,r)=>{let s=Xe.get(e);return s||(s=xe(a,r),Xe.set(e,s)),s},Ve=(e,r,s,m)=>{let g=Re.get(e);if(!g){if(m&&!a.getExtension("EXT_color_buffer_float"))throw new Error("Floating-point render targets are unavailable");const w=a.createTexture(),F=a.createFramebuffer();if(!w||!F)throw new Error("Could not allocate comparison framebuffer");g={texture:w,framebuffer:F,width:0,height:0,floating:m},Re.set(e,g),a.bindTexture(a.TEXTURE_2D,w),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}if(g.width!==r||g.height!==s){if(a.bindTexture(a.TEXTURE_2D,g.texture),a.texImage2D(a.TEXTURE_2D,0,g.floating?a.RGBA16F:a.RGBA8,r,s,0,a.RGBA,g.floating?a.HALF_FLOAT:a.UNSIGNED_BYTE,null),a.bindFramebuffer(a.FRAMEBUFFER,g.framebuffer),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,g.texture,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Comparison framebuffer is incomplete");g.width=r,g.height=s}return g},ua=e=>{a.bindFramebuffer(a.FRAMEBUFFER,e.framebuffer),a.viewport(0,0,e.width,e.height)},Tt=()=>{if(y)return y;if(T)return null;try{return y=xe(a,Bo),_={...ca(a,y),warp:a.getUniformLocation(y,"uWarp"),grid:a.getUniformLocation(y,"uGrid"),fieldMin:a.getUniformLocation(y,"uFieldMin"),fieldMax:a.getUniformLocation(y,"uFieldMax"),fieldCutoff:a.getUniformLocation(y,"uFieldCutoff"),fill:a.getUniformLocation(y,"uFill"),ring:a.getUniformLocation(y,"uRing"),dotScale:a.getUniformLocation(y,"uDotScale"),dotMin:a.getUniformLocation(y,"uDotMin"),stroke:a.getUniformLocation(y,"uStroke"),omit:a.getUniformLocation(y,"uOmit"),rotation:a.getUniformLocation(y,"uRotation"),style:a.getUniformLocation(y,"uStyle"),patternSeed:a.getUniformLocation(y,"uPatternSeed")},y}catch(e){return T=String(e),i&&(i.textContent=T),null}},fe=S==="bundle",Ye=o?.bundledSettings;let k=fe?null:Ga(b);if(Ye)k=fe||!k?Ye:k;else if(x)try{const e=await fetch(x);if(e.ok){const r=aa(await e.text());k=fe||!k?r:k}}catch{}!k&&!fe&&(k=Ga(b));let p=k?{...Le,...k.params}:{...Le},Me=k?k.waves:oa(p.seed);const da=t.querySelector("[data-wave-deck]");let I=k?.view??"glass",R=k?.background??"light",Y=k?.backdropColor??qa,$=k?.orbDither??"off",ee=k?{...He,...k.modularBg}:{...He},L=$e(k?k.orbs:$a),M=k?.selectedOrb??0;const Rt=t.querySelector("[data-orb-panel]"),z=t.querySelector("[data-orb-deck]"),_t=t.querySelector("[data-canvas-frame]");let Z=null,W=k?.userPaused??!1,me=k?.lockRgbRefraction??!1;const fa=()=>document.visibilityState==="visible"&&(l||document.hasFocus());let G=fa(),O=!0,K=0,he=0,ma=0,ze=!1,Ke=!1,je,Ze,oe=performance.now(),Je=G&&O&&!W;const Mt=o?.frozenSimTime,Ut=Mt!==void 0;let Pt=h;const re=(e=performance.now())=>{if(e=Math.max(e,oe),Pt){oe=e;return}if(Ut){he=Mt,oe=e,Je=!1;return}Je&&(he+=(e-oe)*.001),oe=e,Je=G&&O&&!W&&je===void 0};let pe,ne=[1,1,1];const Za=o?.uncapped?0:1e3/60,Ja=t.querySelector("[data-stage-render]");let Ct=!1;const ha=new AbortController,v=ha.signal,ie=(t.closest("[data-wave-glass-interaction-region]")??t.closest(".hero-storm"))?.querySelector("[data-glass-interaction]"),Ft=ie?.querySelector("[data-interaction-mode]"),pa=ie?.querySelector("[data-interaction-strength]"),ga=ie?.querySelector("[data-interaction-radius]"),Dt=l&&!ie;let Ue=Dt?ra.mode:Number(Ft?.value??0),It=Dt?ra.strength:Number(pa?.value??1),Ot=Dt?ra.radius:Number(ga?.value??.35);const Bt=window.matchMedia("(prefers-reduced-motion: reduce)");let Pe=.5,Ce=.5,Qe=.5,et=.5,ge=0,ve=0,tt=0,be=!1,at=0,Nt=0,Fe=Number.NEGATIVE_INFINITY,Gt=0,ot=0,rt=0,nt=G&&O?void 0:performance.now();const va=()=>{const e=performance.now();if(!G||!O)nt??=e;else if(nt!==void 0){const r=e-nt;Fe+=r,ot+=r,rt+=r,Nt=e,at=0,nt=void 0}},ba=500,wa=200,Qa=5e3,Sa=e=>{const r=Fe+wa,s=g=>{const w=Math.max(0,Math.min(1,(g-ot)/ba)),F=w*w*(3-2*w);return Gt+(1-Gt)*F};return e<r?s(e):s(r)*Math.max(0,1-(e-r)/Qa)},ce=()=>{W&&G&&O&&!K&&A()},eo=8;let it,U=null;const De={signal:v,passive:!0},ya=e=>e instanceof Element&&e.closest("[data-glass-interaction], .hero-storm__selector, .shader-comparison"),Ea=e=>{const r=n.getBoundingClientRect();if(!r.width||!r.height)return;const s=(e.clientX-r.left)/r.width,m=1-(e.clientY-r.top)/r.height,g=Sa(e.timeStamp);if(e.timeStamp>=Fe+wa&&e.timeStamp>=rt&&(Gt=g,ot=e.timeStamp,rt=e.timeStamp+(g>=.999?0:ba)),Fe=e.timeStamp,be&&at){const w=Math.max((e.timeStamp-at)/1e3,.016);ge=Math.max(-1,Math.min(1,(s-Qe)/w)),ve=Math.max(-1,Math.min(1,(m-et)/w))}else Pe=s,Ce=m,ge=0,ve=0;Qe=s,et=m,at=e.timeStamp,be=!0,ce()},La=()=>{if(it===void 0)return;const e=performance.now()-it;Fe+=e,ot+=e,rt+=e,it=void 0},to=()=>{if(!U)return!1;const e=window.scrollY,r=Math.abs(e-U.lastScrollY);return U.lastScrollY=e,U.scrolling?r<=1&&(U.scrolling=!1,U.scrollY0=e,La()):Math.abs(e-U.scrollY0)>eo&&(U.scrolling=!0,it??=performance.now()),U.scrolling},ao=()=>{La()},qt=(e,r)=>{Ea({clientX:e.clientX,clientY:e.clientY,timeStamp:r})},oo=e=>{if(!U)return null;for(const r of e.touches)if(r.identifier===U.touchId)return r;for(const r of e.changedTouches)if(r.identifier===U.touchId)return r;return null},ro=e=>{if(!(Bt.matches||ya(e.target)))for(const r of e.changedTouches){if(U)return;U={touchId:r.identifier,scrollY0:window.scrollY,lastScrollY:window.scrollY,scrolling:!1},qt(r,e.timeStamp);return}},no=e=>{if(!U)return;if(to()){ce();return}const r=oo(e);r&&(qt(r,e.timeStamp),U.scrollY0=window.scrollY)},xa=e=>{if(U){for(const r of e.changedTouches)if(r.identifier===U.touchId){ao(),U.scrolling||qt(r,e.timeStamp),U=null,be=!1,ce();return}}},io=e=>{if(Bt.matches||ya(e.target)){be=!1,ce();return}Ea(e)};if(!o?.disableHeroInteraction){if(_t&&!t.querySelector("[data-wave-glass-pointer-surface]")){const r=document.createElement("div");r.className="wave-glass-embed__pointer-surface",r.dataset.waveGlassPointerSurface="",r.setAttribute("aria-hidden","true"),_t.appendChild(r)}document.addEventListener("touchstart",ro,De),document.addEventListener("touchmove",no,De),document.addEventListener("touchend",xa,De),document.addEventListener("touchcancel",xa,De);const e=r=>{r.pointerType!=="touch"&&io(r)};window.addEventListener("pointermove",e,{...De,capture:!0}),document.addEventListener("pointerout",r=>{r.pointerType==="mouse"&&r.relatedTarget===null&&(be=!1,ce())},{signal:v})}ie?.addEventListener("input",ce,{signal:v}),Bt.addEventListener("change",ce,{signal:v});const co=()=>G&&O&&!W,Ht=()=>{const e=t.querySelector("[data-playback]"),r=t.querySelector("[data-playback-label]");if(!e)return;const s=!W;e.setAttribute("aria-pressed",String(s)),e.setAttribute("aria-label",s?"Pause wave animation":"Play wave animation"),r&&(r.textContent=s?"Pause":"Play")},we=Array.from(t.querySelectorAll("[data-param]")),Ie=t.querySelector("[data-halftone-style]"),se=t.querySelector("[data-orb-dither]"),$t=t.querySelector('[data-param="orbDitherLevels"]'),ct=Array.from(t.querySelectorAll('[name="view-mode"]')),st=Array.from(t.querySelectorAll("[data-background]")),lt=Array.from(t.querySelectorAll("[data-modular-param]")),Wt=t.querySelector("[data-modular-panel]"),Se=t.querySelector("[data-backdrop-color]"),ka=t.querySelector("[data-backdrop-color-row]"),Aa=t.querySelector("[data-backdrop-color-hex]"),ut=t.querySelector("[data-lock-rgb-refraction]"),Xt=t.querySelector('[data-param="chromatic"]'),so=1e3;let le=null;const Vt=()=>(Oe(),{params:{...p},waves:Ta(),view:I,background:R,backdropColor:Y,orbDither:$,modularBg:{...ee},orbs:$e(L),selectedOrb:M,userPaused:W,lockRgbRefraction:me}),dt=()=>{le!==null&&(clearTimeout(le),le=null),Ha(Vt(),b)},q=()=>{le!==null&&clearTimeout(le),le=setTimeout(()=>{le=null,Ha(Vt(),b)},so)},lo=()=>{for(const e of Object.keys(He)){const r=lt.find(s=>s.dataset.modularParam===e);r&&(ee[e]=Number(r.value))}},ft=()=>{lt.forEach(e=>{const r=t.querySelector(`[data-modular-output="${e.dataset.modularParam}"]`);r&&(r.value=Number(e.value).toFixed(2))})},Oe=()=>{for(const r of Object.keys(Le)){const s=we.find(m=>m.dataset.param===r);s&&(p[r]=Number(s.value))}Ie&&(p.style=Number(Ie.value)),p.patternSeed=p.seed;const e=ct.find(r=>r.checked)?.value;e&&(I=e),lo(),c&&(c.style.opacity=I==="glass"?"1":I==="halftone"?"0.25":"0",c.style.display=I==="field"?"none":"")},Ta=()=>{const e=[];for(let r=0;r<yt;r++){const s=t.querySelector(`[data-wave="${r}"][data-field="enabled"]`),m={...Me[r]};m.enabled=s?.checked??m.enabled;for(const g of Lt){const w=t.querySelector(`[data-wave="${r}"][data-field="${g.key}"]`);w&&(m[g.key]=Number(w.value))}e.push(m)}return e},mt=e=>{Me=e;for(let r=0;r<yt;r++){const s=e[r],m=t.querySelector(`[data-wave="${r}"][data-field="enabled"]`);m&&(m.checked=s.enabled);for(const g of Lt){const w=t.querySelector(`[data-wave="${r}"][data-field="${g.key}"]`);w&&(w.value=String(s[g.key]))}}Yt()},Yt=()=>{for(let e=0;e<yt;e++){const r=t.querySelector(`[data-wave-card="${e}"]`),s=t.querySelector(`[data-wave="${e}"][data-field="enabled"]`),m=t.querySelector(`[data-wave-pill="${e}"]`),g=s?.checked??!0;r?.classList.toggle("wave-card--off",!g),m&&(m.textContent=g?"On":"Off",m.setAttribute("aria-pressed",String(g)));for(const J of Lt){const P=t.querySelector(`[data-wave="${e}"][data-field="${J.key}"]`),B=t.querySelector(`[data-wave-output="${e}-${J.key}"]`);P&&B&&(B.value=qo(J.key,Number(P.value)))}const w=t.querySelector(`[data-wave="${e}"][data-field="angleDeg"]`),F=t.querySelector(`[data-wave="${e}"][data-field="k"]`),te=t.querySelector(`[data-wave-peek="${e}"]`);te&&w&&F&&(te.textContent=`θ ${Math.round(Number(w.value))}° · k ${Number(F.value).toFixed(1)}`)}},Be=()=>{we.forEach(e=>{const r=t.querySelector(`[data-output="${e.dataset.param}"]`);r&&(e.dataset.param==="orbDitherLevels"?r.value=String(Math.round(Number(e.value))):r.value=Number(e.value).toFixed(2))}),Yt()},Ra=()=>{const r=((l?n.parentElement:n)??n).getBoundingClientRect();if(!r.width||!r.height)return;const s=l?Co(t.dataset.waveGlassExportSize):null;if(l&&s){pe={width:s.width,height:s.height};const H=pe;ne=[s.width/H.height,s.height/H.height,H.width/H.height],(n.width!==s.width||n.height!==s.height)&&(n.width=s.width,n.height=s.height),n.style.width="100%",n.style.height="100%",a.viewport(0,0,s.width,s.height);return}const m=h?Math.max(r.width/1920,r.height/1080):0,g=h?1920*m:r.width,w=h?1080*m:r.height;l&&(h?pe={width:g,height:w}:pe??={width:g,height:w},n.style.width=`${g}px`,n.style.height=`${w}px`);const F=pe??r;ne=[g/F.height,w/F.height,F.width/F.height];const te=l?window.metastackWaveGlassDpr??.75:Math.min(window.devicePixelRatio||1,1.5),J=h?te*Math.sqrt(r.width*r.height/(g*w)):te,P=Math.max(1,Math.round(g*J)),B=Math.max(1,Math.round(w*J));(n.width!==P||n.height!==B)&&(n.width=P,n.height=B),a.viewport(0,0,P,B)},ht=e=>{if(K=0,Ct||!G||!O)return;const r=!Ut&&(co()||G&&O&&tt>.001);if(!r&&!ze)return;const s=ze;if(ze=!1,!s&&r&&e-ma<Za){K=requestAnimationFrame(ht);return}Ke&&(Ra(),Ke=!1),ma=e;const m=Math.min((e-(Nt||e))/1e3,.1);Nt=e,!be&&Ue===5&&(Qe+=ge*m*.2,et+=ve*m*.2);const g=1-Math.exp(-m/.12);Pe+=(Qe-Pe)*g,Ce+=(et-Ce)*g,tt=Sa(e);const w=Math.exp(-m/.25);ge*=w,ve*=w,Pt&&(Pt=!1,oe=Math.max(e,oe)),re(e);const F=To(Me,p.spatial),te=["height","height-backdrop","separable","height-low"].includes(j),J=["backdrop","height-backdrop","separable","height-low"].includes(j);try{const P=(B,H,Ge,bt=!1)=>{const X=la(B,H);ua(Ge),Te(X);const qe=ca(a,X);sa(a,qe,n,he,p,R,F,L,ee,$,Et(Y),ne),bt&&a.uniform1f(qe.backdropGrain,0),a.uniform1i(a.getUniformLocation(X,"uInteractionMode"),Ue),a.uniform2f(a.getUniformLocation(X,"uInteractionPointer"),Pe,Ce),a.uniform2f(a.getUniformLocation(X,"uInteractionVelocity"),ge,ve),a.uniform1f(a.getUniformLocation(X,"uInteractionStrength"),tt*It),a.uniform1f(a.getUniformLocation(X,"uInteractionRadius"),Ot),a.drawArrays(a.TRIANGLES,0,6)};if(I==="glass"&&te){const B=j==="height-low"?.75:1,H=Math.max(1,Math.round(n.width*B)),Ge=Math.max(1,Math.round(n.height*B)),bt=Ve("height",H,Ge,!0);if(j==="separable"){const X=Ve("amplitude",H,Ge,!0),qe=Ve("horizontal",H,Ge,!0);P("amplitude",Io,X);const Ee=la("blur",Oo),Ba=p.smooth<.02?0:p.smooth/Math.min(n.width,n.height),vo=Ba*Math.max(p.zoom,.2)/ne[0],bo=Ba*Math.max(p.zoom,.2)/ne[1],Na=(wo,So,Qt)=>{ua(wo),Te(Ee),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,So.texture),a.uniform1i(a.getUniformLocation(Ee,"uInput"),0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,X.texture),a.uniform1i(a.getUniformLocation(Ee,"uAmplitude"),1),a.uniform2f(a.getUniformLocation(Ee,"uStep"),Qt?0:vo,Qt?bo:0),a.uniform1f(a.getUniformLocation(Ee,"uHeight"),p.height),a.uniform1i(a.getUniformLocation(Ee,"uVertical"),Qt?1:0),a.drawArrays(a.TRIANGLES,0,6)};Na(qe,X,!1),Na(bt,qe,!0)}else P("height",Do,bt)}if(I==="glass"&&J){const B=JSON.stringify([n.width,n.height,R,Y,L,ee,$,p.orbDitherStrength,p.orbDitherScale,p.orbDitherLevels]),H=Ve("backdrop",n.width,n.height,!1);B!==At&&(P("backdrop",ia,H,!0),At=B)}}catch(P){if(h){console.error("Hero shader rendering failed:",P),Jt(),t.classList.remove("wave-glass--ready");return}j="baseline",C=V.get("baseline"),E=D(C),o?.algorithmSelect&&(o.algorithmSelect.value="baseline"),console.error("Shader comparison failed:",P),_e=`Shader comparison failed: ${String(P)}`}if(a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,n.width,n.height),I==="halftone"){const P=Tt();if(!P||!_){r&&(K=requestAnimationFrame(ht));return}Te(P),sa(a,_,n,he,p,R,F,L,ee,$,Et(Y),ne),a.uniform1f(_.warp,p.warp),a.uniform1f(_.grid,p.grid),a.uniform1f(_.fieldMin,p.fieldMin),a.uniform1f(_.fieldMax,p.fieldMax),a.uniform1f(_.fieldCutoff,p.fieldCutoff),a.uniform1f(_.fill,p.fill),a.uniform1f(_.ring,p.ring),a.uniform1f(_.dotScale,p.dotScale),a.uniform1f(_.dotMin,p.dotMin),a.uniform1f(_.stroke,p.stroke),a.uniform1f(_.omit,p.omit),a.uniform1f(_.rotation,p.rotation),a.uniform1i(_.style,p.style),a.uniform1f(_.patternSeed,p.patternSeed)}else Te(C),sa(a,E,n,he,p,R,F,L,ee,$,Et(Y),ne),a.uniform1f(E.refract,p.refract),a.uniform1f(E.chromatic,p.chromatic),a.uniform1i(E.lockRgbRefraction,me?1:0),a.uniform1f(E.fresnel,p.fresnel),a.uniform1f(E.grain,p.grain),a.uniform1i(E.view,No[I]),a.uniform1i(E.interactionMode,Ue),a.uniform2f(E.interactionPointer,Pe,Ce),a.uniform2f(E.interactionVelocity,ge,ve),a.uniform1f(E.interactionStrength,tt*It),a.uniform1f(E.interactionRadius,Ot),I==="glass"&&te&&j!=="baseline"&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Re.get("height").texture),a.uniform1i(a.getUniformLocation(C,"uHeightTexture"),0)),I==="glass"&&J&&j!=="baseline"&&(a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Re.get("backdrop").texture),a.uniform1i(a.getUniformLocation(C,"uBackdropTexture"),1));if(a.drawArrays(a.TRIANGLES,0,6),o?.onFrame?.(e),i){const P=W?"paused":r?"live":"idle";i.textContent=_e||`${n.width}×${n.height}px · ${P} · ${I} view`}r&&(K=requestAnimationFrame(ht))},A=()=>{ze=!0,cancelAnimationFrame(K),K=G&&O?requestAnimationFrame(ht):0},_a=e=>{if(ea(e))try{let r=V.get(e);r||(r=xe(a,na(e)),V.set(e,r)),C=r,E=D(r),j=e,_e="",i&&(i.textContent=""),A()}catch(r){_e=`Shader compilation failed: ${String(r)}`,o?.algorithmSelect&&(o.algorithmSelect.value=j),i&&(i.textContent=_e)}};o?.algorithmSelect?.addEventListener("change",()=>{_a(o.algorithmSelect?.value??ta)},{signal:v});const Ma=()=>{cancelAnimationFrame(K),K=0},zt=()=>{Oe(),Me=Ta()};ie?.addEventListener("input",()=>{Ue=Number(Ft?.value??0),It=Number(pa?.value??1),Ot=Number(ga?.value??.35)},{signal:v}),ie?.addEventListener("change",()=>{Ue=Number(Ft?.value??0)},{signal:v}),t.addEventListener("input",zt,{signal:v}),t.addEventListener("change",zt,{signal:v}),we.forEach(e=>e.addEventListener("input",()=>{Be(),A(),q()},{signal:v})),Ie?.addEventListener("change",()=>{A(),q()},{signal:v});const uo=()=>{const e=me;if(Xt){Xt.disabled=e;const r=Xt.closest("label");r&&(r.style.opacity=e?"0.45":"1")}},pt=()=>{me=ut?.checked??!1,uo()};ut?.addEventListener("change",()=>{pt(),A(),q()},{signal:v}),pt();const Ua=()=>{const e=$==="bayer"||$==="noise";if($t){$t.disabled=!e;const r=$t.closest("label");r&&(r.style.opacity=e?"1":"0.45")}t.querySelectorAll("[data-orb-dither-slider]").forEach(r=>{r.disabled=R!=="graphic"||$==="off"}),se&&(se.disabled=R!=="graphic")},Pa=()=>{se&&($=se.value??"off"),Ua()};se?.addEventListener("change",()=>{Pa(),A(),q()},{signal:v}),ct.forEach(e=>e.addEventListener("change",()=>{e.checked&&e.value==="halftone"&&(T=null,Tt()),A(),q()},{signal:v}));const ye=()=>{const e=R==="graphic";Rt&&(Rt.hidden=!e,e&&(Rt.open=!0)),n.style.cursor=f?"":e?Z?"grabbing":"grab":"",_t?.classList.toggle("canvas-frame--orbs",e),Ua()},gt=()=>{const e=R==="modular";Wt&&(Wt.hidden=!e,e&&(Wt.open=!0))},Ne=()=>{const e=R==="solid"||R==="graphic";ka&&(ka.hidden=!e),Aa&&(Aa.textContent=Y)},fo=e=>{Y=e,Se&&(Se.value=e),Ne(),A(),q()},ue=()=>{St(t,L,M),ye(),A(),q()};z&&ke(z,t,()=>L,()=>M,e=>{M=e},ue),Pa(),ye(),gt(),Ne(),lt.forEach(e=>e.addEventListener("input",()=>{ft(),A(),q()},{signal:v})),t.querySelector("[data-orb-add]")?.addEventListener("click",()=>{L.length>=ae||(R!=="graphic"&&(R="graphic",st.forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.background==="graphic")))),L.push(Wa(.5,.5)),M=L.length-1,z&&ke(z,t,()=>L,()=>M,e=>{M=e},ue),ue())},{signal:v});const mo=e=>{if(R!=="graphic"||e.button!==0)return;const r=n.getBoundingClientRect().width/Math.max(n.getBoundingClientRect().height,1),s=wt(n,e.clientX,e.clientY),m=Xa(L,s,r);m>=0&&(M=m,Z={index:m,pointerId:e.pointerId},n.setPointerCapture(e.pointerId),n.style.cursor="grabbing",St(t,L,M),e.preventDefault())},ho=e=>{if(Z&&e.pointerId===Z.pointerId){const r=wt(n,e.clientX,e.clientY);L[Z.index].x=r.x,L[Z.index].y=r.y,St(t,L,M),A();return}if(R==="graphic"){const r=n.getBoundingClientRect().width/Math.max(n.getBoundingClientRect().height,1),s=wt(n,e.clientX,e.clientY),m=Xa(L,s,r);n.style.cursor=m>=0?"grab":"default"}},Ca=e=>{!Z||e.pointerId!==Z.pointerId||(Z=null,n.hasPointerCapture(e.pointerId)&&n.releasePointerCapture(e.pointerId),ye(),q())};f||(n.addEventListener("pointerdown",mo,{signal:v}),n.addEventListener("pointermove",ho,{signal:v}),n.addEventListener("pointerup",Ca,{signal:v}),n.addEventListener("pointercancel",Ca,{signal:v}),n.addEventListener("dblclick",e=>{if(R!=="graphic"||L.length>=ae)return;const r=wt(n,e.clientX,e.clientY);L.push(Wa(r.x,r.y)),M=L.length-1,z&&ke(z,t,()=>L,()=>M,s=>{M=s},ue),ue()},{signal:v})),st.forEach(e=>{e.addEventListener("click",()=>{R=e.dataset.background??"light",st.forEach(r=>r.setAttribute("aria-pressed",String(r===e))),ye(),gt(),Ne(),A(),q()},{signal:v})}),Se?.addEventListener("input",()=>{R!=="solid"&&R!=="graphic"||fo(Se.value)},{signal:v});const Fa=()=>{W=!W,re(),Ht(),A(),q()};t.querySelector("[data-playback]")?.addEventListener("click",()=>{Fa()},{signal:v});const po="input, select, textarea, button, a, summary, label, [contenteditable]:not([contenteditable='false']), dialog[open]";window.addEventListener("keydown",e=>{if(e.code!=="Space"||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const r=e.target;r instanceof Element&&r.closest(po)||(e.preventDefault(),Fa())},{signal:v});const Da=()=>{const e=we.find(s=>s.dataset.param==="seed"),r=e?Number(e.value):p.seed;mt(oa(r)),Oe(),A(),q()},vt=(e,r)=>{xo(t,e),p={...Le,...e.params},I=e.view,R=e.background,Y=e.backdropColor,$=e.orbDither,ee={...He,...e.modularBg},L=$e(e.orbs),M=e.selectedOrb,W=e.userPaused,re(),me=e.lockRgbRefraction,pt(),z&&ke(z,t,()=>L,()=>M,s=>{M=s},ue),mt(e.waves),ye(),gt(),Ne(),Ht(),ft(),Be(),I==="halftone"&&(T=null,Tt()),Oe(),A(),r?.persist!==!1&&dt()};da&&Vo(da,()=>{Yt(),A(),q()}),k?vt(k,{persist:!1}):mt(Me),t.querySelector("[data-regen-waves]")?.addEventListener("click",Da,{signal:v}),t.querySelector("[data-reset]")?.addEventListener("click",async()=>{if(fe&&Ye){vt(Ye);return}if(fe&&x)try{const e=await fetch(x);if(e.ok){vt(aa(await e.text()));return}}catch{}we.forEach(e=>{e.value=e.defaultValue}),ct.forEach(e=>{e.checked=e.defaultChecked}),Ie&&(Ie.value="0"),se&&(se.value="off"),$="off",ut&&(ut.checked=!1),me=!1,pt(),I=ct.find(e=>e.checked)?.value??"glass",R="light",st.forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.background==="light"))),Y=qa,Se&&(Se.value=Y),p={...Le},ee={...He},lt.forEach(e=>{e.value=e.defaultValue}),L=$e($a),M=0,z&&ke(z,t,()=>L,()=>M,e=>{M=e},ue),ye(),gt(),Ne(),ft(),mt(oa(Le.seed)),Oe(),Be(),A(),dt()},{signal:v}),t.querySelector("[data-randomize]")?.addEventListener("click",()=>{const e=we.find(r=>r.dataset.param==="seed");if(e){const r=Math.round(Math.random()*999)/10;e.value=String(r)}Da(),Be()},{signal:v}),t.querySelector("[data-export-json]")?.addEventListener("click",()=>{dt(),Lo(Vt())},{signal:v}),t.querySelector("[data-import-json]")?.addEventListener("change",async e=>{const r=e.currentTarget,s=r.files?.[0];if(r.value="",!!s)try{const m=await s.text();vt(aa(m)),i&&(i.textContent=`Loaded ${s.name}`)}catch(m){i&&(i.textContent=m instanceof Error?m.message:"Could not load settings file.")}},{signal:v});const Kt=()=>{G=fa(),re(),va(),G&&O?A():Ma()};document.addEventListener("visibilitychange",Kt,{signal:v}),window.addEventListener("focus",Kt,{signal:v}),window.addEventListener("blur",Kt,{signal:v});const Ia=new IntersectionObserver(e=>{O=e.some(r=>r.isIntersecting),re(),va(),G&&O?A():Ma()},{threshold:.05}),jt=l?t.closest(".metastack-demo__hero"):null,go=l?jt??n.parentElement??n:Ja??n;if(d)O=!0;else{if(jt){const e=jt.getBoundingClientRect();O=e.bottom>0&&e.top<window.innerHeight}Ia.observe(go)}const Zt=()=>{l&&(je??=performance.now(),re(),window.clearTimeout(Ze),Ze=window.setTimeout(()=>{je!==void 0&&(je=void 0,re(),Ze=void 0,A())},150)),Ke=!0,A()},Oa=new ResizeObserver(Zt);Oa.observe(l&&n.parentElement?n.parentElement:n),window.addEventListener("resize",Zt,{signal:v}),l&&(window.addEventListener(Ka,Zt,{signal:v}),window.addEventListener(Po,()=>{pe=void 0,At="",Ke=!0,A()},{signal:v}));const Jt=()=>{if(!Ct){Ct=!0,dt(),G=!1,O=!1,ha.abort(),Ia.disconnect(),Oa.disconnect(),window.clearTimeout(Ze),cancelAnimationFrame(K),a.deleteBuffer(kt);for(const e of V.values())a.deleteProgram(e);for(const e of Xe.values())a.deleteProgram(e);for(const e of Re.values())a.deleteFramebuffer(e.framebuffer),a.deleteTexture(e.texture);y&&a.deleteProgram(y),de.delete(t)}};de.set(t,Jt),window.addEventListener("pagehide",Jt,{once:!0,signal:v}),o?.algorithmSelect&&(o.algorithmSelect.value=N),_a(N),Ut&&(W=!0,he=Mt,Je=!1),Te(C),Ht(),Be(),ft(),St(t,L,M),zt(),Ra(),A()}export{Po as WAVE_GLASS_EXPORT_SIZE_CHANGE,Ho as disposeWaveGlassLab,Xo as downloadWaveGlassCanvas,jo as downloadWaveGlassCanvasPng,Zo as initWaveGlassLab,Wo as waveGlassCanvasExtension};
