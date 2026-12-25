import{A as e,Dt as t,Er as n,Ht as r,It as i,Ot as a,Qn as o,V as s,br as c,h as l,j as u,jr as d,l as f}from"./three.core-B28dOmfs.js";import{n as p,t as m}from"./car-outline-ZVsiUU5R.js";var h=new r(-1,1,1,-1,0,1),g=new class extends f{constructor(){super(),this.setAttribute(`position`,new s([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new s([0,2,0,0,2,0],2))}},_=class{constructor(e){this._mesh=new t(g,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,h)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},v={enabled:!1,brightnessSteps:64,ditherStrength:.12,scanlineStrength:.025,phosphorStrength:.008};function y(e,t){return{width:Math.round(e),height:Math.round(t),pixelRatio:devicePixelRatio,screenHeight:innerHeight}}function b(r,{transparent:s=!1}={}){let f=new d(1,1,{minFilter:i,magFilter:i,stencilBuffer:!0});f.depthTexture=new u(1,1,c),f.depthTexture.format=e;let h=new d(1,1,{minFilter:i,magFilter:i,depthTexture:new u(1,1)}),g=new d(1,1,{minFilter:i,magFilter:i,depthBuffer:!1}),y=new WeakMap,b=new l,x=new o({name:`CRT`,depthTest:!1,depthWrite:!1,uniforms:{screen:{value:f.texture},controlsTexture:{value:g.texture},hasControls:{value:!1},crtEnabled:{value:v.enabled},carMask:{value:h.texture},carDepth:{value:h.depthTexture},sceneDepth:{value:f.depthTexture},outlineWidth:p,outlinePulseWidth:m,outlineResolution:{value:new n},resolution:{value:new n(1,1)},coverage:{value:new n(1,1)},brightnessSteps:{value:v.brightnessSteps},ditherStrength:{value:v.ditherStrength},scanlineStrength:{value:v.scanlineStrength},phosphorStrength:{value:v.phosphorStrength}},vertexShader:`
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
        vec4 sampleColor = texture2D(screen, vUv);
        float alpha = ${s?`sampleColor.a`:`1.0`};
        vec3 color = sampleColor.rgb / max(alpha, .00001);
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
          gl_FragColor *= alpha;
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
        gl_FragColor *= alpha;
      }
    `}),S=new _(x),C=x.uniforms.resolution.value,w=x.uniforms.coverage.value,T,E=!1,D=!1;function O(){return E&&!v.enabled&&p.value===0}function k(e){if(D=e,!T)return;let{width:t,height:n,pixelRatio:i}=T;D?r.setDrawingBufferSize(C.x,C.y,1):r.setDrawingBufferSize(t,n,i);let a=r.domElement.style,o=D?n/w.y:n;a.width=`${D?t/w.x:t}px`,a.height=`${o}px`,a.marginTop=`${n-o}px`}return{get resolution(){return C},compile(e,t,{preloadOutlines:n=!1}={}){let i=r.getRenderTarget(),a=O()?null:f;n&&a===null&&(r.setRenderTarget(f),r.compile(e,t)),r.setRenderTarget(a);let o=r.compileAsync(e,t);return r.setRenderTarget(i),o.then(()=>{for(let e of r.info.programs)e.getUniforms()})},resizePreview(e){(T?.width!==e.width||T.height!==e.height||T.pixelRatio!==e.pixelRatio||T.screenHeight!==e.screenHeight)&&this.resize(e)},resize(e){T=e,E=!!T&&!!r.getContextAttributes()?.stencil;let t=x.uniforms.outlineResolution.value;T?(t.set(T.width,T.height),w.copy(t).multiplyScalar(T.pixelRatio).floor()):(r.getSize(t),r.getDrawingBufferSize(w));let n=T?.screenHeight?Math.floor(T.screenHeight*T.pixelRatio):w.y,i=Math.max(1,Math.ceil(n/960));C.copy(w).divideScalar(i).ceil(),w.divide(C).divideScalar(i);let{x:a,y:o}=C;f.setSize(a,o),h.setSize(a,o),g.setSize(a,o),t.multiplyScalar(844/t.y),k(O())},render(e,n,i,s=n){let c=!i&&O();if(c!==D&&k(c),D){r.setRenderTarget(null),r.render(e,n);return}if(x.uniforms.crtEnabled.value=v.enabled,x.uniforms.brightnessSteps.value=v.brightnessSteps,x.uniforms.ditherStrength.value=v.ditherStrength,x.uniforms.scanlineStrength.value=v.scanlineStrength,x.uniforms.phosphorStrength.value=v.phosphorStrength,x.uniforms.hasControls.value=!!i&&(v.enabled||p.value>0),p.value>0){let i=e.background,s=n.layers.mask,c=r.getClearAlpha();r.getClearColor(b);let u=new Map;e.traverseVisible(e=>{if(!(e instanceof t)||!e.layers.isEnabled(1))return;let n=e.material;if(u.set(e,n),!y.has(e)){let t=e.userData.outlineColor??new l(0);y.set(e,n instanceof o?new o({vertexShader:n.vertexShader,uniforms:{...n.uniforms,maskColor:{value:t},maskSelected:e.userData.outlineSelected??{value:0}},side:n.side,fragmentShader:`uniform vec3 maskColor; uniform float maskSelected; void main() { gl_FragColor = vec4(maskColor, .5 + .5 * maskSelected); }`}):new a({color:t,opacity:.5,side:n.side}))}e.material=y.get(e)}),e.background=null,n.layers.set(1),r.setClearColor(0,0),r.setRenderTarget(h),r.render(e,n);for(let[e,t]of u)e.material=t;e.background=i,n.layers.mask=s,r.setClearColor(b,c)}if(r.setRenderTarget(f),r.render(e,n),i&&(v.enabled||p.value>0)){let e=r.getClearAlpha();r.getClearColor(b),r.setClearColor(0,0),r.setRenderTarget(g),r.render(i,s),r.setClearColor(b,e)}else if(i){let e=r.autoClear;r.autoClear=!1,r.render(i,s),r.autoClear=e}r.setRenderTarget(null),S.render(r)}}}export{v as n,y as r,b as t};