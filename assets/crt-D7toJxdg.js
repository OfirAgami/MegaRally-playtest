import{_ as e,d as t,f as n,g as r,i,n as a,p as o,t as s,u as c,v as l,y as u}from"./redline-D6cgLEoa.js";import{A as d,B as f,Dt as p,Et as m,Ft as h,Vt as g,Wt as _,Xn as v,Yn as y,d as b,h as x,k as S,kr as C,l as w,qn as T,vr as E,wr as D}from"./three.core-He-MGhLp.js";import{n as O,t as k}from"./car-outline-ZVsiUU5R.js";import{i as A,m as j,p as M}from"./handling-Bk0lXt6N.js";var N=.5,P=[.75,.48,1,.28],F={...o,depth:1};function I(d,f=()=>!0,p=()=>{}){let m={x:0,y:0,w:1,h:1},h={accelerating:!1,steer:0},g,_=1,v=1,y=-1,b=0,x=0,S=0,C=0,w=``,T=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),E=!1,D=!1,O=1,k=0,I=0,L=0,R=a(),z=0,B=o,V,H,U;function W(e,t,n,r){let i=document.createElement(`canvas`);i.width=Math.ceil(e.canvas.width*t/_),i.height=Math.ceil(e.canvas.height*n/v);let a=i.getContext(`2d`);return a.setTransform(i.width/t,0,0,i.height/n,0,0),r(a),i}function G(r,a=m){let{w:o}=a,d=o/354,f=a.h/151,p=Math.min(d,f),h=1+7*p,g=5*p,_=87*f,v=_+g+2*h,y=o/2,S=o-2*h,C=(S-46*d)/2,w=S-2*C*b,E=y+x*C*b,D=h+_/2,O=12*p,k=B.sweep>0&&B.sweep<1;function A(e,t){if(c(e,1,1,o-2,v-2,t?`#0b0f14a8`:n.rail,t?n.muted:n.edge,O),!t)return;let r=_*.43,i=v/2-r,a=e.createLinearGradient(0,i,0,i+2*r);a.addColorStop(0,`#ffffff00`),a.addColorStop(.5,n.white),a.addColorStop(1,`#ffffff00`),e.save(),e.fillStyle=a;let s=e.globalAlpha;for(let t=-6;t<=6;t++){let n=(t===0?1.6:1)*p;e.globalAlpha=s*(t===0?.46:.25),e.fillRect(y+t*C/6-n/2,i,n,2*r)}e.restore()}function j(r,i=E){let a=i-w/2,o=h;if(c(r,a,o+g,w,_,n.shadow,``,10*p),c(r,a,o,w,_,t(r,o,_),n.white,10*p),r.save(),r.clip(),r.fillStyle=`#24304721`,e(r,a+w-74*d,o,110*d,_,35*d),r.fillStyle=`#2430470c`,e(r,a,o,30*d,_,31*d),r.fillStyle=n.white,r.fillRect(a,o+f,w,2*f),k&&l(r,a,o,w,_,B,!1,!0),b<.5){r.save(),r.globalAlpha*=1-b*2,r.fillStyle=n.dark,r.font=u(50*p,!0),r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(`DRIVE`,i,D,w*.49);for(let e of[-1,1])s(r,i+e*w*.34,D,24*p,e);r.globalAlpha*=.55;for(let e of[-1,1])s(r,i+e*(w*.34+13*d),D,24*p,e);r.restore()}if(b>.5){r.globalAlpha*=b*2-1;for(let e=-2;e<=2;e++)r.fillStyle=e?`#0d0f1482`:n.dark,r.fillRect(i-10*d,D+(e*7-1.5)*f,20*d,3*f)}r.restore()}r.save(),r.translate(a.x,a.y+(a.h-v)/2+4*p*B.depth);let M=b>0;if(a===m&&r.canvas&&(M||!k)){let e=M?H??=W(r,o,v,e=>A(e,!0)):V??=W(r,o,v,e=>{A(e,!1),j(e)});r.drawImage(e,0,0,o,v)}else A(r,M),M||j(r);if(M){B.contact&&!k&&(r.save(),i(r,1,1,o-2,v-2,O),r.clip(),r.globalAlpha*=B.contact,l(r,1,1,o-2,v-2,B),r.restore());let e=L-x;if(!T?.matches&&Math.abs(e)>.015){r.save(),r.globalAlpha*=b;let t=Math.sign(e),n=Math.min(105,Math.abs(e)*230)*d,i=E+t*(w/2-d),a=r.createLinearGradient(i,0,i+t*n,0);a.addColorStop(0,`#ffffffbe`),a.addColorStop(1,`#ffffff00`),r.fillStyle=a;for(let e=0;e<P.length;e++)r.fillRect(i,D+(16*e-25.5)*f,t*n*P[e],3*f);r.restore()}if(b===1&&!k&&a===m&&r.canvas){let e=w+4;U??=W(r,e,v,t=>j(t,e/2)),r.drawImage(U,E-e/2,0,e,v)}else j(r);Math.abs(x)>.97&&b>.2&&(r.save(),r.globalAlpha*=b,r.fillStyle=n.dark,r.fillRect(E+(x>0?w/2-6*d:-w/2+2*d),h+18*f,4*d,51*f),r.restore())}r.restore()}function K(e,t=d.getBoundingClientRect()){let n=e.clientX-t.left,r=e.clientY-t.top;g={pointerId:e.pointerId,x:2*n/_-1,y:1-2*r/v,radiusX:Math.max(44,e.width)/_,radiusY:Math.max(44,e.height)/v},e.pointerId===y&&(S=M(n,_,v),q())}function q(){let e=j.turnInputMax*(performance.now()-C)/(N*1e3);h.steer=A(S,-e,e)}function J(e=.5){C=performance.now(),R.press(z,e),D=!0,h.accelerating=!0,p(!0)}function Y(e=!0){w=``,R.release(z,e),h.accelerating&&(h.accelerating=!1,p(!1)),h.steer=0}function X(e=!1){e||(D=!1),y=-1,g=void 0,Y(e)}d.addEventListener(`pointerdown`,e=>{if(e.button>0||!f())return;let t=d.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;if(!h.accelerating&&n>=m.x&&n<=m.x+m.w&&r>=m.y&&r<=m.y+m.h)y=e.pointerId,J((n-m.x)/m.w);else if(g)return;K(e,t),d.setPointerCapture(e.pointerId)}),d.addEventListener(`pointermove`,e=>{e.pointerId===g?.pointerId&&K(e)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])d.addEventListener(e,t=>{let n=t.pointerId;n===y?X(e===`pointerup`):n===g?.pointerId&&(g=void 0)});return{input:h,release:X,draw:G,bounds:m,visible:!0,get finger(){return g},bindDriveKeys(){d.addEventListener(`keydown`,e=>{!f()||e.defaultPrevented||e.repeat||h.accelerating||(e.code===`Space`||e.code===`Enter`)&&(e.preventDefault(),w=e.code,S=0,J())}),d.addEventListener(`keyup`,e=>{w&&e.code===w&&Y()}),d.addEventListener(`blur`,()=>{w&&X()})},resize(e,t,n=0){_=e,v=t,V=H=U=void 0,m.w=e*.96,m.h=t*.22,m.x=(e-m.w)/2,m.y=Math.min(t*.83,t*.89-n)-m.h/2},update(e){let t=b,n=x,i=L,a=B;y!==-1&&q();let s=h.accelerating||D&&!T?.matches;D=!1,s!==E&&(E=s,k=b,I=x,O=0),O+=e;let c=E?.07:.133;b=T?.matches?Number(E):k+(Number(E)-k)*r(O/c),z+=e*1e3,B=!T?.matches&&R.moving(z)?R.sample(z,!1):R.held?F:o;let l=A(O/.146,0,1);return L=x+(L-x)*Math.exp(-e/.029),x=E?S:T?.matches?0:I*(1-l)**3*(1-1.72*l),(T?.matches||Math.abs(L-x)<.003||!b)&&(L=x),b!==t||x!==n||L!==i||B.depth!==a.depth||B.contact!==a.contact||B.sweep!==a.sweep}}}function L(e,t=()=>!0,n=()=>{}){let r=I(e,t,()=>n()),i=new y,a=new g;a.position.z=1;let o=document.createElement(`canvas`),s=o.getContext(`2d`,{willReadFrequently:!0}),c=new b(o);c.minFilter=c.magFilter=h,c.generateMipmaps=!1,c.colorSpace=T;let l=new m(new _,new p({map:c,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));i.add(l);function u(){let e={x:0,y:0,w:o.width,h:o.height};s.clearRect(0,0,e.w,e.h),r.draw(s,e),c.needsUpdate=!0}return{scene:i,camera:a,input:r.input,release:r.release,get finger(){return r.finger},resize(e,t,n,i=0){r.resize(e,t,i);let s=r.bounds;a.left=-e/2,a.right=e/2,a.top=t/2,a.bottom=-t/2,a.updateProjectionMatrix(),l.position.y=t/2-s.y-s.h/2,l.scale.set(s.w,s.h,1),c.dispose(),o.width=Math.round(n.x*.96),o.height=Math.round(n.y*.22),u()},update(e){r.update(e)&&u()}}}var R=new g(-1,1,1,-1,0,1),z=new class extends w{constructor(){super(),this.setAttribute(`position`,new f([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new f([0,2,0,0,2,0],2))}},B=class{constructor(e){this._mesh=new m(z,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,R)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},V={enabled:!1,brightnessSteps:64,ditherStrength:.12,scanlineStrength:.025,phosphorStrength:.008};function H(e){let t=new C(1,1,{minFilter:h,magFilter:h,stencilBuffer:!0});t.depthTexture=new d(1,1,E),t.depthTexture.format=S;let n=new C(1,1,{minFilter:h,magFilter:h,depthTexture:new d(1,1)}),r=new C(1,1,{minFilter:h,magFilter:h,depthBuffer:!1}),i=new WeakMap,a=new x,o=new v({name:`CRT`,depthTest:!1,depthWrite:!1,uniforms:{screen:{value:t.texture},controlsTexture:{value:r.texture},hasControls:{value:!1},crtEnabled:{value:V.enabled},carMask:{value:n.texture},carDepth:{value:n.depthTexture},sceneDepth:{value:t.depthTexture},outlineWidth:O,outlinePulseWidth:k,outlineResolution:{value:new D},resolution:{value:new D(1,1)},coverage:{value:new D(1,1)},brightnessSteps:{value:V.brightnessSteps},ditherStrength:{value:V.ditherStrength},scanlineStrength:{value:V.scanlineStrength},phosphorStrength:{value:V.phosphorStrength}},vertexShader:`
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
    `}),s=new B(o),c=o.uniforms.resolution.value,l=o.uniforms.coverage.value,u,f=!1,g=!1;function _(){return f&&!V.enabled&&O.value===0}function y(t){if(g=t,!u)return;let{width:n,height:r,pixelRatio:i}=u;g?e.setDrawingBufferSize(c.x,c.y,1):e.setDrawingBufferSize(n,r,i);let a=e.domElement.style,o=g?r/l.y:r;a.width=`${g?n/l.x:n}px`,a.height=`${o}px`,a.marginTop=`${r-o}px`}return{get resolution(){return c},compile(n,r,{preloadOutlines:i=!1}={}){let a=e.getRenderTarget(),o=_()?null:t;i&&o===null&&(e.setRenderTarget(t),e.compile(n,r)),e.setRenderTarget(o);let s=e.compileAsync(n,r);return e.setRenderTarget(a),s.then(()=>{for(let t of e.info.programs)t.getUniforms()})},resize(i){u=i,f=!!u&&!!e.getContextAttributes()?.stencil;let a=o.uniforms.outlineResolution.value;u?(a.set(u.width,u.height),l.copy(a).multiplyScalar(u.pixelRatio).floor()):(e.getSize(a),e.getDrawingBufferSize(l));let s=Math.max(1,Math.ceil(l.y/960));c.copy(l).divideScalar(s).ceil(),l.divide(c).divideScalar(s);let{x:d,y:p}=c;t.setSize(d,p),n.setSize(d,p),r.setSize(d,p),a.multiplyScalar(844/a.y),y(_())},render(c,l,u,d=l){let f=!u&&_();if(f!==g&&y(f),g){e.setRenderTarget(null),e.render(c,l);return}if(o.uniforms.crtEnabled.value=V.enabled,o.uniforms.brightnessSteps.value=V.brightnessSteps,o.uniforms.ditherStrength.value=V.ditherStrength,o.uniforms.scanlineStrength.value=V.scanlineStrength,o.uniforms.phosphorStrength.value=V.phosphorStrength,o.uniforms.hasControls.value=!!u&&(V.enabled||O.value>0),O.value>0){let t=c.background,r=l.layers.mask,o=e.getClearAlpha();e.getClearColor(a);let s=new Map;c.traverseVisible(e=>{if(!(e instanceof m)||!e.layers.isEnabled(1))return;let t=e.material;if(s.set(e,t),!i.has(e)){let n=e.userData.outlineColor??new x(0);i.set(e,t instanceof v?new v({vertexShader:t.vertexShader,uniforms:{...t.uniforms,maskColor:{value:n},maskSelected:e.userData.outlineSelected??{value:0}},side:t.side,fragmentShader:`uniform vec3 maskColor; uniform float maskSelected; void main() { gl_FragColor = vec4(maskColor, .5 + .5 * maskSelected); }`}):new p({color:n,opacity:.5,side:t.side}))}e.material=i.get(e)}),c.background=null,l.layers.set(1),e.setClearColor(0,0),e.setRenderTarget(n),e.render(c,l);for(let[e,t]of s)e.material=t;c.background=t,l.layers.mask=r,e.setClearColor(a,o)}if(e.setRenderTarget(t),e.render(c,l),u&&(V.enabled||O.value>0)){let t=e.getClearAlpha();e.getClearColor(a),e.setClearColor(0,0),e.setRenderTarget(r),e.render(u,d),e.setClearColor(a,t)}else if(u){let t=e.autoClear;e.autoClear=!1,e.render(u,d),e.autoClear=t}e.setRenderTarget(null),s.render(e)}}}export{L as i,V as n,I as r,H as t};