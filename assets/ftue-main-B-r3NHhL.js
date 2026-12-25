import{f as e}from"./redline-C0qLfHl1.js";import{Bt as t,Dr as n,Dt as r,Er as i,Gt as a,Hn as o,Qn as s,Rn as c,Ut as l,h as ee,q as u,sr as d,wt as f}from"./three.core-B28dOmfs.js";import{i as te,t as ne}from"./car-model-NYJxUnXy.js";import{n as p,t as re}from"./car-outline-ZVsiUU5R.js";import{f as ie}from"./track-CgYtV49H.js";import{r as ae}from"./roadside-DcZhW_tR.js";import{t as oe}from"./racer-avatar-BWndN0At.js";import{i as m,r as se,t as ce}from"./ftue-hud-CewvP-No.js";function le(){let e={lineProgress:{value:0},panelProgress:{value:0},groundY:{value:.5},playerLeft:{value:!0},seam:{value:new i(.5,.5)},opacity:{value:1},time:{value:0},aspect:{value:1}},t=new s({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,stencilWrite:!0,stencilRef:2,stencilFuncMask:2,stencilWriteMask:0,stencilFunc:517,vertexShader:`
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

        vec3 ivory = vec3(1.);
        float front = 1. - smoothstep(.001, .012, abs(reach - distanceToLine));
        color = mix(color, ivory, front * step(.001, release) * (1. - release));
        color = mix(vec3(.035,.08,.10), color, smoothstep(lineWidth, lineWidth + pixel, distanceToLine));
        color = mix(ivory, color, smoothstep(lineWidth * .52, lineWidth * .52 + pixel, distanceToLine));
        gl_FragColor = sRGBTransferEOTF(vec4(color, opacity));
        #include <colorspace_fragment>
      }
    `}),n=new r(new a(2,2),t);return n.frustumCulled=!1,n.renderOrder=1e4,n.visible=!1,{mesh:n,uniforms:e}}async function h({scene:a,world:s,sun:h,renderer:ue,crt:g,ui:_,micraTemplate:v,citiTemplate:y,grid:b,chase:x,rivalPortrait:S,showCourse:de,chooseStarter:fe}){let C=matchMedia(`(prefers-reduced-motion: reduce)`).matches,w=se(C),{state:T}=w,{timing:E,camera:D,rivalLandingProgress:pe}=m,O=new n().copy(b[0]).lerp(b[1],.5),k=new l(D.fov,1,.1,2600),A=new n(-Math.sin(b[0].heading),0,Math.cos(b[0].heading)),me=O.clone().addScaledVector(A,-D.distance);me.y+=D.height;let j=O.clone(),M=new n;j.y+=D.aimHeight;let N=A.clone().cross(t.DEFAULT_UP),[he,ge]=[...b].sort((e,t)=>(e.x-t.x)*N.x+(e.z-t.z)*N.z),P=new u,F=le();P.add(F.mesh);let I=[`micra`,`citi`];function L(e,t,i){let a=te(t);ie(a,i),a.visible=!0;let s=a.getObjectByName(`body`);for(let e of s.children.filter(e=>e.name.startsWith(`wheel_`)))a.attach(e);let c=new ee,l={value:0};a.traverse(e=>{e instanceof r&&(e.material.stencilWrite=!0,e.material.stencilWriteMask=2,e.material.stencilRef=2,e.material.stencilZPass=o,e.userData.outlineColor=c,e.userData.outlineSelected=l)}),e===`micra`&&ne(a,`k10_city_plain`);let u=ae(a,h);return u.root.visible=!0,P.add(a,u.root),u.update(),{root:a,body:s,lane:i,restY:s.position.y,restRoll:s.rotation.z,restPitch:s.rotation.x,roof:oe(t),screenRoof:new n,ink:c,selected:l,shadow:u,age:1,start:0,travel:0}}let R={micra:L(`micra`,v,he),citi:L(`citi`,y,ge)},z=R.micra.body.localToWorld(R.micra.roof.clone());z.lerp(R.citi.body.localToWorld(R.citi.roof.clone()),.5);let _e=O.clone().addScaledVector(A,12),B=new n,V=()=>T.selected===`micra`?`citi`:`micra`,H=new c,U=new i,{damp:ve,smootherstep:W}=f,G=0,K=0,q=ce(_,C,ke),J=new d,Y=new d,X=new n,ye=new n,be=new n,xe=0;function Se(){let{root:e,lane:t}=R[T.selected];x.reset(t),x.follow(t,!1,0),x.camera.getWorldPosition(X),J.setFromVector3(B.subVectors(k.position,e.position)),Y.setFromVector3(B.subVectors(X,e.position));let n=T.selected===`micra`?-1:1;xe=n*f.euclideanModulo(n*(Y.theta-J.theta),Math.PI*2),be.copy(M),x.camera.getWorldDirection(ye).multiplyScalar(Y.radius).add(X)}function Ce(e){let{lerp:t}=f,n=R[T.selected].root.position;k.position.setFromSphericalCoords(t(J.radius,Y.radius,e),t(J.phi,Y.phi,e),J.theta+xe*e).add(n),k.lookAt(M.lerpVectors(be,ye,e)),k.fov=t(D.fov,x.camera.fov,e),k.zoom=t(k.aspect/(390/844),x.camera.zoom,e),k.far=t(2600,x.camera.far,e),k.updateProjectionMatrix()}function Z(e,t){let n=R[e];n.start=n.body.position.y-n.restY,n.travel=t,n.age=0}function we(e){for(let t of I){let n=R[t];if(n.age>=.8||(n.age+=e,C))continue;let r=n.age*19,i=n.age>=.8?0:Math.exp(-9*n.age)*(n.start*Math.cos(r)-n.travel*Math.sin(r));n.body.position.y=n.restY+i,n.body.rotation.z=n.restRoll+i*(t===`micra`?.2:-.2),n.body.rotation.x=n.restPitch+i*.12,n.shadow.update()}}function Te(e){let{phase:t,selected:n,elapsed:r}=T,i=w.splitProgress;if(t===`chase`||t===`done`){Ce(t===`done`?1:W(r,0,E.chase));return}if(k.position.copy(me),M.copy(j),!C){let a=n?n===`micra`?-1:1:0;K=ve(K,a,5.5,e);let o=W(i,0,(E.panelsAt+E.panels*.5)/E.claim),s=1-o,c=t===`confirm`?W(r,0,E.confirm):t===`selection`?0:s,l=Math.sin(G*1.1);k.position.addScaledVector(A,.27*c).addScaledVector(N,.035*K*s+.012*Math.sin(G*.8)),k.position.y+=.012*l-.025*c,M.addScaledVector(N,.035*K*s+.14*a*c),M.y+=(.004+.012*o)*l+.045*c}k.lookAt(M),k.updateMatrixWorld(!0);for(let e of I){let t=R[e];t.body.localToWorld(t.screenRoof.copy(t.roof)).project(k)}B.copy(z).project(k),F.uniforms.seam.value.set((1+B.x)/2,(1+B.y)/2),F.uniforms.groundY.value=(1+B.copy(_e).project(k).y)/2}function Ee(){let{phase:e,elapsed:t,selected:n}=T;if(e===`chase`||e===`done`){S.draw(k);return}if(_.ctx.save(),_.ctx.globalAlpha*=1-f.smoothstep(w.worldProgress,0,.8),(e===`selection`||e===`confirm`&&t<.3)&&q.selection(n,e===`confirm`?t:-1,De,Oe),n&&e!==`selection`){let r=e===`confirm`&&!C?(t-E.playerPortrait)/E.portrait:1;q.playerPortrait(R[n].screenRoof,r)}_.ctx.restore(),S.draw(k,w.rivalPortraitProgress,W(w.worldProgress,0,1),w.tauntProgress),(e===`chosen`||e===`claimed`||e===`taunt`)&&q.continuePrompt(t,!1,e===`taunt`),(e===`claim`||e===`world`)&&t<.16&&q.continuePrompt(t,!0,e===`world`)}function Q(){let t=T.phase===`selection`,n=w.splitProgress>=0;F.mesh.visible=n&&w.worldProgress<1,F.uniforms.playerLeft.value=T.selected===`micra`,s.visible=T.phase!==`claimed`&&T.phase!==`taunt`,p.value=t?3.3:0;for(let t of I){let r=R[t],i=T.selected===t;r.ink.set(i?e.white:e.shadow),r.selected.value=Number(i),r.shadow.root.renderOrder=n?1:-1}_.canvas.dataset.ftuePhase=T.phase,_.canvas.dataset.ftueCar=T.selected??``;let r=`Choose Micra Super Turbo or Citi Turbo II. Use Left or Right to select and Enter to choose`;if(T.selected){let e=m.cars[T.selected].name;r=t?`${e} selected. Choose to confirm`:`You with ${e}`,(T.phase===`claimed`||T.phase===`taunt`)&&(r+=`. Rival with ${m.cars[V()].name}`),T.phase===`taunt`&&(r+=`. Rival says “${m.taunt.join(` `)}” Tap to race`),(T.phase===`world`||T.phase===`chase`)&&(r+=`. Moving to the starting grid`)}(T.phase===`chosen`||T.phase===`claimed`)&&(r+=`. Tap to continue`),_.show(r,Ee)}function De(e){T.paused||T.phase!==`selection`||(T.selected||q.arm(),w.select(e),Z(e,.052),Q())}function Oe(){if(!w.choose())return;fe(m.cars[T.selected].model);let e=V();S.follow(R[e].root,e===`micra`?v:y),Z(T.selected,.07),Q()}function ke(){w.continue()&&(T.phase===`world`&&de(),Q())}function $(){let e=Math.min(innerWidth,innerHeight);g.resize({width:e,height:innerHeight,pixelRatio:devicePixelRatio}),k.aspect=e/innerHeight,k.zoom=k.aspect/(390/844),F.uniforms.aspect.value=k.aspect,k.updateProjectionMatrix(),Te(0),_.resize(e,innerHeight)}function Ae(e){if(T.phase!==`selection`||e.button!==0||!e.isPrimary)return;let t=_.canvas.getBoundingClientRect();U.set(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),H.setFromCamera(U,k);let n=H.intersectObjects([R.micra.root,R.citi.root],!0)[0];n&&_.tapButton(R.micra.root.getObjectById(n.object.id)?`micra`:`citi`)}function je(e){e.repeat||e.defaultPrevented||T.paused||(T.phase===`selection`&&(e.code===`ArrowLeft`||e.code===`ArrowRight`)?(e.preventDefault(),_.tapButton(e.code===`ArrowLeft`?`micra`:`citi`)):(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),_.tapButton(T.phase===`selection`?`choose`:`continue`)))}let Me=s.getObjectByName(`Racers`);return Me.visible=!1,a.add(P),$(),F.mesh.visible=!0,await g.compile(a,k,{preloadOutlines:!0}),F.mesh.visible=!1,async function(){let e=new AbortController,t={signal:e.signal},n=!0,i=performance.now();function o(){w.pause(!n||document.hidden),_.cancelPress(),i=performance.now()}window.addEventListener(`blur`,()=>{n=!1,o()},t),window.addEventListener(`focus`,()=>{n=!0,o()},t),document.addEventListener(`visibilitychange`,o,t),window.addEventListener(`resize`,$,t),_.canvas.addEventListener(`pointerdown`,Ae,t),_.canvas.addEventListener(`keydown`,je,t),$(),Q(),_.canvas.focus({preventScroll:!0}),await new Promise(e=>{ue.setAnimationLoop(t=>{let n=Math.min((t-i)/1e3,.05);if(i=t,T.paused)return;let r=T.phase,o=w.rivalPortraitProgress,s=q.moving;w.update(n),G+=n,r===`world`&&T.phase!==`world`&&Se(),r===`claim`&&o<pe&&w.rivalPortraitProgress>=pe&&Z(V(),.06),we(n),Te(n),q.update(n);let c=T.selected?R[T.selected].age:1;re.value=T.phase===`selection`&&!C?7.7*Math.max(0,1-c/.24)**3:0,F.uniforms.lineProgress.value=C?1:w.lineProgress,F.uniforms.panelProgress.value=C?Number(w.panelProgress>=0):w.panelProgress,F.uniforms.opacity.value=1-W(w.worldProgress,0,1),F.uniforms.time.value=C?0:G,g.render(a,k),r===T.phase?(T.phase!==`selection`||s)&&_.draw():Q(),T.phase===`done`&&e()})}),ue.setAnimationLoop(null),e.abort(),_.show(`Archway Coast`,()=>{}),delete _.canvas.dataset.ftuePhase,delete _.canvas.dataset.ftueCar,p.value=re.value=0,s.visible=!0,Me.visible=!0,a.remove(P);for(let e of I)R[e].shadow.root.traverse(e=>{e instanceof r&&e.material.dispose()}),R[e].root.traverse(e=>{e instanceof r&&e.material.dispose()});return F.mesh.material.dispose(),F.mesh.geometry.dispose(),m.cars[T.selected].model}}export{h as prepareFtue};