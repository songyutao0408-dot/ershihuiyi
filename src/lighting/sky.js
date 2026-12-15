import { Sky } from 'three/addons/objects/Sky.js'
import { Scene, WebGLCubeRenderTarget, CubeCamera, HalfFloatType, Vector3, MathUtils, Color } from 'three'
export function direction(bearing, altitude) {
  const a = MathUtils.degToRad(bearing),
    b = MathUtils.degToRad(altitude)
  return new Vector3(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b))
}

// Keep the Sky scattering model and noise functions. Two different cloud
// heights give the lower clouds parallax against the high streaks as they drift.
const cloudLight = /* glsl */ `
  float h = max(direction.y,0.);
  float toward = max(cosTheta,0.);
  float r = length(direction - vSunDirection);
  float low = 1.-smoothstep(.24,.6,vSunDirection.y);
  float aureole = exp(-r*5.);
  vec3 scattering = texColor / (1. + texColor);
  float heightMix = smoothstep(.035,.60,h);
  vec3 air = mix(horizon * .91,zenith,heightMix);
  air = mix(air, scattering, night ? 0. : .29);
  vec3 glow = mix(vec3(1.,.87,.67),sunTint,low);
  if(night){
    air = mix(horizon*.83,zenith,smoothstep(.0,.52,h));
    air += vec3(.14,.225,.45)*(exp(-r*7.)+.86*exp(-r*29.));
  } else {
    air += glow * (aureole * .91 + 2.4*exp(-r*31.)) * showSunDisc;
    air += glow * low * (.10 + .38*toward*toward) * exp(-5.2*h);
  }

  // Project the view ray to a gently curved cloud layer. Avoid a singular
  // horizon and keep the pattern anchored when orbiting or looking straight up.
  vec2 plane = direction.xz / sqrt(h*h+.021);
  vec2 wind = vec2(1.,.77)*time*.0023;
  vec2 uvLow = (plane-wind)*vec2(1.18,1.87)+vec2(8.92,-3.3);
  float field = fbm(uvLow, time*.0009)+noise(uvLow*13.7)*.076;
  float banks = noise(uvLow*.41);
  float density = field*.52 + banks*.26 + cloudCoverage;
  float cover = smoothstep(.41,.77,density) * smoothstep(.025,.2,h);
  float feather = smoothstep(.03,.63,fbm((plane-wind*.52)*vec2(.64,3.91),0.))*smoothstep(.03,.29,h);
  float edge = 4.*cover*(1.-cover);
  float backlight = pow(toward,6.);
  float silver = .18 + .42*backlight;
  vec3 shade = mix(zenith*.74,horizon*.63,1.-heightMix);
  vec3 sunlit = mix(vec3(1.48,1.68,1.81),cloudTint*(.99+backlight),low);
  vec3 cloud = mix(shade,sunlit,clamp(.64-.32*field+.26*banks,.18,.93));
  cloud += sunlit * edge * silver;
  if(night){
    cloud = air*.42+vec3(.012,.019,.034)*(.6+edge*3.*aureole);
    vec3 grid=direction*112.;
    vec3 cell=floor(grid);
    vec3 hash=fract(cell*vec3(.1031,.11369,.13787));
    hash+=dot(hash,hash.yzx+19.19);
    float seed=fract((hash.x+hash.y)*hash.z);
    vec3 center=.25+.5*fract(hash*hash.yzx);
    float dist=length(fract(grid)-center);
    float star=exp(-dist*dist*mix(225.,76.,seed))*step(.64,seed);
    air+=mix(vec3(.73,.82,1.),vec3(1.,.87,.68),seed)*star*(.28+3.*pow(seed,16.))*smoothstep(.08,.38,h)*showSunDisc;
  }
  air = mix(air,night?cloud:sunlit,feather*(night?.17:.24));
  air = mix(air,cloud,cover*(night?.72:.92));
  float disc = 1.-smoothstep(.014,.0165,r);
  vec3 discLight = night?vec3(2.3,2.9,3.4):vec3(9.,6.7,3.05);
  air += discLight*disc*showSunDisc*(1.-.96*cover)*(1.-.32*feather);
  gl_FragColor = vec4(mix(horizon,air,smoothstep(-.02,.085,direction.y)),1.);
`

export function firmament(scene, renderer) {
  const sky = new Sky(),
    m = sky.material,
    u = m.uniforms
  sky.scale.setScalar(300)
  sky.frustumCulled = false
  sky.renderOrder = -10
  u.night = { value: false }
  for (const key of ['horizon', 'zenith', 'sunTint', 'cloudTint']) u[key] = { value: new Color() }
  const shader = m.fragmentShader
  m.fragmentShader =
    'uniform bool night; uniform vec3 horizon,zenith,sunTint,cloudTint;\n' +
    shader.slice(0, shader.indexOf('// Clouds')) +
    cloudLight +
    shader.slice(shader.indexOf('#include <tonemapping_fragment>'))
  scene.add(sky)
  const env = new Scene(),
    copy = sky.clone(false)
  copy.material = m
  env.add(copy)
  const cache = new Map()
  return {
    sky,
    advance(seconds) {
      u.time.value = seconds
    },
    update(p) {
      const night = p.id === 'night'
      u.night.value = night
      u.sunPosition.value.copy(direction(p.bearing, p.altitude))
      u.horizon.value.set(p.mist)
      u.zenith.value.set(p.zenith)
      u.cloudTint.value.set(p.cloud)
      u.sunTint.value.set(p.sun)
      u.turbidity.value = p.id === 'noon' ? 3 : 7
      u.rayleigh.value = p.id === 'noon' ? 1.8 : 2.7
      u.cloudCoverage.value = night ? 0.29 : 0.44
      if (!cache.has(p.id)) {
        const target = new WebGLCubeRenderTarget(32, { type: HalfFloatType })
        const camera = new CubeCamera(0.1, 500, target)
        const { value: time } = u.time
        u.time.value = 0
        u.showSunDisc.value = 0
        const mie = u.mieCoefficient.value
        u.mieCoefficient.value = 0.0006
        try {
          camera.update(renderer, env)
        } finally {
          u.mieCoefficient.value = mie
          u.showSunDisc.value = 1
          u.time.value = time
        }
        cache.set(p.id, target)
      }
      scene.environment = cache.get(p.id).texture
      scene.environmentIntensity = night ? 0.19 : 0.26
    },
  }
}
