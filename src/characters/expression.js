import { MathUtils, Vector3 } from 'three'

// Eye coordinates use the same 512-unit canvas as the portrait. Keeping
// iris and lids on the sculpted surface prevents gaps at oblique angles.
const eyes = /* glsl */ `
  vec2 portrait = vec2(vMapUv.x - .25, .5 - vMapUv.y) * 512.;
  vec2 eye = vec2(abs(portrait.x) - 29., portrait.y + 6.);
  float softEdge = clamp(.52 * length(fwidth(eye)), .38, 3.);
  if (abs(eye.x)<20. && abs(eye.y)<19.) {
    float u = eye.x/14.;
    float arch = max(0.,1.-u*u);
    float edge = 1.-smoothstep(13.-softEdge,15.+softEdge,abs(eye.x));
    float tilt = (opening < 9. ? .32 : -.72)*u;
    float bottom = tilt + (opening < 10. ? 3.6 : 4.1)*arch;
    float top = bottom - opening*(1.-expression.z)*arch*(1.+.09*u);
    float gap = min(eye.y-top,bottom-eye.y);
    float mask = smoothstep(-softEdge,softEdge,gap)*edge*(1.-expression.z*expression.z);
    vec2 point = eye - vec2(expression.x * sign(portrait.x)-.7,expression.y);
    float radius = length(point);
    vec3 iris = mix(vec3(.089,.039,.018),vec3(.009,.006,.005),smoothstep(4.2,6.,radius));
    iris *= .38+.62*smoothstep(2.,4.,radius);
    iris += (opening < 10. ? vec3(.53,.47,.4) : vec3(.72,.64,.51))*(1.-smoothstep(.35,1.4+softEdge,length(point-vec2(-2.1*sign(portrait.x),-1.4))));
    vec3 sclera = (opening < 10. ? vec3(.39,.337,.305) : vec3(.46,.394,.35))*(.66+.34*arch);
    float irisWidth = opening < 10. ? 7.6 : 7.25;
    vec3 eyeball = mix(iris,sclera,smoothstep(irisWidth-softEdge,irisWidth+softEdge,radius));
    eyeball *= .55+.45*smoothstep(0.,3.,eye.y-top);
    diffuseColor.rgb=mix(diffuseColor.rgb,eyeball,mask);
    diffuseColor.rgb *= 1.-.18*edge*exp(-.12*pow(abs(eye.y-bottom),2.));
    float lash = 1.-smoothstep(.25,1.55+softEdge,abs(eye.y-top+.43));
    float crease = 1.-smoothstep(.12,.98+softEdge,abs(eye.y-top-1.+5.2*arch));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.037,.014,.009),edge*(.79*lash+.19*crease));
  }
`

export function eyelids(material, role) {
  const state = new Vector3()
  const opening = { father: 8.6, mother: 10, girl: 11.2, rider: 9.3, pusher: 9.8 }[role]
  material.onBeforeCompile = (shader) => {
    shader.uniforms.expression = { value: state }
    shader.uniforms.opening = { value: opening }
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', 'uniform vec3 expression; uniform float opening;\nvoid main() {')
      .replace('#include <map_fragment>', '#include <map_fragment>\n' + eyes)
  }
  return state
}

const { smoothstep } = MathUtils
export function blink(t, i) {
  const period = 3.64 + i * 0.19
  const time = (t + i * 0.89) % (period * 3)
  // Short close, brief contact, longer release. Offset subsequent
  // intervals so the whole family doesn't blink like a metronome.
  const d = time < period * 0.5 ? time : time < period * 1.5 ? time - period : time - 2 * period - 0.41
  return smoothstep(d, 0, 0.064) * (1 - smoothstep(d, 0.09, 0.213))
}

export function performanceFor(root) {
  const pivot = root.getObjectByName('swing-pivot')
  const actors = ['father', 'mother', 'girl', 'rider', 'pusher'].map((id) => {
    const head = root.getObjectByName('head-' + id)
    return { head, rest: head.rotation.clone(), y: head.position.y }
  })
  return (t, still, pet) => {
    actors.forEach(({ head, rest, y }, i) => {
      const phase = t * (1.54 + i * 0.061) + i * 1.9
      const breath = Math.sin(phase)
      const glance = smoothstep(Math.sin(0.93 * t + 1.3 * i), 0.58, 0.93)
      const gaze = smoothstep(Math.sin(0.93 * t + 1.3 * i + 0.21), 0.56, 0.69)
      const sway = pivot.rotation.x
      let yaw = 0,
        pitch = 0,
        roll = 0,
        x = 0,
        down = 0
      switch (i) {
        case 0:
          yaw = 0.068 * glance - 0.055 * pet
          pitch = 0.024 * breath + 0.052 * pet
          roll = -0.038 * pet
          x = 1.31 * gaze - 1.49
          down = 2.62 + 0.32 * pet
          break
        case 1:
          yaw = 0.105 * glance
          pitch = -0.045 * Math.cos(5.8 * t - 0.48) + 0.014 * breath
          x = 2.05 * gaze
          down = 2.3 + 0.58 * Math.cos(5.8 * t)
          break
        case 2:
          yaw = 0.11 * glance
          pitch = 0.045 * Math.cos(t * 1.57 - 2.1) + 0.018 * breath
          down = 1.8
          x = 1.8 * gaze
          break
        case 3:
          yaw = -0.115 * glance
          pitch = -0.47 * sway - 0.024 * breath
          roll = 0.04 * Math.sin(t * 1.37)
          x = -1.68 * gaze
          down = -0.38
          break
        case 4:
          yaw = -0.074 * glance
          pitch = 0.38 * sway + 0.02 * breath
          down = 1.42 + 1.1 * sway
          x = -1.6 * gaze
      }
      const smile = head.children[0].morphTargetInfluences
      if (smile) {
        if (i === 0) smile[0] = 0.18 + 0.81 * pet
        if (i === 3) smile[0] = 0.32 + 0.64 * smoothstep(sway, -0.08, 0.12)
        if (i === 4) smile[0] = 0.09 + 0.58 * smoothstep(-sway, -0.06, 0.12)
      }
      head.rotation.copy(rest)
      head.position.y = y
      if (!still) {
        head.rotation.x += pitch
        head.rotation.y += yaw + 0.012 * breath
        head.rotation.z += roll + 0.009 * Math.sin(0.71 * phase)
        head.position.y += 0.0027 * breath
      }
      head.userData.expression.set(
        still ? (i === 0 ? -1.42 : i === 4 ? 1 : 0) : x,
        still ? (i === 3 ? -0.34 : i === 0 ? 2.62 : 1.9) : down,
        still ? 0 : blink(t, i),
      )
      head.userData.animateFace?.(head.userData.expression, smile?.[0] ?? 0)
    })
  }
}
