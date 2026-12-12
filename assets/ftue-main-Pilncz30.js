import{Bn as e,Ct as t,Et as n,Ht as r,In as i,K as a,Tr as o,Wt as s,Xn as c,ar as l,h as ee,wr as u,zt as te}from"./three.core-He-MGhLp.js";import{t as ne}from"./car-model-CxYSNQLZ.js";import{n as d,t as f}from"./car-outline-ZVsiUU5R.js";import{f as re}from"./track-B1WFJJTy.js";import{t as ie}from"./roadside-lJt2va7i.js";import{t as ae}from"./racer-avatar-n3rH2NyD.js";import{i as p,r as oe,t as se}from"./ftue-hud-XWUJl4CZ.js";function ce(){let e={lineProgress:{value:0},panelProgress:{value:0},groundY:{value:.5},playerLeft:{value:!0},seam:{value:new u(.5,.5)},opacity:{value:1},time:{value:0},aspect:{value:1}},t=new c({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,stencilWrite:!0,stencilRef:2,stencilFuncMask:2,stencilWriteMask:0,stencilFunc:517,vertexShader:`
      varying vec2 screenUv;
      void main() {
        screenUv = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,fragmentShader:`
      varying vec2 screenUv;
      uniform float lineProgress, panelProgress, groundY;
      uniform bool playerLeft;
      uniform vec2 seam;
      uniform float time, aspect, opacity;

      float hash(vec2 cell) {
        return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
      }

      float valueNoise(vec2 p) {
        vec2 cell = floor(p), f = fract(p);
        vec2 u = f * f * (3. - 2. * f);
        float lower = mix(hash(cell), hash(cell + vec2(1., 0.)), u.x);
        float upper = mix(hash(cell + vec2(0., 1.)), hash(cell + vec2(1.)), u.x);
        return mix(lower, upper, u.y);
      }

      float lineIntensity(vec2 p) {
        float radiusSquared = dot(p, p);
        float across = floor(dot(p, vec2(.6, .8)) * 200. + .5) / 200.;
        vec2 strip = vec2(across, dot(p, vec2(.8, -.6)) * .055 - time * .07);
        float field = valueNoise(strip * 45.);
        field += .5   * valueNoise(strip * 94.5);
        field += .25  * valueNoise(strip * 166.5);
        field += .125 * valueNoise(strip * 261.);
        float fade = mix(.55, 1., smoothstep(0., .2, radiusSquared));
        float ink = clamp((field * 1.875 - 1.4) * .8 * fade, 0., 1.);
        float band = ink * 7.;
        return (floor(band) + smoothstep(.38, .62, fract(band))) / 7.;
      }

      void main() {
        float y = screenUv.y;
        // A short mark draws back above the roofs, strikes down, then holds at full extension.
        float windup = smoothstep(0., .22, lineProgress);
        float strike = smoothstep(.22, .90, lineProgress);
        float bottom = mix(seam.y + .04 + .065 * windup, -.02, strike * strike);
        float top = mix(seam.y + .065 + .13 * windup, 1.02, strike * (2. - strike));
        if (y < bottom || y > top) discard;

        // The panels spring apart after contact. The divider leans into the rival side and settles.
        float recoil = smoothstep(0., .25, panelProgress) - smoothstep(.25, .68, panelProgress);
        float lean = (playerLeft ? 1. : -1.) * recoil;
        float slope = .40 + .060 * lean;
        float bottomX = seam.x + .016 * lean - seam.y * slope;
        float side = screenUv.x - (bottomX + y * slope);
        float distanceToLine = abs(side), pixel = fwidth(side);
        bool player = (side < 0.) == playerLeft;
        float remaining = 1. - clamp(panelProgress, 0., 1.);
        float release = 1. - remaining * remaining;
        float reach = (side < 0. ? bottomX + slope : 1. - bottomX) * release;
        float impact = smoothstep(.25, .85, lineProgress) * (1. - smoothstep(0., .55, panelProgress));
        float lineWidth = .0025 + .002 * windup + .007 * impact;
        if (distanceToLine > reach + lineWidth + pixel) discard;

        float intensity = lineIntensity((screenUv - seam) * vec2(aspect, 1.));
        float floorShade = 1. - smoothstep(groundY - .002, groundY + .002, y);
        // The Speed Lines foreground shares the backdrop palette and darkens toward the far edge.
        floorShade *= smoothstep(.12 * groundY, .85 * groundY, y);
        vec3 base, paint, light;
        if (player) {
          base  = mix(vec3(.84,.09,.17), vec3(.31,.055,.13), floorShade);
          paint = mix(vec3(1.,.26,.26),  vec3(.51,.085,.17), floorShade);
          light = mix(vec3(1.,.77,.62),  vec3(.70,.21,.28),  floorShade);
        } else {
          base  = mix(vec3(.055,.285,.84), vec3(.045,.09,.25), floorShade);
          paint = mix(vec3(.08,.58,1.),    vec3(.075,.20,.43), floorShade);
          light = mix(vec3(.55,.87,1.),    vec3(.17,.38,.65),  floorShade);
        }
        vec3 color = mix(base, paint, smoothstep(0., .45, intensity));
        color = mix(color, light, smoothstep(.28, .94, intensity));

        vec3 ivory = vec3(.97,.95,.87);
        float front = 1. - smoothstep(.001, .012, abs(reach - distanceToLine));
        color = mix(color, ivory, front * step(.001, release) * (1. - release));
        color = mix(vec3(.035,.08,.10), color, smoothstep(lineWidth, lineWidth + pixel, distanceToLine));
        color = mix(ivory, color, smoothstep(lineWidth * .52, lineWidth * .52 + pixel, distanceToLine));
        gl_FragColor = sRGBTransferEOTF(vec4(color, opacity));
        #include <colorspace_fragment>
      }
    `}),r=new n(new s(2,2),t);return r.frustumCulled=!1,r.renderOrder=1e4,r.visible=!1,{mesh:r,uniforms:e}}async function le({scene:s,world:c,sun:le,renderer:ue,crt:m,ui:h,micraTemplate:g,citiTemplate:_,grid:v,chase:y,rivalPortrait:b,showCourse:de,chooseStarter:fe}){let x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=oe(x),{state:C}=S,{timing:w,camera:T,rivalLandingProgress:E}=p,D=new o().copy(v[0]).lerp(v[1],.5),O=new r(T.fov,1,.1,2600),k=new o(-Math.sin(v[0].heading),0,Math.cos(v[0].heading)),pe=D.clone().addScaledVector(k,-T.distance);pe.y+=T.height;let me=D.clone(),A=new o;me.y+=T.aimHeight;let j=k.clone().cross(te.DEFAULT_UP),[he,ge]=[...v].sort((e,t)=>(e.x-t.x)*j.x+(e.z-t.z)*j.z),M=new a,N=ce();M.add(N.mesh);let P=[`micra`,`citi`];function F(t,r,i){let a=r.clone(!0);re(a,i),a.visible=!0;let s=a.getObjectByName(`body`);for(let e of s.children.filter(e=>e.name.startsWith(`wheel_`)))a.attach(e);let c=new ee,l={value:0};a.traverse(t=>{if(!(t instanceof n))return;let r=t.material;t.material=r.clone(),t.material.uniforms.map.value=r.uniforms.map.value,t.material.stencilWrite=!0,t.material.stencilWriteMask=2,t.material.stencilRef=2,t.material.stencilZPass=e,t.userData.outlineColor=c,t.userData.outlineSelected=l}),t===`micra`&&ne(a,`k10_city_plain`);let u=ie(a,le);return u.root.visible=!0,u.root.position.y=.12,M.add(a,u.root),u.update(),{root:a,body:s,lane:i,restY:s.position.y,restRoll:s.rotation.z,restPitch:s.rotation.x,roof:ae(r),screenRoof:new o,ink:c,selected:l,shadow:u,age:1,start:0,travel:0}}let I={micra:F(`micra`,g,he),citi:F(`citi`,_,ge)},L=I.micra.body.localToWorld(I.micra.roof.clone());L.lerp(I.citi.body.localToWorld(I.citi.roof.clone()),.5);let _e=D.clone().addScaledVector(k,12),R=new o,z=()=>C.selected===`micra`?`citi`:`micra`,B=new i,V=new u,{damp:ve,smootherstep:H}=t,U=0,W=0,G=se(h,x,Oe),K=new l,q=new l,J=new o,ye=new o,be=new o,Y=0;function xe(){let{root:e,lane:n}=I[C.selected];y.reset(n),y.follow(n,!1,0),y.camera.getWorldPosition(J),K.setFromVector3(R.subVectors(O.position,e.position)),q.setFromVector3(R.subVectors(J,e.position));let r=C.selected===`micra`?-1:1;Y=r*t.euclideanModulo(r*(q.theta-K.theta),Math.PI*2),be.copy(A),y.camera.getWorldDirection(ye).multiplyScalar(q.radius).add(J)}function Se(e){let{lerp:n}=t,r=I[C.selected].root.position;O.position.setFromSphericalCoords(n(K.radius,q.radius,e),n(K.phi,q.phi,e),K.theta+Y*e).add(r),O.lookAt(A.lerpVectors(be,ye,e)),O.fov=n(T.fov,y.camera.fov,e),O.zoom=n(O.aspect/(390/844),y.camera.zoom,e),O.far=n(2600,y.camera.far,e),O.updateProjectionMatrix()}function X(e,t){let n=I[e];n.start=n.body.position.y-n.restY,n.travel=t,n.age=0}function Ce(e){for(let t of P){let n=I[t];if(n.age>=.8||(n.age+=e,x))continue;let r=n.age*19,i=n.age>=.8?0:Math.exp(-9*n.age)*(n.start*Math.cos(r)-n.travel*Math.sin(r));n.body.position.y=n.restY+i,n.body.rotation.z=n.restRoll+i*(t===`micra`?.2:-.2),n.body.rotation.x=n.restPitch+i*.12,n.shadow.update()}}function we(e){let{phase:t,selected:n,elapsed:r}=C,i=S.splitProgress;if(t===`chase`||t===`done`){Se(t===`done`?1:H(r,0,w.chase));return}if(O.position.copy(pe),A.copy(me),!x){let a=n?n===`micra`?-1:1:0;W=ve(W,a,5.5,e);let o=H(i,0,(w.panelsAt+w.panels*.5)/w.claim),s=1-o,c=t===`confirm`?H(r,0,w.confirm):t===`selection`?0:s,l=Math.sin(U*1.1);O.position.addScaledVector(k,.27*c).addScaledVector(j,.035*W*s+.012*Math.sin(U*.8)),O.position.y+=.012*l-.025*c,A.addScaledVector(j,.035*W*s+.14*a*c),A.y+=(.004+.012*o)*l+.045*c}O.lookAt(A),O.updateMatrixWorld(!0);for(let e of P){let t=I[e];t.body.localToWorld(t.screenRoof.copy(t.roof)).project(O)}R.copy(L).project(O),N.uniforms.seam.value.set((1+R.x)/2,(1+R.y)/2),N.uniforms.groundY.value=(1+R.copy(_e).project(O).y)/2}function Te(){let{phase:e,elapsed:n,selected:r}=C;if(e===`chase`||e===`done`){b.draw(O);return}if(h.ctx.save(),h.ctx.globalAlpha*=1-t.smoothstep(S.worldProgress,0,.8),(e===`selection`||e===`confirm`&&n<.3)&&G.selection(r,e===`confirm`?n:-1,Ee,De),r&&e!==`selection`){let t=e===`confirm`&&!x?(n-w.playerPortrait)/w.portrait:1;G.playerPortrait(I[r].screenRoof,t)}h.ctx.restore(),b.draw(O,S.rivalPortraitProgress,H(S.worldProgress,0,1),S.tauntProgress),(e===`chosen`||e===`claimed`||e===`taunt`)&&G.continuePrompt(n,!1,e===`taunt`),(e===`claim`||e===`world`)&&n<.16&&G.continuePrompt(n,!0,e===`world`)}function Z(){let e=C.phase===`selection`,t=S.splitProgress>=0;N.mesh.visible=t&&S.worldProgress<1,N.uniforms.playerLeft.value=C.selected===`micra`,c.visible=C.phase!==`claimed`&&C.phase!==`taunt`,d.value=e?3.3:0;for(let e of P){let n=I[e],r=C.selected===e;n.ink.set(r?`#ffc34d`:`#fff1cd`),n.selected.value=Number(r),n.shadow.root.renderOrder=t?1:-1}h.canvas.dataset.ftuePhase=C.phase,h.canvas.dataset.ftueCar=C.selected??``;let n=`Choose Micra Super Turbo or Citi Turbo II. Use Left or Right to select and Enter to choose`;if(C.selected){let t=p.cars[C.selected].name;n=e?`${t} selected. Choose to confirm`:`You with ${t}`,(C.phase===`claimed`||C.phase===`taunt`)&&(n+=`. Rival with ${p.cars[z()].name}`),C.phase===`taunt`&&(n+=`. Rival says “${p.taunt.join(` `)}” Tap to race`),(C.phase===`world`||C.phase===`chase`)&&(n+=`. Moving to the starting grid`)}(C.phase===`chosen`||C.phase===`claimed`)&&(n+=`. Tap to continue`),h.show(n,Te)}function Ee(e){C.paused||C.phase!==`selection`||(C.selected||G.arm(),S.select(e),X(e,.052),Z())}function De(){if(!S.choose())return;fe(p.cars[C.selected].model);let e=z();b.follow(I[e].root,e===`micra`?g:_),X(C.selected,.07),Z()}function Oe(){S.continue()&&(C.phase===`world`&&de(),Z())}function Q(){let e=Math.min(innerWidth,innerHeight);m.resize({width:e,height:innerHeight,pixelRatio:devicePixelRatio}),O.aspect=e/innerHeight,O.zoom=O.aspect/(390/844),N.uniforms.aspect.value=O.aspect,O.updateProjectionMatrix(),we(0),h.resize(e,innerHeight)}function ke(e){if(C.phase!==`selection`||e.button!==0||!e.isPrimary)return;let t=h.canvas.getBoundingClientRect();V.set(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),B.setFromCamera(V,O);let n=B.intersectObjects([I.micra.root,I.citi.root],!0)[0];n&&h.tapButton(I.micra.root.getObjectById(n.object.id)?`micra`:`citi`)}function Ae(e){e.repeat||e.defaultPrevented||C.paused||(C.phase===`selection`&&(e.code===`ArrowLeft`||e.code===`ArrowRight`)?(e.preventDefault(),h.tapButton(e.code===`ArrowLeft`?`micra`:`citi`)):(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),h.tapButton(C.phase===`selection`?`choose`:`continue`)))}let $=c.getObjectByName(`Racers`);return $.visible=!1,s.add(M),Q(),N.mesh.visible=!0,await m.compile(s,O,{preloadOutlines:!0}),N.mesh.visible=!1,async function(){let e=new AbortController,t={signal:e.signal},r=!0,i=performance.now();function a(){S.pause(!r||document.hidden),h.cancelPress(),i=performance.now()}window.addEventListener(`blur`,()=>{r=!1,a()},t),window.addEventListener(`focus`,()=>{r=!0,a()},t),document.addEventListener(`visibilitychange`,a,t),window.addEventListener(`resize`,Q,t),h.canvas.addEventListener(`pointerdown`,ke,t),h.canvas.addEventListener(`keydown`,Ae,t),Q(),Z(),h.canvas.focus({preventScroll:!0}),await new Promise(e=>{ue.setAnimationLoop(t=>{let n=Math.min((t-i)/1e3,.05);if(i=t,C.paused)return;let r=C.phase,a=S.rivalPortraitProgress,o=G.moving;S.update(n),U+=n,r===`world`&&C.phase!==`world`&&xe(),r===`claim`&&a<E&&S.rivalPortraitProgress>=E&&X(z(),.06),Ce(n),we(n),G.update(n);let c=C.selected?I[C.selected].age:1;f.value=C.phase===`selection`&&!x?7.7*Math.max(0,1-c/.24)**3:0,N.uniforms.lineProgress.value=x?1:S.lineProgress,N.uniforms.panelProgress.value=x?Number(S.panelProgress>=0):S.panelProgress,N.uniforms.opacity.value=1-H(S.worldProgress,0,1),N.uniforms.time.value=x?0:U,m.render(s,O),r===C.phase?(C.phase!==`selection`||o)&&h.draw():Z(),C.phase===`done`&&e()})}),ue.setAnimationLoop(null),e.abort(),h.show(`Archway Coast`,()=>{}),delete h.canvas.dataset.ftuePhase,delete h.canvas.dataset.ftueCar,d.value=f.value=0,c.visible=!0,$.visible=!0,s.remove(M);for(let e of P)I[e].shadow.root.traverse(e=>{e instanceof n&&e.material.dispose()}),I[e].root.traverse(e=>{e instanceof n&&e.material.dispose()});return N.mesh.material.dispose(),N.mesh.geometry.dispose(),p.cars[C.selected].model}}export{le as prepareFtue};