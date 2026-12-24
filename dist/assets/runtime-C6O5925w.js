import{C as e,E as t,a as n,o as r}from"./engine-DudYEyLF.js";import{f as i,p as a}from"./shared-AUA_8svm.js";var o=1e3,s=2.27;function c(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var l=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),u=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,d=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  // On the diagonal of a box's flat middle a step to either side leaves the distance as it was:
  // the slope is ( 0, 0 ), and normalize() of that is not a number, which some GPUs draw as a
  // stray pixel. There the glass is flat, so it faces nowhere. Every other pixel is as it was.
  sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
  sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,f=`uSize.uUnit.uCenter.uStretch.uHalf.uRadius.uBevel.uRefract.uShift.uMag.uDisp.uBlurC.uBlurE.uBlurShift.uSurface.uTopRefl.uFrostCenter.uFrostEdge.uFrost.uInner.uLightDir.uLightMix.uDevicePx.uRim.uCaustic.uLight.uLensOn.uFgHide.uShSoft.uShOff.uShOp`.split(`.`);function p(){let e=document.createElement(`canvas`);return e.width=2,e.height=2,e}function m(e){let t=e.closest(`[data-theme]`)?.getAttribute(`data-theme`);return t?t===`dark`?`dark`:`light`:document.documentElement.classList.contains(`dark`)?`dark`:`light`}function h(e,t){let[n,r,i]=a(t);e[0]=n,e[1]=r,e[2]=i}async function g(){let a=document.createElement(`canvas`),g=a.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!g)throw Error(`WebGL2 is not available`);let _=g,v=0,y=0,b,x=new Float32Array,S=!1;function C(){let e=(e,t)=>{let n=_.createShader(e);return _.shaderSource(n,t),_.compileShader(n),n},t=e(_.VERTEX_SHADER,u),n=e(_.FRAGMENT_SHADER,d),r=_.createProgram();if(_.attachShader(r,t),_.attachShader(r,n),_.bindAttribLocation(r,0,`aPos`),_.bindAttribLocation(r,1,`aUv`),_.linkProgram(r),!_.getProgramParameter(r,_.LINK_STATUS)){if(_.isContextLost())return!1;for(let e of[t,n])_.getShaderParameter(e,_.COMPILE_STATUS)||console.warn(`[liquid-glass] control shader failed to compile`,_.getShaderInfoLog(e));throw Error(`The glass shader did not link`)}_.useProgram(r),_.bindBuffer(_.ARRAY_BUFFER,_.createBuffer()),_.bufferData(_.ARRAY_BUFFER,l,_.STATIC_DRAW),_.enableVertexAttribArray(0),_.vertexAttribPointer(0,2,_.FLOAT,!1,16,0),_.enableVertexAttribArray(1),_.vertexAttribPointer(1,2,_.FLOAT,!1,16,8);let i=_.getUniformBlockIndex(r,`Lens`);_.uniformBlockBinding(r,i,0);let a=_.getActiveUniforms(r,_.getUniformIndices(r,[...f]),_.UNIFORM_OFFSET);return b=Object.fromEntries(f.map((e,t)=>[e,a[t]/4])),x=new Float32Array(_.getActiveUniformBlockParameter(r,i,_.UNIFORM_BLOCK_DATA_SIZE)/4),_.bindBufferBase(_.UNIFORM_BUFFER,0,_.createBuffer()),_.bufferData(_.UNIFORM_BUFFER,x.byteLength,_.DYNAMIC_DRAW),_.uniform1i(_.getUniformLocation(r,`uBack`),0),_.uniform1i(_.getUniformLocation(r,`uFront`),1),_.disable(_.BLEND),_.disable(_.DEPTH_TEST),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,!0),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),_.pixelStorei(_.UNPACK_COLORSPACE_CONVERSION_WEBGL,_.NONE),!0}S=C();function w(e,t,n,r){return _.activeTexture(_.TEXTURE0+t),e?_.bindTexture(_.TEXTURE_2D,e):(e=_.createTexture(),_.bindTexture(_.TEXTURE_2D,e),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_WRAP_S,_.CLAMP_TO_EDGE),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_WRAP_T,_.CLAMP_TO_EDGE),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_MAG_FILTER,_.LINEAR),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_MIN_FILTER,r?_.LINEAR_MIPMAP_LINEAR:_.LINEAR)),_.texImage2D(_.TEXTURE_2D,0,_.RGBA8,_.RGBA,_.UNSIGNED_BYTE,n),r&&_.generateMipmap(_.TEXTURE_2D),e}let T=new Set,E=t,D=0,O=()=>{D||=requestAnimationFrame(W)},k=!1,A=0,j=e=>{if(clearTimeout(A),k!==e){k=e;for(let e of T)e.onGone(k)}};a.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),S=!1,clearTimeout(A),A=window.setTimeout(()=>j(!0),o)}),a.addEventListener(`webglcontextrestored`,()=>{for(let e of T)e.bgTex=e.fgTex=null,e.dirty=!0;v=a.width,y=a.height,S=C(),S&&j(!1),O()});let M=new IntersectionObserver(e=>{for(let t of e)for(let e of T)e.canvas===t.target&&(e.visible=t.isIntersecting,e.visible&&(e.dirty=!0));O()}),N=()=>{T.forEach(e=>e.dirty=!0),O()};new MutationObserver(N).observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),new MutationObserver(N).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]});function P(e,t){let n=Math.min(window.devicePixelRatio||1,2),r=Math.max(2,Math.round(t.width*n)),i=Math.max(2,Math.round(t.height*n));if(r!==e.devW||i!==e.devH||n!==e.dpr){e.devW=r,e.devH=i,e.dpr=n,e.canvas.width=r,e.canvas.height=i;for(let t of[e.bgCanvas,e.fgCanvas])t.width=r,t.height=i}}let F={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener(`pointermove`,e=>{F.x=e.clientX,F.y=e.clientY,F.active=!0,F.moved=!0,O()},{passive:!0}),window.addEventListener(`scroll`,()=>{F.moved=!0,O()},{passive:!0,capture:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{F.active=!1,F.moved=!0,O()});for(let e of[`pointerdown`,`pointerup`,`pointercancel`,`pointerout`])window.addEventListener(e,O,{passive:!0,capture:!0});let I={x:0,y:0,over:null,id:-1};window.addEventListener(`pointermove`,e=>{r.on&&e.pointerId===I.id&&(I.x=e.clientX,I.y=e.clientY,I.over=e.target)},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{r.on&&e.button===0&&!n.has(e)&&(I.x=e.clientX,I.y=e.clientY,I.over=e.target,I.id=e.pointerId)},{passive:!0,capture:!0});let L=e=>{if(e.pointerId===I.id){I.id=-1;for(let e of T)e.light.press=!1}};window.addEventListener(`pointerup`,L,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,L,{passive:!0,capture:!0});let R=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&(!r.on||e.repeat))return;let n=document.activeElement;for(let e of T){let r=e.canvas.parentElement,i=t&&!!n&&!!r&&(r.contains(n)||n.contains(r));i&&!e.light.key&&!e.light.press&&(e.light.x=e.light.y=0),e.light.key=i}O()};window.addEventListener(`keydown`,R,!0),window.addEventListener(`keyup`,R,!0),window.addEventListener(`focusout`,()=>{for(let e of T)e.light.key=!1;O()},!0);function z(t,n,i,a){let o=t.light,s=t.u.light;if(!r.on&&o.glow.x===0&&s[3]===0)return{changed:!1,moving:!1};if(r.on&&t.lensHx>0&&I.id!==-1&&!o.press){let e=t.canvas.getBoundingClientRect(),r=e.left+t.lensX*n.unit,i=e.top+t.lensY*n.unit,a=t.canvas.parentElement;Math.abs(I.x-r)<=t.lensHx*n.unit&&Math.abs(I.y-i)<=t.lensHy*n.unit&&a&&I.over instanceof Node&&a.contains(I.over)&&!a.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&(o.press=!0,o.x=I.x-r,o.y=I.y-i)}let c=o.press||o.key,l=r.on&&c?r.press:0,u=!1;a?(o.glow.x=l,o.glow.v=0):u=e(o.glow,l,c?{omega:2*Math.PI/Math.max(r.rise,.01),zeta:Math.min(1,Math.max(.05,1-r.riseBounce))}:{omega:2*Math.PI/Math.max(r.fade,.01),zeta:1},i);let d=Math.min(1,Math.max(0,o.glow.x)),f=m(t.canvas)===`dark`?r.strengthDark:r.strength,p=Math.min(Math.max(r.sizeMin,r.sizeMax),Math.max(r.sizeMin,r.size*2*Math.max(t.lensHx,t.lensHy)*n.unit)),h=d>0?[o.x/n.unit,o.y/n.unit,p/n.unit,d*Math.min(1,Math.max(0,f))]:[0,0,1,0],g=h[0]!==s[0]||h[1]!==s[1]||h[2]!==s[2]||h[3]!==s[3];if(g)for(let e=0;e<4;e++)s[e]=h[e];return{changed:g,moving:u}}function B(e,t){let n=e.canvas.getBoundingClientRect(),r=F.x-(n.left+e.lensX*t.unit),i=F.y-(n.top+e.lensY*t.unit),a=Math.hypot(r,i)>.5?Math.round(360/Math.PI*Math.atan2(i,r)):e.aim,o=t.cursorLight?F.mix:0,s=o===e.u.lightMix&&(o===0||a===e.aim);return a!==e.aim&&(e.aim=a,e.u.lightDir[0]=Math.cos(a*Math.PI/360),e.u.lightDir[1]=Math.sin(a*Math.PI/360)),e.u.lightMix=o,!s}function V(e){if(!S||!e.bgTex||!e.fgTex)return;(v<e.devW||y<e.devH)&&(v=a.width=Math.max(v,e.devW),y=a.height=Math.max(y,e.devH)),_.viewport(0,y-e.devH,e.devW,e.devH),_.activeTexture(_.TEXTURE0),_.bindTexture(_.TEXTURE_2D,e.bgTex),_.activeTexture(_.TEXTURE1),_.bindTexture(_.TEXTURE_2D,e.fgTex);let t=e.u;x.set(t.size,b.uSize),x[b.uUnit]=t.unit,x[b.uDevicePx]=t.devicePx,x[b.uBlurShift]=t.blurShift,x.set(t.center,b.uCenter),x.set(t.half,b.uHalf),x[b.uRadius]=t.radius,x[b.uBevel]=t.bevel,x[b.uRefract]=t.refract,x[b.uMag]=t.mag,x[b.uDisp]=t.disp,x[b.uBlurC]=t.blurC,x[b.uBlurE]=t.blurE,x[b.uFrost]=t.frost,x[b.uRim]=t.rim,x[b.uCaustic]=t.caustic,x[b.uInner]=t.inner,x[b.uTopRefl]=t.topRefl,x[b.uShOp]=t.shOp,x[b.uShSoft]=t.shSoft,x[b.uShOff]=t.shOff,x.set(t.stretch,b.uStretch),x.set(t.shift,b.uShift),x.set(t.frostCenter,b.uFrostCenter),x.set(t.frostEdge,b.uFrostEdge),x.set(t.surface,b.uSurface),x[b.uLensOn]=t.lensOn,x.set(t.lightDir,b.uLightDir),x[b.uLightMix]=t.lightMix,x.set(t.light,b.uLight),x[b.uFgHide]=t.fgHide,_.bufferSubData(_.UNIFORM_BUFFER,0,x),_.drawArrays(_.TRIANGLES,0,6),e.ctx.clearRect(0,0,e.devW,e.devH),e.ctx.drawImage(a,0,0,e.devW,e.devH,0,0,e.devW,e.devH)}function H(e,t){let n=performance.now(),r=e.spec();P(e,r);let a=m(e.canvas),o=i[a],c=e.bgCanvas.getContext(`2d`),l=e.fgCanvas.getContext(`2d`);for(let t of[c,l])t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.devW,e.devH),t.setTransform(e.dpr,0,0,e.dpr,0,0);let u=r.draw(c,l,o,a);S&&(e.bgTex=w(e.bgTex,0,e.bgCanvas,!0),e.fgTex=w(e.fgTex,1,e.fgCanvas,!1));let d=e.u;d.size[0]=e.devW,d.size[1]=e.devH,d.unit=r.unit*e.dpr,d.devicePx=1/(r.unit*e.dpr),d.blurShift=Math.log2(Math.max(r.unit*e.dpr/s,.001)),d.center[0]=u.x,d.center[1]=u.y,d.half[0]=Math.max(u.hx,.5),d.half[1]=Math.max(u.hy,.5),d.radius=Math.max(0,Math.min(u.radius,Math.min(u.hx,u.hy)-.5)),d.bevel=Math.max(u.bevel,1),d.refract=u.refract,d.mag=u.mag,d.disp=u.disp,d.blurC=u.blurCenter,d.blurE=u.blurEdge,d.frost=u.frost,d.rim=u.rim,d.caustic=u.caustic,d.inner=u.inner,d.topRefl=u.topRefl,d.shOp=u.shadowOpacity,d.shSoft=u.shadowSoftness,d.shOff=u.shadowOffset,d.stretch[0]=u.stretchX,d.stretch[1]=u.stretchY,d.shift[0]=u.shiftX,d.shift[1]=0,h(d.frostCenter,u.frostCenter??o.frostCenter),h(d.frostEdge,u.frostEdge??o.frostEdge),(t||!e.surface)&&(e.surface=getComputedStyle(e.canvas).getPropertyValue(`--glass-surface`).trim()||o.surface),h(d.surface,e.surface.startsWith(`#`)?e.surface:o.surface),d.lensOn=u.visible===!1?0:1,d.fgHide=r.fgUnderLens??0,e.lensX=u.x,e.lensY=u.y,e.lensHx=u.visible===!1?0:u.hx*u.stretchX,e.lensHy=u.visible===!1?0:u.hy*u.stretchY,B(e,r),V(e),e.renders++,e.renderMs+=performance.now()-n}let U=0;function W(e){D=0;let t=U?Math.min((e-U)/1e3,1/30):1/60;U=e;let n=+!!F.active,r=F.mix;F.mix=E.matches?n:F.mix+(n-F.mix)*Math.min(1,t*6),Math.abs(F.mix-n)<.002&&(F.mix=n);let i=F.moved||F.mix!==r;F.moved=!1;let a=F.mix!==n;for(let e of T){let n=e.spec(),r=n.step?.(t,E.matches)??!1;if(r&&(a=!0),!e.visible)continue;let o=z(e,n,t,E.matches);if(o.moving&&(a=!0),r||e.dirty||n.alwaysRender){let t=e.dirty;e.dirty=!1,H(e,t),n.alwaysRender&&(a=!0)}else if(i&&e.devW>0){let t=e.spec();(t.cursorLight&&B(e,t)||o.changed)&&V(e)}else o.changed&&e.devW>0&&V(e)}a?D=requestAnimationFrame(W):U=0}return O(),{async createView(e,t,n){let r={canvas:e,ctx:e.getContext(`2d`,{willReadFrequently:!1}),spec:t,onGone:n,bgCanvas:p(),fgCanvas:p(),bgTex:null,fgTex:null,u:c(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:``,lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return T.add(r),k&&n(!0),M.observe(e),P(r,t()),O(),{invalidate:()=>{r.dirty=!0,O()},stats:()=>({renders:r.renders,ms:r.renderMs}),dispose:()=>{T.delete(r),M.unobserve(e),_.deleteTexture(r.bgTex),_.deleteTexture(r.fgTex)}}}}}var _=null;function v(){return _??=g(),_}export{v as getGlassRuntime};