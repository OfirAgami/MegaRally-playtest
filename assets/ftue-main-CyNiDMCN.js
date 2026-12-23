import{f as e}from"./redline-D6cgLEoa.js";import{$n as t,Dr as n,Kt as r,Or as i,Ot as a,Tt as o,Un as s,Vt as c,Wt as l,cr as u,h as ee,q as te,zn as ne}from"./three.core-CdxRQnNw.js";import{i as re,t as ie}from"./car-model-C2GAJqdY.js";import{n as d,t as f}from"./car-outline-ZVsiUU5R.js";import{f as ae}from"./track-Cv152UOx.js";import{r as oe}from"./roadside-Bplpynn1.js";import{t as se}from"./racer-avatar-CQiHdZ9p.js";import{i as p,r as ce,t as le}from"./ftue-hud-DYYYG5jr.js";function ue(){let e={lineProgress:{value:0},panelProgress:{value:0},groundY:{value:.5},playerLeft:{value:!0},seam:{value:new n(.5,.5)},opacity:{value:1},time:{value:0},aspect:{value:1}},i=new t({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,stencilWrite:!0,stencilRef:2,stencilFuncMask:2,stencilWriteMask:0,stencilFunc:517,vertexShader:`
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
          base  = mix(vec3(.82,.85,.90), vec3(.28,.32,.39), floorShade);
          paint = mix(vec3(.93,.95,.98), vec3(.46,.51,.60), floorShade);
          light = mix(vec3(1.),          vec3(.71,.77,.85),  floorShade);
        } else {
          base  = mix(vec3(.055,.285,.84), vec3(.045,.09,.25), floorShade);
          paint = mix(vec3(.08,.58,1.),    vec3(.075,.20,.43), floorShade);
          light = mix(vec3(.55,.87,1.),    vec3(.17,.38,.65),  floorShade);
        }
        vec3 color = mix(base, paint, smoothstep(0., .45, intensity));
        color = mix(color, light, smoothstep(.28, .94, intensity));

        vec3 ivory = vec3(1.);
        float front = 1. - smoothstep(.001, .012, abs(reach - distanceToLine));
        color = mix(color, ivory, front * step(.001, release) * (1. - release));
        color = mix(vec3(.035,.08,.10), color, smoothstep(lineWidth, lineWidth + pixel, distanceToLine));
        color = mix(ivory, color, smoothstep(lineWidth * .52, lineWidth * .52 + pixel, distanceToLine));
        gl_FragColor = sRGBTransferEOTF(vec4(color, opacity));
        #include <colorspace_fragment>
      }
    `}),o=new a(new r(2,2),i);return o.frustumCulled=!1,o.renderOrder=1e4,o.visible=!1,{mesh:o,uniforms:e}}async function de({scene:t,world:r,sun:de,renderer:m,crt:h,ui:g,micraTemplate:_,citiTemplate:v,grid:y,chase:b,rivalPortrait:x,showCourse:fe,chooseStarter:pe}){let S=matchMedia(`(prefers-reduced-motion: reduce)`).matches,C=ce(S),{state:w}=C,{timing:T,camera:E,rivalLandingProgress:D}=p,O=new i().copy(y[0]).lerp(y[1],.5),k=new l(E.fov,1,.1,2600),A=new i(-Math.sin(y[0].heading),0,Math.cos(y[0].heading)),j=O.clone().addScaledVector(A,-E.distance);j.y+=E.height;let me=O.clone(),M=new i;me.y+=E.aimHeight;let N=A.clone().cross(c.DEFAULT_UP),[he,ge]=[...y].sort((e,t)=>(e.x-t.x)*N.x+(e.z-t.z)*N.z),P=new te,F=ue();P.add(F.mesh);let I=[`micra`,`citi`];function L(e,t,n){let r=re(t);ae(r,n),r.visible=!0;let o=r.getObjectByName(`body`);for(let e of o.children.filter(e=>e.name.startsWith(`wheel_`)))r.attach(e);let c=new ee,l={value:0};r.traverse(e=>{e instanceof a&&(e.material.stencilWrite=!0,e.material.stencilWriteMask=2,e.material.stencilRef=2,e.material.stencilZPass=s,e.userData.outlineColor=c,e.userData.outlineSelected=l)}),e===`micra`&&ie(r,`k10_city_plain`);let u=oe(r,de);return u.root.visible=!0,P.add(r,u.root),u.update(),{root:r,body:o,lane:n,restY:o.position.y,restRoll:o.rotation.z,restPitch:o.rotation.x,roof:se(t),screenRoof:new i,ink:c,selected:l,shadow:u,age:1,start:0,travel:0}}let R={micra:L(`micra`,_,he),citi:L(`citi`,v,ge)},z=R.micra.body.localToWorld(R.micra.roof.clone());z.lerp(R.citi.body.localToWorld(R.citi.roof.clone()),.5);let _e=O.clone().addScaledVector(A,12),B=new i,V=()=>w.selected===`micra`?`citi`:`micra`,H=new ne,U=new n,{damp:ve,smootherstep:W}=o,G=0,K=0,q=le(g,S,ke),J=new u,Y=new u,X=new i,ye=new i,be=new i,xe=0;function Se(){let{root:e,lane:t}=R[w.selected];b.reset(t),b.follow(t,!1,0),b.camera.getWorldPosition(X),J.setFromVector3(B.subVectors(k.position,e.position)),Y.setFromVector3(B.subVectors(X,e.position));let n=w.selected===`micra`?-1:1;xe=n*o.euclideanModulo(n*(Y.theta-J.theta),Math.PI*2),be.copy(M),b.camera.getWorldDirection(ye).multiplyScalar(Y.radius).add(X)}function Ce(e){let{lerp:t}=o,n=R[w.selected].root.position;k.position.setFromSphericalCoords(t(J.radius,Y.radius,e),t(J.phi,Y.phi,e),J.theta+xe*e).add(n),k.lookAt(M.lerpVectors(be,ye,e)),k.fov=t(E.fov,b.camera.fov,e),k.zoom=t(k.aspect/(390/844),b.camera.zoom,e),k.far=t(2600,b.camera.far,e),k.updateProjectionMatrix()}function Z(e,t){let n=R[e];n.start=n.body.position.y-n.restY,n.travel=t,n.age=0}function we(e){for(let t of I){let n=R[t];if(n.age>=.8||(n.age+=e,S))continue;let r=n.age*19,i=n.age>=.8?0:Math.exp(-9*n.age)*(n.start*Math.cos(r)-n.travel*Math.sin(r));n.body.position.y=n.restY+i,n.body.rotation.z=n.restRoll+i*(t===`micra`?.2:-.2),n.body.rotation.x=n.restPitch+i*.12,n.shadow.update()}}function Te(e){let{phase:t,selected:n,elapsed:r}=w,i=C.splitProgress;if(t===`chase`||t===`done`){Ce(t===`done`?1:W(r,0,T.chase));return}if(k.position.copy(j),M.copy(me),!S){let a=n?n===`micra`?-1:1:0;K=ve(K,a,5.5,e);let o=W(i,0,(T.panelsAt+T.panels*.5)/T.claim),s=1-o,c=t===`confirm`?W(r,0,T.confirm):t===`selection`?0:s,l=Math.sin(G*1.1);k.position.addScaledVector(A,.27*c).addScaledVector(N,.035*K*s+.012*Math.sin(G*.8)),k.position.y+=.012*l-.025*c,M.addScaledVector(N,.035*K*s+.14*a*c),M.y+=(.004+.012*o)*l+.045*c}k.lookAt(M),k.updateMatrixWorld(!0);for(let e of I){let t=R[e];t.body.localToWorld(t.screenRoof.copy(t.roof)).project(k)}B.copy(z).project(k),F.uniforms.seam.value.set((1+B.x)/2,(1+B.y)/2),F.uniforms.groundY.value=(1+B.copy(_e).project(k).y)/2}function Ee(){let{phase:e,elapsed:t,selected:n}=w;if(e===`chase`||e===`done`){x.draw(k);return}if(g.ctx.save(),g.ctx.globalAlpha*=1-o.smoothstep(C.worldProgress,0,.8),(e===`selection`||e===`confirm`&&t<.3)&&q.selection(n,e===`confirm`?t:-1,De,Oe),n&&e!==`selection`){let r=e===`confirm`&&!S?(t-T.playerPortrait)/T.portrait:1;q.playerPortrait(R[n].screenRoof,r)}g.ctx.restore(),x.draw(k,C.rivalPortraitProgress,W(C.worldProgress,0,1),C.tauntProgress),(e===`chosen`||e===`claimed`||e===`taunt`)&&q.continuePrompt(t,!1,e===`taunt`),(e===`claim`||e===`world`)&&t<.16&&q.continuePrompt(t,!0,e===`world`)}function Q(){let t=w.phase===`selection`,n=C.splitProgress>=0;F.mesh.visible=n&&C.worldProgress<1,F.uniforms.playerLeft.value=w.selected===`micra`,r.visible=w.phase!==`claimed`&&w.phase!==`taunt`,d.value=t?3.3:0;for(let t of I){let r=R[t],i=w.selected===t;r.ink.set(i?e.white:e.shadow),r.selected.value=Number(i),r.shadow.root.renderOrder=n?1:-1}g.canvas.dataset.ftuePhase=w.phase,g.canvas.dataset.ftueCar=w.selected??``;let i=`Choose Micra Super Turbo or Citi Turbo II. Use Left or Right to select and Enter to choose`;if(w.selected){let e=p.cars[w.selected].name;i=t?`${e} selected. Choose to confirm`:`You with ${e}`,(w.phase===`claimed`||w.phase===`taunt`)&&(i+=`. Rival with ${p.cars[V()].name}`),w.phase===`taunt`&&(i+=`. Rival says “${p.taunt.join(` `)}” Tap to race`),(w.phase===`world`||w.phase===`chase`)&&(i+=`. Moving to the starting grid`)}(w.phase===`chosen`||w.phase===`claimed`)&&(i+=`. Tap to continue`),g.show(i,Ee)}function De(e){w.paused||w.phase!==`selection`||(w.selected||q.arm(),C.select(e),Z(e,.052),Q())}function Oe(){if(!C.choose())return;pe(p.cars[w.selected].model);let e=V();x.follow(R[e].root,e===`micra`?_:v),Z(w.selected,.07),Q()}function ke(){C.continue()&&(w.phase===`world`&&fe(),Q())}function $(){let e=Math.min(innerWidth,innerHeight);h.resize({width:e,height:innerHeight,pixelRatio:devicePixelRatio}),k.aspect=e/innerHeight,k.zoom=k.aspect/(390/844),F.uniforms.aspect.value=k.aspect,k.updateProjectionMatrix(),Te(0),g.resize(e,innerHeight)}function Ae(e){if(w.phase!==`selection`||e.button!==0||!e.isPrimary)return;let t=g.canvas.getBoundingClientRect();U.set(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),H.setFromCamera(U,k);let n=H.intersectObjects([R.micra.root,R.citi.root],!0)[0];n&&g.tapButton(R.micra.root.getObjectById(n.object.id)?`micra`:`citi`)}function je(e){e.repeat||e.defaultPrevented||w.paused||(w.phase===`selection`&&(e.code===`ArrowLeft`||e.code===`ArrowRight`)?(e.preventDefault(),g.tapButton(e.code===`ArrowLeft`?`micra`:`citi`)):(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),g.tapButton(w.phase===`selection`?`choose`:`continue`)))}let Me=r.getObjectByName(`Racers`);return Me.visible=!1,t.add(P),$(),F.mesh.visible=!0,await h.compile(t,k,{preloadOutlines:!0}),F.mesh.visible=!1,async function(){let e=new AbortController,n={signal:e.signal},i=!0,o=performance.now();function s(){C.pause(!i||document.hidden),g.cancelPress(),o=performance.now()}window.addEventListener(`blur`,()=>{i=!1,s()},n),window.addEventListener(`focus`,()=>{i=!0,s()},n),document.addEventListener(`visibilitychange`,s,n),window.addEventListener(`resize`,$,n),g.canvas.addEventListener(`pointerdown`,Ae,n),g.canvas.addEventListener(`keydown`,je,n),$(),Q(),g.canvas.focus({preventScroll:!0}),await new Promise(e=>{m.setAnimationLoop(n=>{let r=Math.min((n-o)/1e3,.05);if(o=n,w.paused)return;let i=w.phase,a=C.rivalPortraitProgress,s=q.moving;C.update(r),G+=r,i===`world`&&w.phase!==`world`&&Se(),i===`claim`&&a<D&&C.rivalPortraitProgress>=D&&Z(V(),.06),we(r),Te(r),q.update(r);let c=w.selected?R[w.selected].age:1;f.value=w.phase===`selection`&&!S?7.7*Math.max(0,1-c/.24)**3:0,F.uniforms.lineProgress.value=S?1:C.lineProgress,F.uniforms.panelProgress.value=S?Number(C.panelProgress>=0):C.panelProgress,F.uniforms.opacity.value=1-W(C.worldProgress,0,1),F.uniforms.time.value=S?0:G,h.render(t,k),i===w.phase?(w.phase!==`selection`||s)&&g.draw():Q(),w.phase===`done`&&e()})}),m.setAnimationLoop(null),e.abort(),g.show(`Archway Coast`,()=>{}),delete g.canvas.dataset.ftuePhase,delete g.canvas.dataset.ftueCar,d.value=f.value=0,r.visible=!0,Me.visible=!0,t.remove(P);for(let e of I)R[e].shadow.root.traverse(e=>{e instanceof a&&e.material.dispose()}),R[e].root.traverse(e=>{e instanceof a&&e.material.dispose()});return F.mesh.material.dispose(),F.mesh.geometry.dispose(),p.cars[w.selected].model}}export{de as prepareFtue};