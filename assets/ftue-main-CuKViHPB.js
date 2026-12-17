import{f as e}from"./redline-D6cgLEoa.js";import{Bn as t,Ct as n,Et as r,Ht as i,In as a,K as o,Tr as s,Wt as c,Xn as l,ar as u,h as ee,wr as te,zt as ne}from"./three.core-He-MGhLp.js";import{i as re,t as ie}from"./car-model-CGouO4Yf.js";import{n as d,t as f}from"./car-outline-ZVsiUU5R.js";import{f as ae}from"./track-CqfInPv8.js";import{r as oe}from"./roadside-DUElXmAS.js";import{t as se}from"./racer-avatar-BC46IEFn.js";import{i as p,r as ce,t as le}from"./ftue-hud-CcMyD0s6.js";function ue(){let e={lineProgress:{value:0},panelProgress:{value:0},groundY:{value:.5},playerLeft:{value:!0},seam:{value:new te(.5,.5)},opacity:{value:1},time:{value:0},aspect:{value:1}},t=new l({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,stencilWrite:!0,stencilRef:2,stencilFuncMask:2,stencilWriteMask:0,stencilFunc:517,vertexShader:`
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
    `}),n=new r(new c(2,2),t);return n.frustumCulled=!1,n.renderOrder=1e4,n.visible=!1,{mesh:n,uniforms:e}}async function m({scene:c,world:l,sun:m,renderer:de,crt:h,ui:g,micraTemplate:_,citiTemplate:fe,grid:v,chase:y,rivalPortrait:b,showCourse:pe,chooseStarter:me}){let x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=ce(x),{state:C}=S,{timing:w,camera:T,rivalLandingProgress:E}=p,D=new s().copy(v[0]).lerp(v[1],.5),O=new i(T.fov,1,.1,2600),k=new s(-Math.sin(v[0].heading),0,Math.cos(v[0].heading)),A=D.clone().addScaledVector(k,-T.distance);A.y+=T.height;let j=D.clone(),M=new s;j.y+=T.aimHeight;let N=k.clone().cross(ne.DEFAULT_UP),[he,ge]=[...v].sort((e,t)=>(e.x-t.x)*N.x+(e.z-t.z)*N.z),P=new o,F=ue();P.add(F.mesh);let I=[`micra`,`citi`];function L(e,n,i){let a=re(n);ae(a,i),a.visible=!0;let o=a.getObjectByName(`body`);for(let e of o.children.filter(e=>e.name.startsWith(`wheel_`)))a.attach(e);let c=new ee,l={value:0};a.traverse(e=>{e instanceof r&&(e.material.stencilWrite=!0,e.material.stencilWriteMask=2,e.material.stencilRef=2,e.material.stencilZPass=t,e.userData.outlineColor=c,e.userData.outlineSelected=l)}),e===`micra`&&ie(a,`k10_city_plain`);let u=oe(a,m);return u.root.visible=!0,P.add(a,u.root),u.update(),{root:a,body:o,lane:i,restY:o.position.y,restRoll:o.rotation.z,restPitch:o.rotation.x,roof:se(n),screenRoof:new s,ink:c,selected:l,shadow:u,age:1,start:0,travel:0}}let R={micra:L(`micra`,_,he),citi:L(`citi`,fe,ge)},z=R.micra.body.localToWorld(R.micra.roof.clone());z.lerp(R.citi.body.localToWorld(R.citi.roof.clone()),.5);let _e=D.clone().addScaledVector(k,12),B=new s,V=()=>C.selected===`micra`?`citi`:`micra`,H=new a,U=new te,{damp:ve,smootherstep:W}=n,G=0,K=0,q=le(g,x,ke),J=new u,Y=new u,X=new s,ye=new s,be=new s,xe=0;function Se(){let{root:e,lane:t}=R[C.selected];y.reset(t),y.follow(t,!1,0),y.camera.getWorldPosition(X),J.setFromVector3(B.subVectors(O.position,e.position)),Y.setFromVector3(B.subVectors(X,e.position));let r=C.selected===`micra`?-1:1;xe=r*n.euclideanModulo(r*(Y.theta-J.theta),Math.PI*2),be.copy(M),y.camera.getWorldDirection(ye).multiplyScalar(Y.radius).add(X)}function Ce(e){let{lerp:t}=n,r=R[C.selected].root.position;O.position.setFromSphericalCoords(t(J.radius,Y.radius,e),t(J.phi,Y.phi,e),J.theta+xe*e).add(r),O.lookAt(M.lerpVectors(be,ye,e)),O.fov=t(T.fov,y.camera.fov,e),O.zoom=t(O.aspect/(390/844),y.camera.zoom,e),O.far=t(2600,y.camera.far,e),O.updateProjectionMatrix()}function Z(e,t){let n=R[e];n.start=n.body.position.y-n.restY,n.travel=t,n.age=0}function we(e){for(let t of I){let n=R[t];if(n.age>=.8||(n.age+=e,x))continue;let r=n.age*19,i=n.age>=.8?0:Math.exp(-9*n.age)*(n.start*Math.cos(r)-n.travel*Math.sin(r));n.body.position.y=n.restY+i,n.body.rotation.z=n.restRoll+i*(t===`micra`?.2:-.2),n.body.rotation.x=n.restPitch+i*.12,n.shadow.update()}}function Te(e){let{phase:t,selected:n,elapsed:r}=C,i=S.splitProgress;if(t===`chase`||t===`done`){Ce(t===`done`?1:W(r,0,w.chase));return}if(O.position.copy(A),M.copy(j),!x){let a=n?n===`micra`?-1:1:0;K=ve(K,a,5.5,e);let o=W(i,0,(w.panelsAt+w.panels*.5)/w.claim),s=1-o,c=t===`confirm`?W(r,0,w.confirm):t===`selection`?0:s,l=Math.sin(G*1.1);O.position.addScaledVector(k,.27*c).addScaledVector(N,.035*K*s+.012*Math.sin(G*.8)),O.position.y+=.012*l-.025*c,M.addScaledVector(N,.035*K*s+.14*a*c),M.y+=(.004+.012*o)*l+.045*c}O.lookAt(M),O.updateMatrixWorld(!0);for(let e of I){let t=R[e];t.body.localToWorld(t.screenRoof.copy(t.roof)).project(O)}B.copy(z).project(O),F.uniforms.seam.value.set((1+B.x)/2,(1+B.y)/2),F.uniforms.groundY.value=(1+B.copy(_e).project(O).y)/2}function Ee(){let{phase:e,elapsed:t,selected:r}=C;if(e===`chase`||e===`done`){b.draw(O);return}if(g.ctx.save(),g.ctx.globalAlpha*=1-n.smoothstep(S.worldProgress,0,.8),(e===`selection`||e===`confirm`&&t<.3)&&q.selection(r,e===`confirm`?t:-1,De,Oe),r&&e!==`selection`){let n=e===`confirm`&&!x?(t-w.playerPortrait)/w.portrait:1;q.playerPortrait(R[r].screenRoof,n)}g.ctx.restore(),b.draw(O,S.rivalPortraitProgress,W(S.worldProgress,0,1),S.tauntProgress),(e===`chosen`||e===`claimed`||e===`taunt`)&&q.continuePrompt(t,!1,e===`taunt`),(e===`claim`||e===`world`)&&t<.16&&q.continuePrompt(t,!0,e===`world`)}function Q(){let t=C.phase===`selection`,n=S.splitProgress>=0;F.mesh.visible=n&&S.worldProgress<1,F.uniforms.playerLeft.value=C.selected===`micra`,l.visible=C.phase!==`claimed`&&C.phase!==`taunt`,d.value=t?3.3:0;for(let t of I){let r=R[t],i=C.selected===t;r.ink.set(i?e.white:e.shadow),r.selected.value=Number(i),r.shadow.root.renderOrder=n?1:-1}g.canvas.dataset.ftuePhase=C.phase,g.canvas.dataset.ftueCar=C.selected??``;let r=`Choose Micra Super Turbo or Citi Turbo II. Use Left or Right to select and Enter to choose`;if(C.selected){let e=p.cars[C.selected].name;r=t?`${e} selected. Choose to confirm`:`You with ${e}`,(C.phase===`claimed`||C.phase===`taunt`)&&(r+=`. Rival with ${p.cars[V()].name}`),C.phase===`taunt`&&(r+=`. Rival says “${p.taunt.join(` `)}” Tap to race`),(C.phase===`world`||C.phase===`chase`)&&(r+=`. Moving to the starting grid`)}(C.phase===`chosen`||C.phase===`claimed`)&&(r+=`. Tap to continue`),g.show(r,Ee)}function De(e){C.paused||C.phase!==`selection`||(C.selected||q.arm(),S.select(e),Z(e,.052),Q())}function Oe(){if(!S.choose())return;me(p.cars[C.selected].model);let e=V();b.follow(R[e].root,e===`micra`?_:fe),Z(C.selected,.07),Q()}function ke(){S.continue()&&(C.phase===`world`&&pe(),Q())}function $(){let e=Math.min(innerWidth,innerHeight);h.resize({width:e,height:innerHeight,pixelRatio:devicePixelRatio}),O.aspect=e/innerHeight,O.zoom=O.aspect/(390/844),F.uniforms.aspect.value=O.aspect,O.updateProjectionMatrix(),Te(0),g.resize(e,innerHeight)}function Ae(e){if(C.phase!==`selection`||e.button!==0||!e.isPrimary)return;let t=g.canvas.getBoundingClientRect();U.set(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),H.setFromCamera(U,O);let n=H.intersectObjects([R.micra.root,R.citi.root],!0)[0];n&&g.tapButton(R.micra.root.getObjectById(n.object.id)?`micra`:`citi`)}function je(e){e.repeat||e.defaultPrevented||C.paused||(C.phase===`selection`&&(e.code===`ArrowLeft`||e.code===`ArrowRight`)?(e.preventDefault(),g.tapButton(e.code===`ArrowLeft`?`micra`:`citi`)):(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),g.tapButton(C.phase===`selection`?`choose`:`continue`)))}let Me=l.getObjectByName(`Racers`);return Me.visible=!1,c.add(P),$(),F.mesh.visible=!0,await h.compile(c,O,{preloadOutlines:!0}),F.mesh.visible=!1,async function(){let e=new AbortController,t={signal:e.signal},n=!0,i=performance.now();function a(){S.pause(!n||document.hidden),g.cancelPress(),i=performance.now()}window.addEventListener(`blur`,()=>{n=!1,a()},t),window.addEventListener(`focus`,()=>{n=!0,a()},t),document.addEventListener(`visibilitychange`,a,t),window.addEventListener(`resize`,$,t),g.canvas.addEventListener(`pointerdown`,Ae,t),g.canvas.addEventListener(`keydown`,je,t),$(),Q(),g.canvas.focus({preventScroll:!0}),await new Promise(e=>{de.setAnimationLoop(t=>{let n=Math.min((t-i)/1e3,.05);if(i=t,C.paused)return;let r=C.phase,a=S.rivalPortraitProgress,o=q.moving;S.update(n),G+=n,r===`world`&&C.phase!==`world`&&Se(),r===`claim`&&a<E&&S.rivalPortraitProgress>=E&&Z(V(),.06),we(n),Te(n),q.update(n);let s=C.selected?R[C.selected].age:1;f.value=C.phase===`selection`&&!x?7.7*Math.max(0,1-s/.24)**3:0,F.uniforms.lineProgress.value=x?1:S.lineProgress,F.uniforms.panelProgress.value=x?Number(S.panelProgress>=0):S.panelProgress,F.uniforms.opacity.value=1-W(S.worldProgress,0,1),F.uniforms.time.value=x?0:G,h.render(c,O),r===C.phase?(C.phase!==`selection`||o)&&g.draw():Q(),C.phase===`done`&&e()})}),de.setAnimationLoop(null),e.abort(),g.show(`Archway Coast`,()=>{}),delete g.canvas.dataset.ftuePhase,delete g.canvas.dataset.ftueCar,d.value=f.value=0,l.visible=!0,Me.visible=!0,c.remove(P);for(let e of I)R[e].shadow.root.traverse(e=>{e instanceof r&&e.material.dispose()}),R[e].root.traverse(e=>{e instanceof r&&e.material.dispose()});return F.mesh.material.dispose(),F.mesh.geometry.dispose(),p.cars[C.selected].model}}export{m as prepareFtue};