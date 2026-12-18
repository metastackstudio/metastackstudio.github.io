const I={warp:.35,grid:42,fieldMin:0,fieldMax:1,fieldCutoff:0,fill:.55,ring:.28,dotScale:.36,dotMin:.06,stroke:.035,omit:0,rotation:.15,style:0,patternSeed:4.2},$=e=>`${e}
uniform float uWarp;
uniform float uGrid;
uniform float uFieldMin;
uniform float uFieldMax;
uniform float uFieldCutoff;
uniform float uFill;
uniform float uRing;
uniform float uDotScale;
uniform float uDotMin;
uniform float uStroke;
uniform float uOmit;
uniform float uRotation;
uniform int uStyle;
uniform float uPatternSeed;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031 + uPatternSeed * 0.017);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float latticeAmp(ivec2 cell) {
  vec2 p = (vec2(cell) + 0.5) / uGrid;
  return smoothedAmp(p);
}

vec2 latticeGrad(ivec2 cell) {
  float rx = latticeAmp(cell + ivec2(1, 0)) - latticeAmp(cell - ivec2(1, 0));
  float ry = latticeAmp(cell + ivec2(0, 1)) - latticeAmp(cell - ivec2(0, -1));
  return vec2(rx, ry) * uGrid * 0.5;
}

float circleInk(vec2 local, float radius, float stroke, int mode) {
  float d = length(local);
  float px = max(fwidth(d), 1.0 / min(uResolution.x, uResolution.y));
  float aa = px * 1.25;
  if (mode == 3) {
    return smoothstep(aa, 0.0, abs(d - radius) - stroke * 0.5);
  }
  return 1.0 - smoothstep(radius - aa, radius + aa, d);
}

float ringBand(vec2 local, float radius, float stroke) {
  float d = length(local);
  float px = max(fwidth(d), 1.0 / min(uResolution.x, uResolution.y));
  float aa = px * 1.25;
  float inner = radius - stroke * 0.5;
  float outer = radius + stroke * 0.5;
  float inDisc = 1.0 - smoothstep(inner - aa, inner + aa, d);
  float outDisc = smoothstep(outer - aa, outer + aa, d);
  return clamp(inDisc - outDisc, 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  vec2 p = fieldPos(uv);
  vec3 ink = vec3(0.09, 0.1, 0.11);
  vec3 paper = sampleBg(uv);

  vec2 g = p * uGrid;
  vec2 id = floor(g);
  ivec2 icell = ivec2(id);
  vec2 local = fract(g) - 0.5;

  if (uOmit > 0.001 && hash21(id) < uOmit) {
    fragColor = vec4(paper, 1.0);
    return;
  }

  float hRaw = latticeAmp(icell);
  float fieldSpan = max(uFieldMax - uFieldMin, 1e-4);
  float h = clamp((hRaw - uFieldMin) / fieldSpan, 0.0, 1.0);
  if (h < uFieldCutoff) {
    fragColor = vec4(paper, 1.0);
    return;
  }

  vec2 grad = latticeGrad(icell);
  vec2 warpSt = grad * (uWarp * 2.5 / uGrid);
  float warpLen = length(warpSt);
  float maxWarp = max(0.0, 0.48 - uDotScale - uStroke * 0.5);
  if (warpLen > maxWarp) warpSt *= maxWarp / max(warpLen, 1e-5);
  local -= warpSt;

  float angle = hash21(id + 17.0) * 6.28318 * uRotation;
  float c = cos(angle), s = sin(angle);
  local = mat2(c, -s, s, c) * local;

  float tFill = smoothstep(uRing, uFill, h);
  float radius = mix(uDotMin, uDotScale, h);
  radius = min(radius, 0.48 - uStroke * 0.5);

  float alpha = 0.0;
  int style = uStyle;
  bool filled = h >= uFill;
  bool ringZone = h >= uRing && h < uFill;

  if (style == 0) {
    if (filled) alpha = circleInk(local, radius, uStroke, 1);
    else if (ringZone) alpha = max(ringBand(local, radius, uStroke), circleInk(local, radius, uStroke, 3));
  } else if (style == 1) {
    alpha = circleInk(local, radius, uStroke, 1) * tFill;
  } else if (style == 2) {
    alpha = ringBand(local, radius, uStroke) * (1.0 - tFill);
  } else if (style == 3) {
    alpha = circleInk(local, radius, uStroke, 3);
  }

  fragColor = vec4(mix(paper, ink, alpha), 1.0);
}`,B={orbDitherStrength:.85,orbDitherScale:4,orbDitherLevels:4},C=new Set(["off","bayer","noise","dots"]),A=["orbDitherStrength","orbDitherScale","orbDitherLevels"],Y=e=>{switch(e){case"bayer":return 1;case"noise":return 2;case"dots":return 3;default:return 0}},J=`
uniform int uOrbDither;
uniform float uOrbDitherStrength;
uniform float uOrbDitherScale;
uniform float uOrbDitherLevels;

float orbDitherHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float orbBayer8(ivec2 c) {
  ivec2 i = ivec2(c.x & 7, c.y & 7);
  const float m[64] = float[64](
    0., 32., 8., 40., 2., 34., 10., 42.,
    48., 16., 56., 24., 50., 18., 58., 26.,
    12., 44., 4., 36., 14., 46., 6., 38.,
    60., 28., 52., 20., 62., 30., 54., 22.,
    3., 35., 11., 43., 1., 33., 9., 41.,
    51., 19., 59., 27., 49., 17., 57., 25.,
    15., 47., 7., 39., 13., 45., 5., 37.,
    63., 31., 55., 23., 61., 29., 53., 21.
  );
  return (m[i.y * 8 + i.x] + 0.5) / 64.0;
}

vec3 applyOrbDither(vec3 col, vec2 uv) {
  if (uOrbDither == 0) return col;
  float cell = max(uOrbDitherScale, 1.0);
  vec2 px = uv * uResolution;
  ivec2 icell = ivec2(floor(px / cell));
  float L = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float strength = clamp(uOrbDitherStrength, 0.0, 1.0);

  if (uOrbDither == 3) {
    vec2 g = px / cell;
    vec2 local = fract(g) - 0.5;
    float radius = mix(0.035, 0.46, sqrt(clamp(L, 0.0, 1.0))) * strength;
    float d = length(local);
    float aa = max(fwidth(d), 1.0 / min(uResolution.x, uResolution.y)) * 1.25;
    float ink = 1.0 - smoothstep(radius - aa, radius + aa, d);
    vec3 paper = vec3(0.95, 0.94, 0.92);
    return mix(paper, col, ink);
  }

  float thr = uOrbDither == 1 ? orbBayer8(icell) : orbDitherHash(vec2(icell));
  float levels = max(uOrbDitherLevels, 2.0);
  float step = 1.0 / (levels - 1.0);
  float bias = (thr - 0.5) * strength * step;
  vec3 adjusted = clamp(col + vec3(bias), 0.0, 1.0);
  return floor(adjusted * (levels - 1.0) + 0.5) / (levels - 1.0);
}
`,N=16,E={tauScale:1,vivid:.78,terms:12,weight:.22,panX:0,panY:0},K=`
const int MOD_TERMS_MAX = ${N};

uniform float uModularTauScale;
uniform float uModularVivid;
uniform float uModularTerms;
uniform float uModularWeight;
uniform vec2 uModularPan;

vec2 cmul(vec2 a, vec2 b) {
  return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

vec2 cdiv(vec2 a, vec2 b) {
  float d = dot(b, b) + 1e-8;
  return vec2(dot(a, b), a.y * b.x - a.x * b.y) / d;
}

vec2 cpow3(vec2 z) {
  return cmul(z, cmul(z, z));
}

float sigma3(int n) {
  const float tab[MOD_TERMS_MAX] = float[MOD_TERMS_MAX](
    1.0, 9.0, 13.0, 73.0, 21.0, 97.0, 71.0, 241.0,
    73.0, 242.0, 133.0, 397.0, 105.0, 482.0, 217.0, 337.0
  );
  if (n < 1 || n > MOD_TERMS_MAX) return float(n) * float(n) * float(n);
  return tab[n - 1];
}

float sigma5(int n) {
  const float tab[MOD_TERMS_MAX] = float[MOD_TERMS_MAX](
    1.0, 33.0, 121.0, 73.0, 123.0, 217.0, 171.0, 723.0,
    325.0, 1089.0, 601.0, 1851.0, 329.0, 1849.0, 501.0, 1191.0
  );
  if (n < 1 || n > MOD_TERMS_MAX) return float(n) * float(n) * float(n) * float(n) * float(n);
  return tab[n - 1];
}

vec2 qFromTau(vec2 tau) {
  float ang = 6.2831853 * tau.x;
  float r = exp(-6.2831853 * tau.y);
  return r * vec2(cos(ang), sin(ang));
}

vec2 tauFromUv(vec2 uv) {
  float scale = max(uModularTauScale, 0.22);
  float re = (uv.x - 0.5) * scale + uModularPan.x;
  float im = mix(0.06, 2.75, pow(uv.y, 1.32)) / scale + uModularPan.y;
  return vec2(re, max(im, 0.035));
}

vec2 seriesE4(vec2 q, float terms) {
  vec2 qn = q;
  vec2 sum = vec2(0.0);
  for (int i = 0; i < MOD_TERMS_MAX; i++) {
    if (float(i) >= terms) break;
    int n = i + 1;
    sum += sigma3(n) * qn;
    qn = cmul(qn, q);
  }
  return vec2(1.0, 0.0) + 240.0 * sum;
}

vec2 seriesE6(vec2 q, float terms) {
  vec2 qn = q;
  vec2 sum = vec2(0.0);
  for (int i = 0; i < MOD_TERMS_MAX; i++) {
    if (float(i) >= terms) break;
    int n = i + 1;
    sum += sigma5(n) * qn;
    qn = cmul(qn, q);
  }
  return vec2(1.0, 0.0) - 504.0 * sum;
}

vec3 hsl2rgb(vec3 c) {
  vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return c.z + c.y * (rgb - 0.5) * (1.0 - abs(2.0 * c.z - 1.0));
}

vec3 complexPlot(vec2 f) {
  float m = length(f);
  float arg = atan(f.y, f.x);
  float hue = fract(arg / 6.2831853 + 0.58);
  float sat = mix(0.32, 0.82, uModularVivid);
  float val = 0.38 + 0.5 * (tanh(log(m + 1e-5) * 0.21) * 0.5 + 0.5);
  return hsl2rgb(vec3(hue, sat, val));
}

vec3 modularBg(vec2 uv) {
  vec2 tau = tauFromUv(uv);
  tau.x += sin(uTime * 0.06 * uTimeScale) * 0.015;
  vec2 q = qFromTau(tau);
  float terms = clamp(uModularTerms, 4.0, float(MOD_TERMS_MAX));

  vec2 E4 = seriesE4(q, terms);
  vec2 E6 = seriesE6(q, terms);
  vec2 E4c = cpow3(E4);
  vec2 den = E4c - cmul(E6, E6);
  vec2 j = cdiv(1728.0 * E4c, den);

  vec2 blend = mix(j, den, clamp(uModularWeight, 0.0, 1.0));
  vec3 plot = complexPlot(blend);
  vec3 paper = vec3(0.96, 0.95, 0.92);
  return mix(paper, plot, clamp(uModularVivid, 0.12, 1.0));
}
`,u=6,M=(e,t,o)=>(Math.sin(e*12.9898+t*78.233+o*19.19)*43758.5453%1+1)%1;function Z(e){const t=[];for(let o=0;o<u;o++){const r=M(e,o,1),n=(o+r*.35)/u*360+e*4,c=M(e,o,2),s=2.2+c*3.8+.35*M(e,o,3),a=c*360;t.push({enabled:!0,angleDeg:n,k:s,phaseDeg:a,amplitude:1,speed:1})}return t}function Q(e,t){const o=new Float32Array(u),r=new Float32Array(u),n=new Float32Array(u),c=new Float32Array(u),s=new Float32Array(u);for(let a=0;a<u;a++){const l=e[a],i=l.angleDeg*Math.PI/180,f=l.k*t;o[a]=Math.cos(i)*f,r[a]=Math.sin(i)*f,n[a]=l.phaseDeg*Math.PI/180,c[a]=l.enabled?l.amplitude:0,s[a]=Math.hypot(o[a],r[a])*l.speed}return{kx:o,ky:r,phase:n,amp:c,omega:s}}const L="site-blocks-lab:wave-glass:v1",R=1,P="#f2f0eb",U=["baseline","screen-smooth","screen-raw","height","backdrop","height-backdrop","separable","height-low"],ee="backdrop",te={mode:2,strength:1.2,radius:.22};function ae(e){return U.includes(e)}class m extends Error{constructor(t){super(t),this.name="WaveGlassSettingsParseError"}}const x=["timeScale","spatial","smooth","height","refract","chromatic","fresnel","grain","backdropGrain","seed","zoom","panX","panY"],_=["warp","grid","fieldMin","fieldMax","fieldCutoff","fill","ring","dotScale","dotMin","stroke","omit","rotation","style","patternSeed"],T=["tauScale","vivid","terms","weight","panX","panY"],F=["angleDeg","k","phaseDeg","amplitude","speed"],k={timeScale:.55,spatial:.9,smooth:2.8,height:.48,refract:.016,chromatic:.12,fresnel:.28,grain:0,backdropGrain:0,seed:4.2,zoom:1,panX:0,panY:0,...I,...B},G=new Set(["glass","halftone","field"]),V=new Set(["light","contrast","graphic","modular","solid"]);function j(e){return typeof e=="string"&&/^#[0-9a-fA-F]{6}$/.test(e.trim())?e.trim().toLowerCase():P}const S=e=>typeof e=="number"&&Number.isFinite(e);function D(e,t){const o={};for(const r of e)o[r]=t[r];return o}function h(e,t,o){const r={...o};if(!e)return r;for(const n of t){const c=e[n];S(c)&&(r[n]=c)}return r}function X(e){if(!e||typeof e!="object")return null;const t=e,o={enabled:!!t.enabled,angleDeg:0,k:1,phaseDeg:0,amplitude:1,speed:1};for(const r of F){const n=t[r];if(!S(n))return null;o[r]=n}return o}function z(e){if(!e||typeof e!="object")return null;const t=e,o=["x","y","r","g","b","falloff","strength"],r={x:0,y:0,r:.5,g:.5,b:.5,falloff:24,strength:.45};for(const n of o){const c=t[n];if(!S(c))return null;r[n]=c}return r}function O(e){if(!e||typeof e!="object")return null;const t=e,o=h(t.params,x,D(x,k)),r=h(t.params,_,D(_,k)),n=h(t.params,A,D(A,k)),c={...o,...r,...n},s=Array.isArray(t.waves)?t.waves:[],a=[];for(let d=0;d<u;d++){const p=X(s[d]);if(!p)return null;a.push(p)}const l=t.view;if(!G.has(l))return null;const i=t.background;if(!V.has(i))return null;const f=t.orbDither,v=typeof f=="string"&&C.has(f)?f:"off",W={...E,...h(t.modularBg,T,E)},w=Array.isArray(t.orbs)?t.orbs:[];if(w.length<1)return null;const b=[];for(const d of w.slice(0,12)){const p=z(d);if(!p)return null;b.push(p)}let y=S(t.selectedOrb)?Math.round(t.selectedOrb):0;return y=Math.min(Math.max(y,0),b.length-1),{params:c,waves:a,view:l,background:i,backdropColor:j(t.backdropColor),orbDither:v,modularBg:W,orbs:b,selectedOrb:y,userPaused:!!t.userPaused,lockRgbRefraction:!!t.lockRgbRefraction}}function q(e){if(!e||typeof e!="object")throw new m("Settings JSON must be an object.");const t=e;if("version"in t){if(t.version!==R)throw new m(`Unsupported settings version ${String(t.version)} (expected ${R}).`);const r=O(t.settings);if(!r)throw new m("Invalid or incomplete settings payload.");return r}const o=O(e);if(!o)throw new m("Invalid wave glass settings JSON.");return o}function oe(e){let t;try{t=JSON.parse(e)}catch{throw new m("Could not parse JSON.")}return q(t)}function H(e){return{version:R,settings:e}}function re(e=L){if(typeof localStorage>"u")return null;try{const t=localStorage.getItem(e);return t?q(JSON.parse(t)):null}catch{return null}}function le(e,t=L){if(!(typeof localStorage>"u"))try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function ne(e,t="wave-glass-settings.json"){const o=H(e),r=new Blob([JSON.stringify(o,null,2)],{type:"application/json"}),n=URL.createObjectURL(r),c=document.createElement("a");c.href=n,c.download=t,c.click(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3)}function g(e,t){e.value=t,e.defaultValue=t}function ce(e,t){for(const a of[...x,..._,...A]){const l=e.querySelector(`[data-param="${a}"]`);l&&g(l,String(t.params[a]))}const o=e.querySelector("[data-orb-dither]");o&&(o.value=t.orbDither);const r=e.querySelector("[data-halftone-style]");r&&(r.value=String(t.params.style));for(const a of G){const l=e.querySelector(`[name="view-mode"][value="${a}"]`);if(l){const i=t.view===a;l.checked=i,l.defaultChecked=i}}e.querySelectorAll("[data-background]").forEach(a=>{const l=a.dataset.background;a.setAttribute("aria-pressed",String(l===t.background))});const n=e.querySelector("[data-backdrop-color]");n&&g(n,t.backdropColor);const c=e.querySelector("[data-backdrop-color-row]");c&&(c.hidden=t.background!=="solid"&&t.background!=="graphic");for(const a of T){const l=e.querySelector(`[data-modular-param="${a}"]`);l&&g(l,String(t.modularBg[a]))}const s=e.querySelector("[data-lock-rgb-refraction]");s&&(s.checked=t.lockRgbRefraction,s.defaultChecked=t.lockRgbRefraction);for(let a=0;a<u;a++){const l=t.waves[a],i=e.querySelector(`[data-wave="${a}"][data-field="enabled"]`);i&&(i.checked=l.enabled,i.defaultChecked=l.enabled);for(const f of F){const v=e.querySelector(`[data-wave="${a}"][data-field="${f}"]`);v&&g(v,String(l[f]))}}}export{I as H,K as M,J as O,ee as W,P as a,te as b,le as c,ne as d,u as e,ce as f,B as g,E as h,ae as i,Q as j,$ as k,q as l,Y as o,oe as p,re as r,Z as w};
