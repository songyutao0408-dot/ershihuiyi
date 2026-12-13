import { Sky } from 'three/addons/objects/Sky.js'
import { Scene, WebGLCubeRenderTarget, CubeCamera, HalfFloatType, Vector3, MathUtils, Color } from 'three'
export function direction(bearing, altitude) {
  const a = MathUtils.degToRad(bearing),
    b = MathUtils.degToRad(altitude)
  return new Vector3(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b))
}

// Keep the sky fixed at infinity while orbiting. The procedural stars use
// direction, not screen coordinates, so they stay put when the camera turns.
export function firmament(scene, renderer) {
  const sky = new Sky(),
    m = sky.material,
    u = m.uniforms
  sky.scale.setScalar(300)
  sky.frustumCulled = false
  sky.renderOrder = -10
  u.night = { value: false }
  u.horizon = { value: new Color() }
  u.tint = { value: new Color() }
  m.fragmentShader =
    'uniform bool night; uniform vec3 horizon,tint;\n' +
    m.fragmentShader
      .replace(
        'gl_FragColor = vec4( texColor, 1.0 );',
        `
   // Limit the low sun's white halo while keeping the disc luminous.
   vec3 diffuse = texColor/(1.0+.52*texColor);
   texColor = diffuse*tint + sundiscColor;
   if (vSunDirection.y < .25 && !night) {
     float glow=(1.-smoothstep(.0,.55,direction.y))*.42;
     texColor=mix(texColor,horizon*1.24,glow);
   }
   if(night){
     texColor=mix(vec3(.046,.077,.18),vec3(.002,.006,.029),smoothstep(.0,.54,direction.y));
     vec3 s=direction*95.;
     vec3 cell=floor(s);
     float seed=fract(sin(dot(cell,vec3(23.12,46.65,112.1)))*4375.37);
     float radius=length(fract(s)-.5);
     float star=(1.-smoothstep(.008,.065+.106*seed,radius))*step(.67,seed);
     texColor+=vec3(.78,.88,1.)*star*(.5+4.*pow(seed,14.));
     texColor+=vec3(.24,.32,.54)*pow(max(cosTheta,0.),110.)+vec3(3.)*smoothstep(.99975,.99984,cosTheta);
   }
   texColor=mix(horizon,texColor,smoothstep(-.025,.13,direction.y));
   gl_FragColor=vec4(texColor,1.);

 `,
      )
      .replace(
        '#include <colorspace_fragment>',
        `
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(linearToOutputTexel(vec4(horizon,1.)).rgb,gl_FragColor.rgb,smoothstep(-.03,.04,direction.y));
 `,
      )
  scene.add(sky)
  const env = new Scene(),
    copy = sky.clone(false)
  copy.material = m
  env.add(copy)
  const cache = new Map()
  return {
    sky,
    update(p) {
      const night = p.id === 'night'
      u.night.value = night
      u.sunPosition.value.copy(direction(p.bearing, p.altitude))
      u.horizon.value.set(p.mist)
      u.tint.value.set(p.id === 'dawn' ? 0xffc7d5 : p.id === 'dusk' ? 0xffd5a0 : 0xffffff)
      u.turbidity.value = p.id === 'noon' ? 3 : 7
      u.rayleigh.value = p.id === 'noon' ? 1.8 : 2.7
      u.cloudCoverage.value = night ? 0 : 0.46
      if (!cache.has(p.id)) {
        const target = new WebGLCubeRenderTarget(32, { type: HalfFloatType })
        const camera = new CubeCamera(0.1, 500, target)
        u.showSunDisc.value = 0
        const mie = u.mieCoefficient.value
        u.mieCoefficient.value = 0.0006
        camera.update(renderer, env)
        u.mieCoefficient.value = mie
        u.showSunDisc.value = 1
        cache.set(p.id, target)
      }
      scene.environment = cache.get(p.id).texture
      scene.environmentIntensity = night ? 0.21 : 0.29
    },
  }
}
