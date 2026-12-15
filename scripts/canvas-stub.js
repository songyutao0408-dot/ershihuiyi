// Geometry tests only. Ignore painting while retaining canvas dimensions.
export function withoutPainting(build) {
  const draw = {
    createImageData: () => ({ data: [] }),
    createRadialGradient: () => ({ addColorStop() {} }),
    createLinearGradient: () => ({ addColorStop() {} }),
  }
  globalThis.document = {
    createElement: () => ({
      getContext() {
        return new Proxy({ ...draw, canvas: this }, { get: (o, key) => o[key] ?? (() => {}) })
      },
    }),
  }
  try {
    return build()
  } finally {
    delete globalThis.document
  }
}
