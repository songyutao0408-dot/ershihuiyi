const { abs, sin, cos, exp, PI } = Math
export function smooth(x, a, b) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
// Polar angle down from the crown. Keep the same contour for the cast shadow and the roots.
export function edge(id, a) {
  a = Math.atan2(sin(a), cos(a))
  const w = abs(a),
    fringe =
      id === 'rider'
        ? 1.296 + 0.042 * sin(4 * a) + 0.037 * sin(8 * a + 0.72)
        : id === 'pusher'
          ? 1.114 + 0.105 * sin(3 * a + 0.46) - 0.075 * exp(-(((a + 0.41) / 0.23) ** 2))
          : id === 'girl'
            ? 1.341 + 0.017 * sin(7 * a)
            : 1.365 + 0.027 * sin(a * 4 + 1)
  const side = smooth(w, 0.61, 1.24)
  const nape = smooth(w, 1.54, 2.34)
  return (
    fringe * (1 - side) +
    1.428 * side +
    0.13 * exp(-(((w - 1.25) / 0.11) ** 2)) +
    nape * (id === 'girl' ? 0.61 : 0.728) +
    0.011 * sin(17 * a) +
    0.008 * cos(28 * a) +
    0.006 * sin(37 * a)
  )
}
