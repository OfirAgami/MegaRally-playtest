import{Dr as e,Dt as t,It as n,O as r,Or as i,Qn as a,Yn as o,_r as s,fr as c,o as l}from"./three.core-B28dOmfs.js";import{g as u}from"./handling-B1UsIOGw.js";import{t as d}from"./GLTFLoader-B7i7vNy7.js";var f=`/MegaRally-playtest/assets/boxer_rx-plain-CoxR6Ruc.png`,p=`/MegaRally-playtest/assets/boxer_rx-street-DclgnpO2.png`,m=`/MegaRally-playtest/assets/delta_evo-plain-DzgymFi0.png`,h=`/MegaRally-playtest/assets/delta_evo-street-17dVVvLH.png`,g=`/MegaRally-playtest/assets/force_wrc-plain-ClpjdviP.png`,_=`/MegaRally-playtest/assets/force_wrc-street-Z3lOo0Uq.png`,v=`/MegaRally-playtest/assets/k10_city-plain-C5JT7wwY.png`,y=`/MegaRally-playtest/assets/k10_city-street-BkaARWPE.png`,b=`/MegaRally-playtest/assets/leon26-plain-CJEM-5D-.png`,x=`/MegaRally-playtest/assets/leon26-street-CjR7sPzh.png`,S=`/MegaRally-playtest/assets/miata-graphic-D5ehbgns.png`,C=`/MegaRally-playtest/assets/rs_turbo-plain-Cy7bIsY9.png`,w=`/MegaRally-playtest/assets/rs_turbo-street-CohsQXaL.png`,T={citi_turbo_ii:{citi_turbo_ii_rally:`Stock`},lancia:{lancia_rally:`Rally`},skyline_r34:{skyline_r34_rally:`Bayside Blue`},boxer_rx:{boxer_rx_rally:`Rally`,boxer_rx_street:`Street`,boxer_rx_plain:`Plain`},delta_evo:{delta_evo_rally:`Rally`,delta_evo_street:`Street`,delta_evo_plain:`Plain`},force_wrc:{force_wrc_rally:`Rally`,force_wrc_street:`Street`,force_wrc_plain:`Plain`},k10_city:{k10_city_rally:`Rally`,k10_city_street:`Street`,k10_city_plain:`Plain`},leon26:{leon26_rally:`Rally`,leon26_street:`Street`,leon26_plain:`Plain`},rs_turbo:{rs_turbo_rally:`Rally`,rs_turbo_street:`Street`,rs_turbo_plain:`Plain`},peugeot_205:{peugeot_205_rally:`White`},miata:{miata_rally:`Yellow`,miata_graphic:`Graphic`}},E={citi_turbo_ii:new URL(`/MegaRally-playtest/assets/citi_turbo_ii-egS8MwyF.glb`,``+import.meta.url),miata:new URL(`/MegaRally-playtest/assets/miata-CR9SOb6e.glb`,``+import.meta.url),peugeot_205:new URL(`/MegaRally-playtest/assets/peugeot_205-CiQyu3Xw.glb`,``+import.meta.url),lancia:new URL(`/MegaRally-playtest/assets/car-Dt0X9sdc.glb`,``+import.meta.url),boxer_rx:new URL(`/MegaRally-playtest/assets/boxer_rx-CD3TvZEn.glb`,``+import.meta.url),delta_evo:new URL(`/MegaRally-playtest/assets/delta_evo-BYGO-pJo.glb`,``+import.meta.url),force_wrc:new URL(`/MegaRally-playtest/assets/force_wrc-DZtATsyf.glb`,``+import.meta.url),k10_city:new URL(`/MegaRally-playtest/assets/k10_city-ByuKYE7p.glb`,``+import.meta.url),leon26:new URL(`/MegaRally-playtest/assets/leon26-CfUcx38X.glb`,``+import.meta.url),rs_turbo:new URL(`/MegaRally-playtest/assets/rs_turbo-mYoew1Ed.glb`,``+import.meta.url),skyline_r34:new URL(`/MegaRally-playtest/assets/skyline_r34-D8b0qKG8.glb`,``+import.meta.url)},D={lancia:`Starter Hatchback`,k10_city:`Nissan Micra Super Turbo`,peugeot_205:`Peugeot 205 GTI`,miata:`Mazda MX-5 Miata`,delta_evo:`Lancia Delta Integrale`,rs_turbo:`Ford Escort RS Cosworth`,skyline_r34:`Nissan Skyline GT-R R34`,boxer_rx:`Subaru Impreza WRC`,leon26:`Peugeot 206 WRC`,force_wrc:`Ford Focus WRC`,citi_turbo_ii:`Citi Turbo II`},O=Object.keys(D),k=e=>e!==null&&Object.hasOwn(D,e),A={citi_turbo_ii:`Citi Turbo II paint and trim`,skyline_r34:`BNR34 Bayside Blue`,miata:`carPaint`,peugeot_205:`carPaint.002`,lancia:`Lancia paint`,boxer_rx:`BoxerRXBodyMat`,delta_evo:`DeltaEvoBodyMat`,force_wrc:`BakeMat`,k10_city:`K10CityTurboBody`,leon26:`LeonBodyMat`,rs_turbo:`RSTurboBodyMat`},j=new Map;async function M(e=`lancia`){let t=Object.assign({"../assets/designersoup/textures/boxer_rx-plain.png":f,"../assets/designersoup/textures/boxer_rx-street.png":p,"../assets/designersoup/textures/delta_evo-plain.png":m,"../assets/designersoup/textures/delta_evo-street.png":h,"../assets/designersoup/textures/force_wrc-plain.png":g,"../assets/designersoup/textures/force_wrc-street.png":_,"../assets/designersoup/textures/k10_city-plain.png":v,"../assets/designersoup/textures/k10_city-street.png":y,"../assets/designersoup/textures/leon26-plain.png":b,"../assets/designersoup/textures/leon26-street.png":x,"../assets/designersoup/textures/miata-graphic.png":S,"../assets/designersoup/textures/rs_turbo-plain.png":C,"../assets/designersoup/textures/rs_turbo-street.png":w}),r=Object.keys(T[e]).filter(t=>t!==`${e}_rally`),[{scene:i},a]=await Promise.all([new d().loadAsync(E[e].href),Promise.all(r.map(async r=>{let i=r.slice(e.length+1),a=t[`../assets/designersoup/textures/${e}-${i}.png`],s=await new c().loadAsync(a);return s.flipY=!1,s.colorSpace=o,s.magFilter=s.minFilter=n,s.generateMipmaps=!1,[r,s]}))]);return P(i,e,Object.fromEntries(a))}function N(t){let n=t.getObjectByName(`body`),r=[`wheel_0`,`wheel_1`,`wheel_2`,`wheel_3`].map(e=>t.getObjectByName(e)),i=r.map(e=>{e.rotation.order=`YXZ`;let t=new l().setFromObject(e);return(t.max.y-t.min.y)/2}),a=new l().setFromObject(t),o=a.getSize(new e),s=a.getCenter(new e),c={halfWidth:o.x/2,halfLength:o.z/2,centerX:s.x,centerZ:s.z};function u(e,t){r.forEach((n,r)=>{n.rotation.x-=e*t/i[r]})}return{root:t,body:n,wheels:r,wheelRadii:i,frontWheels:r.slice(0,2),bounds:a,footprint:c,spinWheels:u}}function P(e,c,l={}){for(let[e,t]of Object.entries(l))j.set(e,t);let d=new Map,f=N(e);return e.traverse(e=>{if(!(e instanceof t))return;e.layers.enable(1),e.receiveShadow=!0;let l=e.material;if(e.userData.liveryBody=c!==void 0&&l.name===A[c]&&!e.name.startsWith(`wheel_`),c===`lancia`&&l.name!==`Lancia paint`)return;let p=l.map??d.get(l);if(!p){let e=l.color.clone().convertLinearToSRGB();p=new r(new Uint8Array([Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255),Math.round(l.opacity*255)]),1,1),p.colorSpace=o,d.set(l,p)}e.userData.liveryBody&&j.set(`${c}_rally`,p),p.magFilter=p.minFilter=n,p.generateMipmaps=!1,p.needsUpdate=!0,p.updateMatrix();let m=e.matrixWorld.elements;e.material=new a({lights:!0,side:l.side,alphaTest:l.alphaTest,transparent:l.transparent,depthWrite:l.depthWrite,uniforms:{...s.clone(u.lights),map:{value:p},uvTransform:{value:p.matrix},alphaCutoff:{value:l.alphaTest},opacity:{value:1},bodyHeight:{value:new i(m[1],m[5],m[9],m[13]).divideScalar(f.bounds.max.y)},finishMap:{value:p},painted:{value:e.userData.liveryBody}},vertexShader:`
        #include <common>
        #include <shadowmap_pars_vertex>
        uniform mat3 uvTransform;
        uniform vec4 bodyHeight;
        varying vec2 vUv;
        varying vec3 vNormal, vView;
        varying float vHeight;
        void main() {
          vUv = (uvTransform * vec3(uv, 1.)).xy;
          vec3 transformedNormal = normalize(normalMatrix * normal);
          vec4 worldPosition = modelMatrix * vec4(position, 1.);
          vNormal = transformedNormal;
          vView = -(viewMatrix * worldPosition).xyz;
          vHeight = dot(bodyHeight, vec4(position, 1.));
          #include <shadowmap_vertex>
          vec3 relative = worldPosition.xyz - cameraPosition;
          worldPosition.xyz = mix(worldPosition.xyz, floor(relative / .1 + .5) * .1 + cameraPosition, .1);
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,fragmentShader:`
        #include <common>
        #include <bsdfs>
        #include <lights_pars_begin>
        #include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        uniform sampler2D map, finishMap;
        uniform float alphaCutoff, opacity;
        uniform bool painted;
        varying vec2 vUv;
        varying vec3 vNormal, vView;
        varying float vHeight;
        // Keep the track's light colors at a consistent arcade brightness.
        vec3 tint(vec3 color) { return color / max3(color); }
        void main() {
          vec4 texel = texture2D(map, vUv);
          if (texel.a < alphaCutoff) discard;
          vec3 n = normalize(vNormal), view = normalize(vView);
          #if NUM_DIR_LIGHTS > 0
            vec3 sun = directionalLights[0].direction;
            vec3 sunlight = .30 + .84 * tint(directionalLights[0].color);
          #else
            vec3 sun = normalize(mat3(viewMatrix) * vec3(-5., 7., 3.));
            vec3 sunlight = vec3(1.14, 1.03, .91);
          #endif
          #if NUM_HEMI_LIGHTS > 0
            vec3 skylight = tint(hemisphereLights[0].skyColor);
          #else
            vec3 skylight = vec3(.76, .84, 1.);
          #endif
          float sunlit = getShadowMask();
          float facing = max(dot(n, sun), 0.);
          vec3 shade = vec3(.45, .50, .58) * skylight;
          vec3 light = mix(shade, sunlight, sunlit * (.24 + .76 * facing));
          vec3 color = texel.rgb * light * mix(.52, 1., smoothstep(.09, .56, vHeight));

          // The original atlas keeps the same window and trim mask on dark liveries.
          if (painted) {
            vec3 base = texture2D(finishMap, vUv).rgb;
            float value = max3(base);
            float glass = smoothstep(.53, .60, vHeight)
              * smoothstep(.001, .004, value) * (1. - smoothstep(.055, .11, value));
            float glassTint = .011 + .015 * smoothstep(.62, .95, vHeight);
            color += glass * vec3(.40, .65, 1.) * skylight * glassTint * (.45 + .55 * sunlit);

            float paint = (1. - glass) * smoothstep(.04, .14, value);
            float glint = smoothstep(.991, .998, dot(reflect(-view, n), sun));
            color += sunlight * sunlit * glint * paint * .0525;
          }
          gl_FragColor = vec4(color, texel.a * opacity);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `})}),f}function F(e,n){e.traverse(e=>{e instanceof t&&e.userData.liveryBody&&(e.material.uniforms.map.value=j.get(n))})}function I(e){let n=e.clone(!0);return n.traverse(e=>{if(!(e instanceof t&&e.material instanceof a))return;let n=e.material;e.material=n.clone(),e.material.uniforms.map.value=n.uniforms.map.value,e.material.uniforms.finishMap=n.uniforms.finishMap}),n}export{k as a,I as i,O as n,M as o,N as r,T as s,F as t};