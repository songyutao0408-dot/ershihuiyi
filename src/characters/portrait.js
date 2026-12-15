import { MeshStandardMaterial } from 'three'
import { canvas, texture, grain, oval, fill, wash, random } from '../textures/paint.js'

// The front meridian is a quarter turn around the sphere. Paint in
// 512-unit coordinates so the sculpt, eyelids and shading stay aligned.
export function portrait(role) {
  const old = role === 'father',
    mom = role === 'mother',
    kid = !old && !mom
  const c = canvas(1024),
    rand = random(137 + role.length)
  fill(c, old ? '#bf8e76' : mom ? '#dca990' : '#dfad90')
  c.save()
  c.scale(2, 2)
  c.translate(128, 256)
  c.lineCap = 'round'
  function arc(color, width, x, y, cx, cy, ex, ey) {
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(cx, cy, ex, ey)
    c.lineWidth = width
    c.strokeStyle = color
    c.stroke()
  }
  wash(c, 0, -44, 81, '#ffdda035')
  wash(c, 0, 119, 50, '#703a324f')
  wash(c, 0, 57, 30, old ? '#4b433840' : '#c55b4526')
  wash(c, 0, 25, 9, '#ffdfbb7c')
  wash(c, 0, 42, 7, '#803b3448')
  wash(c, 0, 82, 20, '#f6c59669')
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side, 1)
    wash(c, 39, 26, 36, kid ? '#db483359' : '#be474237')
    wash(c, 25, -13, 28, '#66282252')
    wash(c, 29, 7, 13, '#fff0d23a')
    wash(c, 57, 59, 34, '#73372f50')
    wash(c, 10, 31, 9, '#873e3266')
    wash(c, 10, 24, 5, '#ffdfaa4a')
    oval(c, '#642b23a6', 8.2, 35, 3.1, 1.46, -0.22)
    arc('#67362d5a', 1.1, 12, 28, 16, 34, 10, 37)
    // Overlapping tapered hairs, with a few pale strands at the temple.
    const brow = old ? -26 : mom ? -28 : -25
    const base = (x) =>
      brow - (old ? 2.3 : 4) * Math.sin(Math.PI * x) + (old ? 9 * x - 4 : 5 * x - 3) + side * 1.2 * x
    arc('#46282155', old ? 5 : 2.5, 11, base(0), 31, brow - 8, 48, base(1))
    for (let j = 0; j < (old ? 94 : 60); j++) {
      const f = rand(),
        x = 10 + 34 * f,
        y = base(f) + (rand() - 0.4) * (old ? 8 : 5) * (1 - 0.58 * f)
      arc(
        old && j % 10 === 0 ? '#a4917b84' : '#2c1c1ab5',
        0.6 + rand() * 0.95,
        x,
        y,
        x + 3,
        y - 3 + 4 * f,
        x + 3 + rand() * 5,
        y - 4 + 7 * f,
      )
    }
    if (old || mom) {
      arc(old ? '#743b3157' : '#81423834', 1.25, 14, 3, 29, 14, 43, 3)
      arc('#f4cbad5c', 1, 17, 6, 30, 14, 39, 7)
      arc(old ? '#76383156' : '#76383137', 1.5, 14, 32, 23, 40, 26, 59)
      arc('#f2c19b62', 1.4, 16, 33, 25, 42, 28, 57)
    }
    if (old) {
      for (let i = 0; i < 3; i++) {
        const y = -49 - 11 * i
        arc('#62372965', 1.1, 0, y, 10, y + 2, 34 + rand() * 6, y - 4)
        arc('#f8cca14a', 0.94, 0, y + 1.5, 9, y + 3.4, 31, y - 2)
        arc('#642f2759', 0.93, 41, -6 + i, 48, -7 + i * 3, 53 + rand() * 3, -13 + i * 7)
      }
      for (let i = 0; i < 68; i++) oval(c, '#69392e30', 32 + rand() * 30, rand() * 55, rand() * 0.86 + 0.18)
      for (let i = 0; i < 115; i++) oval(c, '#362b2642', rand() * 32, 51 + rand() * 37, 0.36, 0.66)
    }
    c.restore()
  }
  const smile = role === 'rider' ? 3 : old ? -1 : mom ? 0 : 1
  wash(c, 0, 62, 15, '#b45f5061')
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side, 1)
    arc(old ? '#91473d99' : '#a34a43d4', 3.8, 0, 58, 6, 56, 18, 59 - smile)
    arc('#c672609e', 4.6, 0, 62, 9, 63, 16, 60 - smile)
    arc('#612f28be', 1.45, 0, 60, 9, 61, 19, 58 - smile)
    wash(c, 19, 58 - smile, 3, '#66312a99')
    c.restore()
  }
  arc('#f3ba9d9b', 1.3, -6, 63, 0, 65, 6, 63)
  c.restore()
  grain(c, 0.23)
  return new MeshStandardMaterial({ map: texture(c), roughness: 0.86 })
}
