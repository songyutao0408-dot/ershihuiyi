import { Color } from 'three'

// Integrate sunlight between the surface and the eye. Both endpoints use
// the same orthographic shadow projection, so interpolation is linear.
// Sampling the existing depth texture keeps beams behind opaque surfaces.
const declarations = /* glsl */ `
  uniform vec3 hazeLight;
  uniform float airDensity;
  uniform float bounce;
  #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
    uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
  #endif
`
const lighting = /* glsl */ `
  #if defined(USE_FOG) && defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
    float rayLength = length(vViewPosition);
    vec3 eyeRay = -vViewPosition / max(.001, rayLength);
    float forwardLight = max(0.,dot(eyeRay,directionalLights[0].direction));
    vec3 worldNormal = normal * mat3(viewMatrix);
    // Sky-facing surfaces stay cooler than the earth-facing planes.
    float groundFacing = .5-.5*worldNormal.y;
    vec3 soilLight = vec3(1.,.58,.31) * groundFacing;
    outgoingLight += diffuseColor.rgb * soilLight * bounce;
    if (airDensity>0. && rayLength>.65 && rayLength<24.){
      vec3 start = (directionalShadowMatrix[0] * vec4(cameraPosition,1.)).xyz;
      vec3 span = vDirectionalShadowCoord[0].xyz - start;
      float jitter = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float lightPath = 0.;
      for(int i=0;i<8;i++){
        vec3 q = start+span*((float(i)+jitter)/8.);
        lightPath += texture(directionalShadowMap[0],q);
      }
      float veil = (lightPath/8.) * airDensity * min(rayLength,12.) *
        (.12+1.28*pow(forwardLight,5.)) * (1.-smoothstep(14.,24.,rayLength));
      outgoingLight = mix(outgoingLight,hazeLight,veil);
    }
  #endif
`
export function scattering(root) {
  const hazeLight = { value: new Color() },
    airDensity = { value: 0 },
    bounce = { value: 0 }
  const materials = new Set()
  root.traverse((o) => {
    if (!o.isMesh || !o.receiveShadow || o.userData.skipAO) return
    for (const m of [o.material].flat()) {
      if (!m?.isMeshStandardMaterial || m.transparent || materials.has(m)) continue
      materials.add(m)
      const compile = m.onBeforeCompile
      const key = m.customProgramCacheKey()
      m.onBeforeCompile = function (s, renderer) {
        compile.call(this, s, renderer)
        Object.assign(s.uniforms, { hazeLight, airDensity, bounce })
        s.fragmentShader = s.fragmentShader
          .replace('void main() {', declarations + '\nvoid main() {')
          .replace('#include <opaque_fragment>', lighting + '\n#include <opaque_fragment>')
      }
      m.customProgramCacheKey = () => key + '-yard-air'
    }
  })
  return (p) => {
    hazeLight.value.set(p.sun)
    airDensity.value = p.id === 'dawn' ? 0.015 : p.id === 'dusk' ? 0.011 : 0
    bounce.value = p.id === 'night' ? 0.048 : p.id === 'noon' ? 0.098 : 0.115
  }
}
