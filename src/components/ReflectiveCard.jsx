import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import './ReflectiveCard.css'

const THEMES = {
  dark: {
    '--rc-base': '#1d1c22',
    '--rc-shadow': '0 22px 44px -20px rgba(0,0,0,0.8), 0 6px 16px -8px rgba(0,0,0,0.5)',
    '--rc-ink': '#f4f4f5',
    '--rc-muted': 'rgba(244,244,245,0.6)',
    '--rc-tile': 'linear-gradient(180deg,#3a3644 0%,#27242f 100%)',
    '--rc-tile-edge': 'rgba(255,255,255,0.07)',
    '--rc-tile-highlight': 'rgba(255,255,255,0.12)',
    '--rc-tile-shadow': '0 4px 10px -4px rgba(0,0,0,0.7)',
    '--rc-rim': 'rgba(255,255,255,0.07)',
    '--rc-rim-highlight': 'rgba(255,255,255,0.1)',
  },
  light: {
    '--rc-base': '#e7e7ea',
    '--rc-shadow': '0 22px 44px -22px rgba(24,24,27,0.3), 0 6px 16px -10px rgba(24,24,27,0.16)',
    '--rc-ink': '#18181b',
    '--rc-muted': 'rgba(24,24,27,0.6)',
    '--rc-tile': 'linear-gradient(180deg,#ffffff 0%,#f6f6f8 100%)',
    '--rc-tile-edge': 'rgba(24,24,27,0.08)',
    '--rc-tile-highlight': 'rgba(255,255,255,1)',
    '--rc-tile-shadow': '0 4px 10px -5px rgba(24,24,27,0.25)',
    '--rc-rim': 'rgba(24,24,27,0.08)',
    '--rc-rim-highlight': 'rgba(255,255,255,0.8)',
  },
  pink: {
    '--rc-base': '#F8E8EF',
    '--rc-shadow': '0 22px 44px -20px rgba(117,68,95,0.4), 0 6px 16px -8px rgba(201,135,165,0.3)',
    '--rc-ink': '#75445F',
    '--rc-muted': 'rgba(117,68,95,0.6)',
    '--rc-tile': 'linear-gradient(180deg,#ffffff 0%,#fdf5f8 100%)',
    '--rc-tile-edge': 'rgba(201,135,165,0.15)',
    '--rc-tile-highlight': 'rgba(255,255,255,1)',
    '--rc-tile-shadow': '0 4px 10px -4px rgba(117,68,95,0.2)',
    '--rc-rim': 'rgba(201,135,165,0.2)',
    '--rc-rim-highlight': 'rgba(255,255,255,0.9)',
  },
}

const VIEW_DISTANCE = 900
const OVERSCAN = 1.2
const INTRO_MS = 1400
const FADE_SECONDS = 0.35

