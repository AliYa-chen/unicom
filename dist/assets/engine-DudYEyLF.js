var e={get matches(){return globalThis.document?.documentElement.hasAttribute(`data-reduced-motion`)??!1}},t=84;function n(e,t,{omega:n,zeta:r},i){let a=e.x-t;if(r>.9995){let r=e.v+n*a,o=Math.exp(-n*i);e.x=t+(a+r*i)*o,e.v=(e.v-n*r*i)*o}else{let o=n*Math.sqrt(1-r*r),s=(e.v+r*n*a)/o,c=Math.exp(-r*n*i),l=Math.cos(o*i),u=Math.sin(o*i),d=(a*l+s*u)*c;e.x=t+d,e.v=c*o*(s*l-a*u)-r*n*d}let o=Math.max(1,Math.abs(t)),s=Math.abs(e.x-t)<5e-4*o&&Math.abs(e.v)<.005*o;return s&&(e.x=t,e.v=0),!s}var r={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},i={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},a={...r,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},o={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},s={...r,stack:3.5,hold:.5},c={...a,stack:s.stack,hold:s.hold},l={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},u={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},d={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},f={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function p(e){return f.on?Math.min(Math.max(f.reach*e,f.reachMin),Math.max(f.reachMin,f.reachMax)):0}var m={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},h=new WeakSet,g={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},_=`default`,v=new Set;function y(e){return v.add(e),()=>void v.delete(e)}var b=e=>e??_,x=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function ee(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var S={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},C={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},te={open:.94,openBounce:.18,close:.56,closeBounce:.1,reach:.43,reachBounce:.47,size:.33,sizeBounce:0,reachAcross:.54,reachAcrossBounce:.28,sizeAcross:.58,sizeAcrossBounce:.2,round:.5,roundFrom:.55,roundUntil:.85,labelFrom:.01,labelTo:.12,labelBlur:3,contentFrom:.3,contentTo:.7,closeFade:.12,contentBlur:8,contentZoom:.22,contentZoomFrom:.45,frostFrom:0,frostTo:.3},ne=(e,t,n)=>e+(t-e)*n,w=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),re=(e,t,n)=>{let r=w((n-e)/(t-e));return r*r*(3-2*r)},ie=(e,t,n)=>[ne(e[0],t[0],n),ne(e[1],t[1],n),ne(e[2],t[2],n)],ae=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,T=e=>!!e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function E(e){for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(T(e))return e}return getComputedStyle(document.documentElement).colorScheme.includes(`dark`)?`black`:`white`}var oe=[`uDrops[0]`,`uDrops[1]`,`uDrops[2]`,`uDrops[3]`],D=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,se=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ce=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
#ifdef FACE
uniform vec4 uTab;
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
// How much its light leans to the pointer's side; under 0, the light is the kit's own.
uniform float uFaceAim;
// How much of the glass is the face (under 1: laid over the lens's own), how far its frost gathers,
// and how far past the body it fades out over a blob.
uniform vec3 uFaceMore;
// Coloured glass: its colour and how much of it. How far the rim parts the colours; 1 = corners that ease into the edges.
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
// The frame of a Card on another glass (GlassLens.frame): its light, its dark line; how much of it the body takes; 1 = there is one.
uniform vec4 uFrame;
uniform vec2 uFrameOn;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
// The lifted lens of a tab bar (GlassTabBar): the optics of github.com/unzoid/liquid-glass (MIT,
// notice in glass-tab-bar-motion.ts), its numbers as they stand, in CSS px. Two rays per point:
// the bar and the page behind it pass round the lens, not magnified, pushed out past the rim
// they were near (so the bar's own edge bends in towards the middle), while the labels on the
// front layer are magnified and curl in at the rim.
// uTab: how far the lens is up, its size with it, the magnification, 1 = dark glass.
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
// A thin line that fades out from the edge towards positive d.
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
// A gaussian edge: 0 far below x, 1 far above it.
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// The light on a frosted face, from straight above: a faint shade inside the lit edge and along
// the flanks, a sheen just inside the top and the bottom, and a thin line of light on the rim.
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  // (Below 0: the kit's own light is laid on it instead, in main.)
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  // (follow: how much of it comes from the pointer's side, on the glass that asks for it.)
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  // The side the pointer is on is the lit one, the far side only answers it.
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
// The dark line just outside the rim, over what lies there: darkest on the flanks.
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
// A capsule: the way out at a point, and how far out it is.
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  // (On dark glass the ink takes some of the light behind it.)
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
// What the lens shows at a point. (Its light, rim and shadow are the kit's own, or tabFace's.)
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  // The colours part along the rim: seven images, each in its share of the spectrum.
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
// The lens over a bar with a frosted face: its light goes with the bar's. Outside it, a soft ring
// of shadow just past its lower edge, and a hairline round it.
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
// Corners that ease into the edges: a squircle at smoothing 0.8125, that of
// github.com/unzoid/liquid-glass (corners.glsl, MIT, notice in glass-surface.tsx), its fit as it
// stands. A corner of radius r keeps a circular arc in its middle and leaves it over a stretch that
// reaches (1 + s) r along each edge; a side too short for that eases in less (s). psi: the angle
// round the arc's centre from the edge's own axis. Returns rho / r and its slope.
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  // The corner lies between the rays (1, -s.y) and (-s.x, 1).
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

#ifdef FACE
// The frost of a frosted face: as frosted, averaged as colour^gamma (uFaceBend.w).
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
// A frosted face at a point (design units) d from the rim, n the way out there. frost: what lies behind,
// already bent and blurred. The tone, the colour around it caught by the rim, and the light.
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  // (No lift: clear glass, which has no tone of its own.)
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  // The outermost point sees both sides of the edge.
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  // Colour brighter than what is under the rim, up to 60px off, spills onto it.
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    // (Read from the picture of the surroundings: the glass's own ends well before that.)
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      // Sharp glass: a narrow fan of points, so that one stroke counts for little.
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  // Laid over the lens's own glass: that one is drawn too, and has the frost's own pass to itself.
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  // Where the frame of a Card goes: all of the shape, or what came out of the body.
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      // The light of a press is the kit's own (GLOW, LIGHT).
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
    }
  }
