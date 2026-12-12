import{c as e,g as t,l as n,m as r,p as i,t as a}from"./redline-DfZeZhol.js";import{A as o,B as s,Dt as c,Et as l,Ft as u,Vt as d,Wt as f,Xn as p,Yn as m,d as h,h as g,k as _,kr as v,l as y,qn as b,vr as x,wr as S}from"./three.core-He-MGhLp.js";import{n as C,t as w}from"./car-outline-ZVsiUU5R.js";import{i as T,m as E,p as D}from"./handling-Bk0lXt6N.js";var O=.5,k=[.75,.48,1,.28];function A(o,s=()=>!0,c=()=>{}){let l={x:0,y:0,w:1,h:1},u={accelerating:!1,steer:0},d,f=1,p=1,m=-1,h=0,g=0,_=0,v=0,y=``,b=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),x=!1,S=!1,C=1,w=0,A=0,j=0,M,N,P;function F(e,t,n,r){let i=document.createElement(`canvas`);i.width=Math.ceil(e.canvas.width*t/f),i.height=Math.ceil(e.canvas.height*n/p);let a=i.getContext(`2d`);return a.setTransform(i.width/t,0,0,i.height/n,0,0),r(a),i}function I(i,o=l){let{w:s,h:c}=o,u=s/354,d=c/151,f=Math.min(u,d),p=`#ffb450`,m=s/2,_=10*u;function v(e,t){let r=t?Math.floor(Math.abs(g)*15):15;for(let i=t?1:-r;i<=r;i++){let r=m+(t?Math.sign(g):1)*i*_,a=(i%5?2:3)*u;e.fillStyle=t?p:i===0?n.ivory:`#737783`,e.fillRect(r-a/2,11*d,a,(i===0?18:i%5?7:13)*d)}}function y(t,r){e(t,1,1,s-2,c-2,r?`#0b0f14a8`:n.rail,r?n.hot:n.edge,8*f),t.fillStyle=`#ffffff08`,t.beginPath();for(let e=5;e<350;e+=10){let n=e*u,r=Math.min(349,e+36)*u,i=(133-(r-n)/u*2.5)*d;t.moveTo(n,133*d),t.lineTo(r,i),t.lineTo(r+u,i),t.lineTo(n+u,133*d)}t.fill(),v(t,!1)}let x=(318-272*h)*u,S=m+g*(346*u-x)*.49;function C(i,o=S){let s=o-x/2,c=(40+2*h)*d,l=87*d,p=c+l/2;e(i,s,c+5*d,x,l,`#851b11`,``,10*f);let m=i.createLinearGradient(s,c,s,c+l);if(m.addColorStop(0,`#ff5635`),m.addColorStop(.5,`#dc2c15`),m.addColorStop(1,`#bc1a0a`),e(i,s,c,x,l,m,`#ff866f`,10*f),i.save(),i.clip(),i.fillStyle=`#6d0d0036`,r(i,s+x-74*u,c,110*u,l,35*u),i.fillStyle=`#ffffff0d`,r(i,s,c,30*u,l,31*u),i.fillStyle=`#ffc39875`,i.fillRect(s,c+d,x,2*d),h<.82){i.save(),i.globalAlpha*=1-h*1.22,i.fillStyle=n.white,i.font=t(50*f,!0),i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(`DRIVE`,o,p,x*.49);for(let e of[-1,1])a(i,o+e*x*.34,p,24*f,e);i.globalAlpha*=.55;for(let e of[-1,1])a(i,o+e*(x*.34+13*u),p,24*f,e);i.restore()}if(h>.2){i.globalAlpha*=h;for(let e=-2;e<=2;e++)i.fillStyle=e?`#ffffff78`:n.white,i.fillRect(o-10*u,p+(e*7-1.5)*d,20*u,3*d)}i.restore()}i.save(),i.translate(o.x,o.y);let w=h>0;if(o===l&&i.canvas){let e=w?N??=F(i,s,c,e=>y(e,!0)):M??=F(i,s,c,e=>{y(e,!1),C(e)});i.drawImage(e,0,0,s,c)}else y(i,w),w||C(i);if(w){v(i,!0);let e=m+g*15*_;i.save(),i.globalAlpha*=h,i.fillStyle=p,i.fillRect(m,25*d,e-m,3*d),i.beginPath(),i.moveTo(e-5*u,22*d),i.lineTo(e+5*u,22*d),i.lineTo(e+5*u,28*d),i.lineTo(e,33*d),i.lineTo(e-5*u,28*d),i.closePath(),i.fill(),i.strokeStyle=n.ground,i.lineWidth=1.4*f,i.stroke();let t=j-g;if(!b?.matches&&Math.abs(t)>.015){let e=Math.sign(t),n=Math.min(105,Math.abs(t)*230)*u,r=S+e*(x/2-u),a=i.createLinearGradient(r,0,r+e*n,0);a.addColorStop(0,`#ff4a31be`),a.addColorStop(1,`#ff4a3100`),i.fillStyle=a;for(let t=0;t<k.length;t++)i.fillRect(r,(53+16*t)*d,e*n*k[t],3*d)}if(i.restore(),h===1&&o===l&&i.canvas){let e=x+4;P??=F(i,e,c,t=>C(t,e/2)),i.drawImage(P,S-e/2,0,e,c)}else C(i);Math.abs(g)>.97&&h>.2&&(i.save(),i.globalAlpha*=h,i.fillStyle=`#ffecb6`,i.fillRect(S+(g>0?x/2-6*u:-x/2),(52+2*h)*d,6*u,63*d),i.restore())}i.restore()}function L(e,t=o.getBoundingClientRect()){let n=e.clientX-t.left,r=e.clientY-t.top;d={pointerId:e.pointerId,x:2*n/f-1,y:1-2*r/p,radiusX:Math.max(44,e.width)/f,radiusY:Math.max(44,e.height)/p},e.pointerId===m&&(_=D(n,f,p),R())}function R(){let e=E.turnInputMax*(performance.now()-v)/(O*1e3);u.steer=T(_,-e,e)}function z(){v=performance.now(),S=!0,u.accelerating=!0,c(!0)}function B(){y=``,u.accelerating&&(u.accelerating=!1,c(!1)),u.steer=0}function V(e=!1){e||(S=!1),m=-1,d=void 0,B()}o.addEventListener(`pointerdown`,e=>{if(e.button>0||!s())return;let t=o.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;if(!u.accelerating&&n>=l.x&&n<=l.x+l.w&&r>=l.y&&r<=l.y+l.h)m=e.pointerId,z();else if(d)return;L(e,t),o.setPointerCapture(e.pointerId)}),o.addEventListener(`pointermove`,e=>{e.pointerId===d?.pointerId&&L(e)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])o.addEventListener(e,t=>{let n=t.pointerId;n===m?V(e===`pointerup`):n===d?.pointerId&&(d=void 0)});return{input:u,release:V,draw:I,bounds:l,visible:!0,get finger(){return d},bindDriveKeys(){o.addEventListener(`keydown`,e=>{!s()||e.defaultPrevented||e.repeat||u.accelerating||(e.code===`Space`||e.code===`Enter`)&&(e.preventDefault(),y=e.code,_=0,z())}),o.addEventListener(`keyup`,e=>{y&&e.code===y&&B()}),o.addEventListener(`blur`,()=>{y&&V()})},resize(e,t,n=0){f=e,p=t,M=N=P=void 0,l.w=e*.96,l.h=t*.22,l.x=(e-l.w)/2,l.y=Math.min(t*.83,t*.89-n)-l.h/2},update(e){let t=h,n=g,r=j;m!==-1&&R();let a=u.accelerating||S&&!b?.matches;S=!1,a!==x&&(x=a,w=h,A=g,C=0),C+=e;let o=x?.07:.133;h=b?.matches?Number(x):w+(Number(x)-w)*i(C/o);let s=T(C/.146,0,1);return j=g+(j-g)*Math.exp(-e/.029),g=x?_:b?.matches?0:A*(1-s)**3*(1-1.72*s),(b?.matches||Math.abs(j-g)<.003||!h)&&(j=g),h!==t||g!==n||j!==r}}}function j(e,t=()=>!0,n=()=>{}){let r=A(e,t,()=>n()),i=new m,a=new d;a.position.z=1;let o=document.createElement(`canvas`),s=o.getContext(`2d`,{willReadFrequently:!0}),p=new h(o);p.minFilter=p.magFilter=u,p.generateMipmaps=!1,p.colorSpace=b;let g=new l(new f,new c({map:p,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));i.add(g);function _(){let e={x:0,y:0,w:o.width,h:o.height};s.clearRect(0,0,e.w,e.h),r.draw(s,e),p.needsUpdate=!0}return{scene:i,camera:a,input:r.input,release:r.release,get finger(){return r.finger},resize(e,t,n,i=0){r.resize(e,t,i);let s=r.bounds;a.left=-e/2,a.right=e/2,a.top=t/2,a.bottom=-t/2,a.updateProjectionMatrix(),g.position.y=t/2-s.y-s.h/2,g.scale.set(s.w,s.h,1),p.dispose(),o.width=Math.round(n.x*.96),o.height=Math.round(n.y*.22),_()},update(e){r.update(e)&&_()}}}var M=new d(-1,1,1,-1,0,1),N=new class extends y{constructor(){super(),this.setAttribute(`position`,new s([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new s([0,2,0,0,2,0],2))}},P=class{constructor(e){this._mesh=new l(N,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,M)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},F={enabled:!1,brightnessSteps:64,ditherStrength:.12,scanlineStrength:.025,phosphorStrength:.008};function I(e){let t=new v(1,1,{minFilter:u,magFilter:u,stencilBuffer:!0});t.depthTexture=new o(1,1,x),t.depthTexture.format=_;let n=new v(1,1,{minFilter:u,magFilter:u,depthTexture:new o(1,1)}),r=new v(1,1,{minFilter:u,magFilter:u,depthBuffer:!1}),i=new WeakMap,a=new g,s=new p({name:`CRT`,depthTest:!1,depthWrite:!1,uniforms:{screen:{value:t.texture},controlsTexture:{value:r.texture},hasControls:{value:!1},crtEnabled:{value:F.enabled},carMask:{value:n.texture},carDepth:{value:n.depthTexture},sceneDepth:{value:t.depthTexture},outlineWidth:C,outlinePulseWidth:w,outlineResolution:{value:new S},resolution:{value:new S(1,1)},coverage:{value:new S(1,1)},brightnessSteps:{value:F.brightnessSteps},ditherStrength:{value:F.ditherStrength},scanlineStrength:{value:F.scanlineStrength},phosphorStrength:{value:F.phosphorStrength}},vertexShader:`
      uniform vec2 coverage;
      varying vec2 vUv;
      void main() {
        vUv = uv * coverage;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D screen;
      uniform sampler2D controlsTexture;
      uniform bool hasControls;
      uniform bool crtEnabled;
      uniform sampler2D carMask, carDepth, sceneDepth;
      uniform float outlineWidth, outlinePulseWidth;
      uniform vec2 outlineResolution;
      uniform vec2 resolution;
      uniform float brightnessSteps, ditherStrength, scanlineStrength, phosphorStrength;
      varying vec2 vUv;
      const float bayer[16] = float[16](
        0.5, 8.5, 2.5, 10.5,
        12.5, 4.5, 14.5, 6.5,
        3.5, 11.5, 1.5, 9.5,
        15.5, 7.5, 13.5, 5.5
      );
      float visibleCar(vec2 uv) {
        return step(.25, texture2D(carMask, uv).a)
          * step(texture2D(carDepth, uv).r, texture2D(sceneDepth, uv).r + .00001);
      }
      void main() {
        vec3 color = texture2D(screen, vUv).rgb;
        if (outlineWidth > 0.) {
          vec2 offset = outlineWidth / outlineResolution;
          float border = 0.;
          vec3 edgeColor = vec3(0.);
          for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
              vec2 direction = vec2(float(x), float(y));
              vec2 uv = vUv + direction / max(length(direction), 1.) * offset;
              float hit = visibleCar(uv);
              if (hit > border) { border = hit; edgeColor = texture2D(carMask, uv).rgb; }
              if (outlinePulseWidth > 0.) {
                vec2 pulseUv = vUv + direction / max(length(direction), 1.) * (outlineWidth + outlinePulseWidth) / outlineResolution;
                float pulseHit = visibleCar(pulseUv) * step(.75, texture2D(carMask, pulseUv).a);
                if (pulseHit > border) { border = pulseHit; edgeColor = texture2D(carMask, pulseUv).rgb; }
              }
            }
          }
          color = mix(color, edgeColor, border * (1. - step(.25, texture2D(carMask, vUv).a)));
        }
        if (hasControls) {
          vec4 controls = texture2D(controlsTexture, vUv);
          // Rendering onto transparent black stores premultiplied colour.
          color = color * (1. - controls.a) + controls.rgb;
        }
        if (!crtEnabled) {
          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          return;
        }
        vec2 pixel = floor(vUv * resolution);
        int index = int(mod(pixel.x, 4.0)) + int(mod(pixel.y, 4.0)) * 4;
        float dither = bayer[index] / 16.0;
        float scale = brightnessSteps - 1.0;
        // HSV value is the largest RGB channel; scaling RGB preserves hue and saturation.
        float brightness = max(color.r, max(color.g, color.b));
        float value = clamp(brightness + (dither - 0.5) * ditherStrength / scale, 0.0, 1.0);
        value = floor(value * scale + 0.5) / scale;
        float scanline = mod(floor(gl_FragCoord.y), 2.0) < 1.0
          ? 1.0 + scanlineStrength : 1.0 - scanlineStrength;
        value = clamp(value * scanline, 0.0, 1.0);
        gl_FragColor = vec4(color * (value / max(brightness, 0.00001)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>

        // Subtle RGB phosphor columns, balanced to keep the average brightness.
        vec3 phosphor = vec3(1.0 - phosphorStrength);
        phosphor[int(mod(floor(gl_FragCoord.x), 3.0))] = 1.0 + 2.0 * phosphorStrength;
        gl_FragColor.rgb *= phosphor;
      }
    `}),d=new P(s),f=s.uniforms.resolution.value,m=s.uniforms.coverage.value,h,y=!1,b=!1;function T(){return y&&!F.enabled&&C.value===0}function E(t){if(b=t,!h)return;let{width:n,height:r,pixelRatio:i}=h;b?e.setDrawingBufferSize(f.x,f.y,1):e.setDrawingBufferSize(n,r,i);let a=e.domElement.style,o=b?r/m.y:r;a.width=`${b?n/m.x:n}px`,a.height=`${o}px`,a.marginTop=`${r-o}px`}return{get resolution(){return f},compile(n,r,{preloadOutlines:i=!1}={}){let a=e.getRenderTarget(),o=T()?null:t;i&&o===null&&(e.setRenderTarget(t),e.compile(n,r)),e.setRenderTarget(o);let s=e.compileAsync(n,r);return e.setRenderTarget(a),s.then(()=>{for(let t of e.info.programs)t.getUniforms()})},resize(i){h=i,y=!!h&&!!e.getContextAttributes()?.stencil;let a=s.uniforms.outlineResolution.value;h?(a.set(h.width,h.height),m.copy(a).multiplyScalar(h.pixelRatio).floor()):(e.getSize(a),e.getDrawingBufferSize(m));let o=Math.max(1,Math.ceil(m.y/960));f.copy(m).divideScalar(o).ceil(),m.divide(f).divideScalar(o);let{x:c,y:l}=f;t.setSize(c,l),n.setSize(c,l),r.setSize(c,l),a.multiplyScalar(844/a.y),E(T())},render(o,u,f,m=u){let h=!f&&T();if(h!==b&&E(h),b){e.setRenderTarget(null),e.render(o,u);return}if(s.uniforms.crtEnabled.value=F.enabled,s.uniforms.brightnessSteps.value=F.brightnessSteps,s.uniforms.ditherStrength.value=F.ditherStrength,s.uniforms.scanlineStrength.value=F.scanlineStrength,s.uniforms.phosphorStrength.value=F.phosphorStrength,s.uniforms.hasControls.value=!!f&&(F.enabled||C.value>0),C.value>0){let t=o.background,r=u.layers.mask,s=e.getClearAlpha();e.getClearColor(a);let d=new Map;o.traverseVisible(e=>{if(!(e instanceof l)||!e.layers.isEnabled(1))return;let t=e.material;if(d.set(e,t),!i.has(e)){let n=e.userData.outlineColor??new g(0);i.set(e,t instanceof p?new p({vertexShader:t.vertexShader,uniforms:{...t.uniforms,maskColor:{value:n},maskSelected:e.userData.outlineSelected??{value:0}},side:t.side,fragmentShader:`uniform vec3 maskColor; uniform float maskSelected; void main() { gl_FragColor = vec4(maskColor, .5 + .5 * maskSelected); }`}):new c({color:n,opacity:.5,side:t.side}))}e.material=i.get(e)}),o.background=null,u.layers.set(1),e.setClearColor(0,0),e.setRenderTarget(n),e.render(o,u);for(let[e,t]of d)e.material=t;o.background=t,u.layers.mask=r,e.setClearColor(a,s)}if(e.setRenderTarget(t),e.render(o,u),f&&(F.enabled||C.value>0)){let t=e.getClearAlpha();e.getClearColor(a),e.setClearColor(0,0),e.setRenderTarget(r),e.render(f,m),e.setClearColor(a,t)}else if(f){let t=e.autoClear;e.autoClear=!1,e.render(f,m),e.autoClear=t}e.setRenderTarget(null),d.render(e)}}}export{j as i,F as n,A as r,I as t};