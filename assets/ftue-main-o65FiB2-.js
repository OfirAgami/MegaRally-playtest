import{Bn as e,Ct as t,Et as n,Ht as r,In as i,K as a,Tr as o,Wt as s,Xn as c,ar as l,h as ee,wr as u,zt as te}from"./three.core-He-MGhLp.js";import{t as ne}from"./car-model-CxYSNQLZ.js";import{n as re,t as d}from"./car-outline-ZVsiUU5R.js";import{f as ie}from"./track-Doe6aGHb.js";import{t as ae}from"./roadside-4Yw6iWlB.js";import{t as oe}from"./racer-avatar-D2nmM1dk.js";import{i as f,r as se,t as ce}from"./ftue-hud-DweezZEF.js";function le(){let e={lineProgress:{value:0},panelProgress:{value:0},groundY:{value:.5},playerLeft:{value:!0},seam:{value:new u(.5,.5)},opacity:{value:1},time:{value:0},aspect:{value:1}},t=new c({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,stencilWrite:!0,stencilRef:2,stencilFuncMask:2,stencilWriteMask:0,stencilFunc:517,vertexShader:`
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
    `}),r=new n(new s(2,2),t);return r.frustumCulled=!1,r.renderOrder=1e4,r.visible=!1,{mesh:r,uniforms:e}}async function p({scene:s,world:c,sun:p,renderer:m,crt:h,ui:g,micraTemplate:_,citiTemplate:v,grid:y,chase:b,rivalPortrait:x,showCourse:ue,chooseStarter:de}){let S=matchMedia(`(prefers-reduced-motion: reduce)`).matches,C=se(S),{state:w}=C,{timing:T,camera:E,rivalLandingProgress:D}=f,O=new o().copy(y[0]).lerp(y[1],.5),k=new r(E.fov,1,.1,2600),A=new o(-Math.sin(y[0].heading),0,Math.cos(y[0].heading)),fe=O.clone().addScaledVector(A,-E.distance);fe.y+=E.height;let pe=O.clone(),j=new o;pe.y+=E.aimHeight;let M=A.clone().cross(te.DEFAULT_UP),[me,he]=[...y].sort((e,t)=>(e.x-t.x)*M.x+(e.z-t.z)*M.z),N=new a,P=le();N.add(P.mesh);let F=[`micra`,`citi`];function I(t,r,i){let a=r.clone(!0);ie(a,i),a.visible=!0;let s=a.getObjectByName(`body`);for(let e of s.children.filter(e=>e.name.startsWith(`wheel_`)))a.attach(e);let c=new ee,l={value:0};a.traverse(t=>{if(!(t instanceof n))return;let r=t.material;t.material=r.clone(),t.material.uniforms.map.value=r.uniforms.map.value,t.material.stencilWrite=!0,t.material.stencilWriteMask=2,t.material.stencilRef=2,t.material.stencilZPass=e,t.userData.outlineColor=c,t.userData.outlineSelected=l}),t===`micra`&&ne(a,`k10_city_plain`);let u=ae(a,p);return u.root.visible=!0,u.root.position.y=.12,N.add(a,u.root),u.update(),{root:a,body:s,lane:i,restY:s.position.y,restRoll:s.rotation.z,restPitch:s.rotation.x,roof:oe(r),screenRoof:new o,ink:c,selected:l,shadow:u,age:1,start:0,travel:0}}let L={micra:I(`micra`,_,me),citi:I(`citi`,v,he)},R=L.micra.body.localToWorld(L.micra.roof.clone());R.lerp(L.citi.body.localToWorld(L.citi.roof.clone()),.5);let ge=O.clone().addScaledVector(A,12),z=new o,B=()=>w.selected===`micra`?`citi`:`micra`,V=new i,H=new u,{damp:_e,smootherstep:U}=t,W=0,G=0,K=ce(g,S,De),q=new l,J=new l,Y=new o,ve=new o,ye=new o,X=0;function be(){let{root:e,lane:n}=L[w.selected];b.reset(n),b.follow(n,!1,0),b.camera.getWorldPosition(Y),q.setFromVector3(z.subVectors(k.position,e.position)),J.setFromVector3(z.subVectors(Y,e.position));let r=w.selected===`micra`?-1:1;X=r*t.euclideanModulo(r*(J.theta-q.theta),Math.PI*2),ye.copy(j),b.camera.getWorldDirection(ve).multiplyScalar(J.radius).add(Y)}function xe(e){let{lerp:n}=t,r=L[w.selected].root.position;k.position.setFromSphericalCoords(n(q.radius,J.radius,e),n(q.phi,J.phi,e),q.theta+X*e).add(r),k.lookAt(j.lerpVectors(ye,ve,e)),k.fov=n(E.fov,b.camera.fov,e),k.zoom=n(k.aspect/(390/844),b.camera.zoom,e),k.far=n(2600,b.camera.far,e),k.updateProjectionMatrix()}function Z(e,t){let n=L[e];n.start=n.body.position.y-n.restY,n.travel=t,n.age=0}function Se(e){for(let t of F){let n=L[t];if(n.age>=.8||(n.age+=e,S))continue;let r=n.age*19,i=n.age>=.8?0:Math.exp(-9*n.age)*(n.start*Math.cos(r)-n.travel*Math.sin(r));n.body.position.y=n.restY+i,n.body.rotation.z=n.restRoll+i*(t===`micra`?.2:-.2),n.body.rotation.x=n.restPitch+i*.12,n.shadow.update()}}function Ce(e){let{phase:t,selected:n,elapsed:r}=w,i=C.splitProgress;if(t===`chase`||t===`done`){xe(t===`done`?1:U(r,0,T.chase));return}if(k.position.copy(fe),j.copy(pe),!S){let a=n?n===`micra`?-1:1:0;G=_e(G,a,5.5,e);let o=U(i,0,(T.panelsAt+T.panels*.5)/T.claim),s=1-o,c=t===`confirm`?U(r,0,T.confirm):t===`selection`?0:s,l=Math.sin(W*1.1);k.position.addScaledVector(A,.27*c).addScaledVector(M,.035*G*s+.012*Math.sin(W*.8)),k.position.y+=.012*l-.025*c,j.addScaledVector(M,.035*G*s+.14*a*c),j.y+=(.004+.012*o)*l+.045*c}k.lookAt(j),k.updateMatrixWorld(!0);for(let e of F){let t=L[e];t.body.localToWorld(t.screenRoof.copy(t.roof)).project(k)}z.copy(R).project(k),P.uniforms.seam.value.set((1+z.x)/2,(1+z.y)/2),P.uniforms.groundY.value=(1+z.copy(ge).project(k).y)/2}function we(){let{phase:e,elapsed:n,selected:r}=w;if(e===`chase`||e===`done`){x.draw(k);return}if(g.ctx.save(),g.ctx.globalAlpha*=1-t.smoothstep(C.worldProgress,0,.8),(e===`selection`||e===`confirm`&&n<.3)&&K.selection(r,e===`confirm`?n:-1,Te,Ee),r&&e!==`selection`){let t=e===`confirm`&&!S?(n-T.playerPortrait)/T.portrait:1;K.playerPortrait(L[r].screenRoof,t)}g.ctx.restore(),x.draw(k,C.rivalPortraitProgress,U(C.worldProgress,0,1),C.tauntProgress),(e===`chosen`||e===`claimed`||e===`taunt`)&&K.continuePrompt(n,!1,e===`taunt`),(e===`claim`||e===`world`)&&n<.16&&K.continuePrompt(n,!0,e===`world`)}function Q(){let e=w.phase===`selection`,t=C.splitProgress>=0;P.mesh.visible=t&&C.worldProgress<1,P.uniforms.playerLeft.value=w.selected===`micra`,c.visible=w.phase!==`claimed`&&w.phase!==`taunt`,re.value=e?3.3:0;for(let e of F){let n=L[e],r=w.selected===e;n.ink.set(r?`#ffc34d`:`#fff1cd`),n.selected.value=Number(r),n.shadow.root.renderOrder=t?1:-1}g.canvas.dataset.ftuePhase=w.phase,g.canvas.dataset.ftueCar=w.selected??``;let n=`Choose Micra Super Turbo or Citi Turbo II. Use Left or Right to select and Enter to choose`;if(w.selected){let t=f.cars[w.selected].name;n=e?`${t} selected. Choose to confirm`:`You with ${t}`,(w.phase===`claimed`||w.phase===`taunt`)&&(n+=`. Rival with ${f.cars[B()].name}`),w.phase===`taunt`&&(n+=`. Rival says “${f.taunt.join(` `)}” Tap to race`),(w.phase===`world`||w.phase===`chase`)&&(n+=`. Moving to the starting grid`)}(w.phase===`chosen`||w.phase===`claimed`)&&(n+=`. Tap to continue`),g.show(n,we)}function Te(e){w.paused||w.phase!==`selection`||(w.selected||K.arm(),C.select(e),Z(e,.052),Q())}function Ee(){if(!C.choose())return;de(f.cars[w.selected].model);let e=B();x.follow(L[e].root,e===`micra`?_:v),Z(w.selected,.07),Q()}function De(){C.continue()&&(w.phase===`world`&&ue(),Q())}function $(){let e=Math.min(innerWidth,innerHeight);m.setSize(e,innerHeight),h.resize(),k.aspect=e/innerHeight,k.zoom=k.aspect/(390/844),P.uniforms.aspect.value=k.aspect,k.updateProjectionMatrix(),Ce(0),g.resize(e,innerHeight)}function Oe(e){if(w.phase!==`selection`||e.button!==0||!e.isPrimary)return;let t=g.canvas.getBoundingClientRect();H.set(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),V.setFromCamera(H,k);let n=V.intersectObjects([L.micra.root,L.citi.root],!0)[0];n&&g.tapButton(L.micra.root.getObjectById(n.object.id)?`micra`:`citi`)}function ke(e){e.repeat||e.defaultPrevented||w.paused||(w.phase===`selection`&&(e.code===`ArrowLeft`||e.code===`ArrowRight`)?(e.preventDefault(),g.tapButton(e.code===`ArrowLeft`?`micra`:`citi`)):(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),g.tapButton(w.phase===`selection`?`choose`:`continue`)))}let Ae=c.getObjectByName(`Racers`);return Ae.visible=!1,s.add(N),$(),P.mesh.visible=!0,await h.compile(s,k),P.mesh.visible=!1,async function(){let e=new AbortController,t={signal:e.signal},r=!0,i=performance.now();function a(){C.pause(!r||document.hidden),g.cancelPress(),i=performance.now()}window.addEventListener(`blur`,()=>{r=!1,a()},t),window.addEventListener(`focus`,()=>{r=!0,a()},t),document.addEventListener(`visibilitychange`,a,t),window.addEventListener(`resize`,$,t),g.canvas.addEventListener(`pointerdown`,Oe,t),g.canvas.addEventListener(`keydown`,ke,t),$(),Q(),g.canvas.focus({preventScroll:!0}),await new Promise(e=>{m.setAnimationLoop(t=>{let n=Math.min((t-i)/1e3,.05);if(i=t,w.paused)return;let r=w.phase,a=C.rivalPortraitProgress;C.update(n),W+=n,r===`world`&&w.phase!==`world`&&be(),r===`claim`&&a<D&&C.rivalPortraitProgress>=D&&Z(B(),.06),Se(n),Ce(n),K.update(n);let o=w.selected?L[w.selected].age:1;d.value=w.phase===`selection`&&!S?7.7*Math.max(0,1-o/.24)**3:0,P.uniforms.lineProgress.value=S?1:C.lineProgress,P.uniforms.panelProgress.value=S?Number(C.panelProgress>=0):C.panelProgress,P.uniforms.opacity.value=1-U(C.worldProgress,0,1),P.uniforms.time.value=S?0:W,h.render(s,k),r===w.phase?g.draw():Q(),w.phase===`done`&&e()})}),m.setAnimationLoop(null),e.abort(),g.show(`Archway Coast`,()=>{}),delete g.canvas.dataset.ftuePhase,delete g.canvas.dataset.ftueCar,re.value=d.value=0,c.visible=!0,Ae.visible=!0,s.remove(N);for(let e of F)L[e].shadow.root.traverse(e=>{e instanceof n&&e.material.dispose()}),L[e].root.traverse(e=>{e instanceof n&&e.material.dispose()});return P.mesh.material.dispose(),P.mesh.geometry.dispose(),f.cars[w.selected].model}}export{p as prepareFtue};