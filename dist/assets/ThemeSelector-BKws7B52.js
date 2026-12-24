import{r as e}from"./rolldown-runtime-hePW80VL.js";import{B as t,Dn as n,Fn as r,H as i,I as a,It as o,J as s,L as c,Pt as l,Q as u,Qn as d,S as f,St as p,T as m,U as h,Ut as g,V as _,X as v,Xn as y,Y as b,Zn as x,at as S,br as C,dr as w,dt as T,g as E,gr as D,hr as ee,ht as O,j as k,k as A,kn as j,ln as M,nr as N,nt as te,q as P,rt as ne,st as re,un as F,v as ie,vr as ae,yr as oe,zt as I}from"./storage-Chccle0F.js";import{E as L,_ as se,h as R,w as ce}from"./engine-DudYEyLF.js";import{c as z}from"./env-DyO7w-5V.js";var B=e(C(),1),le=oe(),V={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},H=120,U=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ue=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,W=.19;function de(e,t,n,r){let i=r=>r*e*Math.exp(-r/n)+t*Math.exp(-2*r/n);if(e*n/Math.E+t*Math.exp(-96/n)<W)return 0;if(i(r)>=W)return r;let a=Math.min(n,r);if(i(a)<W)return a;let o=r;for(let e=0;e<24;e++){let e=(a+o)/2;i(e)>=W?a=e:o=e}return o}var G;function fe(){if(G!==void 0)return G;G=null;let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),n=document.createElement(`canvas`),r=n.getContext(`2d`);if(!t||!r)return null;let i=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},a=i(t.VERTEX_SHADER,U),o=i(t.FRAGMENT_SHADER,ue),s=t.createProgram();if(!a||!o||!s)return null;if(t.attachShader(s,a),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){for(let e of[a,o])t.getShaderParameter(e,t.COMPILE_STATUS)||console.warn(`[liquid-glass] gather shader failed to compile`,t.getShaderInfoLog(e));return null}t.useProgram(s),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let c=t.getAttribLocation(s,`aPos`);t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(s,`uPage`),0);let l={};for(let e of[`uRes`,`uDpr`,`uO`,`uSpan`,`uReach`,`uScale`,`uGather`,`uHaze`,`uFront`,`uWidth`,`uRing`,`uLean`,`uWave`,`uSplit`,`uKeep`,`uKeepR`,`uKeepSoft`])l[e]=t.getUniformLocation(s,e);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-glass-gather`,``),e.style.cssText=`position:fixed;z-index:2147482999;pointer-events:none;margin:0`,e.addEventListener(`webglcontextlost`,()=>{J?.end(),G=null}),G={canvas:e,gl:t,at:l,tex:null,tw:0,th:0,picture:n,ctx:r},G}var K=null,q=[`scroll`,`load`,`input`,`change`,`toggle`,`pointerover`,`pointerdown`,`focusin`,`focusout`,`keydown`,`animationstart`,`transitionrun`,`fullscreenchange`];function pe(e,t,n){let r=e=>{let r=e instanceof Element?e:e instanceof Node?e.parentElement:null;for(;r;r=r.parentElement)if(r===t||n(r))return!1;return!0},i=e=>e.some(e=>e.type===`attributes`&&e.attributeName?.startsWith(`data-glass`)||e.type===`childList`&&[...e.addedNodes,...e.removedNodes].every(e=>e instanceof Element&&e.hasAttribute(`data-glass-skip`))?!1:r(e.target)),a=new AbortController,o=()=>{s.disconnect(),a.abort(),K===c&&(K=null)},s=new MutationObserver(e=>void(i(e)&&o())),c={key:e,keep:t,fresh:()=>!i(s.takeRecords()),drop:o};s.observe(document.documentElement,{subtree:!0,childList:!0,characterData:!0,attributes:!0});for(let e of q)addEventListener(e,e=>void(r(e.target)&&o()),{capture:!0,passive:!0,signal:a.signal});document.fonts?.addEventListener(`loadingdone`,o,{signal:a.signal}),K=c}var J=null,me=e=>e*e*(3-2*e);function he(e,t,n,r,i){if(!ge())return null;let a=se(),o=fe();if(!a||!o)return null;let{canvas:s,gl:c,at:l,picture:u,ctx:d}=o,f=Math.max(120,t.span??V.span),p=f*V.reach,m=Math.max(0,Math.floor(e.x-p)),h=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-p)),g=Math.min(innerWidth,Math.ceil(e.x+p)),_=Math.min(innerHeight,Math.ceil(e.y+p)),v=g-m,y=_-h;if(v<8||y<8)return null;let b=Math.min(2,devicePixelRatio||1),x=J?.gather??0;J?.end();let S=e=>e.hasAttribute(`data-glass-skip`)||!!t.skip?.(e),C=!1,w=()=>{C||i?.(),C=!0,K?.drop()},T=()=>{C=!1,d.setTransform(b,0,0,b,0,0),d.fillStyle=ce(document.body),d.fillRect(0,0,v,y),ae(d,document.body,{origin:{left:m,top:h},region:{left:m,top:h,right:g,bottom:_},skip:S,onStale:w}),c.texSubImage2D(c.TEXTURE_2D,0,0,0,c.RGBA,c.UNSIGNED_BYTE,u),c.generateMipmap(c.TEXTURE_2D)},E=()=>document.getAnimations().some(e=>{if(e.playState!==`running`)return!1;let t=e.effect?.target;if(!t)return!1;for(let e=t;e;e=e.parentElement)if(S(e))return!1;let n=t.getBoundingClientRect();return n.width>0&&n.height>0&&n.right>m&&n.left<g&&n.bottom>h&&n.top<_}),D=Math.round(v*b),ee=Math.round(y*b);for(let e of[u,s])e.width!==D&&(e.width=D),e.height!==ee&&(e.height=ee);s.style.left=`${m}px`,s.style.top=`${h}px`,s.style.width=`${v}px`,s.style.height=`${y}px`,c.viewport(0,0,s.width,s.height),c.activeTexture(c.TEXTURE0);let O=[m,h,v,y,b,scrollX,scrollY,ce(document.body)].join(),k=!i&&!!o.tex&&K?.key===O&&K.keep===t.keep&&K.fresh()&&!E();K?.drop(),!o.tex||o.tw!==u.width||o.th!==u.height?(o.tex&&c.deleteTexture(o.tex),o.tex=c.createTexture(),c.bindTexture(c.TEXTURE_2D,o.tex),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texStorage2D(c.TEXTURE_2D,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,c.RGBA8,u.width,u.height),o.tw=u.width,o.th=u.height):c.bindTexture(c.TEXTURE_2D,o.tex),k||T(),i&&!C&&!E()&&![...document.querySelectorAll(`video, canvas`)].some(e=>e!==s&&!t.keep?.contains(e)&&!e.closest(`[data-glass-skip]`))&&pe(O,t.keep,S);let A=performance.now(),j=R(f/600,.25,1),M=.5*p/Math.sqrt(V.tight);c.uniform2f(l.uRes,v,y),c.uniform1f(l.uDpr,b),c.uniform2f(l.uO,e.x-m,e.y-h),c.uniform1f(l.uSpan,f),c.uniform1f(l.uReach,p),c.uniform1f(l.uScale,j),c.uniform1f(l.uWidth,M);let N=V.pull,te=V.falloff*f,P=(t.haze??V.haze)*j;c.uniform2f(l.uLean,N,V.falloff),c.uniform4f(l.uWave,t.haze??V.haze,V.crest,V.trough,V.wake),c.uniform1f(l.uSplit,V.split);let ne=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,re=Math.max(0,t.soft??0),F=``,ie=()=>{let e=t.keep?.getBoundingClientRect(),n=e?`${e.left},${e.top},${e.width},${e.height}`:``;if(!e||n===F)return;F=n,c.uniform4f(l.uKeep,e.left+e.width/2-m,e.top+e.height/2-h,e.width/2,e.height/2),c.uniform1f(l.uKeepR,Math.min(e.width/2,e.height/2,ne));let r=t.keep instanceof HTMLElement&&t.keep.offsetWidth?e.width/t.keep.offsetWidth:1;c.uniform1f(l.uKeepSoft,re*r)};c.uniform4f(l.uKeep,0,0,0,0),c.uniform1f(l.uKeepR,0),c.uniform1f(l.uKeepSoft,0),ie();let oe=performance.now(),I=!1,L=()=>{},z=()=>{I||(I=!0,L(),removeEventListener(`scroll`,B,{capture:!0}),removeEventListener(`resize`,z),s.remove(),J===le&&(J=null))},B=()=>{r?.()||z()},le={end:z,gather:x};J=le;let U=!0;return addEventListener(`scroll`,B,{capture:!0,passive:!0}),addEventListener(`resize`,z),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),document.body.appendChild(s),L=a.drive(()=>{if(I)return!1;let i=performance.now();r?.()||(C?T():i-A>=H&&(A=i,E()&&T())),t.keep?.isConnected&&!r?.()&&ie();let a=n(i-oe,x,p);if(!a)return z(),!1;le.gather=a.gather;let o=a.ring>0?p:de(Math.abs(a.gather)*N,Math.abs(a.haze)*P,te,p);if(o<=0)return U||(U=!0,c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT)),!0;U=!1,c.uniform1f(l.uGather,a.gather),c.uniform1f(l.uHaze,a.haze),c.uniform1f(l.uFront,a.front),c.uniform1f(l.uRing,a.ring),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT);let u=Math.max(0,Math.floor((e.x-m-o-1)*b)),d=Math.min(s.width,Math.ceil((e.x-m+o+1)*b)),f=Math.max(0,Math.floor((e.y-h-o-1)*b)),g=Math.min(s.height,Math.ceil((e.y-h+o+1)*b)),_=d-u<s.width||g-f<s.height;return _&&(c.enable(c.SCISSOR_TEST),c.scissor(u,s.height-g,Math.max(0,d-u),Math.max(0,g-f))),c.drawArrays(c.TRIANGLES,0,3),_&&c.disable(c.SCISSOR_TEST),!0}),{end:z,canvas:s}}function ge(){return typeof window>`u`||document.hidden||L.matches?!1:!!se()&&!!fe()}function _e(e,t={}){let n=1,r=he(e,t,(e,t,r)=>{if(e<V.in){let r=e/V.in;return n=t+(1-t)*me(r)*r,{gather:n,haze:n,front:0,ring:0}}let i=e-V.in,a=R(i/V.run);if(a>=1)return null;let o=n*Math.max(0,1-i/V.release)**2;return{gather:o,haze:o,front:(V.peek+(1-V.peek)*(1-(1-a)**2.4))*r,ring:(1-a)**1.2*me(R(i/V.ramp))*me(R(i/V.ringIn))}});return r&&r.end}var ve=2;function ye(e,t={}){let n=0,r=0,i=0,a=0,o=!1,s=he(e,t,(e,t,o)=>({gather:n,haze:r,front:i*o,ring:a}),()=>o);return s&&{lean:(e,t=e)=>{n=R(e,0,ve),r=R(t)},ripple:(e,t)=>{i=R(e),a=R(t,0,ve)},still:()=>void(o=!0),end:s.end,canvas:s.canvas}}var Y={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},be={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function xe(e){for(let t in Y)if(Y[t]===e)return be[t];return e}var X={colour:.6,blur:.35,trail:.5};function Se(e){let t={...e};return t.strength*=X.colour,t.rimStrength*=X.colour,t.hairlineOpacity*=X.colour,t.gatherGlow*=X.colour,t.blur*=X.blur,t.blurBehind*=X.trail,(e.palette===Y.mono||e.palette===be.mono)&&(t.hairlineOpacity=0),t.palette=xe(e.palette),t}function Ce(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Y.colorful};return e===`center`?{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Y.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}:t}function we(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Te(e,t,n,r){let i=(e,t,n)=>{let r=1-e;return 3*r*r*e*t+3*r*e*e*n+e*e*e};return a=>{if(a<=0)return 0;if(a>=1)return 1;let o=0,s=1;for(let t=0;t<24;t++){let t=(o+s)/2;i(t,e,n)<a?o=t:s=t}return i((o+s)/2,t,r)}}var Ee=Te(.22,1,.36,1),De=[.22,1,.36,1],Oe=Ee;function ke(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,i=e.easeY2??1;return t===.22&&n===1&&r===.36&&i===1?Ee:((t!==De[0]||n!==De[1]||r!==De[2]||i!==De[3])&&(De=[t,n,r,i],Oe=Te(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),i)),Oe)}var Ae=Te(.42,0,.58,1),Z=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function je(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Me=1.4,Ne=.22,Pe=.5,Fe=100,Ie=.45,Le=.2,Re=.55;function ze(e,t,n,r,i,a,o){let s=we(i),c=Math.min(Math.max(e,0),1)*s,l=c-i.anticipation,u=Z(0,Math.max(i.anticipation,.001),c),d=Math.min(Math.max(l/i.travel,0),1),f=ke(i)(d),p=i.type===`center`,m=i.type===`horizontal`,h=p?1:Me,g=t.x+t.w/2,_=t.y+t.h/2,v=Math.min(t.w,t.h)/2,y=m?t.h:t.w,b=p?0:Math.max(0,y/2-v),x=m?Math.PI/2:0,S=Math.cos(x),C=Math.sin(x),w=0;if(!p&&a){let e=m?a.y-_:a.x-g;w=Math.min(Math.max(e/Math.max(y/2,1),-1),1)}let T=w*y/2*i.orientation,E=w*i.orientation*Ie,D=x+E,ee=Z(0,.45,f),O=Math.cos(D),k=Math.sin(D),A=0;for(let e=0;e<4;e++){let t=(e&1?n:0)-g-T*S,i=(e&2?r:0)-_-T*C;A=Math.max(A,Math.hypot((O*t+k*i)*h,-k*t+O*i))}let j=A+(i.swell+60)*h,M=1-Z(Le,Re,d),N=v+Math.max(i.launchGap,0),te=l<0?N+i.inhale*(1-u):N+(j+Fe-N)*f,P=Math.min(Pe*Math.max(i.gatherGlow,0),1),ne=v-i.rimSoftness,re=A+(i.rimSoftness+i.swell)*h,F=o??je(),ie=Z(0,.1,f);return F.ox=g+T*ie*S,F.oy=_+T*ie*C,F.tilt=x+E*ie,F.spine=b*(1-ee),F.radius=te,F.moved=f,F.squash=1+(h-1)*Z(0,.5,f),F.time=c,F.energy=Z(0,.05,d)*M,F.swell=i.swell*Z(0,.3,f),F.width=n,F.height=r,F.gravity=i.pull*u*(1-Z(0,Ne,l)),F.glow=l<0?P*u:(P+(1-P)*Z(0,.07,d))*M,F.clearRadius=ne+(re-ne)*Ae((l-i.linger)/Math.max(i.rimFade,.01)),F.hairClearRadius=ne+(re-ne)*Ae((l-i.linger-i.hairlineLinger)/Math.max(i.hairlineFade,.01)),F.rim=i.rimStrength*Z(0,.1,d)*(1-Z(.9,1,c/s)),F.sparkle=Z(0,Math.max(i.anticipation,.001)*.35,c),F.flying=Math.max(l,0),F.launched=l>0,F.hasCleared=te>j,F.ring=p,F.sideways=m,F.hold=p?v:0,F}var Be=new Float32Array(21),Ve=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function He(e,t,n,r,i){let a=4*(Math.max(t/2-r,0)+Math.max(n/2-r,0)+.5*Math.PI*r),o=Be;for(let t=0;t<7;t++){let n=Ve(t,12.9898,1.3),r=Ve(t,78.233,4.1),s=Ve(t,39.425,2.7),c=a*(t+.35*n)/7+e*(-22+44*r)*(1+2*i),l=a/7*(.2+.25*s),u=(.25+.3*i)*Math.sin(e*(1.1+1.2*n)*(1+i)+t*2.4);o[t*3]=c,o[t*3+1]=l,o[t*3+2]=(.2+2.6*r)*(1+u)}return o}var Ue=.22,We=.3,Ge=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function Ke(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,i=e=>r*e%1,a=i(.5497004779);t.push({index:r,column:(i(.7548776662)*2-1)*.92,heading:i(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(i(.8191725134)),drift:15+50*i(.6710436067),sway:3+11*i(.4142135624),swayRate:2.5+3.5*i(.7320508076),twinkleRate:8+12*i(.2360679775),phase:i(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*i(.6457513111)),size:e.particleSize*(.55+.45*a*a),brightness:.3+.7*i(.6055512755),hop:.16+.14*i(.1231056256),hopOffset:i(.472135955)})}return t}function qe(e,t,n,r,i={x:0,y:0,a:0}){let a=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),o=e.brightness*(.7+.3*a),s=Math.min(Math.max(r.particleSpread,0),1),c=n.x+n.w/2,l=n.y+n.h/2;if(!t.launched){let a=t.time/e.hop+e.hopOffset,s=Math.floor(a),u=a-s,d=Z(0,.25,u)*(1-Z(.55,1,u)),f=1-Z(r.anticipation*.75,r.anticipation,t.time),p=t.sparkle*d*f*o*r.gatherDots;if(t.ring){let t=Ge(e.index,s,1)*2*Math.PI,a=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,o=a+Math.max(r.particleReach-a,0)*Ge(e.index,s,2)-r.particleFlight*u*u;return i.x=c+Math.cos(t)*o,i.y=l+Math.sin(t)*o,i.a=p,i}let m=(t.sideways?n.h:n.w)/2,h=(t.sideways?n.w:n.h)/2,g=(Ge(e.index,s,1)*2-1)*(m+24),_=r.particleGap+r.particleFlight,v=_+Math.max(r.particleReach-_,0)*Ge(e.index,s,2),y=Math.min(n.w,n.h)/2,b=h+v,x=Math.min(Math.max(g,-m+y),m-y),S=t.sideways?c+b:c+g,C=t.sideways?l+g:l-b,w=(t.sideways?c+h:c+x)-S,T=(t.sideways?l+x:l-h)-C,E=Math.max(Math.hypot(w,T),1),D=r.particleFlight*u*u;return i.x=S+w/E*D,i.y=C+T/E*D,i.a=p,i}let u=(1-Z(e.life*.55,e.life,t.flying))*o,d=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let r=Math.min(n.w,n.h)/2,a=r+((t.radius-r)*e.pace+e.drift*t.flying)*s,o=Math.cos(e.heading),c=Math.sin(e.heading);return i.x=t.ox+o*a-c*d,i.y=t.oy+c*a+o*d,i.a=u,i}let f=Math.min(n.w,n.h)/2,p=1+Ue*t.moved*e.pace*s,m=e.column*(t.sideways?n.h:n.w)/2*p+d,h=(f+(t.radius-f)*e.pace*s)*(1-We*e.column*e.column)+e.drift*t.flying*s,g=Math.cos(t.tilt),_=Math.sin(t.tilt);return i.x=t.ox+g*m+_*h,i.y=t.oy+_*m-g*h,i.a=u,i}function Je(e){let t=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},[n,r,i]=[t(e[0]),t(e[1]),t(e[2])],a=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*i),o=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*i),s=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*i);return[.2104542553*a+.793617785*o-.0040720468*s,1.9779984951*a-2.428592205*o+.4505937099*s,.0259040371*a+.7827717662*o-.808675766*s]}var Ye=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Xe=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Ze=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Qe=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = ${60 .toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,$e=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,et=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function tt(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`${t===e.VERTEX_SHADER?`vertex`:`fragment`} shader: ${e.isContextLost()?`context lost`:e.getShaderInfoLog(r)}`);return r}function nt(e,t,n){let r=e.createProgram();if(e.attachShader(r,tt(e,e.VERTEX_SHADER,t)),e.attachShader(r,tt(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,`aPos`),e.bindAttribLocation(r,0,`aDot`),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)||`link`);let i=new Map;return{p:r,loc:t=>(i.has(t)||i.set(t,e.getUniformLocation(r,t)),i.get(t))}}var rt=[`uC0`,`uC1`,`uC2`,`uR0`,`uR1`,`uR2`],it=7;function at(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var ot=class{canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;constructor(e,t={}){this.canvas=e,this.alpha=!!t.alpha;let n=e.getContext(`webgl2`,{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!n,this.gl=n,!n){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=nt(n,Ye,Qe),this.blur=nt(n,Ye,Xe),this.copy=nt(n,Ye,Ze),this.dot=nt(n,$e,et),this.quad=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW),this.dots=n.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,t,n,r=!1){let i=this.gl,a=i.createTexture();return i.bindTexture(i.TEXTURE_2D,a),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n?i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,n):i.texImage2D(i.TEXTURE_2D,0,i.RGBA,e,t,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,r?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),r&&i.generateMipmap(i.TEXTURE_2D),a}target(e,t){let n=this.gl,r=this.texture(e,t),i=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),{tex:r,fb:i,w:e,h:t}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let t=this.gl;t.useProgram(e.p),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.drawArrays(t.TRIANGLE_STRIP,0,4)}blurred(e,t,n,r,i){let a=this.gl,o=r*(t/this.sizePt.w),s=Math.max(1,Math.round(o/5)),c=Math.max(1,Math.round(t/s)),l=Math.max(1,Math.round(n/s)),u=i;(!u||u.w!==c||u.h!==l)&&(this.drop(u),u=this.target(c,l));let d=this.scratch(c,l);a.viewport(0,0,c,l),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e),a.useProgram(this.copy.p),a.uniform1i(this.copy.loc(`uTex`),0),a.uniform1f(this.copy.loc(`uLod`),Math.log2(s)),this.quadDraw(this.copy);let f=o/s;return a.useProgram(this.blur.p),a.uniform1i(this.blur.loc(`uTex`),0),a.uniform1f(this.blur.loc(`uSigma`),Math.max(f,.01)),a.bindFramebuffer(a.FRAMEBUFFER,d.fb),a.bindTexture(a.TEXTURE_2D,u.tex),a.uniform2f(this.blur.loc(`uStep`),1/c,0),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.bindTexture(a.TEXTURE_2D,d.tex),a.uniform2f(this.blur.loc(`uStep`),0,1/l),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,null),u}scratches=new Map;scratch(e,t){let n=`${e}x${t}`,r=this.scratches.get(n);if(!r){for(let[e,t]of this.scratches){if(this.scratches.size<2)break;this.drop(t),this.scratches.delete(e)}r=this.target(e,t),this.scratches.set(n,r)}return r}setScreen(e,t,n,r,i=`content`){if(!this.ok)return;let a=this.gl,{w:o,h:s}=at(e);this.sizePt.w=t,this.sizePt.h=n;let c=this.screens[i];c&&(c.w!==o||c.h!==s)&&(this.dropScreen(c),c=null),c?(a.bindTexture(a.TEXTURE_2D,c.sharp),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,e),a.generateMipmap(a.TEXTURE_2D)):c={sharp:this.texture(o,s,e,!0),near:null,far:null,w:o,h:s},c.near=this.blurred(c.sharp,c.w,c.h,it,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(r,it),c.far),this.screens[i]=c,this.farBlur=r}setSize(e,t){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(t,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,t,n,r){if(!this.ok)return;let i=this.screens[e];if(!i)return;let{w:a,h:o}=at(t);if(n<0||r<0||n+a>i.w||r+o>i.h)return;let s=this.gl;s.bindTexture(s.TEXTURE_2D,i.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texSubImage2D(s.TEXTURE_2D,0,n,r,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)}reblur(e){if(!this.ok)return;let t=this.screens[e];t&&(t.near=this.blurred(t.sharp,t.w,t.h,it,t.near),t.far=this.blurred(t.sharp,t.w,t.h,Math.max(this.farBlur,it),t.far))}setBlur(e){if(this.ok&&e!==this.farBlur){this.farBlur=e;for(let t of[this.screens.content,this.screens.revealed])t&&(t.far=this.blurred(t.sharp,t.w,t.h,Math.max(e,it),t.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,t,n,r,i={}){if(!this.ok)return;let a=this.screens.content;if(!a&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let o=i.same?a:this.screens.revealed??a,s=this.gl,c=this.canvas.width,l=this.canvas.height;s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,c,l),s.disable(s.BLEND);let u=this.main;s.useProgram(u.p);let d=a?null:this.blankTexture();for(let e=0;e<6;e++){let t=e<3?a:o,n=t?e%3==0?t.sharp:e%3==1?t.near.tex:t.far.tex:d;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,n),s.uniform1i(u.loc(rt[e]),e)}s.uniform2f(u.loc(`uSize`),this.sizePt.w,this.sizePt.h),s.uniform2f(u.loc(`uPx`),c,l);let f=!!e;if(s.uniform1i(u.loc(`uLive`),+!!f),!e){s.uniform1i(u.loc(`uRevealed`),0),this.quadDraw(u);return}let p=a?Math.min(Math.max(i.gain??1,0),1):0,m=e.energy*p,h=e.gravity*p,g=this.field;g[0]=e.ox,g[1]=e.oy,g[2]=e.spine,g[3]=e.radius,g[4]=e.squash,g[5]=e.time,g[6]=m,g[7]=e.swell,g[8]=e.width,g[9]=e.height,g[10]=h,g[11]=e.glow,g[12]=e.clearRadius,g[13]=e.rim,g[14]=e.tilt,g[15]=+!!e.ring,g[16]=e.hold,g[17]=+!!e.launched,g[18]=e.hairClearRadius,s.uniform1fv(u.loc(`uF`),g);let _=m>0;s.uniform1i(u.loc(`uContent`),+!e.hasCleared),s.uniform1i(u.loc(`uRevealed`),+!!e.launched),s.uniform1i(u.loc(`uLens`),_||h>0?1:0),s.uniform1i(u.loc(`uSame`),i.same||o===a?1:0),s.uniform1i(u.loc(`uRound`),+!!i.round),s.uniform1f(u.loc(`uFloor`),Math.min(Math.max(i.floor??+!this.alpha,0),1)),s.uniform1f(u.loc(`uRelease`),Math.max(i.release??0,0)),s.uniform1f(u.loc(`uAmplitude`),t.amplitude),s.uniform1f(u.loc(`uLensWidth`),t.lensWidth),s.uniform1f(u.loc(`uAberration`),t.aberration),s.uniform1f(u.loc(`uBlur`),_?Math.max(t.blur,it):0),s.uniform1f(u.loc(`uBlurAhead`),t.blurAhead),s.uniform1f(u.loc(`uBlurBehind`),t.blurBehind),s.uniform1f(u.loc(`uNear`),it);let v=Math.min(t.palette.colors.length,9);if(this.palKey!==t.palette){this.palKey=t.palette;for(let e=0;e<v;e++)this.pal.set(Je(t.palette.colors[e]),e*3);this.ahead.set(Je(t.palette.ahead)),this.behind.set(Je(t.palette.behind))}if(s.uniform3fv(u.loc(`uPal`),this.pal),s.uniform1i(u.loc(`uPalCount`),Math.max(v,1)),s.uniform3fv(u.loc(`uAhead`),this.ahead),s.uniform3fv(u.loc(`uBehind`),this.behind),s.uniform1f(u.loc(`uLead`),t.lead),s.uniform1f(u.loc(`uTail`),t.tail),s.uniform1f(u.loc(`uStrength`),t.strength),s.uniform1f(u.loc(`uRimWidth`),t.rimWidth),s.uniform1f(u.loc(`uRimSoftness`),t.rimSoftness),s.uniform1f(u.loc(`uCorner`),t.cornerRadius),s.uniform1f(u.loc(`uUneven`),t.rimUnevenness),s.uniform1f(u.loc(`uPulse`),t.rimPulse),s.uniform1f(u.loc(`uHairW`),t.hairlineWidth),s.uniform1f(u.loc(`uHairO`),t.hairlineOpacity),s.uniform1f(u.loc(`uHairWhite`),t.hairlineWhite),s.uniform1f(u.loc(`uLight`),+!!i.light),s.uniform3fv(u.loc(`uLumps`),n),this.quadDraw(u),r&&r.count>0){let e=this.dot;s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.useProgram(e.p),s.uniform2f(e.loc(`uSize`),this.sizePt.w,this.sizePt.h);let n=c/this.sizePt.w;s.uniform1f(e.loc(`uScale`),n),s.uniform1f(e.loc(`uLight`),+!!i.light),s.uniform1f(e.loc(`uPoint`),Math.ceil((t.particleSize+1)*n)+2),s.bindBuffer(s.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(s.bufferData(s.ARRAY_BUFFER,r.data.byteLength,s.DYNAMIC_DRAW),this.dotsSize=r.data.length),s.bufferSubData(s.ARRAY_BUFFER,0,r.data,0,r.count*3),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,3,s.FLOAT,!1,0,0),s.drawArrays(s.POINTS,0,r.count),s.disable(s.BLEND)}}prime(e,t,n,r,i={}){if(!this.ok)return;let a=this.gl;a.enable(a.SCISSOR_TEST),a.scissor(0,0,1,1),this.render(e,t,n,r,i),a.disable(a.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let e of this.scratches.values())this.drop(e);this.scratches.clear();for(let t of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(t.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}},st=[`top`,`bottom`,`left`,`right`,`center`],ct={look:`wave`,wave:{},letGo:240,from:`top`,colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},lt=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,ut=200,dt=[`pointerdown`,`wheel`,`keydown`],ft=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,pt=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,mt;function ht(){if(mt!==void 0)return mt;mt=null;let e=document.createElement(`canvas`),t=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!t)return null;let n=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},r=n(t.VERTEX_SHADER,ft),i=n(t.FRAGMENT_SHADER,pt),a=t.createProgram();if(!r||!i||!a)return null;if(t.attachShader(a,r),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return console.warn(`[sweep] the band shader failed to compile`,t.getShaderInfoLog(i)),null;t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let o=t.getAttribLocation(a,`a`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0);let s={};for(let e of`uRes.uTime.uProgress.uAlpha.uTight.uTravel.uHue.uBrightness.uSwell.uCurve.uCenter.uFrom.uOrigin.uEdge.uWake.uLine.uDots.uDpr.uLinger.uUnder.uUnderR.uUnderA.uDusk.uTones.uStops.uC0.uC1.uC2.uC3.uPalA.uPalB.uPalC.uPalD`.split(`.`))s[e]=t.getUniformLocation(a,e);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-sweep-band`,``),e.style.cssText=`position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0`,e.addEventListener(`webglcontextlost`,()=>{e.remove(),mt=void 0}),gt(),mt={canvas:e,gl:t,at:s,hue:Math.random()*.4,born:performance.now()},mt}function gt(){if(document.querySelector(`style[data-sweep-css]`))return;let e=document.createElement(`style`);e.setAttribute(`data-sweep-css`,``),e.textContent=lt,document.head.appendChild(e)}function _t(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute(`data-glass-gather`)&&!n.hasAttribute(`data-sweep-band`)){let t=getComputedStyle(n),i=t.getPropertyValue(`view-transition-name`);i&&i!==`none`&&(n.setAttribute(`data-sweep-unnamed`,``),e.add(n)),r=t.display!==`none`}n=r?t.nextNode():vt(t)}}function vt(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function yt(e){for(let t of e)t.removeAttribute(`data-sweep-unnamed`);e.clear()}var bt,xt=334836,St=9e6,Ct={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function wt(){if(bt!==void 0)return bt;bt=null;let e=document.createElement(`canvas`),t=new ot(e,{alpha:!0});if(!t.ok)return null;e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-sweep-band`,``),e.style.cssText=`position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0`;let n=()=>{let e=document.createElement(`canvas`);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none`,e},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener(`webglcontextlost`,()=>{e.remove();for(let e of r.pictures)e.remove();bt=void 0}),gt();try{let e=document.createElement(`style`);e.setAttribute(`data-sweep-cut`,``),document.head.appendChild(e);let t=e.sheet;t&&(t.insertRule(`html[data-sweep]::view-transition-old(root) {}`,0),t.insertRule(`html[data-sweep]::view-transition-new(sweep-lean) {}`,1),r.cut=[t.cssRules[0],t.cssRules[1]])}catch{}return bt=r,r}var Tt=e=>{let[t,n,r]=Mt(e);return[t*255,n*255,r*255]},Et=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Dt(e,t){if(e){let[t,n,r,i]=[0,1,2,3].map(t=>Tt(e[t%e.length]));return{colors:[n,r,t,i,n,Et(r,i,.5),Et(n,t,.5)],ahead:i,behind:t}}let n=e=>[0,1,2].map(n=>R(t.a[n]+t.b[n]*Math.cos(2*Math.PI*(t.c[n]*e+t.d[n])))*255);return{colors:[0,1,2,3,4,5,6].map(e=>n(e/7)),ahead:Et(n(.2),[255,255,255],.45),behind:Et(n(.7),[0,0,0],.3)}}var Ot=null;function kt(e){if(!Ot){let e=document.createElement(`canvas`);e.width=e.height=1,Ot=e.getContext(`2d`,{willReadFrequently:!0})}if(!Ot)return!1;Ot.clearRect(0,0,1,1),Ot.fillStyle=e,Ot.fillRect(0,0,1,1);let[t,n,r]=Ot.getImageData(0,0,1,1).data,i=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*i(t)+.7152*i(n)+.0722*i(r)>.3}function At({point:e,keep:t,under:n,span:r,above:i,work:a,change:o,S:s,from:c,colors:l,taken:u,engine:d,w:f}){It=!0;let p=t instanceof HTMLElement?t:null,m=p?.contains(document.activeElement)?document.activeElement:null;p&&(p.inert=!0);let h=()=>{p&&p.inert&&(p.inert=!1,m?.isConnected&&document.activeElement===document.body&&m.focus({preventScroll:!0}))},{canvas:g,renderer:_,pictures:v}=f,y=document.documentElement,b=innerWidth,x=innerHeight,S=u?.lean.canvas.isConnected?u:null,C=!S,w=S?S.lean:C?null:Rt(e,r,t,i),T=S?.gather??0,E=S?.haze??0,D=Bt(t,e,s.sink,T),ee=()=>s.beat>0?Nt(s.beat):void 0,O=c===`center`,k=O?`center`:c===`left`||c===`right`?`horizontal`:`vertical`,A=c===`right`,j=c===`top`,M=R(Math.sqrt(b*x/xt),.6,2.2),N=b/M,te=x/M,P=Ce(k),ne=P;for(let[e,t]of Object.entries({...O&&!C?Ct:null,...s.wave}))typeof t==`number`&&Number.isFinite(t)&&(ne[e]=t);P.palette=Dt(l,s.palette),P.cornerRadius=0,P.hairlineWidth/=Math.sqrt(M),P.particleSize/=Math.sqrt(M);let re=kt(ce(document.body)),F=re?Se(P):P,ie=we(F),oe=Ke(F),I={data:new Float32Array(oe.length*3),count:0},L=je(),se={x:0,y:0,a:0},z=O&&n?.isConnected?n.getBoundingClientRect():null,B=A?b-e.x:e.x,le=j?x-e.y:e.y,V;if(O)V=z&&z.width>0?{x:z.left,y:z.top,w:z.width,h:z.height}:{x:B-29*M,y:le-29*M,w:58*M,h:58*M};else if(k===`horizontal`){let e=x-48*M;V={x:-20*M,y:(x-e)/2,w:40*M,h:e}}else{let e=b-48*M;V={x:(b-e)/2,y:x-20*M,w:e,h:40*M}}let H={x:V.x/M,y:V.y/M,w:V.w/M,h:V.h/M},U=Math.min(2,devicePixelRatio||1,Math.sqrt(St/(b*x))),ue=Math.max(1,Math.round(b*U)),W=Math.max(1,Math.round(x*U)),de=e=>e.hasAttribute(`data-glass-skip`)||e===t,G=(e,t)=>{let n=v[e];n.isConnected||document.body.appendChild(n),(n.width!==ue||n.height!==W)&&(n.width=ue,n.height=W);let r=n.getContext(`2d`);return r?(r.setTransform(A?-U:U,0,0,j?-U:U,A?ue:0,j?W:0),r.globalAlpha=1,r.fillStyle=ce(document.body),r.fillRect(0,0,b,x),ae(r,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:b,bottom:x},skip:de}),_.setScreen(n,N,te,F.blur,t),!0):!1};g.width!==ue&&(g.width=ue),g.height!==W&&(g.height=W),g.style.width=`${b}px`,g.style.height=`${x}px`,g.style.transform=A||j?`scale(${A?-1:1}, ${j?-1:1})`:``,_.clear();let fe=(e=0,t=0)=>{let n=L.radius-60;if(n<=0)return`none`;let r=[],i=(n,i)=>r.push(`${(n-e).toFixed(1)}px ${(i-t).toFixed(1)}px`);for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])i(e*b,t*x);let a=Math.cos(L.tilt),o=Math.sin(L.tilt);for(let e=0;e<=56;e++){let t=e/56*Math.PI*2,r=((Math.cos(t)>=0?L.spine:-L.spine)+n*Math.cos(t))/L.squash,s=n*Math.sin(t),c=(L.ox+a*r-o*s)*M,l=(L.oy+o*r+a*s)*M;i(A?b-c:c,j?x-l:l)}return`polygon(evenodd, ${r.join(`, `)})`},K=60+F.swell+12,q=`waiting`,pe=performance.now(),J=0,me=0,he=0,ge=1,_e={gather:T,haze:E},ve=!1,ye=null,Y=null,be=new Set,xe=()=>{for(let e of f.cut??[])e.style.clipPath=``},X=()=>{let e=!!ye&&!L.hasCleared;ye?.skipTransition(),w?.end(),w=null,h(),e&&ve&&(ve=!1,G(1,`content`))},Te=e=>{X(),e instanceof PointerEvent&&e.isPrimary&&e.button===0&&Pt(e)},Ee=()=>{ye=null,Y?.cancel(),Y=null,xe();for(let e of dt)removeEventListener(e,Te,!0);y.removeAttribute(`data-sweep`),yt(be),t?.removeAttribute(`data-sweep-kept`),q===`run`&&X()},De=()=>{he=performance.now(),ge=_e.gather,q=`run`},Oe=e=>e.catch(()=>{}).then(()=>{X(),ve=!1,G(0,`content`),requestAnimationFrame(De)}),ke=()=>{q=`turn`,w?.still(),G(0,`content`),document.body.appendChild(g),_t(be),y.setAttribute(`data-sweep`,``),z&&t?.setAttribute(`data-sweep-kept`,``);let e=Promise.resolve(),n=!1,r=document.startViewTransition(async()=>{e=Promise.resolve().then(o),n=!await Promise.race([e.then(()=>!0,()=>!0),Nt(ut).then(()=>!1)]),n||(ve=G(1,`revealed`),_t(be))});ye=r,r.finished.catch(()=>{}).then(Ee),r.ready.then(()=>{if(n){r.skipTransition(),Oe(e);return}if(z)try{Y=y.animate({opacity:[1,0]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:`::view-transition-old(sweep-keep)`}),Y.pause()}catch{}for(let e of dt)addEventListener(e,Te,{capture:!0,passive:!0});De()},()=>void Oe(e))},Ae=()=>{w?.end(),w=null,D.end(),ye?.skipTransition(),xe(),_.lost||_.clear(),g.remove(),It=!1,h()};Promise.all([a,Nt(C?0:s.gather)]).then(ee).then(()=>{J=performance.now(),me=_e.gather,q=`snap`},Ae);let Z=z?Math.max(...[z.left,z.right].flatMap(e=>[z.top,z.bottom].map(t=>Math.hypot(e-(z.left+z.width/2),t-(z.top+z.height/2))))):0;return d.drive(()=>{if(!It)return!1;let e=performance.now(),{gather:t,haze:n}=_e;if(C&&q===`snap`)return ke(),!0;if(C&&q===`waiting`)return!0;if(q===`waiting`||q===`snap`){let r=R((e-pe)/(s.gather+s.beat));if(t=T+Math.max(0,s.hold-T)*Q(r)*r,n=E,q===`snap`){let r=Math.max(s.strike,me),i=r>0?s.snap*(1-me/r):0,a=i>0?R((e-J)/i):1;if(t=me+(r-me)*jt(a),n=E+(1-E)*Q(a),a>=1)return _e={gather:t,haze:n},w?.lean(t,n),D.to(t),ke(),!0}}else if(q===`run`){if(_.lost)return Ae(),!1;let r=e-he,i=R(r/(ie*1e3)),a=Math.max(0,1-Math.max(0,r-F.anticipation*1e3)/Math.max(1,s.letGo))**2;if(t=ge*a,n=Math.min(1,ge)*a,i>=1)return Ae(),!1;if(ze(i,H,N,te,F,null,L),ye){if(L.hasCleared)X();else if(f.cut){f.cut[0].style.clipPath=fe();let e=w?.canvas.getBoundingClientRect();f.cut[1].style.clipPath=e?fe(e.left,e.top):``}Y&&(Y.currentTime=Q(R((L.radius*M-Z-24)/(.3*x)))*1e3)}let o=0;for(let e of oe)qe(e,L,H,F,se),!(se.a<=.002)&&(I.data[o*3]=se.x,I.data[o*3+1]=se.y,I.data[o*3+2]=Math.floor(e.size*10)+Math.min(se.a,.999),o++);I.count=o,_.setSize(N,te),_.setBlur(F.blur),_.render(L,F,He(i*ie,N,te,0,F.rimPulse),I,{floor:0,gain:1,round:!0,same:!ve,light:re,release:ve?K:0})}return _e={gather:t,haze:n},w?.lean(t,n),D.to(t),!0}),!0}var Q=e=>e*e*(3-2*e),jt=e=>1-(1-e)**3,Mt=e=>{let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Nt=e=>new Promise(t=>setTimeout(t,e));function Pt(e){let t=t=>{if(r(),t.target!==document.documentElement)return;let n=document.elementFromPoint(e.clientX,e.clientY);n instanceof HTMLElement&&n!==document.documentElement&&(t.stopImmediatePropagation(),n.closest(`a[href], button, input, select, textarea, summary, [tabindex]`)?.focus({preventScroll:!0}),n.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener(`click`,t,!0)};addEventListener(`click`,t,!0)}function Ft({zone:e,along:t,lag:n,center:r,sideways:i,far:a}){let o=n+e,s=Math.ceil((o+e+1.5*t)/4),c=s*4,l=document.createElement(`canvas`);l.width=i?s:96,l.height=i?96:s;let u=l.getContext(`2d`);if(!u)return null;let d=u.createImageData(l.width,l.height);for(let t=0;t<96;t++){let c=R(((t+.5)/96-r)/.5,-1,1),u=o-n*c*c;for(let n=0;n<s;n++){let r=R(((n+.5)*4-u+e)/(2*e)),o=a?s-1-n:n;d.data[(i?t*l.width+o:o*l.width+t)*4+3]=Math.round(255*r*r*(3-2*r))}}u.putImageData(d,0,0);let f=l.toDataURL(`image/png`),p=new Image;return p.src=f,p.decode?.().catch(()=>{}),{url:f,length:c,crest:o,read:p}}var It=!1,Lt=()=>typeof document<`u`&&!document.hidden&&typeof document.startViewTransition==`function`&&!L.matches,Rt=(e,t,n,r)=>ye(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,soft:zt(n),above:r,skip:n&&(e=>e===n)}),zt=e=>{if(!e?.hasAttribute(`data-sweep-keep`))return 0;let t=getComputedStyle(e);return Math.max(0,Math.min(parseFloat(t.paddingTop),parseFloat(t.paddingRight),parseFloat(t.paddingBottom),parseFloat(t.paddingLeft))||0)};function Bt(e,t,n,r){let i=n>0&&e instanceof HTMLElement?e:null;if(!i)return{to:e=>{},end:()=>{}};let a=i.getBoundingClientRect(),o={origin:i.style.transformOrigin,transform:i.style.transform};return i.style.transformOrigin=`${t.x-a.left}px ${t.y-a.top}px`,{to:e=>void(i.style.transform=`scale(${(1/(1+n*V.pull*Math.max(0,e-r))).toFixed(4)})`),end:()=>{i.style.transformOrigin=o.origin,i.style.transform=o.transform}}}var Vt=null;function Ht({at:e,keep:t,under:n=t,span:r,above:i,tune:a,work:o,change:s,...c}){let l={...ct,...a},u=c.from??l.from,d=c.colors===void 0?l.colors:c.colors,f=Vt;Vt=null;let p=Lt()&&!It?se():null,m=p&&l.look===`wave`?wt():null;if(p&&m)return At({point:e,keep:t,under:n,span:r,above:i,work:o,change:s,S:l,from:u,colors:d?.length?d:null,taken:f,engine:p,w:m});let h=p&&ht();if(!p||!h)return f?.lean.end(),!1;It=!0;let g=t instanceof HTMLElement?t:null,_=g?.contains(document.activeElement)?document.activeElement:null;g&&(g.inert=!0);let{canvas:v,gl:y,at:b}=h,x=document.documentElement,S=innerWidth,C=innerHeight,w=Math.min(2,devicePixelRatio||1),T=f?.lean.canvas.isConnected?f:null,E=T?T.lean:Rt(e,r,t,i),D=T?.gather??0,ee=T?.haze??0,O=Bt(t,e,l.sink,D),k=()=>l.beat>0?Nt(l.beat):void 0,A=d?.length?d:null,j=u===`center`,M=u===`left`||u===`right`,N=u===`bottom`||u===`right`,te=l.wake>0&&!!A,P=Math.max(.2,l.linger),ne=te?P:Math.max(.2,Math.sqrt(4.6/l.tight)),re=Math.hypot(Math.max(e.x,S-e.x),Math.max(e.y,C-e.y))/C,F=j?{start:0,end:re+ne}:{start:-.2,end:1+ne+l.curve},ie=R(M?e.y/C:e.x/S),ae=(e,t)=>{let n=N?1-t:t;return M?[n*S,e*C]:[e*S,n*C]},oe=(t,n=0,r=0)=>{let i=F.start+(F.end-F.start)*t,a=[],o=(e,t)=>a.push(`${(e-n).toFixed(1)}px ${(t-r).toFixed(1)}px`);if(j){for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])o(e*S,t*C);for(let t=0;t<=48;t++){let n=t/48*Math.PI*2;o(e.x+Math.cos(n)*i*C,e.y+Math.sin(n)*i*C)}return`polygon(evenodd, ${a.join(`, `)})`}for(let e=0;e<=32;e++){let t=-.02+1.04*e/32,n=R((t-ie)/.5,-1,1);o(...ae(t,i-l.curve*n*n))}return o(...ae(1.02,i+3)),o(...ae(-.02,i+3)),`polygon(${a.join(`, `)})`},I=M?S:C,L=j?0:Math.max(0,l.soft)*.5*I/Math.sqrt(l.tight),ce=L>0?Ft({zone:L,along:I,lag:l.curve*I,center:ie,sideways:M,far:N}):null,z=((j?re:1+l.curve+L/I)-F.start)/(F.end-F.start),B=Math.round(S*w),le=Math.round(C*w);v.width!==B&&(v.width=B),v.height!==le&&(v.height=le),v.style.width=`${S}px`,v.style.height=`${C}px`,y.viewport(0,0,v.width,v.height),y.uniform2f(b.uRes,v.width,v.height),y.uniform1f(b.uTight,l.tight),y.uniform2f(b.uTravel,F.start,F.end),y.uniform1f(b.uHue,h.hue),y.uniform1f(b.uBrightness,x.getAttribute(`data-theme`)===`dark`?l.dim:l.brightness),y.uniform1f(b.uSwell,l.swell),y.uniform1f(b.uCurve,l.curve),y.uniform1f(b.uCenter,ie),y.uniform1f(b.uFrom,st.indexOf(u)),y.uniform2f(b.uOrigin,e.x*w,e.y*w),y.uniform1f(b.uEdge,l.edge*w),y.uniform1f(b.uTones,l.tones),y.uniform1f(b.uWake,l.wake*w),y.uniform1f(b.uLine,Math.max(.5,l.line)*w),y.uniform1f(b.uDots,l.dots),y.uniform1f(b.uDpr,w),y.uniform1f(b.uLinger,P);let H=j&&n?n.getBoundingClientRect():null,U=()=>{let e=n?.isConnected?n.getBoundingClientRect():null;if(!n||!e||e.width<=0)return;let t=Math.min(e.width/2,e.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);y.uniform4f(b.uUnder,(e.left+e.width/2)*w,(e.top+e.height/2)*w,e.width/2*w,e.height/2*w),y.uniform1f(b.uUnderR,t*w)};y.uniform4f(b.uUnder,0,0,0,0),H&&U();let ue=H?Math.max(Math.hypot(H.left-e.x,H.top-e.y),Math.hypot(H.right-e.x,H.top-e.y),Math.hypot(H.left-e.x,H.bottom-e.y),Math.hypot(H.right-e.x,H.bottom-e.y)):0,W=[(ue+24)/(F.end*C),(ue+24)/(F.end*C)+.3/F.end].map(e=>R(e,0,.98)),de=e=>1-Q(R((e-W[0])/Math.max(.001,W[1]-W[0])));if(y.uniform1f(b.uStops,+!!A),A)for(let e=0;e<4;e++)y.uniform3f(b[`uC${e}`],...Mt(A[e%A.length]));let{a:G,b:fe,c:K,d:q}=l.palette;y.uniform3f(b.uPalA,G[0],G[1],G[2]),y.uniform3f(b.uPalB,fe[0],fe[1],fe[2]),y.uniform3f(b.uPalC,K[0],K[1],K[2]),y.uniform3f(b.uPalD,q[0],q[1],q[2]),y.clearColor(0,0,0,0),y.clear(y.COLOR_BUFFER_BIT),document.body.appendChild(v);let pe=l.hold>=l.strike,J=`waiting`,me=performance.now(),he=0,ge=0,_e=0,ve=1,ye=1,Y={gather:D,haze:ee,progress:0,strength:0},be=null,xe=[],X=new Set,Se=()=>{be?.skipTransition(),E?.end(),E=null},Ce=e=>{Se(),e instanceof PointerEvent&&e.isPrimary&&e.button===0&&Pt(e)},we=()=>{be=null;for(let e of xe)e.cancel();xe=[];for(let e of dt)removeEventListener(e,Ce,!0);x.removeAttribute(`data-sweep`),yt(X),t?.removeAttribute(`data-sweep-kept`),J===`run`&&Se()},Te=()=>{_e=performance.now(),ve=Y.strength,ye=Y.gather,J=`run`},Ee=()=>{J=`turn`,E?.still(),_t(X),x.setAttribute(`data-sweep`,``),H&&t?.setAttribute(`data-sweep-kept`,``);let e=Promise.resolve(),n=!1,r=document.startViewTransition(async()=>{e=Promise.resolve().then(s),n=!await Promise.race([e.then(()=>!0,()=>!0),Nt(ut).then(()=>!1)]),n||_t(X)});be=r,r.finished.catch(()=>{}).then(we),r.ready.then(()=>{if(n){r.skipTransition(),e.catch(()=>{}).then(()=>{Se(),requestAnimationFrame(Te)});return}let t=(e,t=0,n=0)=>{try{let r=x.animate({clipPath:[oe(0,t,n),oe(1,t,n)]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:e});r.pause(),xe.push(r)}catch{}},i=(e,t=0,n=0)=>{if(!ce)return!1;try{let r=e=>{let r=(F.start+(F.end-F.start)*e)*I-ce.crest,i=N?I-r-ce.length:r;return M?`${(i-t).toFixed(1)}px ${-n}px`:`${-t}px ${(i-n).toFixed(1)}px`},i=M?`${ce.length}px ${C}px`:`${S}px ${ce.length}px`,a=`url("${ce.url}")`,o=x.animate({maskImage:[a,a],maskSize:[i,i],maskRepeat:[`no-repeat`,`no-repeat`],maskPosition:[r(0),r(1)]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:e});return o.pause(),xe.push(o),!0}catch{return!1}},a=(e,n=0,r=0)=>void(i(e,n,r)||t(e,n,r));a(`::view-transition-old(root)`);let o=E?.canvas.getBoundingClientRect();if(o&&a(`::view-transition-new(sweep-lean)`,o.left,o.top),H)try{let e=x.animate({opacity:[1,1,0,0],offset:[0,W[0],W[1],1]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:`::view-transition-old(sweep-keep)`});e.pause(),xe.push(e)}catch{}for(let e of dt)addEventListener(e,Ce,{capture:!0,passive:!0});Te()},()=>e.catch(()=>{}).then(()=>{Se(),Te()}))},De=()=>{E?.end(),E=null,O.end(),be?.skipTransition(),v.remove(),It=!1,g&&(g.inert=!1,_?.isConnected&&document.activeElement===document.body&&_.focus({preventScroll:!0}))};return Promise.all([o,Nt(l.gather)]).then(k).then(()=>{he=performance.now(),ge=Y.gather,J=`snap`},De),p.drive(()=>{if(!It)return!1;let e=performance.now(),{gather:t,haze:n,progress:r,strength:i}=Y,a={along:0,ring:0};if(J===`waiting`||J===`snap`){let a=R((e-me)/(l.gather+l.beat));if(t=D+Math.max(0,l.hold-D)*Q(a)*a,n=pe?Math.max(ee,Math.min(1,t)):ee,i=(pe?1:.55)*Q(a),r=l.peek*Q(a),J===`snap`){let r=Math.max(l.strike,ge),a=r>0?l.snap*(1-ge/r):0,o=a>0?R((e-he)/a):1;t=ge+(r-ge)*jt(o),n=ee+(1-ee)*Q(o),i=Math.max(i,Q(o)),o>=1&&Ee()}}else if(J===`run`){let o=e-_e,s=R(o/l.run),c=Math.max(0,1-o/l.release)**2;t=ye*c,n=Math.min(1,ye)*c;let u=l.rippleRun>0?R(o/l.rippleRun):1;a={along:V.peek+(1-V.peek)*(1-(1-u)**2.4),ring:l.ripple*(1-u)**1.2*Q(R(o/l.ramp))},r=l.peek+(1-l.peek)*(1-(1-s)**2.4),i=(te?1-Q(R((s-.7)/.3)):(1-s)**1.2)*(ve+(1-ve)*Q(R(o/l.ramp)));for(let e of xe)e.currentTime=R(r)*1e3;if(be&&r>=z&&Se(),s>=1)return De(),!1}return Y={gather:t,haze:n,progress:r,strength:i},E?.lean(t,n),O.to(t),E?.ripple(a.along,a.ring),y.uniform1f(b.uTime,(e-h.born)/1e3),y.uniform1f(b.uProgress,r),y.uniform1f(b.uAlpha,R(i*l.alpha,0,1.5)),y.uniform1f(b.uUnderA,J===`run`?de(r):1),y.uniform1f(b.uDusk,R(l.dusk)*R(t)),H&&U(),y.clear(y.COLOR_BUFFER_BIT),y.drawArrays(y.TRIANGLE_STRIP,0,4),!0}),!0}var Ut=e=>e.closest(`[data-glass-value]`)??e;function Wt(e,t=ct.from){let n=Ut(e),r=n.getBoundingClientRect(),i=t===`center`&&n.matches(`[data-glass-value], [role="slider"]`),a={x:i?r.right-r.height/2:r.left+r.width/2,y:r.top+r.height/2},o=0;for(let e of document.querySelectorAll(`[data-sweep-above]`))o=Math.max(o,e.getBoundingClientRect().bottom);let s=o<a.y?o:0,c=t===`top`?{x:a.x,y:s}:t===`bottom`?{x:a.x,y:innerHeight}:t===`left`?{x:0,y:a.y}:t===`right`?{x:innerWidth,y:a.y}:a,l=t===`center`&&o<a.y?(a.y-o)/V.reach:1/0,u=i&&n.querySelector(`[data-glass-slide="disc"]`)||n;return{at:c,keep:n.closest(`[data-sweep-keep]`)??n,under:u,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var Gt=B.createContext(null),Kt=()=>()=>{},qt=()=>0;function Jt(e){return Yt(B.useContext(Gt),e)}function Yt(e,t){let r=e?()=>o(e.instance):qt;return B.useSyncExternalStore(e?e.instance.subscribe:Kt,r,r),e?{name:e.name,disabled:e.disabled,props:r=>{let i=r[`aria-labelledby`],a=k(e,`control`,{id:(t??r).id,describedBy:r[`aria-describedby`],label:r[`aria-label`]},{...r,id:void 0,"aria-labelledby":n(i)?void 0:i});return{...a,"aria-labelledby":a[`aria-labelledby`]??i,"data-slot":r[`data-slot`]}}}:null}function Xt(e,t){return{...e,props:n=>({...e.props({...n,"aria-label":t[`aria-label`]}),"aria-label":n[`aria-label`]})}}function Zt(e,t){let n=_(t),r=B.isValidElement(n)?n.props[`aria-describedby`]:void 0;if(r===void 0||!B.isValidElement(n))return[e,n];let i=B.cloneElement(n,{"aria-describedby":void 0});return[{...e,"aria-describedby":r},i]}function Qt(e,n,r,i){return!e&&!i?r:(a,o)=>{let[s,c]=e?Zt(a,r):[a,r];return B.createElement(B.Fragment,null,t(n,e?e.props(s):s,c,o),i)}}function $t(){let e=B.useContext(Gt);return e?s(e.api.id):void 0}function en(e,t={}){let n=e.value===void 0?e.defaultValue??null:e.value;return{value:n,initial:n,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,formDisabled:!1,stop:null,exiting:[],...t}}function tn(e){return{disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,...e.defaultValue===void 0?{}:{initial:e.defaultValue},...e.value===void 0?{}:{value:e.value}}}var nn=e=>e instanceof HTMLButtonElement,rn=(e,t)=>`${e}:${t}`;function an(e,t={group:`group`,item:`root`}){let{id:n,store:r,options:i,element:a,props:o}=e,s=p(e),c=!1,l=e=>!e.props?.disabled&&!u(r.get()),f=e=>l(e)&&!r.get().scopeDisabled,m=()=>i().toolbar?.(),h=new Map,_=e=>h.has(e)?h.get(e):m(),v=e=>({key:rn(n,e.key),props:{disabled:()=>!f(e),focusable:()=>l(e)}});function x(e,t,n){let i=v(t),a=()=>r.set({stop:n.stop()}),o=()=>`${f(t)} ${l(t)}`,s=o(),c=()=>{o()!==s&&(s=o(),n.queueCheck())},u=[n.bind(e,i),n.follow(i.key,a),j(t,c),r.subscribe(c)];return a(),()=>u.forEach(e=>e())}let C=g(e,{slot:t.item,key:`stop`,remember:!1,disabled:e=>!l(e),focusable:l,preferred:e=>r.get().value===e.key,claims:(e,t)=>(e.value??t.key)===t.key,move(e,{from:t,items:n,rtl:r}){if(e.shiftKey)return;let a=d(e.key,r);if(a!==void 0)return n[y(n.indexOf(t),a,n.length,i().loop??!0)].key}}),w=(e,t,n)=>[...n.filter(e=>e!==t),...e!==null&&D(e)&&!n.includes(e)?[e]:[]];I(e,[`exiting`,`stop`],(e,t)=>{if(!(`value`in e)||e.value===t.value)return;let n=e.value??null,r=C.stopFor(e=>e.key===n);return{exiting:w(t.value,n,t.exiting),...r!==void 0&&{stop:r}}});let E=r.get().value;r.subscribe(()=>{let{value:e,exiting:t}=r.get();if(e===E)return;let n=E;E=e,c=!0,r.set({exiting:w(n,e,t)}),C.check()});let D=e=>!!a(`indicator`,e)?.isConnected,ee=()=>{let e=a(t.group);if(b(e))return e;let{value:n}=r.get();return n===null?void 0:a(`input`,n)},k={id:n,getValue:()=>r.get().value,isChanged:()=>c,setValue(e,{reason:n=`imperative`,event:i}={}){let a={reason:n,event:i},c=r.get();if(u(c)||c.scopeDisabled||c.readOnly||e!==null&&o(t.item,e)?.disabled)return!1;let l=s(`value`,e,a);return l&&n!==`restore`&&P(ee()),l},focus(){let n=O(e,t.item);if(!n.some(e=>_(e.key)))return C.focus();let i=n.filter(l),{value:a}=r.get();(i.find(e=>e.key===a)??i[0])?.el.focus()},form:()=>b(a(t.group))?.form??O(e,`input`)[0]?.el?.form??null,internal:{check:(e,t)=>k.setValue(e,t),reset(){T(i().value,i().defaultValue)||s(`value`,r.get().initial,{reason:`reset`})},restore(e){s(`value`,e||null,{reason:`restore`})},setFormDisabled(e){r.set({formDisabled:e})},finishExit(e){r.set({exiting:r.get().exiting.filter(t=>t!==e)})},roving:C,bindItem(e,t){let n=m();h.set(t.key,n);let r=n?x(e,t,n):C.bind(e,t);return()=>{r(),h.delete(t.key)}},tabIndex(e,t){let n=_(t.key);if(!n)return C.tabIndex(e,t);let r=v(t);return e.stop===null?n.claim(r)?`0`:`-1`:e.stop===r.key?`0`:`-1`},group:()=>a(t.group),radio:e=>a(t.item,e),itemProps:e=>o(t.item,e)??{},anchor:()=>(C.items()[0]??O(e,t.item)[0])?.el,onKeyDown(e,t,n){if(e.altKey||e.ctrlKey||e.metaKey)return;let i=_(n);if(i&&e.key===`Enter`){e.preventDefault(),k.internal.check(n,{reason:`item-press`,event:e});return}if(e.key===`Enter`){e.preventDefault(),e.repeat||S(k.form());return}if(e.key===` `){nn(t)||e.preventDefault();return}if(i){i.keydown(e,t);return}let a=C.keydown(e,t);a&&a.key!==a.from&&!r.get().readOnly&&k.setValue(a.key,{reason:`list-navigation`,event:e})}}};return k}var on=an;function sn(e,t,n){return{checked:e.value===t,disabled:!!n.disabled||u(e)||!!e.scopeDisabled,readOnly:e.readOnly,required:e.required}}function cn(e,t,n){let{checked:r,disabled:i}=sn(e,t,n);return{"data-checked":r?``:void 0,"data-unchecked":r?void 0:``,"data-disabled":i?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0}}var ln=e=>e.required&&!e.scopeDisabled;function un(e,t,n){let r=h(e,{value:()=>n.get().value,state:()=>n.get().value??``,restore:t.internal.restore,valueMissing:()=>ln(n.get())&&n.get().value===null,message:()=>re(`radio`),anchor:t.internal.anchor,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:n.subscribe}),i=n=>{n.target===e&&t.focus()},a=null,o=e=>{a=u(n.get())?e.target?.closest?.(`label`)??null:null},s=t=>{let n=a;a=null;let r=t.target;n?.control===r&&r!==e&&r.blur()};e.addEventListener(`click`,i),e.addEventListener(`focusin`,s);let c=z(e.ownerDocument,`pointerdown`,o,!0),l=ne(e);return()=>{l(),r(),e.removeEventListener(`click`,i),e.removeEventListener(`focusin`,s),c()}}var dn=e=>({"aria-orientation":e.orientation,"data-orientation":e.orientation,"aria-required":e.required?`true`:void 0,"aria-readonly":e.readOnly?`true`:void 0,"aria-disabled":u(e)||e.scopeDisabled?`true`:void 0,"data-disabled":u(e)||e.scopeDisabled?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0});function fn(e,t,n=()=>({})){return{group:e({role:`radiogroup`,keys:{none:`Focus stays on a radio, whose keydown handles them.`},state:t,attrs:dn,bind:(e,{api:t,store:n})=>un(e,t,n)}),item:e({role:`radio`,focus:`roving`,keys:[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Enter`,` `],props:{value:`string`,disabled:`boolean`},selects:r({value:({key:e})=>[e,null],stop:({id:e,key:t})=>[t,rn(e,t),null],exiting:[]}),state:(e,{key:t,props:n})=>sn(e,t,n),attrs:(e,{key:t,props:r,api:i})=>{let{checked:a,disabled:o}=sn(e,t,r);return{type:`button`,"aria-checked":String(a),disabled:r.disabled?``:void 0,"aria-disabled":o?`true`:void 0,tabindex:r.disabled?void 0:u(e)?`-1`:i.internal.tabIndex(e,{key:t,props:r}),...cn(e,t,r),...n(e,t,i)}},press({api:e,key:t,props:n},r){r?.preventDefault(),!n.disabled&&e.internal.check(t,{reason:`item-press`,event:r})},on:{mousedown:(e,{store:t,props:n})=>{(n.disabled||u(t.get()))&&e.preventDefault()},keydown:(e,{api:t,el:n,key:r})=>t.internal.onKeyDown(e,n,r),keyup:(e,{api:t,el:n,key:r,props:i})=>{e.key===` `&&!nn(n)&&!i.disabled&&t.internal.check(r,{reason:`item-press`,event:e})}},bind(e,t){let n=t.api.internal.bindItem(e,t),r=te(e);return()=>{r(),n()}}}),input:e({props:{value:`string`,disabled:`boolean`},attrs:(e,{id:t,key:n,props:r})=>({type:`radio`,name:e.name??(e.required?t:void 0),value:n,form:e.form,checked:e.initial===n?``:void 0,required:ln(e)?``:void 0,disabled:e.disabled||r.disabled?``:void 0,"aria-hidden":`true`,tabindex:`-1`,style:v}),bind:(e,{api:t,store:n,key:r})=>i(e,{checked:()=>n.get().value===r,subscribe:n.subscribe,focus:t.focus,control:()=>t.internal.radio(r),activate:e=>{t.internal.itemProps(r).disabled||t.internal.check(r,{reason:`item-press`,event:e})},reset:t.internal.reset,disabled:t.internal.setFormDisabled})})}}var pn={group:`root`,item:`item`},mn=[`left`,`right`,`top`,`bottom`,`width`,`height`],hn=e=>x(e.orientation,`horizontal`),gn=l({name:`segmented-control`,options:{value:`string`,defaultValue:`string`,onValueChange:`callback`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,loop:`boolean`,orientation:`string`,controller:`value`,toolbar:`value`},state:e=>en(e,{orientation:hn(e),direction:`none`,scopeDisabled:!!e.toolbar?.()?.disabled()}),sync:e=>({...tn(e),orientation:hn(e),scopeDisabled:!!e.toolbar?.()?.disabled()}),api:e=>on(e,pn),slots:e=>{let{group:t,item:n,input:r}=fn(e,e=>({value:e.value,disabled:u(e)||!!e.scopeDisabled,readOnly:e.readOnly,required:e.required,orientation:e.orientation??`horizontal`}));return{root:t,item:n,input:r,indicator:e({role:`presentation`,props:{followHover:`boolean`},state:e=>({value:e.value,orientation:e.orientation??`horizontal`,direction:e.direction??`none`}),attrs:e=>({"data-orientation":e.orientation,"data-activation-direction":e.direction??`none`}),bind(e,t){let{api:n,store:r}=t,i=r.get().value,a=e=>e===null?void 0:n.internal.radio(e)?.getBoundingClientRect();return M({followHover:()=>!!t.props.followHover,list:()=>n.internal.group()??e.parentElement,active:()=>{let{value:e}=r.get();return e===null?void 0:n.internal.radio(e)},itemSelector:`[role="radio"]`,subscribe:t=>r.subscribe(()=>{if(r.get().value===i)return;let n=F(a(i),a(r.get().value),r.get().orientation??`horizontal`);i=r.get().value,e.setAttribute(`data-activation-direction`,n),r.set({direction:n}),t()}),write(t){for(let n of mn)t?e.style.setProperty(`--segmented-control-indicator-${n}`,`${t[n]}px`):e.style.removeProperty(`--segmented-control-indicator-${n}`);e.toggleAttribute(`data-visible`,t!==void 0)}})}})}},agent:{actions:[`setValue`],closed:!0}}),_n=B.createContext(null),vn=B.createContext(!1);function yn(){let e=B.useContext(_n),t=B.useContext(vn);return e?A(e,()=>e.api.internal.scopeIn(t)):void 0}var $=D(),bn=m(gn,{indicator:`span`});function xn({value:e,defaultValue:t,onValueChange:n,disabled:r,readOnly:i,required:o,name:s,form:l,loop:u,orientation:d,controller:f,debug:p,render:m,...h}){let g=Yt(B.useContext(Gt)),_=yn(),v=c(gn,{value:e,defaultValue:t,onValueChange:n,disabled:r||g?.disabled,readOnly:i,required:o,name:s??g?.name,form:l,loop:u,orientation:d,controller:f,debug:p,toolbar:_});return a(v,`root`,{},{...h,render:Qt(g,`div`,m)})}function Sn(e){return a(gn,`input`,e,{},`input`)}function Cn({value:e,disabled:t,render:n,...r}){let i=(0,$.jsx)(Sn,{value:e,disabled:t});return a(gn,`item`,{value:e,disabled:t},{...r,render:Qt(null,`button`,n,i)},`button`)}bn.Indicator;var wn={pointerLight:!1},Tn=`[[data-glass-over-text]&]:bg-neutral-100/90 [[data-glass-over-text]&]:backdrop-blur-[3px] dark:[[data-glass-over-text]&]:bg-neutral-900/90`,En=`[[data-glass-over-text]_&]:not-hover:text-neutral-600 dark:[[data-glass-over-text]_&]:not-hover:text-neutral-300`,Dn={sm:`h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5`,md:`h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4`,lg:`h-10 px-4 text-sm gap-2 [&_svg]:size-4`},On={sm:`rounded-[18px]`,md:`rounded-[20px]`,lg:`rounded-[24px]`};function kn({options:e,value:t,onValueChange:n,orientation:r=`horizontal`,name:i,size:a=`md`,surface:o,highlightClassName:s,className:c=``,...l}){let u=ee(o,s||/(^|\s)!?bg-/.test(c)?`liquid`:w),d=u!==`liquid`,p=s??(d?`bg-black/[0.075] dark:bg-black/[0.34]`:`bg-white dark:bg-neutral-700`),m=r===`vertical`,h=/(^|\s)!?rounded-/.test(c)?``:m?On[a]:`rounded-full`;return(0,$.jsxs)(xn,{"aria-label":l[`aria-label`],value:t,onValueChange:e=>{e!==null&&n(e)},orientation:r,name:i,"data-glass-host":``,className:`relative isolate inline-flex ${m?`flex-col items-stretch`:`items-center`} gap-1 ${h} ${d?`bg-white/70 backdrop-blur-md dark:bg-neutral-800/70`:`bg-black/[0.05] dark:bg-white/[0.08] ${/(^|\s)!?bg-/.test(c)?``:Tn}`} p-1 ${c}`,children:[d&&(0,$.jsx)(N,{surface:u,swell:!1,optics:wn}),(0,$.jsx)(f,{value:t,orientation:r,surface:u}),e.map(e=>{let n=e.value===t;return(0,$.jsxs)(Cn,{value:e.value,"aria-label":e[`aria-label`],className:`relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${Dn[a]} ${d?`text-neutral-900 dark:text-white`:n?`text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400`:`text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white ${En}`}`,children:[n&&(0,$.jsx)(`span`,{"aria-hidden":!0,"data-glass-highlight":``,className:`absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${p}`}),e.icon&&(0,$.jsx)(`span`,{className:`relative z-20 flex`,children:e.icon}),e.label!==void 0&&e.label!==null&&e.label!==``&&(0,$.jsx)(`span`,{className:`relative z-20`,children:e.label})]},e.value)})]})}function An(e,t,n){let r=ie(t),i=()=>n(t);if(!e||L.matches||r===document.documentElement.dataset.theme){i();return}Ht({...Wt(e),work:Promise.resolve(),change:()=>(0,le.flushSync)(i)})||i()}function jn(e){return(0,$.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,focusable:`false`,children:e})}var Mn=[{value:E.light,label:`浅色`,aria:`浅色主题`,icon:jn([(0,$.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`},`sun`),(0,$.jsx)(`path`,{d:`M12 2v2m0 16v2m10-10h-2M4 12H2m17.07 7.07-1.42-1.42M6.35 6.35 4.93 4.93m14.14 0-1.42 1.42M6.35 17.65l-1.42 1.42`},`rays`)])},{value:E.system,label:`系统`,aria:`跟随系统主题`,icon:jn([(0,$.jsx)(`rect`,{x:`3`,y:`3`,width:`18`,height:`14`,rx:`2`},`screen`),(0,$.jsx)(`path`,{d:`M8 21h8m-4-4v4`},`stand`)])},{value:E.dark,label:`深色`,aria:`深色主题`,icon:jn([(0,$.jsx)(`path`,{d:`M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z`},`moon`)])}];function Nn({themeMode:e,onThemeChange:t,compact:n=!1}){let r=(0,B.useRef)(null),i=(0,B.useMemo)(()=>Mn.map(e=>({value:e.value,label:n?``:e.label,icon:e.icon,"aria-label":e.aria})),[n]);function a(e){let n=i.findIndex(t=>t.value===e),a=r.current?.querySelectorAll(`[role="radio"]`)[n];An(a,e,t)}return(0,$.jsx)(`div`,{ref:r,"data-sweep-keep":``,className:n?`w-fit`:`w-full`,children:(0,$.jsx)(kn,{"aria-label":`外观主题`,value:e,onValueChange:a,options:i,className:n?void 0:`w-full [&_[role=radio]]:flex-1 [&_[role=radio]]:px-1`})})}export{Gt as a,$t as c,Ht as d,V as f,vn as i,Xt as l,_e as m,kn as n,Qt as o,ge as p,_n as r,Jt as s,Nn as t,Wt as u};