const VERTEX = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main(){vUv=aPosition*0.5+0.5;gl_Position=vec4(aPosition,0.0,1.0);}`

const CAPTURE = `#version 300 es
precision highp float;
in vec2 vUv;out vec4 fragColor;
uniform sampler2D uVideo;uniform sampler2D uCam;
uniform vec4 uVideoMap;uniform vec4 uCamMap;
uniform vec2 uWeights;uniform vec2 uLod;
float level(sampler2D s){vec3 m=pow(textureLod(s,vec2(0.5),14.0).rgb,vec3(2.2));return pow(dot(m,vec3(0.2126,0.7152,0.0722)),1.0/2.2);}
void main(){
  vec3 color=vec3(0.0);float mean=0.0;
  if(uWeights.x>0.0){color+=textureLod(uVideo,vUv*uVideoMap.xy+uVideoMap.zw,uLod.x).rgb*uWeights.x;mean+=level(uVideo)*uWeights.x;}
  if(uWeights.y>0.0){color+=textureLod(uCam,vUv*uCamMap.xy+uCamMap.zw,uLod.y).rgb*uWeights.y;mean+=level(uCam)*uWeights.y;}
  fragColor=vec4(color,mean);
}`

const BLUR = `#version 300 es
precision highp float;
in vec2 vUv;out vec4 fragColor;
uniform sampler2D uTexture;uniform vec2 uStep;uniform float uSigma;
void main(){
  vec4 sum=texture(uTexture,vUv);
  if(uSigma<0.35){fragColor=sum;return;}
  float falloff=-0.5/(uSigma*uSigma);
  int radius=int(min(ceil(uSigma*2.8),40.0));float total=1.0;
  for(int i=1;i<=40;i++){if(i>radius)break;float o=float(i);float w=exp(o*o*falloff);sum+=(texture(uTexture,vUv+uStep*o)+texture(uTexture,vUv-uStep*o))*w;total+=2.0*w;}
  fragColor=sum/total;
}`

const PLATE = `#version 300 es
precision highp float;
in vec2 vUv;out vec4 fragColor;
uniform sampler2D uEnv;uniform vec2 uEnvSize;uniform vec2 uSize;uniform float uRadius;uniform float uScale;
uniform mat3 uRotate;uniform float uCapture;uniform float uBlur;uniform float uRough;uniform float uMetal;
uniform vec3 uTint;uniform float uGray;uniform float uWarp;uniform float uWarpScale;uniform float uShine;
uniform float uBevel;uniform float uGlare;uniform vec2 uPointer;uniform float uTheme;
const float VIEW=${VIEW_DISTANCE.toFixed(1)};const float OVERSCAN=${OVERSCAN.toFixed(2)};const float CONTENT=46.0;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 hash2(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(0.1031,0.103,0.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy)*2.0-1.0;}
vec3 gradientNoise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*f*(f*(f*6.0-15.0)+10.0);vec2 du=30.0*f*f*(f*(f-2.0)+1.0);vec2 ga=hash2(i);vec2 gb=hash2(i+vec2(1,0));vec2 gc=hash2(i+vec2(0,1));vec2 gd=hash2(i+vec2(1,1));float va=dot(ga,f);float vb=dot(gb,f-vec2(1,0));float vc=dot(gc,f-vec2(0,1));float vd=dot(gd,f-vec2(1,1));float k=va-vb-vc+vd;float value=va+u.x*(vb-va)+u.y*(vc-va)+u.x*u.y*k;vec2 slope=ga+u.x*(gb-ga)+u.y*(gc-ga)+u.x*u.y*(ga-gb-gc+gd)+du*(u.yx*k+vec2(vb,vc)-va);return vec3(value,slope);}
float valueNoise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.0-2.0*f);float a=hash(i);float b=hash(i+vec2(1,0));float c=hash(i+vec2(0,1));float d=hash(i+vec2(1,1));return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
float erf(float x){float x2=x*x;return sign(x)*sqrt(1.0-exp(-x2*(1.2732395+0.147*x2)/(1.0+0.147*x2)));}
float band(float x,float hw,float sigma){float s=1.4142136*max(sigma,0.0001);return 0.5*(erf((x+hw)/s)-erf((x-hw)/s));}
float strip(vec2 q,vec2 center,vec2 dir,float hw,vec2 sigma){vec2 normal=vec2(-dir.y,dir.x);return band(dot(q-center,normal),hw,length(sigma*normal));}
const vec2 SWEEP=vec2(0.5,0.86);const vec3 LUMA=vec3(0.2126,0.7152,0.0722);
float softbox(vec2 q,vec2 sigma){float key=strip(q,vec2(-0.1,-0.16),normalize(SWEEP),0.022,sigma+0.018);float top=band(q.y+0.6,0.12,sigma.y+0.05);float side=band(q.x-0.46,0.05,sigma.x+0.05);return key+top*0.8+side*0.35;}
float room(vec2 q,vec2 sigma){float fall=smoothstep(-0.55,0.5,q.y);float flag=strip(q,vec2(0.24,-0.02),normalize(SWEEP),0.09,sigma+0.08);return mix(0.85,0.12,fall)*(1.0-0.6*flag);}
vec4 sampleEnv(vec2 uv){vec2 st=uv*uEnvSize-0.5;vec2 i=floor(st);vec2 f=st-i;vec2 f2=f*f;vec2 f3=f2*f;vec2 w0=(1.0-3.0*f+3.0*f2-f3)/6.0;vec2 w1=(4.0-6.0*f2+3.0*f3)/6.0;vec2 w2=(1.0+3.0*f+3.0*f2-3.0*f3)/6.0;vec2 w3=f3/6.0;vec2 g0=w0+w1;vec2 g1=w2+w3;vec2 c0=(i+0.5+w1/g0-1.0)/uEnvSize;vec2 c1=(i+0.5+w3/g1+1.0)/uEnvSize;vec4 a=texture(uEnv,c0)*g0.x+texture(uEnv,vec2(c1.x,c0.y))*g1.x;vec4 b=texture(uEnv,vec2(c0.x,c1.y))*g0.x+texture(uEnv,c1)*g1.x;return a*g0.y+b*g1.y;}
vec3 toLinear(vec3 c){return pow(max(c,0.0),vec3(2.2));}
void main(){
  vec2 p=vec2(vUv.x-0.5,0.5-vUv.y)*uSize;vec2 halfSize=uSize*0.5;float r=min(uRadius,min(halfSize.x,halfSize.y));vec2 corner=abs(p)-halfSize+r;vec2 side=vec2(p.x>=0.0?1.0:-1.0,p.y>=0.0?1.0:-1.0);float d;vec2 outward;
  if(corner.x>0.0&&corner.y>0.0){d=length(corner)-r;outward=normalize(corner)*side;}else if(corner.x>corner.y){d=corner.x-r;outward=vec2(side.x,0.0);}else{d=corner.y-r;outward=vec2(0.0,side.y);}
  float coverage=clamp(0.5-d*uScale,0.0,1.0);float chamferWidth=min(uBevel,max(r,1.0));float chamfer=chamferWidth>0.01?1.0-smoothstep(0.0,chamferWidth,-d):0.0;vec2 slope=outward*chamfer;
  vec2 wp=p/(220.0*uWarpScale);vec3 w1=gradientNoise(wp);vec3 w2=gradientNoise(wp*2.07+13.7);vec2 ripple=(w1.yz+w2.yz*0.5)*uWarp;slope+=ripple*0.008;
  float grain=valueNoise(vec2(p.x*0.008,p.y*0.55))*0.45+valueNoise(vec2(p.x*0.019+3.7,p.y*0.23))*0.35+valueNoise(vec2(p.x*0.004+9.2,p.y*0.09))*0.2;float brush=uRough*uRough;slope.y+=(grain-0.5)*brush*0.004;
  vec3 normal=uRotate*normalize(vec3(slope,1.0));vec3 position=uRotate*vec3(p,0.0);vec3 view=normalize(position-vec3(0.0,0.0,VIEW));vec3 bounce=reflect(view,normal);
  vec2 q=bounce.xy/max(bounce.z,0.2);vec2 footprint=fwidth(q);vec2 sigma=sqrt(vec2(uBlur/VIEW)*vec2(uBlur/VIEW)+footprint*footprint*0.5);sigma+=vec2(0.004,0.05)*uRough;
  vec2 shift=clamp((q-p/VIEW)*CONTENT+ripple*10.0,-uSize,uSize);vec2 cp=(p+shift)/(uSize*OVERSCAN);
  vec4 reflected=uCapture>0.0?sampleEnv(vec2(0.5+cp.x,0.5-cp.y)):vec4(0.0,0.0,0.0,1.0);vec3 captured=toLinear(reflected.rgb)*(0.5/max(pow(reflected.a,2.2),0.02));
  captured=mix(vec3(dot(captured,LUMA)),captured,1.0-uGray);captured=pow(max(captured*1.2,0.0),vec3(mix(2.0,1.5,uTheme)));
  vec3 scene=mix(vec3(room(q,sigma)),captured,uCapture*(1.0-chamfer)*mix(1.0,0.6,uTheme));scene*=1.0+(grain-0.5)*brush*0.3;
  vec2 toPointer=(uPointer-p)/(120.0+uBlur*4.0);vec2 spread=toPointer*vec2(1.0,1.0/(1.0+2.5*uRough));float reach=dot(spread,spread);
  float glint=max(1.0+3.0*dot(slope,toPointer),0.0);float glare=(exp(-reach*1.6)+exp(-reach*0.35)*0.15)*glint*uGlare*(1.0+0.8*(grain-0.5)*brush);
  float highlight=(softbox(q,sigma)*uShine+glare)*mix(0.4,1.0,uMetal);
  vec3 dark=vec3(0.005,0.005,0.006)+uTint*(scene*0.05*uMetal+highlight*0.36);vec3 light=uTint*(vec3(0.83,0.83,0.85)*(1.0-0.45*uMetal*(1.0-clamp(scene,0.0,1.0)))+highlight*0.35);
  vec3 color=mix(dark,light,uTheme);color=min(color,0.7)+0.3*(1.0-exp(-max(color-0.7,0.0)/0.3));color=pow(clamp(color,0.0,1.0),vec3(1.0/2.2));color+=(hash(gl_FragCoord.xy)-0.5)/255.0;color=clamp(color,0.0,1.0);
  fragColor=vec4(color*coverage,coverage);
}`

const clampV = (v, mn, mx) => Math.min(mx, Math.max(mn, v))

const parseColor = value => {
  const text = String(value || '').trim()
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text)
  if (hex) { const full = hex[1].length === 3 ? hex[1].replace(/./g, d => d + d) : hex[1]; return [0,2,4].map(i => parseInt(full.slice(i,i+2),16)/255) }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(text)
  if (rgb) return [rgb[1],rgb[2],rgb[3]].map(c => clampV(parseFloat(c)/255,0,1))
  return [1,1,1]
}

const compile = (gl, type, src) => { const s = gl.createShader(type); if (!s) return null; gl.shaderSource(s,src); gl.compileShader(s); if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));gl.deleteShader(s);return null} return s }

const linkProgram = (gl, frag) => {
  const v = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const f = compile(gl, gl.FRAGMENT_SHADER, frag)
  const p = v && f ? gl.createProgram() : null
  if (!v||!f||!p){if(v)gl.deleteShader(v);if(f)gl.deleteShader(f);return null}
  gl.attachShader(p,v);gl.attachShader(p,f);gl.bindAttribLocation(p,0,'aPosition');gl.linkProgram(p);gl.deleteShader(v);gl.deleteShader(f)
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(p));gl.deleteProgram(p);return null}
  const uniforms={};const count=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)
  for(let i=0;i<count;i++){const info=gl.getActiveUniform(p,i);if(info)uniforms[info.name]=gl.getUniformLocation(p,info.name)}
  return {program:p,uniforms}
}

const coverMap = (w,h,aspect,mirror) => { const ratio=w/Math.max(1,h);const sx=ratio>aspect?aspect/ratio:1;const sy=ratio>aspect?1:ratio/aspect;const u=mirror?-sx:sx;return[u,-sy,0.5-u*0.5,0.5+sy*0.5] }
const lodFor = (w,h,ew,aspect) => { const ratio=w/Math.max(1,h);const visible=w*(ratio>aspect?aspect/ratio:1);return Math.max(0,Math.log2(Math.max(1,visible/Math.max(1,ew)))-0.5) }

const createRenderer = canvas => {
  const gl = canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'default'})
  if(!gl) return null
  const cp=linkProgram(gl,CAPTURE),bp=linkProgram(gl,BLUR),pp=linkProgram(gl,PLATE)
  if(!cp||!bp||!pp){[cp,bp,pp].forEach(p=>{if(p)gl.deleteProgram(p.program)});return null}
  const mkTex=(mip,wrap)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));return t}
  const mkTarget=()=>{const t=mkTex(false,gl.MIRRORED_REPEAT);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{texture:t,framebuffer:fb,width:1,height:1}}
  const alloc=(tgt,w,h)=>{if(tgt.width===w&&tgt.height===h)return;tgt.width=w;tgt.height=h;gl.bindTexture(gl.TEXTURE_2D,tgt.texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)}
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST)
  const textures={video:mkTex(true,gl.CLAMP_TO_EDGE),cam:mkTex(true,gl.CLAMP_TO_EDGE)}
  const capture=mkTarget(),blurX=mkTarget(),blurY=mkTarget(),rotation=new Float32Array(9)
  const pass=(tgt,prog)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,tgt?tgt.framebuffer:null);gl.viewport(0,0,tgt?tgt.width:canvas.width,tgt?tgt.height:canvas.height);gl.useProgram(prog.program);return prog.uniforms}
  const bind=(unit,tex)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex)}
  const upload=(key,el)=>{try{gl.bindTexture(gl.TEXTURE_2D,textures[key]);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,el);gl.generateMipmap(gl.TEXTURE_2D);return true}catch{return false}}
  const renderEnv=({width,height,scale,blur,roughness,video,cam})=>{
    const es=clampV(2.5/Math.max(blur,0.01),0.12,scale);const ew=Math.max(8,Math.ceil(width*OVERSCAN*es));const eh=Math.max(8,Math.ceil(height*OVERSCAN*es));alloc(capture,ew,eh);alloc(blurX,ew,eh);alloc(blurY,ew,eh)
    const aspect=width/Math.max(1,height);const total=1-(1-video.mix)*(1-cam.mix);const camW=total>0?cam.mix/total:0
    let u=pass(capture,cp);bind(0,textures.video);bind(1,textures.cam);gl.uniform1i(u.uVideo,0);gl.uniform1i(u.uCam,1);gl.uniform4fv(u.uVideoMap,video.ready?coverMap(video.width,video.height,aspect,false):[1,1,0,0]);gl.uniform4fv(u.uCamMap,cam.ready?coverMap(cam.width,cam.height,aspect,true):[1,1,0,0]);gl.uniform2f(u.uWeights,video.ready&&total>0?1-camW:0,cam.ready?camW:0);gl.uniform2f(u.uLod,video.ready?lodFor(video.width,video.height,ew,aspect):0,cam.ready?lodFor(cam.width,cam.height,ew,aspect):0);gl.drawArrays(gl.TRIANGLES,0,3)
    u=pass(blurX,bp);bind(0,capture.texture);gl.uniform1i(u.uTexture,0);gl.uniform2f(u.uStep,1/ew,0);gl.uniform1f(u.uSigma,blur*es);gl.drawArrays(gl.TRIANGLES,0,3)
    u=pass(blurY,bp);bind(0,blurX.texture);gl.uniform1i(u.uTexture,0);gl.uniform2f(u.uStep,0,1/eh);gl.uniform1f(u.uSigma,(blur*(1+1.5*roughness)+10*roughness)*es);gl.drawArrays(gl.TRIANGLES,0,3)
  }
  const renderPlate=({width,height,rotateX,rotateY,capture:amount,glare,pointerX,pointerY,settings:s})=>{
    const cx=Math.cos(rotateX),sx=Math.sin(rotateX),cy=Math.cos(rotateY),sy=Math.sin(rotateY)
    rotation.set([cy,sx*sy,-cx*sy,0,cx,sx,sy,-sx*cy,cx*cy])
    const u=pass(null,pp);bind(0,blurY.texture);gl.uniform1i(u.uEnv,0);gl.uniform2f(u.uEnvSize,blurY.width,blurY.height);gl.uniform2f(u.uSize,width,height);gl.uniform1f(u.uRadius,s.radius);gl.uniform1f(u.uScale,canvas.width/Math.max(1,width));gl.uniformMatrix3fv(u.uRotate,false,rotation);gl.uniform1f(u.uCapture,amount);gl.uniform1f(u.uBlur,s.blurStrength);gl.uniform1f(u.uRough,s.roughness);gl.uniform1f(u.uMetal,s.metalness);gl.uniform3fv(u.uTint,s.tint);gl.uniform1f(u.uGray,s.grayscale);gl.uniform1f(u.uWarp,s.warp);gl.uniform1f(u.uWarpScale,s.warpScale);gl.uniform1f(u.uShine,s.shine);gl.uniform1f(u.uBevel,s.bevel);gl.uniform1f(u.uGlare,glare);gl.uniform2f(u.uPointer,pointerX,pointerY);gl.uniform1f(u.uTheme,s.theme);gl.drawArrays(gl.TRIANGLES,0,3)
  }
  const dispose=()=>{if(gl.isContextLost())return;[capture,blurX,blurY].forEach(t=>{gl.deleteFramebuffer(t.framebuffer);gl.deleteTexture(t.texture)});gl.deleteTexture(textures.video);gl.deleteTexture(textures.cam);gl.deleteBuffer(buf);gl.deleteVertexArray(vao);[cp,bp,pp].forEach(p=>gl.deleteProgram(p.program))}
  return{upload,renderEnv,renderPlate,dispose}
}

const ReflectiveCard = ({
  name, role, children,
  theme = 'dark', videoSrc, webcam = false, onWebcamError,
  tint = '#ffffff', metalness = 1, roughness = 0.3, blurStrength = 6,
  grayscale = 1, warp = 0.6, warpScale = 1, shine = 1, bevel = 3, glare = 0.5,
  enableTilt = true, tiltStrength = 12, intro = true,
  width = 320, height = 500, radius = 24, className = '', style
}) => {
  const rootRef = useRef(null), bodyRef = useRef(null), canvasRef = useRef(null)
  const videoRef = useRef(null), camRef = useRef(null), wakeRef = useRef(null)
  const errorRef = useRef(onWebcamError)
  const [generation, setGeneration] = useState(0)
  const palette = theme === 'light' ? 'light' : theme === 'pink' ? 'pink' : 'dark'
  const themeNum = palette === 'light' || palette === 'pink' ? 1 : 0

  const settings = {
    tint: parseColor(tint).map(c => Math.pow(c,2.2)),
    metalness: clampV(metalness,0,1), roughness: clampV(roughness,0,1),
    blurStrength: clampV(blurStrength,0,40), grayscale: clampV(grayscale,0,1),
    warp: clampV(warp,0,2), warpScale: clampV(warpScale,0.2,4),
    shine: clampV(shine,0,3), bevel: clampV(bevel,0,16), glare: clampV(glare,0,1),
    enableTilt, tiltStrength: clampV(tiltStrength,0,30),
    radius: Math.max(0,radius), theme: themeNum, intro
  }
  const settingsRef = useRef(settings)
  settingsRef.current = settings
  errorRef.current = onWebcamError

  useEffect(() => { wakeRef.current?.() })

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !settingsRef.current.intro) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.style.setProperty('--rc-presence','0')
    root.style.setProperty('--rc-lift','14px')
  }, [])

  useEffect(() => {
    const root=rootRef.current,body=bodyRef.current,canvas=canvasRef.current
    const videoElement=videoRef.current,camElement=camRef.current
    if(!root||!body||!canvas||!videoElement||!camElement) return
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer=createRenderer(canvas)
    const x={p:0,v:0,target:0},y={p:0,v:0,target:0},light={p:0,target:0},pointer={x:0,y:0}
    const size={width:body.offsetWidth,height:body.offsetHeight,scale:1}
    const mkSrc=el=>({element:el,src:'',time:-1,ready:false,failed:false,width:0,height:0,mix:0})
    const sources={video:mkSrc(videoElement),cam:mkSrc(camElement)}
    let presence=1,presenceStart=0,slowUntil=0,touchId=null,raf=0,last=0,visible=true,pageVisible=document.visibilityState!=='hidden',lost=false,envKey='',envFresh=false

    const write=()=>{const{enableTilt:on,tiltStrength:str}=settingsRef.current;const angle=on&&!reduced?str:0;const s=root.style;s.setProperty('--rc-rotate-x',`${(y.p*angle).toFixed(3)}deg`);s.setProperty('--rc-rotate-y',`${(-x.p*angle).toFixed(3)}deg`);const e=1-Math.pow(1-presence,3);s.setProperty('--rc-presence',e.toFixed(4));s.setProperty('--rc-lift',`${((1-e)*14).toFixed(2)}px`)}
    const refresh=(key,src)=>{const el=src.element;const s=el.srcObject?'stream':el.currentSrc;if(s!==src.src){src.src=s;src.failed=false;src.time=-1}if(!s)return src.ready=false,false;if(el.error)return src.failed=true,false;if(el.readyState<2||!el.videoWidth)return false;const t=el.currentTime;if(src.ready&&t===src.time)return false;if(!renderer||!renderer.upload(key,el))return src.failed=true,false;src.time=t;src.width=el.videoWidth;src.height=el.videoHeight;src.ready=true;return true}
    const fade=(src,dt)=>{const target=src.ready&&!src.failed&&src.src?1:0;const before=src.mix;src.mix+=(target-src.mix)*(1-Math.exp(-dt/FADE_SECONDS));if(Math.abs(target-src.mix)<0.002)src.mix=target;return src.mix!==before}
    let resizePending=false
    const applyResize=()=>{size.width=body.offsetWidth;size.height=body.offsetHeight;size.scale=Math.min(window.devicePixelRatio||1,2);const w=Math.max(1,Math.round(size.width*size.scale));const h=Math.max(1,Math.round(size.height*size.scale));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}envFresh=true}
    const resize=()=>{resizePending=true;wake()}

    const frame=now=>{
      raf=0;if(resizePending){resizePending=false;applyResize()}if(lost)return
      const dt=Math.min(0.05,(now-last)/1000||0);last=now;const slow=now<slowUntil
      const stiff=slow?24:120,damp=slow?9:16,steps=Math.max(1,Math.ceil(dt/(1/120))),h=dt/steps
      for(let i=0;i<steps;i++){for(const ax of[x,y]){ax.v+=(stiff*(ax.target-ax.p)-damp*ax.v)*h;ax.p+=ax.v*h}}
      const tau=light.target>light.p?0.18:slow?0.9:0.45;light.p+=(light.target-light.p)*(1-Math.exp(-dt/tau))
      if(presence<1)presence=clampV((now-presenceStart)/650,0,1)
      const moving=Math.abs(x.target-x.p)>0.0005||Math.abs(y.target-y.p)>0.0005||Math.abs(x.v)>0.0005||Math.abs(y.v)>0.0005||Math.abs(light.target-light.p)>0.002||presence<1
      if(!moving){x.p=x.target;y.p=y.target;x.v=0;y.v=0;light.p=light.target}
      write()
      let playing=false
      if(renderer){
        if(sources.cam.mix<1&&refresh('video',sources.video))envFresh=true
        if(refresh('cam',sources.cam))envFresh=true
        for(const src of[sources.video,sources.cam]){if(src.src&&!src.failed&&!src.element.paused)playing=true;if(fade(src,dt))envFresh=true;if(src.mix>0&&src.mix<1)playing=true}
        const s=settingsRef.current;const key=`${s.blurStrength}|${s.roughness}|${size.width}|${size.height}|${size.scale}`
        if(key!==envKey){envKey=key;envFresh=true}
        if(envFresh&&(sources.video.mix>0||sources.cam.mix>0)){renderer.renderEnv({width:size.width,height:size.height,scale:size.scale,blur:s.blurStrength,roughness:s.roughness,video:sources.video,cam:sources.cam})}
        envFresh=false
        const angle=(s.enableTilt&&!reduced?s.tiltStrength:0)*(Math.PI/180)
        renderer.renderPlate({width:size.width,height:size.height,rotateX:y.p*angle,rotateY:-x.p*angle,capture:1-(1-sources.video.mix)*(1-sources.cam.mix),glare:s.glare*light.p,pointerX:pointer.x,pointerY:pointer.y,settings:s})
      }
      if((moving||playing)&&visible&&pageVisible)raf=requestAnimationFrame(frame)
    }
    const wake=()=>{if(raf||lost||!visible||!pageVisible)return;last=performance.now();raf=requestAnimationFrame(frame)}
    wakeRef.current=wake

    const aim=(nx,ny,on=true)=>{x.target=clampV(nx,-1,1);y.target=clampV(ny,-1,1);light.target=on?1:0;slowUntil=0;wake()}
    const aimAt=e=>{const rect=root.getBoundingClientRect();if(!rect.width||!rect.height)return;const nx=((e.clientX-rect.left)/rect.width)*2-1;const ny=((e.clientY-rect.top)/rect.height)*2-1;pointer.x=nx*size.width*0.5;pointer.y=ny*size.height*0.5;aim(nx,ny)}
    const release=()=>aim(0,0,false)
    const onEnter=e=>{if(e.pointerType==='mouse')aimAt(e)}
    const onMove=e=>{if(e.pointerType==='mouse'||e.pointerId===touchId)aimAt(e)}
    const onLeave=e=>{if(e.pointerType==='mouse')release()}
    const onDown=e=>{if(e.pointerType==='mouse')return;touchId=e.pointerId;aimAt(e)}
    const onUp=e=>{if(e.pointerId!==touchId)return;touchId=null;release()}
    root.addEventListener('pointerenter',onEnter);root.addEventListener('pointermove',onMove);root.addEventListener('pointerleave',onLeave);root.addEventListener('pointerdown',onDown);root.addEventListener('pointerup',onUp);root.addEventListener('pointercancel',onUp)
    const onLost=e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0}
    const onRestored=()=>setGeneration(v=>v+1)
    canvas.addEventListener('webglcontextlost',onLost);canvas.addEventListener('webglcontextrestored',onRestored)
    const ro=new ResizeObserver(()=>{resize();wake()});ro.observe(body);resize()
    const io=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(!reduced){for(const el of[videoElement,camElement]){if(visible&&(el.currentSrc||el.srcObject))el.play().catch(()=>{});else if(!visible&&el.currentSrc&&!el.srcObject)el.pause()}}wake()});io.observe(root)
    const onVis=()=>{pageVisible=document.visibilityState!=='hidden';wake()};document.addEventListener('visibilitychange',onVis)
    const mediaEvents=['loadeddata','playing','seeked','emptied','error']
    const onMedia=()=>wake()
    for(const el of[videoElement,camElement])for(const type of mediaEvents)el.addEventListener(type,onMedia)
    if(settingsRef.current.intro&&!reduced&&generation===0){x.p=0.62;y.p=-0.55;light.p=1;pointer.x=0.62*size.width*0.5;pointer.y=-0.55*size.height*0.5;presence=0;presenceStart=performance.now();slowUntil=performance.now()+INTRO_MS}
    write();wake()
    return()=>{cancelAnimationFrame(raf);wakeRef.current=null;ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',onVis);for(const ev of['pointerenter','pointermove','pointerleave','pointerdown','pointerup','pointercancel'])root.removeEventListener(ev,{pointerenter:onEnter,pointermove:onMove,pointerleave:onLeave,pointerdown:onDown,pointerup:onUp,pointercancel:onUp}[ev]);canvas.removeEventListener('webglcontextlost',onLost);canvas.removeEventListener('webglcontextrestored',onRestored);for(const el of[videoElement,camElement])for(const type of mediaEvents)el.removeEventListener(type,onMedia);renderer?.dispose()}
  }, [generation])

  useEffect(()=>{const v=videoRef.current;if(!v)return;if(!videoSrc){v.removeAttribute('src');v.load();wakeRef.current?.();return}v.src=videoSrc;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});wakeRef.current?.();return()=>v.pause()},[videoSrc])

  useEffect(()=>{const cam=camRef.current;if(!webcam||!cam)return;const media=navigator.mediaDevices;if(!media?.getUserMedia){errorRef.current?.(new Error('Camera not available'));return}let stream=null,cancelled=false;media.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false}).then(r=>{if(cancelled){r.getTracks().forEach(t=>t.stop());return}stream=r;cam.srcObject=r;cam.play().catch(()=>{});wakeRef.current?.()}).catch(e=>{if(!cancelled)errorRef.current?.(e)});return()=>{cancelled=true;stream?.getTracks().forEach(t=>t.stop());cam.srcObject=null;wakeRef.current?.()}},[webcam])

  const corner=Math.max(0,radius)
  const cardStyle={...THEMES[palette],'--rc-width':`${width}px`,'--rc-height':`${height}px`,'--rc-radius':`${corner}px`,'--rc-pad':`${Math.round(clampV(corner*0.8,16,22))}px`,'--rc-tile-radius':`${Math.round(clampV(corner*0.5,8,14))}px`}

  return(
    <div ref={rootRef} className={`reflective-card${className?` ${className}`:''}`} style={{...cardStyle,...style}}>
      <div ref={bodyRef} className="reflective-card__body">
        <canvas ref={canvasRef} className="reflective-card__canvas" aria-hidden="true"/>
        <div className="reflective-card__content">{children}</div>
        <span className="reflective-card__rim"/>
      </div>
      <video ref={videoRef} className="reflective-card__media" muted loop playsInline crossOrigin="anonymous" aria-hidden="true"/>
      <video ref={camRef} className="reflective-card__media" muted playsInline aria-hidden="true"/>
    </div>
  )
}

export default memo(ReflectiveCard)
