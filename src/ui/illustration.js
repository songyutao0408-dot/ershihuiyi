// A small autumn landscape in the margin of the drawing.
export function landscape() {
  let seed = 31
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const series = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
  function grove(x, y, h, color) {
    return `<g transform="translate(${x} ${y}) scale(${h / 80})" fill="${color}">
      ${series(95, () => {
        const a = rand() * Math.PI * 2,
          r = Math.sqrt(rand())
        return `<circle cx="${(19 * r * Math.cos(a)).toFixed(1)}" cy="${(-53 + 24 * r * Math.sin(a)).toFixed(1)}" r="${(rand() * 5 + 0.8).toFixed(1)}" opacity=".7"/>`
      })}
      <path d="M-1 0L0 -69L2 0M0 -35L-14 -60L0 -39L13 -56L0 -34" fill="#51583a"/>
    </g>`
  }
  return `<svg viewBox="0 0 340 104" width="100%" aria-hidden="true">
    <circle cx="237" cy="43" r="26" fill="#d8764f"/>
    <path d="M0 80Q65 41 105 67T205 66Q254 46 291 59T340 41V104H0" fill="#e5dcc0"/>
    <path d="M144 29q6 -2 9 3q2 -6 9 -7M168 19q5 -1 7 3q1 -5 7 -6M188 36q4 -1 6 2q2 -4 6 -5" stroke="#6a6352" fill="none"/>
    ${series(18, (i) => grove(i * 21, 95, 16 + rand() * 22, '#b4b18d'))}
    ${grove(297, 91, 64, '#9b9f75') + grove(324, 94, 86, '#818966') + grove(80, 94, 69, '#adb07e') + grove(43, 95, 89, '#899069')}
    <path d="M0 86H55V71H117V90H186V70H274V88H340V104H0" fill="#c4a77d"/>
    <path d="M101 96V57H210V97" fill="#e6c297"/><path d="M210 57H229V96H210" fill="#ae805e"/>
    <path d="M96 56H232V61H96M101 53H229V55H101M51 70H116V74H51M225 68H279V72H225" fill="#715942"/>
    ${series(3, (i) => `<g transform="translate(${111 + i * 35},69)" fill="#685541"><path d="M0 0H20V${i === 1 ? 27 : 16}H0"/><path d="M10 0V16M0 6H20" stroke="#d8b98f"/></g>`)}
    <path d="M0 83L116 90V98H196V87L340 81V104H0" fill="#ac916a"/>
    ${grove(5, 100, 76, '#676f4f') + grove(262, 96, 49, '#828755')}
    <path d="M0 94Q30 89 83 96T240 94T340 91V104H0" fill="#92905d"/>
    ${series(140, (i) => `<path d="M${i * 2.5} 104l${(rand() - 0.5) * 9} ${-rand() * 14}" stroke="#6f7446" stroke-width="1.5"/>`)}
  </svg>`
}
export const icons = {
  roof: 'M2 12L12 3L22 12M5 10V21H19V10M10 21V14H14V21',
  pin: 'M12 22S4 14 4 10A8 8 0 0 1 20 10Q20 15 12 22M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',
  grid: 'M3 3H21V21H3Z M3 9H21M3 15H21M9 3V21M15 3V21',
  ruler: 'M2 16L16 2L22 8L8 22Z M6 12L9 15M10 8L12 10M14 4L17 7',
  tree: 'M12 22V11M8 13L12 17L16 13M8 18C1 18 1 10 5 9C5 0 18 0 19 9C24 11 22 18 16 18',
  download: 'M12 2V15M6 10L12 16L18 10M3 15V21H21V15',
  fit: 'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
}
