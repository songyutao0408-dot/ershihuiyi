import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'

// Only the normals/depth prepass should hide glass, decals, leaves and sky.
class OpaqueAO extends GTAOPass {
  _overrideVisibility() {
    super._overrideVisibility()
    this.scene.traverseVisible((o) => {
      if (o.userData.skipAO || o.isSprite || o.material?.transparent) {
        this._visibilityCache.push(o)
        o.visible = false
      }
    })
  }
}
export function ambient(renderer, scene) {
  const composer = new EffectComposer(renderer)
  const render = new RenderPass(scene, null)
  const output = new OutputPass()
  let ao
  function draw(camera) {
    if (!ao || camera !== ao.camera) {
      if (ao) {
        composer.removePass(ao)
        ao.dispose()
      } else composer.addPass(render)
      render.camera = camera
      ao = new OpaqueAO(scene, camera, 1, 1)
      ao.updateGtaoMaterial({ radius: 0.38, thickness: 0.28, samples: 8 })
      ao.blendIntensity = 0.65
      composer.insertPass(ao, 1)
      if (!composer.passes.includes(output)) composer.addPass(output)
    }
    const { width, height } = renderer.domElement
    if (ao.width !== width || ao.height !== height)
      composer.setSize(width / renderer.getPixelRatio(), height / renderer.getPixelRatio())
    composer.render()
  }
  draw.dispose = () => {
    ao?.dispose()
    output.dispose()
    composer.dispose()
  }
  return draw
}