#endif

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    // Under the kit's own light: everything below is what liquid glass gets.
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    // Colour brighter than what is under the rim spills onto it, as on the Card. (It is read from
    // the glass's own picture of the page, so from no further off than that has room for.)
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function le(){let s=document.createElement(`canvas`),c=s.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!c)return null;let u=(e,t)=>{let n=c.createShader(e);return n?(c.shaderSource(n,t),c.compileShader(n),n):null},m=u(c.VERTEX_SHADER,D),g=u(c.FRAGMENT_SHADER,ce),_=c.createProgram();if(!m||!g||!_)return null;if(c.attachShader(_,m),c.attachShader(_,g),c.linkProgram(_),!c.getProgramParameter(_,c.LINK_STATUS)){for(let e of[m,g])c.getShaderParameter(e,c.COMPILE_STATUS)||console.warn(`[liquid-glass] shader failed to compile`,c.getShaderInfoLog(e));return null}c.useProgram(_),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);let v=c.getAttribLocation(_,`a`);c.enableVertexAttribArray(v),c.vertexAttribPointer(v,2,c.FLOAT,!1,0,0);let y=()=>{let e=document.createElement(`canvas`);return{canvas:e,ctx:e.getContext(`2d`)}},b=e=>{c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,e?c.LINEAR_MIPMAP_LINEAR:c.LINEAR)},x=e=>{let t=c.createTexture();return c.bindTexture(c.TEXTURE_2D,t),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,new Uint8Array(4)),b(e),e&&c.generateMipmap(c.TEXTURE_2D),t},S=y(),C=(e,t,n,r)=>e.tex&&e.w===t&&e.h===n?(c.bindTexture(c.TEXTURE_2D,e.tex),!1):(e.tex&&c.deleteTexture(e.tex),e.tex=c.createTexture(),c.bindTexture(c.TEXTURE_2D,e.tex),b(r),c.texStorage2D(c.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(t,n)))+1:1,c.RGBA8,t,n),e.w=t,e.h=n,!0),te=(e,t,n,r)=>{let i=t.width,a=t.height;if(C(e,i,a,n)&&(r=null),r&&S.ctx){let e=Math.min(i,Math.max(S.canvas.width,r.w)),n=Math.min(a,Math.max(S.canvas.height,r.h));(S.canvas.width!==e||S.canvas.height!==n)&&(S.canvas.width=e,S.canvas.height=n),r={x:Math.min(r.x,i-e),y:Math.min(r.y,a-n),w:e,h:n};let o=S.ctx;o.globalCompositeOperation=`copy`,o.imageSmoothingEnabled=!1,o.drawImage(t,r.x,r.y,r.w,r.h,0,0,r.w,r.h),c.texSubImage2D(c.TEXTURE_2D,0,r.x,a-r.y-r.h,c.RGBA,c.UNSIGNED_BYTE,S.canvas)}else r=null,c.texSubImage2D(c.TEXTURE_2D,0,0,0,c.RGBA,c.UNSIGNED_BYTE,t);return n&&c.generateMipmap(c.TEXTURE_2D),r??null},ie=y(),ae=y();if(!ie.ctx||!ae.ctx)return null;let T=new Map,E=0,le=(e,t)=>{let n=y();return n.canvas.width=e,n.canvas.height=t,n},de=(e,t,n,r)=>{let i=`${e}x${t}|${n}x${r}`,a=T.get(i);if(!a){if(T.size>=12){let e=``,t=1/0;for(let[n,r]of T)r.used<t&&([e,t]=[n,r.used]);let n=T.get(e);for(let e of n?[n.back,n.front]:[])e&&(e.canvas.width=e.canvas.height=0);T.delete(e)}T.set(i,a={back:le(e,t),front:null,used:0})}return n&&!a.front&&(a.front=le(n,r)),a.used=++E,a},O={most:2},fe=(e,t)=>{let n=e.refraction;if(!n||e.blob?.material||w(n.blurMix??1)<1)return 0;let r=Math.max(0,n.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return r>0?w(Math.floor(Math.log2(r*.8)-.5),0,O.most):0},pe=new Map,me=y();if(!me.ctx)return null;let he=[],ge=new Map,k=.5,_e=new Set,A=.25,j=document.createElement(`canvas`),ve=j.getContext(`2d`,{willReadFrequently:!0}),ye=e=>{if(!ve)return null;let t=Math.max(1,Math.round(e.width*A)),n=Math.max(1,Math.round(e.height*A));return(j.width<t||j.height<n)&&(j.width=Math.max(j.width,t),j.height=Math.max(j.height,n)),ve.globalCompositeOperation=`copy`,ve.imageSmoothingQuality=`high`,ve.drawImage(e,0,0,e.width,e.height,0,0,t,n),ve.getImageData(0,0,t,n).data},be=(e,t)=>{if(e.length!==t.length)return!0;for(let n=0;n<e.length;n++)if(Math.abs(e[n]-t[n])>2)return!0;return!1},M,xe=()=>{if(M!==void 0)return M;M=null;let e=u(c.FRAGMENT_SHADER,se),t=c.createProgram(),n=c.createFramebuffer();return!e||!t||!n||(c.attachShader(t,m),c.attachShader(t,e),c.bindAttribLocation(t,v,`a`),c.linkProgram(t),!c.getProgramParameter(t,c.LINK_STATUS))?null:(c.useProgram(t),c.uniform1i(c.getUniformLocation(t,`uWas`),4),c.uniform1i(c.getUniformLocation(t,`uNext`),5),c.useProgram(P.program),M={program:t,at:c.getUniformLocation(t,`uMix`),fbo:n,sure:!1})},Se=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},Ce=(e,t,n,r)=>{let i=xe();if(!i)return Se(e);if(c.activeTexture(c.TEXTURE4),c.bindTexture(c.TEXTURE_2D,e.was.tex),c.activeTexture(c.TEXTURE5),c.bindTexture(c.TEXTURE_2D,e.next.tex),c.activeTexture(c.TEXTURE2),C(e.pic,e.w,e.h,!0),c.bindFramebuffer(c.FRAMEBUFFER,i.fbo),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,e.pic.tex,0),!i.sure&&(i.sure=!0,c.checkFramebufferStatus(c.FRAMEBUFFER)!==c.FRAMEBUFFER_COMPLETE))return c.bindFramebuffer(c.FRAMEBUFFER,null),M=null,Se(e);c.viewport(0,0,e.w,e.h),c.useProgram(i.program),c.uniform4f(i.at,e.dx,e.dy,t,0),c.drawArrays(c.TRIANGLES,0,3),c.bindFramebuffer(c.FRAMEBUFFER,null),c.useProgram(P.program),c.viewport(0,0,n,r),c.generateMipmap(c.TEXTURE_2D)},we=!1,Te=!1,Ee={back:x(!0),front:x(!1)};c.activeTexture(c.TEXTURE3),c.bindTexture(c.TEXTURE_2D,Ee.front),c.activeTexture(c.TEXTURE0);let De={reach:48,after:600};c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!0),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let Oe={area:15e4,sigma:5,texel:2.5,most:3},N={tex:null,fbo:null,w:0,h:0,broken:!1},ke=(e,t)=>{if(N.broken)return!1;if(N.tex&&N.w>=e&&N.h>=t)return!0;let n=Math.max(N.w,e),r=Math.max(N.h,t);return N.tex&&c.deleteTexture(N.tex),N.tex=c.createTexture(),c.activeTexture(c.TEXTURE3),c.bindTexture(c.TEXTURE_2D,N.tex),b(!1),c.texStorage2D(c.TEXTURE_2D,1,c.RGBA8,n,r),N.fbo??=c.createFramebuffer(),c.bindFramebuffer(c.FRAMEBUFFER,N.fbo),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,N.tex,0),N.broken=c.checkFramebufferStatus(c.FRAMEBUFFER)!==c.FRAMEBUFFER_COMPLETE,c.bindFramebuffer(c.FRAMEBUFFER,null),N.w=n,N.h=r,!N.broken},Ae=e=>(c.useProgram(e),c.uniform1i(c.getUniformLocation(e,`uBack`),0),c.uniform1i(c.getUniformLocation(e,`uFront`),1),c.uniform1i(c.getUniformLocation(e,`uAround`),2),c.uniform1i(c.getUniformLocation(e,`uFrostPic`),3),{program:e,at:new Map,held:new Map,frostPassAt:c.getUniformLocation(e,`uFrostPass`),frostPassHeld:0}),je=Ae(_),P=je,F,Me=()=>{if(F!==void 0)return;F=null;let e=u(c.FRAGMENT_SHADER,ce.replace(`
`,`
#define FACE
`)),t=c.createProgram();e&&t&&(c.attachShader(t,m),c.attachShader(t,e),c.bindAttribLocation(t,v,`a`),c.linkProgram(t),F={started:t})},Ne=()=>(Me(),F?F.ready?F.ready:c.getProgramParameter(F.started,c.LINK_STATUS)?F.ready=P=Ae(F.started):(console.warn(`[liquid-glass] the frosted surface failed to compile`,c.getAttachedShaders(F.started)?.map(e=>c.getShaderInfoLog(e)).join(` `)),F=null,je):je),Pe=e=>{let{at:t}=P;return t.has(e)||t.set(e,c.getUniformLocation(P.program,e)),t.get(e)??null},Fe=[],Ie=[],Le=[],I=(e,t,n,r,i)=>{Ie.push(e),Le.push(n===void 0?1:r===void 0?2:i===void 0?3:4),Fe.push(t,n??0,r??0,i??0)},Re=()=>{let{held:e}=P;for(let t=0;t<Ie.length;t++){let n=t*4,r=Fe[n],i=Fe[n+1],a=Fe[n+2],o=Fe[n+3],s=e.get(Ie[t]);if(s&&s[0]===r&&s[1]===i&&s[2]===a&&s[3]===o)continue;s?[s[0],s[1],s[2],s[3]]=[r,i,a,o]:e.set(Ie[t],s=[r,i,a,o]);let l=Pe(Ie[t]);Le[t]===1?c.uniform1f(l,r):Le[t]===2?c.uniform2f(l,r,i):Le[t]===3?c.uniform3f(l,r,i,a):c.uniform4f(l,r,i,a,o)}},ze=new WeakMap,L=new Set,R=e,z=!1,Be=document.createElement(`canvas`);Be.width=Be.height=1;let B=Be.getContext(`2d`,{willReadFrequently:!0}),Ve=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,He=new Map,Ue=e=>{if(!B)return[1,1,1,1];let t=Ve.test(e)&&!/currentcolor/i.test(e),n=t?He.get(e):void 0;if(n)return[n[0],n[1],n[2],n[3]];let r=document.createElement(`span`);r.style.color=e,document.body.appendChild(r);let i=getComputedStyle(r).color;r.remove(),B.clearRect(0,0,1,1),B.fillStyle=i,B.fillRect(0,0,1,1);let[a,o,s,c]=B.getImageData(0,0,1,1).data;return t&&(He.size>400&&He.clear(),He.set(e,[a/255,o/255,s/255,c/255])),[a/255,o/255,s/255,c/255]},V={x:0,y:0,active:!1,moved:!1,mix:0},H={x:0,y:0,over:null,id:-1},U=new Map,We=!1,W=e=>e.canvas.parentElement,Ge=e=>!!e.blob&&Math.abs(H.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(H.y-(e.sy+e.blob.y))<=e.blob.hy,Ke=(e,t)=>{if((Math.abs(H.x-t.sx)>t.hx||Math.abs(H.y-t.sy)>t.hy)&&!Ge(t))return!1;if(t.free)return!0;let n=W(e);return!!n&&H.over instanceof Node&&n.contains(H.over)&&!n.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)},qe=e=>{let t=W(e);for(let[n,r]of U){let i=W(n);if(n!==e&&!r.free&&n.visible&&t&&i&&i!==t&&t.contains(i)&&Ke(n,r))return!1}return!0},Je=(e,t,r)=>{let i=U.get(e);if(!i)return!1;let a=i.press||i.key,o=l.on&&a?l.press:0;if(r){let e=i.glow.x!==o;return i.glow.x=o,i.glow.v=0,e}return n(i.glow,o,a?{omega:2*Math.PI/Math.max(l.rise,.01),zeta:w(1-l.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(l.fade,.01),zeta:1},t)},Ye=`:is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])`,G=new Map,K=(e,t=!1)=>{if(t)return{...K(e),...o};if(e<=0)return r;if(e>=1)return a;let n={...r};for(let t of Object.keys(n))n[t]=ne(r[t],a[t],e);return n},q=(e,t,n,r,i,a=!1,o=!1)=>{let s=W(e);if(!s)return null;let c=G.get(e);c||G.set(e,c={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let l=s.getBoundingClientRect();c.glow.x<.08&&(c.spread.x=c.spread.v=0),c.x=t===void 0?0:w(t-(l.left+l.width/2),-l.width/2,l.width/2),c.y=n===void 0?0:w(n-(l.top+l.height/2),-l.height/2,l.height/2),c.choice=!!r,c.halo=a,c.brief=o,c.height=(r??i??s).offsetHeight,c.small=r?0:1-re(2,2.4,(i??s).offsetWidth/Math.max(c.height,1));let u=K(c.small,c.brief),d=e.button===!0?1:e.flash??1;return c.level=Math.min(Math.max(c.glow.x,0)+(r?u.select:d),u.stack*d),c.hold=u.hold,Q(),c},Xe=(e,t,r)=>{let i=G.get(e);if(!i)return!1;if(r){let e=i.glow.x!==0;return i.glow.x=i.glow.v=i.spread.x=i.spread.v=i.hold=0,e}let a=i.by!==-1||i.key||i.hold>0,o=i.hold>0;i.hold=Math.max(0,i.hold-t);let s=K(i.small,i.brief),c=n(i.glow,a?i.level:0,{omega:a?s.riseSpeed:s.fadeSpeed,zeta:1},t),l=n(i.spread,a||i.glow.x>.004?1:0,{omega:s.spreadSpeed,zeta:1},t);return o||c||l&&i.glow.x>.004},Ze=e=>{let t=G.get(e);if(!t||t.glow.x<=.004)return;let n=K(t.small,t.brief),r=Math.max(.5,e.grow??1),i=w(t.spread.x),a=t.choice?n.selectReach+n.selectSpread*i:n.reach+n.spread*i;return{x:t.x/r,y:t.y/r,r:t.height*a,amount:Math.max(0,t.glow.x)*n.amount,blob:1,halo:t.halo?{around:`body`,amount:n.halo}:void 0}},J=new Map,Qe=e=>{let t=J.get(e);return t||J.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:``,scaled:``}),t},$e=(e,t)=>{let n=e.getBoundingClientRect();return{x:n.left+n.width/2-t.x.x,y:n.top+n.height/2-t.y.x}},et=(e,t)=>{t.by=null,e.held=!1},tt=(e,t,r)=>{let i=J.get(e);if(!i&&e.grow===void 0)return!1;let a=W(e);if(!a)return!1;let o=i??Qe(e);o.by&&(e.pull!==!0||!d.on)&&et(e,o);let s=1,c=1,l=!1;if(r)o.x.x=o.x.v=o.y.x=o.y.v=o.driftX=o.driftY=0;else if(o.by||o.x.x!==0||o.y.x!==0||o.x.v!==0||o.y.v!==0||o.driftX!==0||o.driftY!==0){let e=Math.max(a.offsetWidth,1),r=Math.max(a.offsetHeight,1),i=Math.max(e,r),u=i<=d.smallUntil,f=0,p=0,m=o.by;if(m){let n=$e(a,o),s=u?m.nowX-m.x-(n.x-m.cx):m.nowX-w(m.nowX,n.x-e/2,n.x+e/2),c=u?m.nowY-m.y-(n.y-m.cy):m.nowY-w(m.nowY,n.y-r/2,n.y+r/2),l=u?d.smallReach+d.smallReachPerPx*i:Math.min(d.reachMax,d.reach+d.reachPerPx*i);f=ee(s,l,d.resistance),p=ee(c,l,d.resistance),t>0&&(o.driftX+=((n.x-m.lastX)/t-o.driftX)*Math.min(1,t*d.driftIn),o.driftY+=((n.y-m.lastY)/t-o.driftY)*Math.min(1,t*d.driftIn)),m.lastX=n.x,m.lastY=n.y}else o.driftX=Math.abs(o.driftX)<1?0:o.driftX*Math.exp(-t*d.driftOut),o.driftY=Math.abs(o.driftY)<1?0:o.driftY*Math.exp(-t*d.driftOut);let h=m?{omega:2*Math.PI/(d.follow+d.followPerPx*m.size),zeta:1}:{omega:2*Math.PI/d.release,zeta:1-d.releaseBounce},g=n(o.x,f,h,t),_=n(o.y,p,h,t),v=u?d.smallStretchMax:d.stretchMax,y=(e,t,n)=>Math.min(v,d.stretch*Math.abs(e.x)/t+d.stretchPerSpeed*Math.abs(e.v)+d.stretchPerDrift*Math.abs(n)),b=y(o.x,e,o.driftX),x=y(o.y,r,o.driftY);s=(1+b)/Math.sqrt(1+x),c=(1+x)/Math.sqrt(1+b),l=!!m||g||_||o.driftX!==0||o.driftY!==0}let u=Math.abs(o.x.x)>.01||Math.abs(o.y.x)>.01,f=`${o.x.x.toFixed(3)}px`,p=`${o.y.x.toFixed(3)}px`,m=u?o.own?`calc(${o.own[0]} + ${f}) calc(${o.own[1]??`0px`} + ${p})`:`${f} ${p}`:``,h=e.grow??1,g=Math.abs(s-1)<1e-4&&Math.abs(c-1)<1e-4,_=g?h===1?``:h.toFixed(4):`${(h*s).toFixed(5)} ${(h*c).toFixed(5)}`;(m!==o.moved||_!==o.scaled)&&(l=!0),m!==o.moved&&(a.style.translate=o.moved=m),_!==o.scaled&&(a.style.scale=o.scaled=_);let v=e.pulled??={x:0,y:0,sx:1,sy:1};return v.x=u?o.x.x:0,v.y=u?o.y.x:0,v.sx=g?1:s,v.sy=g?1:c,l},nt=e=>{let t=V.x-e.screenX,n=V.y-e.screenY,r=Math.hypot(t,n),i=e.cursorLight||e.face?.follow?V.mix:0;return{aim:i>0&&r>.5?Math.round(360/Math.PI*Math.atan2(n,t))*Math.PI/360:-Math.PI/2,mix:i}},rt=(e,t)=>{let n=l.on&&t.pointerLight!==!1?w(e.glow.x):0;if(n<=0)return null;let r=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],i=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),a=w(l.size*2*i,l.sizeMin,Math.max(l.sizeMin,l.sizeMax));return[e.x,e.y,a,n*w(ne(l.strengthDark,l.strength,re(.25,.6,r)))]},it=Array.from({length:4},(e,t)=>[`uNear`,`uNearShape`,`uNearTint`,`uNearLine`,`uNearLook`,`uNearShade`,`uNearMirror`,`uNearGlow`,`uNearLight`].map(e=>`${e}[${t}]`)),at=Array.from({length:4},(e,t)=>`uNearPair[${t}]`),ot=it[0].length*4+2,Y=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*w((1-(e.face?.kitLight??e.refraction.frost))/.4):0,st=e=>{let t=e.reflection?w(e.reflection.height*i.reach,i.reachMin,Math.max(i.reachMin,i.reachMax)):0;return{deep:Math.max(.01,i.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:Y(e)>0&&e.reflection?t:0,soft:Math.max(0,i.soft)*t}},X=new Map,ct=new Set,Z=!1,lt=(e,t)=>{let n=W(e);if(!n||!t||t.width<2||t.height<2)return null;let r=t.scale&&t.scale>0?t.scale:1,i=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),a=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:n,dialog:n.closest(`dialog, [role="dialog"], [role="alertdialog"]`),g:r,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*r,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*r,hy:Math.max(t.hy,.5*t.unit)*r,r:i*r,fr:Math.min(Math.max(i,a),Math.max(0,Math.min(t.hx,t.hy)-.5))*r,rest:120*t.unit*r,du:t.unit*r}},ut=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,dt=(e,t,n,r,i)=>{let a=1/e.du,o=t.m,s=o.refraction,c=o.border?Math.max(0,o.borderWidth??1):0,l=o.border??o.color;i.push((t.x-e.sx)*a,(t.y-e.sy)*a,t.hx*a,t.hy*a),i.push(t.r*a,t.fr*a,Math.max(n*a,.001),Math.max(o.bevel,2)*t.du*a),i.push(o.color[0],o.color[1],o.color[2],s?w(s.frost):0),i.push(l[0],l[1],l[2],c>0?w(o.borderAlpha??1):0),i.push((s?.refract??0)*t.du*a,+!!s,c*t.g*a,nt(o).aim),i.push(o.shadow*o.strength,o.shadowSoftness*t.du*a,o.shadowOffset*t.du*a,t.du*a);let u=st(o),d=Y(e.m);i.push(u.deep*t.g*a,u.reach*t.g*a,u.soft*t.g*a,d>0?Y(o)/d:0);let f=o.glow??Ze(t.v);f?i.push((t.sx+f.x*t.g-e.sx)*a,(t.sy+f.y*t.g-e.sy)*a,f.r*t.g*a,Math.max(0,f.amount)):i.push(0,0,1,0);let p=U.get(t.v),m=p?rt(p,o):null;m?i.push((t.sx+m[0]*t.g-e.sx)*a,(t.sy+m[1]*t.g-e.sy)*a,m[2]*t.g*a,m[3]):i.push(0,0,1,0);let[h,g]=[ut(e.host),ut(t.host)];i.push((h===g?e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING:g>h)?1:0,r)},ft=e=>{let t=[],n=new Set;for(let r of L){if(r.button!==!0||!r.visible)continue;n.add(r);let i=e.get(r);i===void 0&&e.set(r,i=r.lens(!1));let a=lt(r,i);a&&t.push(a)}ct=n;let r=new Set,i=new Set,a=new Set;for(let e of t){let n=[];for(let r of t){if(r===e||e.dialog!==r.dialog||e.host.contains(r.host)||r.host.contains(e.host))continue;let t=p(Math.min(e.rest,r.rest));if(t<=0)continue;let i=Math.max(Math.abs(r.x-e.x)-e.hx-r.hx,Math.abs(r.y-e.y)-e.hy-r.hy),a=t*(1-re(.5,1,i/t));a>.05&&n.push({b:r,gap:i,k:a,join:(1-re(t/4,t/2,i))*w(f.light)})}n.sort((e,t)=>e.gap-t.gap);let o=[],s=[];for(let{b:t,k:r,join:i}of n.slice(0,4))dt(e,t,r,i,o),s.push(t.host);let c=X.get(e.v);((c?.length??0)!==o.length||o.some((e,t)=>e!==c[t]))&&r.add(e.v),o.length?(X.set(e.v,o),a.add(e.v)):X.delete(e.v);let l=e.v.near??[];(l.length!==s.length||s.some(e=>!l.includes(e)))&&(e.v.near=s.length?s:void 0,i.add(e.v))}for(let e of[...X.keys()])a.has(e)||(X.delete(e),r.add(e));return{changed:r,regrouped:i}},pt={grain:32,most:.85},mt=(e,t,n,r,i,a)=>{let o=t.refraction;if(!o?.part||a||t.face||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&f.on&&X.get(e)?.length)return null;let s=t.unit,c=o.magnify>=0?1:1/(1+o.magnify),l=Math.max(t.hx,s/2)+2,u=Math.max(t.hy,s/2)+2,d=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*s,p=Math.max(o.blurCenter,o.blurEdge)+Math.log2(Math.max(s*n/2.27,.001)),m=2**(Math.ceil(Math.max(p,0))+2)+4,h=(e,t,r)=>{let i=Math.max(0,Math.floor(w(e*n,0,r)-m)),a=Math.min(r,Math.ceil(w(t*n,0,r)+m)),o=Math.min(r,Math.ceil((a-i)/pt.grain)*pt.grain);return[Math.max(0,Math.min(i,r-o)),o]},[g,_]=h(t.cx+Math.min(0,c*(t.bodyX-l))-d,t.cx+Math.max(0,c*(t.bodyX+l))+d,r),[v,y]=h(t.cy-c*u-d,t.cy+c*u+d,i);return _*y<pt.most*r*i?{x:g,y:v,w:_,h:y}:null},ht=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,gt={pad:3,most:.85},_t=(e,t,n,r,i,a)=>{if(i||a||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,s=Math.max(e.hx/o,.5),c=Math.max(e.hy/o,.5),l=s,u=c,d=c;if(e.face){let t=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;l=s+t,u=c+t,d=c+t}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let t=e.shadowSoftness,n=e.shadowOffset;if(!(t>0)||!Number.isFinite(n))return null;l=Math.max(l,s+1.5*t),u=Math.max(u,c+Math.max(0,t-n,1.5*t-1.6*n)),d=Math.max(d,c+Math.max(0,t+n,1.5*t+1.6*n))}let f=o*t,p=(e.cx+e.bodyX)/o,m=e.cy/o,h=Math.max(0,Math.floor((p-l)*f)-gt.pad),g=Math.min(n,Math.ceil((p+l)*f)+gt.pad),_=Math.max(0,Math.floor((m-u)*f)-gt.pad),v=Math.min(r,Math.ceil((m+d)*f)+gt.pad);return g>h&&v>_&&(g-h)*(v-_)<gt.most*n*r?{x:h,y:_,w:g-h,h:v-_}:null},vt=(e,n,r,a,o=!1,u=!1)=>{let d=a===void 0?e.lens(n):a,p=ze.get(e);if(p||ze.set(e,p={sent:[],box:``}),!d||d.width<2||d.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),p.sent.length=0;return}let m=`${d.left}|${d.top}|${d.width}|${d.height}`;if(m!==p.box){p.box=m;let t=e.canvas.style;t.left=`${d.left}px`,t.top=`${d.top}px`,t.width=`${d.width}px`,t.height=`${d.height}px`}let h=Math.min(window.devicePixelRatio||1,2),g=Math.max(2,Math.round(d.width*h)),_=Math.max(2,Math.round(d.height*h));(e.canvas.width!==g||e.canvas.height!==_)&&(e.canvas.width=g,e.canvas.height=_,p.sent.length=0);let v=d.unit,y=d.refraction,b=!0,x,ee,S=!!y&&y.paint.length>1,C=fe(d,h),ne=y?.part?mt(e,d,h,g,_,C):null;if(y){x=pe.get(e),x||pe.set(e,x={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let t=performance.now(),n=x.w===g&&x.h===_&&x.skip===C,i=ht(x.held,ne);V.active&&Math.abs(V.x-d.screenX)<=d.width/2+De.reach&&Math.abs(V.y-d.screenY)<=d.height/2+De.reach&&(x.near=t);let a=u&&t-x.near>De.after;if(b=!r&&n&&i&&(o||a||t-x.at<120),!b){let e=C?Math.max(2,Math.ceil(g/2**C)):g,r=C?Math.max(2,Math.ceil(_/2**C)):_,a=de(e,r,S?g:0,S?_:0);a.back.ctx.setTransform(1,0,0,1,0,0),a.back.ctx.clearRect(0,0,e,r),C?a.back.ctx.setTransform(e/d.width,0,0,r/d.height,0,0):a.back.ctx.setTransform(h,0,0,h,0,0),S&&a.front&&(a.front.ctx.setTransform(1,0,0,1,0,0),a.front.ctx.clearRect(0,0,g,_),a.front.ctx.setTransform(h,0,0,h,0,0)),b=y.paint(a.back.ctx,(a.front??ae).ctx)===!1&&n&&i,b||(ee=a,x.w=g,x.h=_,x.skip=C,x.at=t)}}Fe.length=Ie.length=Le.length=0;let re=y?w((1-(d.face?.kitLight??y.frost))/.4):0,ie=d.strength*Math.max(0,d.tune?.mirror??1)*re,T=!!d.face&&d.face.kitLight===void 0,E=T||ie>.001?d.reflection:void 0;if(n&&d.reflection&&!E){let t=ge.get(e);t&&(t.due=!0)}let D,se=!1,ce,le=-1;if(E){let a=ge.get(e);a||(i.fade>0&&xe(),ge.set(e,a={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),ce=a;let o=a,s=w(E.height*i.reach,T?t:i.reachMin,Math.max(i.reachMin,i.reachMax,T?t:0)),c=Math.max(2,Math.ceil((d.width+2*s)*k)),l=Math.max(2,Math.ceil((d.height+2*s)*k)),u=performance.now();if((n||E.live&&r||a.w!==c||a.h!==l||a.reach!==s)&&(a.due=!0),!(a.due&&a.w&&e.around===`moving`&&!E.live)){if(a.due&&a.w&&we&&!E.live&&u-a.at<2e3)a.busy=!0;else if(a.due&&a.w&&u-a.at<400)a.timer||(a.timer=window.setTimeout(()=>{o.timer=0,ge.get(e)===o&&(e.repaint=!0,Q())},400-(u-a.at)));else if(a.due){a.due=!1,(me.canvas.width!==c||me.canvas.height!==l)&&(me.canvas.width=c,me.canvas.height=l);let e=me.ctx;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,c,l),e.setTransform(k,0,0,k,s*k,s*k),E.paint(e,s),D=a,a.since&&u-a.since>=a.over&&Se(a);let t=Math.max(0,E.live?Math.min(i.fade,400):i.fade),n=a.pic.tex!==null&&a.w===c&&a.h===l&&a.reach===s,r=t>0?ye(me.canvas):null;n&&r&&a.glance&&be(r,a.glance)&&xe()?(se=!0,a.since=u,a.over=t,a.even=!!E.live,a.dx=(d.left-a.left)*k/c,a.dy=-(d.top-a.top)*k/l):n||(a.since=0),a.glance=r,a.w=c,a.h=l,a.at=u,a.left=d.left,a.top=d.top,a.reach=s,he.push(a),b=!1}}if(a.since){b=!1;let t=(u-a.since)/a.over;le=t>=1?1:a.even?t:.5-.5*Math.cos(Math.PI*t),t<1&&_e.add(e)}I(`uAroundBox`,(a.left-d.left-a.reach)/v,(a.top-d.top-a.reach)/v,a.w/k/v,a.h/k/v),I(`uAroundScale`,k*v),I(`uReach`,s/v)}else I(`uAroundBox`,0,0,1,1),I(`uAroundScale`,1),I(`uReach`,0);I(`uTextured`,+!!y),I(`uRefract`,y?.refract??0),I(`uMag`,y?.magnify??0),I(`uDisp`,y?.dispersion??0),I(`uBlurCenter`,y?.blurCenter??0),I(`uBlurEdge`,y?.blurEdge??0),I(`uBlurShift`,Math.log2(Math.max(v*h/2.27,.001))),I(`uFrost`,y?.frost??0),I(`uBackSkip`,C),I(`uFrostBlur`,Math.max(0,y?.blur??0)/v),I(`uFrostMix`,w(y?.blurMix??1));let ue=Math.max(0,y?.radial??0);I(`uRadial`,ue*window.innerWidth/v,ue*window.innerHeight/v);let O=y?.bezel&&y.bezel.depth>0?y.bezel:void 0;I(`uBezel`,O?O.depth/v:0,O?O.bend/v:0,O?w(O.zoom??1,.25,8):1,O?Math.max(0,O.split??0):0),I(`uBezelShine`,O?w(O.shine??0):0);let A=d.face;if(A||y?.tab||d.frame){let e=d.frame;I(`uFrame`,e?.shine??0,e?.sheen??0,e?.hairline??0,e?.hairlineCap??0),I(`uFrameOn`,w(e?.body??0),+!!e),I(`uTab`,y?.tab?.lift??0,y?.tab?.size??0,y?.tab?.zoom??1,+!!y?.tab?.dark),I(`uFace`,A?.lift??0,A?.gain??0,A?.curve??0,A?.saturation??0),I(`uFaceBend`,A?.bezel??0,A?.pull??0,w(A?.dim??0),A?.gamma??1),I(`uFaceLight`,A?.shine??0,A?.sheen??0,A?.hairline??0,A?.hairlineCap??0),I(`uFaceMore`,w(A?.share??1),Math.max(0,A?.frost??y?.blur??0)/v,Math.max(1,A?.spread??3)/v);let t=A?.tint;I(`uFaceTint`,t?.color[0]??0,t?.color[1]??0,t?.color[2]??0,w(t?.alpha??0)),I(`uFaceMade`,A?.split??0,A?.squircle?1:w(e?.body??0)),I(`uFaceAim`,A?.kitLight===void 0?(A?.follow??0)*nt(d).mix:-1),I(`uFaceCast`,A?.shadow.y??0,A?.shadow.sigma??1,A?.shadow.alpha??0,y?.tab?.px??1)}I(`uCssPx`,1/v),I(`uSize`,g,_),I(`uRoom`,Math.max(0,d.room?.x??0)*h,Math.max(0,d.room?.top??0)*h),I(`uUnit`,v*h),I(`uDevicePx`,1/(v*h)),I(`uCenter`,d.cx/v,d.cy/v),I(`uHalf`,Math.max(d.hx/v,.5),Math.max(d.hy/v,.5));let j=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)/v);I(`uRadius`,j);let ve=y?O?O.depth/v:d.band??0:0;I(`uBand`,ve);let M=e=>Math.min(Math.max(e,ve),Math.max(0,(Math.min(d.hx,d.hy)-.5)/v));I(`uFieldRadius`,M(j));let[Te,Ae,F,Me]=d.corners?d.corners.map(e=>Math.max(0,Math.min(e,d.hx-.5,d.hy-.5)/v)):[j,j,j,j];I(`uCorners`,Te,Ae,F,Me),I(`uFieldCorners`,M(Te),M(Ae),M(F),M(Me)),I(`uBodyX`,d.bodyX/v),I(`uDrop`,(d.droplet?.x??0)/v,(d.droplet?.r??0)/v,(d.droplet?.k??0)/v);let Pe=d.droplets,L=Pe?Math.min(oe.length,Pe.length):0;I(`uDropCount`,L);for(let e=0;e<L;e++)I(oe[e],Pe[e].x/v,Pe[e].y/v,Pe[e].r/v,Pe[e].k/v);let R=d.blob;I(`uBlob`,(R?.x??0)/v,(R?.y??0)/v,(R?.hx??0)/v,(R?.hy??0)/v),I(`uBlobShape`,(R?.r??0)/v,(R?.k??0)/v),I(`uBlobNeck`,(R?.neck?.x??0)/v,(R?.neck?.w??0)/v),I(`uBlobFade`,R?.fade?.amount??0,R?.fade?.reach??.5);let z=R?.material;I(`uBlobMat`,w(z?.frost??0),Math.max(0,z?.blur??0)/v,Math.max(.05,z?.bendCurve??1.6),.35*Math.max(.05,z?.bendDepth??1)),I(`uBlobLine`,Math.max(0,z?.borderWidth??0)/v,w(z?.borderAlpha??0),+!!z,w(z?.borderShade??1));let Be=z?.color??d.color;I(`uBlobLook`,Be[0],Be[1],Be[2],Math.max(0,z?.saturation??d.tune?.saturation??1)),I(`uBevel`,Math.max(d.bevel,2));let B=d.tune??{};I(`uRim`,.55*d.strength*(B.rim??1)),I(`uCaustic`,.08*d.strength*(B.caustic??1)),I(`uInner`,.1*d.strength*(B.inner??1)),I(`uTopRefl`,.3*d.strength*(B.reflection??1)),I(`uTopBase`,.02*d.strength*(B.reflection??1)),I(`uRimWidth`,Math.max(.05,B.rimWidth??1)),I(`uFresnel`,.02*(B.fresnel??1));let Ve=d.reflection?w(d.reflection.height*i.reach,i.reachMin,Math.max(i.reachMin,i.reachMax)):0,He=Math.max(.01,i.depth)*Math.max(1,Math.min(d.hx,d.hy,Ve||1/0))/v;I(`uMirror`,w(i.line)*ie,i.band*ie,He,w(i.dim)),I(`uSoft`,Math.max(0,i.soft)*Ve/v);let Ue=Math.max(i.near+i.mid+i.far,.001);I(`uSeen`,i.near/Ue,i.mid/Ue,i.far/Ue,Math.max(0,i.gain)),I(`uBounce`,Math.max(0,i.bounce),w(i.tint)*re),I(`uFall`,Math.max(.05,i.fall)),I(`uUnder`,Math.max(0,i.under),Math.max(i.under+.001,i.underFull)),I(`uBendCurve`,Math.max(.05,B.bendCurve??1.6)),I(`uEdgeBand`,.35*Math.max(.05,B.bendDepth??1)),I(`uSaturation`,Math.max(0,B.saturation??1)),I(`uFrostEdge`,Math.max(.05,B.frostEdge??1)),I(`uShadow`,d.shadow*d.strength),I(`uShadowSoft`,d.shadowSoftness),I(`uShadowOffset`,d.shadowOffset),I(`uShadowFlush`,+!!d.shadowFlush),I(`uSurface`,...d.surface),I(`uColor`,...d.color),I(`uEdgeClear`,d.edgeClear),I(`uBorder`,...d.border??d.color);let Je=d.outline&&d.outline.alpha>0?Math.max(0,d.outline.width):0;I(`uBorderWidth`,d.border?(Math.max(0,d.borderWidth??1)+Je)/v:0),I(`uOutline`,...d.outline?.color??d.color,Je?w(d.outline.alpha):0),I(`uOutlineWidth`,Je/v),I(`uBorderAlpha`,w(d.borderAlpha??1));let{aim:Ye,mix:G}=nt(d);I(`uLightDir`,Math.cos(Ye),Math.sin(Ye)),I(`uLightMix`,G);let K=d.glow??Ze(e);I(`uGlow`,(K?.x??0)/v,(K?.y??0)/v,(K?.r??0)/v,Math.max(0,K?.amount??0)),I(`uGlowHalo`,K?.halo?K.halo.around===`blob`&&R?2:1:0,w(K?.halo?.amount??0)),I(`uGlowBlob`,w(K?.blob??1));let q=U.get(e),Xe=d.lightOf&&d.lightOf!==e?U.get(d.lightOf):void 0;if(Xe)q={...Xe,x:Xe.x+Xe.sx-Xe.bodyX-d.screenX,y:Xe.y+Xe.sy-d.screenY};else if(l.on&&d.pointerLight!==!1){if(!q){let t=W(e);q={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!t&&getComputedStyle(t).pointerEvents===`none`,sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},U.set(e,q)}q.sx=d.screenX+d.bodyX,q.sy=d.screenY,q.hx=d.hx,q.hy=d.hy,q.bodyX=d.bodyX,q.blob=R?{x:R.x,y:R.y,hx:R.hx,hy:R.hy}:null;let t=q.press||H.id!==-1&&Ke(e,q)&&qe(e);t!==q.press&&(We=!0,t&&(q.x=H.x-d.screenX,q.y=H.y-d.screenY,q.onBlob=Ge(q)&&(Math.abs(H.x-q.sx)>q.hx||Math.abs(H.y-q.sy)>q.hy))),q.press=t}let J=q?rt(q,d):null;J?I(`uLight`,J[0]/v,J[1]/v,J[2]/v,J[3]):I(`uLight`,0,0,1,0);let Qe=e.button===!0&&f.on?X.get(e):void 0,$e=Qe?Math.min(4,Qe.length/ot):0;I(`uNearCount`,$e),$e&&I(`uNearFade`,Math.max(.01,f.lightFade));for(let e=0;e<$e;e++){let t=it[e];for(let n=0;n<t.length;n++){let r=e*ot+n*4;I(t[n],Qe[r],Qe[r+1],Qe[r+2],Qe[r+3])}I(at[e],Qe[e*ot+ot-2],Qe[e*ot+ot-1])}if(b&&p.sent.length===Fe.length&&Fe.every((e,t)=>e===p.sent[t]))return;p.sent=Fe.slice(),(s.width<g||s.height<_)&&(s.width=Math.max(s.width,g),s.height=Math.max(s.height,_)),c.viewport(0,0,g,_),c.activeTexture(c.TEXTURE0),x&&ee?x.held=te(x.back,ee.back.canvas,!0,ne):c.bindTexture(c.TEXTURE_2D,x?.back.tex??Ee.back),c.activeTexture(c.TEXTURE1),x&&ee?.front&&S?te(x.front,ee.front.canvas,!1):c.bindTexture(c.TEXTURE_2D,S&&x?.front.tex||Ee.front),D&&se?([D.pic,D.was]=[D.was,D.pic],c.activeTexture(c.TEXTURE5),te(D.next,me.canvas,!0)):D&&(c.activeTexture(D.since?c.TEXTURE5:c.TEXTURE2),te(D.since?D.next:D.pic,me.canvas,!0)),ce?.since&&(le>=1?Se(ce):Ce(ce,le,g,_)),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,ce?.pic.tex||Ee.back);let et=A||y?.tab||d.frame?Ne():je;P!==et&&(P=et,c.useProgram(et.program)),Re();let tt=y&&!R?.material?Math.max(0,y.blur??0)*Math.min(1,Math.max(.05,B.frostEdge??1))*h:0,Y=tt>=Oe.sigma&&4*d.hx*d.hy*h*h>=Oe.area?Math.min(Oe.most,Math.floor(tt/Oe.texel)):0,st=Y>=2?Math.ceil(g/Y)+1:0,ct=Y>=2?Math.ceil(_/Y)+1:0;if(Y>=2&&ke(st,ct)){let e=1/(Y*N.w),t=1/(Y*N.h);c.activeTexture(c.TEXTURE3),c.bindTexture(c.TEXTURE_2D,Ee.front),c.bindFramebuffer(c.FRAMEBUFFER,N.fbo),c.invalidateFramebuffer(c.FRAMEBUFFER,[c.COLOR_ATTACHMENT0]),c.viewport(0,0,st,ct),c.uniform4f(P.frostPassAt,1,Y,e,t),c.drawArrays(c.TRIANGLES,0,3),c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,g,_),c.bindTexture(c.TEXTURE_2D,N.tex),c.uniform4f(P.frostPassAt,2,Y,e,t),P.frostPassHeld=2}else P.frostPassHeld&&(c.uniform4f(P.frostPassAt,0,1,0,0),P.frostPassHeld=0);let Z=_t(d,h,g,_,$e,!!K?.halo);Z&&(c.enable(c.SCISSOR_TEST),c.scissor(Z.x,_-Z.y-Z.h,Z.w,Z.h)),c.drawArrays(c.TRIANGLES,0,3),e.ctx.clearRect(0,0,g,_),Z?(c.disable(c.SCISSOR_TEST),e.ctx.drawImage(s,Z.x,s.height-_+Z.y,Z.w,Z.h,Z.x,Z.y,Z.w,Z.h)):e.ctx.drawImage(s,0,s.height-_,g,_,0,0,g,_),e.drawn?.()},yt=new Set,bt=e=>{let t=!1;for(let n of[...yt])n(e)?t=!0:yt.delete(n);return t},xt=!1,St=0,Ct=e=>{let t=St?Math.min((e-St)/1e3,1/30):1/60;St=e,xt=bt(t),xt?requestAnimationFrame(Ct):St=0},wt=()=>{!xt&&yt.size&&(xt=!0,requestAnimationFrame(Ct))},Tt=0,Et=0,Dt=e=>{if(Tt=0,z)return;let t=Et?Math.min((e-Et)/1e3,1/30):1/60;Et=e;let n=R.matches,r=V.active&&!n?1:0,i=V.mix;V.mix+=(r-V.mix)*Math.min(1,t*6),Math.abs(V.mix-r)<.002&&(V.mix=r);let a=V.moved||V.mix!==i;V.moved=!1;let o=V.mix!==r;we=Te||o,bt(t)&&(o=we=!0);let s=f.on;if(!s&&X.size){for(let e of X.keys())e.near=void 0,e.dirty=!0;X.clear()}let c=[],l=!1,u=!1,d=Z;Z=!1;for(let e of L){let r=e.step(t,n),i=tt(e,t,n),f=r||i,p=Je(e,t,n),m=Xe(e,t,n),h=p||m;(f||h)&&(o=we=!0);let g=s&&e.button===!0;g&&e.visible!==ct.has(e)&&(d=!0);let _=_e.delete(e);if(!e.visible)continue;let v=e.repaint===!0;if(e.around===`changed`){let t=ge.get(e);t&&l?u=!0:(e.around=void 0,t&&(l=_=t.due=!0))}if(f||h||e.dirty||v||a||_){let t=!(f||h||e.dirty||v||a),n=e.dirty;e.dirty=!1,e.repaint=!1;let r=!(f||h||n||v);g?c.push({v:e,refresh:n,repaint:f||n||v,kept:t,lightOnly:r}):vt(e,n,f||n||v,void 0,t,r)}}if(s&&(c.length||d)){let e=new Map;for(let t of c)e.set(t.v,t.v.lens(t.refresh));let{changed:t,regrouped:n}=ft(e);for(let r of c)vt(r.v,r.refresh,r.repaint||n.has(r.v),e.get(r.v),r.kept,r.lightOnly&&!t.has(r.v)&&!n.has(r.v));for(let r of t)r.visible&&!c.some(e=>e.v===r)&&vt(r,!1,n.has(r),e.get(r))}if(We&&(o=!0),We=!1,o)for(let e of he)e.busy=!0;if(he.length=0,Te=o,o)Q();else{Tt||(Et=0);let e=!1;for(let[t,n]of ge)n.busy&&(n.busy=!1,n.due=!0,n.at=0,t.repaint=!0,e=!0);e&&Q()}(_e.size||u)&&Q()},Q=()=>{!Tt&&!z&&(Tt=requestAnimationFrame(Dt))},Ot=()=>{for(let e of L)e.dirty=!0;Q()},$={at:0,timer:0,boxes:new Set,beside:new Set},kt=()=>{let e=120-(performance.now()-$.at);if(e>1){$.timer=window.setTimeout(kt,e);return}$.timer=0,$.boxes.clear();let t=!1;for(let e of $.beside)L.has(e)&&(e.around=`changed`,t=!0);$.beside.clear(),t&&Q()};window.addEventListener(`scroll`,e=>{let t=e.target instanceof Element?e.target:null;if(t&&ge.size){if(!$.boxes.has(t)){$.boxes.add(t);let e;for(let[n,r]of ge){if(!n.visible||!r.w||$.beside.has(n)||t.contains(n.canvas))continue;e??=t.getBoundingClientRect();let i=n.canvas.getBoundingClientRect();e.right>i.left-r.reach&&e.left<i.right+r.reach&&e.bottom>i.top-r.reach&&e.top<i.bottom+r.reach&&($.beside.add(n),n.around=`moving`)}}$.at=e.timeStamp,$.timer||=window.setTimeout(kt,120)}},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(V.x=e.clientX,V.y=e.clientY,V.active=!0,V.moved=!0,Q())},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{V.active=!1,V.moved=!0,Q()}),window.addEventListener(`pointerdown`,e=>{if(!d.on||e.button!==0||R.matches||!(e.target instanceof Node)||h.has(e))return;let t=null,n=null;for(let r of L){let i=W(r);if(r.pull===!0&&i&&i.contains(e.target)&&!i.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(J.get(r)?.by)return;(!n||n.contains(i))&&(t=r,n=i)}}if(!t||!n)return;let r=Qe(t);if(!r.moved){let e=getComputedStyle(n).translate;r.own=!e||e===`none`?null:e.split(` `)}let i=$e(n,r);r.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:i.x,cy:i.y,lastX:i.x,lastY:i.y,size:Math.max(n.offsetWidth,n.offsetHeight)},r.driftX=r.driftY=0,t.held=!0,Q()},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{for(let t of J.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,Q())},{passive:!0,capture:!0});let At=e=>{for(let[t,n]of J)n.by?.id===e.pointerId&&(et(t,n),Q())};window.addEventListener(`pointerup`,At,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,At,{passive:!0,capture:!0});let jt=()=>{V.moved=!0,Q()};window.addEventListener(`pointermove`,e=>{l.on&&e.pointerId===H.id&&(H.x=e.clientX,H.y=e.clientY,H.over=e.target,jt())},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{l.on&&e.button===0&&!h.has(e)&&(H.x=e.clientX,H.y=e.clientY,H.over=e.target,H.id=e.pointerId,jt())},{passive:!0,capture:!0});let Mt=e=>{if(e.pointerId===H.id){H.id=-1;for(let e of U.values())e.press=!1;jt()}};window.addEventListener(`pointerup`,Mt,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,Mt,{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{if(e.button!==0||h.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(Ye):null,n=t&&!t.matches(`[data-disabled], [aria-disabled="true"]`)?t:null,r=null,i=null;for(let t of L){let a=W(t);a&&!a.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&((t.button===!0||t.flash?!(t.pressArea??a).contains(e.target):!n||t.choices===!1||!t.visible||!a.contains(n))||(!i||i.contains(a))&&(r=t,i=a))}let a=r&&q(r,e.clientX,e.clientY,r.button===!0||r.flash?void 0:n??void 0);a&&(a.by=e.pointerId)},{passive:!0,capture:!0});let Nt=e=>{for(let t of G.values())t.by===e.pointerId&&(t.by=-1,Q())};window.addEventListener(`pointerup`,Nt,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,Nt,{passive:!0,capture:!0});let Pt=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&e.repeat)return;if(!t){for(let e of G.values())e.key=!1;return Q()}let n=document.activeElement;if(!n)return;let r=n.closest(Ye),i=r&&!r.matches(`[data-disabled], [aria-disabled="true"]`)?r:null,a=null,o=null;for(let e of L){let t=W(e);if(t&&!t.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(e.button===!0){if(!n.contains(e.canvas))continue;let t=q(e);t&&(t.key=!0)}else i&&e.choices!==!1&&e.visible&&t.contains(i)&&(!o||o.contains(t))&&(a=e,o=t)}}if(a&&i){let e=i.getBoundingClientRect(),t=q(a,e.left+e.width/2,e.top+e.height/2,i);t&&(t.key=!0)}Q()};window.addEventListener(`keydown`,Pt,!0),window.addEventListener(`keyup`,Pt,!0),window.addEventListener(`focusout`,()=>{for(let e of G.values())e.key=!1;Q()},!0);let Ft=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&(!l.on||e.repeat))return;let n=document.activeElement;for(let[e,r]of U){let i=t&&!r.free&&!!n&&n.contains(e.canvas);i&&!r.key&&!r.press&&(r.x=r.bodyX,r.y=0),r.key=i}Q()};return window.addEventListener(`keydown`,Ft,!0),window.addEventListener(`keyup`,Ft,!0),window.addEventListener(`focusout`,()=>{for(let e of U.values())e.key=!1;Q()},!0),new MutationObserver(Ot).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`data-theme`,`style`]}),new MutationObserver(Ot).observe(document.body,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,Ot),window.addEventListener(`resize`,Ot,{passive:!0}),s.addEventListener(`webglcontextlost`,()=>{z=!0;for(let e of L)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,t]of J){let n=W(e);e.held=!1,n&&t.moved&&(n.style.translate=``),n&&t.scaled&&(n.style.scale=``)}J.clear(),wt(),ue=void 0}),{prepare:Me,add:e=>{L.add(e),Z=!0,Q()},remove:e=>{L.delete(e),U.delete(e),G.delete(e),e.button===!0&&(Z=!0,Q()),X.delete(e),ct.delete(e),e.near=void 0;let t=J.get(e);if(t){J.delete(e),e.held=!1;let n=W(e);n&&t.moved&&(n.style.translate=``),n&&t.scaled&&(n.style.scale=``)}let n=ge.get(e);n&&(ge.delete(e),_e.delete(e),clearTimeout(n.timer),c.deleteTexture(n.pic.tex),c.deleteTexture(n.was.tex),c.deleteTexture(n.next.tex));let r=pe.get(e);r&&(pe.delete(e),c.deleteTexture(r.back.tex),c.deleteTexture(r.front.tex))},wake:Q,light:(e,t)=>{e.button===!0||t?.press?q(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):q(e,void 0,void 0,t?.on??W(e)??void 0,void 0,!1,t?.brief)},lit:e=>(G.get(e)?.glow.x??0)>.004||(U.get(e)?.glow.x??0)>.004,drive:e=>(yt.add(e),z?wt():Q(),()=>void yt.delete(e)),resolveColor:Ue}}var ue;function de(){return typeof window>`u`?null:(ue===void 0&&(ue=le()),ue)}export{n as C,e as E,re as S,b as T,de as _,h as a,y as b,C as c,d,g as f,p as g,w as h,S as i,s as l,x as m,r as n,l as o,u as p,a as r,te as s,m as t,c as u,ne as v,E as w,ae as x,ie as y};