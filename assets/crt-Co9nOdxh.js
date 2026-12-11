import{n as e,o as t,s as n,u as r}from"./night-stage-CMLmOqcp.js";import{A as i,B as a,Dt as o,Et as s,Ft as c,Vt as l,Wt as u,Xn as d,Yn as f,d as p,h as m,k as h,kr as g,l as _,qn as v,vr as y,wr as b}from"./three.core-He-MGhLp.js";import{n as x,t as S}from"./car-outline-ZVsiUU5R.js";import{i as C,m as w,p as T}from"./handling-Bk0lXt6N.js";var E=.5;function D(i,a=()=>!0,o=()=>{}){let s={x:0,y:0,w:1,h:1},c={accelerating:!1,steer:0},l,u=1,d=1,f=-1,p=0,m=0,h=0,g=0,_=``,v=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),y=!1,b=1,x=0,S=0,D=0,O=0;function k(r,i=s){let{w:a,h:o}=i,c=a/288;r.save(),r.translate(i.x,i.y);let l=Math.max(2,Math.round(o*.018)),u=a*(.88-.78*p),d=o*.66,f=(a-u)/2+m*(a-u-l*8)/2,h=o*(.2+.03*p),g=f+u/2,_=h+d/2,y=1.3*c;e(r,y,y,a-2*y,o-2*y,8*c),r.globalAlpha=1-.33*p,r.fillStyle=t.rail,r.fill(),r.globalAlpha=1,r.strokeStyle=t.dark,r.lineWidth=2.4*c,r.stroke(),e(r,2.4*c,2.4*c,a-4.8*c,o-4.8*c,7*c),r.strokeStyle=`#f5f0dfa0`,r.lineWidth=c,r.stroke();let b=o*.05,x=(a*.9-l*8)/2;r.fillStyle=`#f5f0df`,r.globalAlpha=.5*p;for(let e=-15;e<=15;e++)e&&r.fillRect(a/2+e*x/15-.75*c,b+o*.02,1.5*c,o*(e%5?.043:.07));r.globalAlpha=1,r.fillRect(a/2-1.5*c,b-o*.01,3*c,o*(.1+.03*p));let S=a*(.88-.78*D),w=a/2+O*(a-S-l*8)/2;for(let e of[-1,1]){let n=g+e*u/2,i=Math.min(a*.32,e*(w+e*S/2-n));if(i<1||v?.matches)continue;let o=n+e*i,s=r.createLinearGradient(o,0,n,0);s.addColorStop(0,`#f5f0df00`),s.addColorStop(1,`#f5f0df66`),r.fillStyle=s,r.beginPath(),r.moveTo(n,h+3),r.lineTo(o,_-d*.075),r.lineTo(o,_+d*.075),r.lineTo(n,h+d-3),r.fill();for(let a=0;a<3;a++)r.fillStyle=a===1?t.ivory:t.muted,r.fillRect(n,h+d*(.23+a*.25),e*i*[.62,.96,.78][a],c*(a===1?2.4:1.3))}e(r,f-c,h-c,u+2*c,d+2*c,6*c),r.fillStyle=t.dark,r.fill(),e(r,f,h,u,d,5*c),r.fillStyle=t.ivory,r.fill();let T=C((p-.13)/.47,0,1),E=T*T*(3-2*T);if(E>0){r.globalAlpha=E,r.fillStyle=t.ivory,r.fillRect(Math.min(a/2,g),b+o*.085,Math.abs(g-a/2),3*c);let e=7*c,n=b+o*.125;r.beginPath(),r.moveTo(g-e,b-o*.005),r.lineTo(g+e,b-o*.005),r.lineTo(g+e,n-e),r.lineTo(g,n),r.lineTo(g-e,n-e),r.closePath(),r.fill(),r.strokeStyle=t.dark,r.lineWidth=1.5*c,r.stroke()}if(r.fillStyle=r.strokeStyle=t.dark,E<1){r.globalAlpha=1-E,r.font=n(Math.min(o*.42,a*.17)),r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(`DRIVE`,g,_,u-l*6),r.lineWidth=4*c;for(let e of[-1,1]){let t=g+e*(u/2-15*c),n=9*c;r.beginPath(),r.moveTo(t-e*n,_-n),r.lineTo(t,_),r.lineTo(t-e*n,_+n),r.stroke()}}if(E>0){let e=Math.min(a*.018,d*.15)*(.86+.14*E);r.globalAlpha=E,r.beginPath(),r.moveTo(g,_-e),r.lineTo(g+e,_),r.lineTo(g,_+e),r.lineTo(g-e,_),r.closePath(),r.fill()}r.restore()}function A(e,t=i.getBoundingClientRect()){let n=e.clientX-t.left,r=e.clientY-t.top;l={pointerId:e.pointerId,x:2*n/u-1,y:1-2*r/d,radiusX:Math.max(44,e.width)/u,radiusY:Math.max(44,e.height)/d},e.pointerId===f&&(h=T(n,u,d),j())}function j(){let e=w.turnInputMax*(performance.now()-g)/(E*1e3);c.steer=C(h,-e,e)}function M(){g=performance.now(),c.accelerating=!0,o(!0)}function N(){_=``,c.accelerating&&(c.accelerating=!1,o(!1)),c.steer=0}function P(){f=-1,l=void 0,N()}i.addEventListener(`pointerdown`,e=>{if(e.button>0||!a())return;let t=i.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;if(!c.accelerating&&n>=s.x&&n<=s.x+s.w&&r>=s.y&&r<=s.y+s.h)f=e.pointerId,M();else if(l)return;A(e,t),i.setPointerCapture(e.pointerId)}),i.addEventListener(`pointermove`,e=>{e.pointerId===l?.pointerId&&A(e)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])i.addEventListener(e,e=>{let t=e.pointerId;t===f?P():t===l?.pointerId&&(l=void 0)});return{input:c,release:P,draw:k,bounds:s,visible:!0,get finger(){return l},bindDriveKeys(){i.addEventListener(`keydown`,e=>{!a()||e.defaultPrevented||e.repeat||c.accelerating||(e.code===`Space`||e.code===`Enter`)&&(e.preventDefault(),_=e.code,h=0,M())}),i.addEventListener(`keyup`,e=>{_&&e.code===_&&N()}),i.addEventListener(`blur`,()=>{_&&P()})},resize(e,t,n=0){u=e,d=t,s.w=e*.96,s.h=t*.22,s.x=(e-s.w)/2,s.y=Math.min(t*.83,t*.89-n)-s.h/2},update(e){let t=p,n=m,i=D,a=O;f!==-1&&j(),c.accelerating!==y&&(y=c.accelerating,x=p,S=m,b=0),b+=e;let o=y?.054:.098,s=e=>x+(Number(y)-x)*r(e/o);D=v?.matches?Number(y):s(b-.022),p=v?.matches?Number(y):s(b);let l=C(b/.128,0,1);return O=v?.matches?0:m,m=y?h:v?.matches?0:S*(1-l)**3*(1-3.3*l),v?.matches&&(O=m),p!==t||m!==n||D!==i||O!==a}}}function O(e,t=()=>!0,n=()=>{}){let r=D(e,t,()=>n()),i=new f,a=new l;a.position.z=1;let d=document.createElement(`canvas`),m=d.getContext(`2d`,{willReadFrequently:!0}),h=new p(d);h.minFilter=h.magFilter=c,h.generateMipmaps=!1,h.colorSpace=v;let g=new s(new u,new o({map:h,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));i.add(g);function _(){let e={x:0,y:0,w:d.width,h:d.height};m.clearRect(0,0,e.w,e.h),r.draw(m,e),h.needsUpdate=!0}return{scene:i,camera:a,input:r.input,release:r.release,get finger(){return r.finger},resize(e,t,n,i=0){r.resize(e,t,i);let o=r.bounds;a.left=-e/2,a.right=e/2,a.top=t/2,a.bottom=-t/2,a.updateProjectionMatrix(),g.position.y=t/2-o.y-o.h/2,g.scale.set(o.w,o.h,1),h.dispose(),d.width=Math.round(n.x*.96),d.height=Math.round(n.y*.22),_()},update(e){r.update(e)&&_()}}}var k=new l(-1,1,1,-1,0,1),A=new class extends _{constructor(){super(),this.setAttribute(`position`,new a([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new a([0,2,0,0,2,0],2))}},j=class{constructor(e){this._mesh=new s(A,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,k)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},M={enabled:!1,brightnessSteps:64,ditherStrength:.12,scanlineStrength:.025,phosphorStrength:.008};function N(e){let t=new g(1,1,{minFilter:c,magFilter:c,stencilBuffer:!0});t.depthTexture=new i(1,1,y),t.depthTexture.format=h;let n=new g(1,1,{minFilter:c,magFilter:c,depthTexture:new i(1,1)}),r=new g(1,1,{minFilter:c,magFilter:c,depthBuffer:!1}),a=new WeakMap,l=new m,u=new d({name:`CRT`,depthTest:!1,depthWrite:!1,uniforms:{screen:{value:t.texture},controlsTexture:{value:r.texture},hasControls:{value:!1},crtEnabled:{value:M.enabled},carMask:{value:n.texture},carDepth:{value:n.depthTexture},sceneDepth:{value:t.depthTexture},outlineWidth:x,outlinePulseWidth:S,outlineResolution:{value:new b},resolution:{value:new b(1,1)},coverage:{value:new b(1,1)},brightnessSteps:{value:M.brightnessSteps},ditherStrength:{value:M.ditherStrength},scanlineStrength:{value:M.scanlineStrength},phosphorStrength:{value:M.phosphorStrength}},vertexShader:`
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
    `}),f=new j(u);return{get resolution(){return u.uniforms.resolution.value},compile(n,r){let i=e.getRenderTarget();e.setRenderTarget(t);let a=e.compileAsync(n,r);return e.setRenderTarget(i),a.then(()=>{for(let t of e.info.programs)t.getUniforms()})},resize(){let i=u.uniforms.resolution.value,a=u.uniforms.coverage.value;e.getDrawingBufferSize(a);let o=Math.max(1,Math.ceil(a.y/960));i.copy(a).divideScalar(o).ceil(),a.divide(i).divideScalar(o);let{x:s,y:c}=u.uniforms.resolution.value;t.setSize(s,c),n.setSize(s,c),r.setSize(s,c);let l=u.uniforms.outlineResolution.value;e.getSize(l),l.multiplyScalar(844/l.y)},render(i,c,p,h=c){if(u.uniforms.crtEnabled.value=M.enabled,u.uniforms.brightnessSteps.value=M.brightnessSteps,u.uniforms.ditherStrength.value=M.ditherStrength,u.uniforms.scanlineStrength.value=M.scanlineStrength,u.uniforms.phosphorStrength.value=M.phosphorStrength,u.uniforms.hasControls.value=!!p&&(M.enabled||x.value>0),x.value>0){let t=i.background,r=c.layers.mask,u=e.getClearAlpha();e.getClearColor(l);let f=new Map;i.traverseVisible(e=>{if(!(e instanceof s)||!e.layers.isEnabled(1))return;let t=e.material;if(f.set(e,t),!a.has(e)){let n=e.userData.outlineColor??new m(0);a.set(e,t instanceof d?new d({vertexShader:t.vertexShader,uniforms:{...t.uniforms,maskColor:{value:n},maskSelected:e.userData.outlineSelected??{value:0}},side:t.side,fragmentShader:`uniform vec3 maskColor; uniform float maskSelected; void main() { gl_FragColor = vec4(maskColor, .5 + .5 * maskSelected); }`}):new o({color:n,opacity:.5,side:t.side}))}e.material=a.get(e)}),i.background=null,c.layers.set(1),e.setClearColor(0,0),e.setRenderTarget(n),e.render(i,c);for(let[e,t]of f)e.material=t;i.background=t,c.layers.mask=r,e.setClearColor(l,u)}if(e.setRenderTarget(t),e.render(i,c),p&&(M.enabled||x.value>0)){let t=e.getClearAlpha();e.getClearColor(l),e.setClearColor(0,0),e.setRenderTarget(r),e.render(p,h),e.setClearColor(l,t)}else if(p){let t=e.autoClear;e.autoClear=!1,e.render(p,h),e.autoClear=t}e.setRenderTarget(null),f.render(e)}}}export{O as i,M as n,D as r,N as t};