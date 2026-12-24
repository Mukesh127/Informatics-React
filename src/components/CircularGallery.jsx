/*
 * CircularGallery — WebGL curved horizontal carousel.
 * Adapted from reactbits.dev/components/circular-gallery (OGL).
 *
 * Two deliberate changes from the upstream version:
 *  1. Pointer / touch / wheel listeners are bound to the gallery container,
 *     not `window`, so an embedded section can't hijack the whole page's
 *     scroll or drag.
 *  2. Vertical touch moves are ignored (and left to the page) — only a
 *     mostly-horizontal drag scrolls the gallery, so it lives happily inside
 *     a scrollable page on mobile.
 */
import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl'
import { useEffect, useRef } from 'react'

function lerp(p1, p2, t) {
  return p1 + (p2 - p1) * t
}

function autoBind(instance) {
  const proto = Object.getPrototypeOf(instance)
  Object.getOwnPropertyNames(proto).forEach(key => {
    if (key !== 'constructor' && typeof instance[key] === 'function') {
      instance[key] = instance[key].bind(instance)
    }
  })
}

function getFontSize(font) {
  const match = font.match(/(\d+)px/)
  return match ? parseInt(match[1], 10) : 30
}

function createTextTexture(gl, text, font = 'bold 30px sans-serif', color = 'black') {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  context.font = font
  const metrics = context.measureText(text)
  const textWidth = Math.ceil(metrics.width)
  const textHeight = Math.ceil(getFontSize(font) * 1.2)
  canvas.width = textWidth + 20
  canvas.height = textHeight + 20
  context.font = font
  context.fillStyle = color
  context.textBaseline = 'middle'
  context.textAlign = 'center'
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.fillText(text, canvas.width / 2, canvas.height / 2)
  const texture = new Texture(gl, { generateMipmaps: false })
  texture.image = canvas
  return { texture, width: canvas.width, height: canvas.height }
}

class Title {
  constructor({ gl, plane, renderer, text, textColor = '#545050', font = '30px sans-serif' }) {
    autoBind(this)
    this.gl = gl
    this.plane = plane
    this.renderer = renderer
    this.text = text
    this.textColor = textColor
    this.font = font
    this.createMesh()
  }
  createMesh() {
    const { texture, width, height } = createTextTexture(this.gl, this.text, this.font, this.textColor)
    const geometry = new Plane(this.gl)
    const program = new Program(this.gl, {
      vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tMap, vUv);
          if (color.a < 0.1) discard;
          gl_FragColor = color;
        }
      `,
      uniforms: { tMap: { value: texture } },
      transparent: true
    })
    this.mesh = new Mesh(this.gl, { geometry, program })
    const aspect = width / height
    const textHeight = this.plane.scale.y * 0.12
    const textWidth = textHeight * aspect
    this.mesh.scale.set(textWidth, textHeight, 1)
    this.mesh.position.y = -this.plane.scale.y * 0.5 - textHeight * 0.5 - 0.05
    this.mesh.setParent(this.plane)
  }
}

class Media {
  constructor({ geometry, gl, image, index, length, renderer, scene, screen, text, viewport, bend, textColor, borderRadius = 0, font, itemW = 700, itemH = 900, padding = 2, showLabel = true, loop = true, minScale = 1 }) {
    this.showLabel = showLabel
    this.loop = loop
    this.minScale = minScale
    this.extra = 0
    this.geometry = geometry
    this.gl = gl
    this.image = image
    this.index = index
    this.length = length
    this.renderer = renderer
    this.scene = scene
    this.screen = screen
    this.text = text
    this.viewport = viewport
    this.bend = bend
    this.textColor = textColor
    this.borderRadius = borderRadius
    this.font = font
    this.itemW = itemW
    this.itemH = itemH
    this.padding = padding
    this.createShader()
    this.createMesh()
    if (this.showLabel) this.createTitle()
    this.onResize()
  }
  createShader() {
    const texture = new Texture(this.gl, { generateMipmaps: true })
    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          // Static covers — no wave displacement.
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        varying vec2 vUv;

        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }

        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, uv);
          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          float edgeSmooth = 0.002;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);
          gl_FragColor = vec4(color.rgb, alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uPlaneSizes: { value: [0, 0] },
        uImageSizes: { value: [0, 0] },
        uBorderRadius: { value: this.borderRadius }
      },
      transparent: true
    })
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = this.image
    img.onload = () => {
      texture.image = img
      this.program.uniforms.uImageSizes.value = [img.naturalWidth, img.naturalHeight]
    }
  }
  createMesh() {
    this.plane = new Mesh(this.gl, { geometry: this.geometry, program: this.program })
    this.plane.setParent(this.scene)
  }
  createTitle() {
    this.title = new Title({
      gl: this.gl,
      plane: this.plane,
      renderer: this.renderer,
      text: this.text,
      textColor: this.textColor,
      font: this.font
    })
  }
  update(scroll, direction) {
    this.plane.position.x = this.x - scroll.current - this.extra
    const x = this.plane.position.x
    const H = this.viewport.width / 2
    if (this.bend === 0) {
      this.plane.position.y = 0
      this.plane.rotation.z = 0
    } else {
      const B_abs = Math.abs(this.bend)
      const R = (H * H + B_abs * B_abs) / (2 * B_abs)
      const effectiveX = Math.min(Math.abs(x), H)
      const arc = R - Math.sqrt(R * R - effectiveX * effectiveX)
      if (this.bend > 0) {
        this.plane.position.y = -arc
        this.plane.rotation.z = -Math.sign(x) * Math.asin(effectiveX / R)
      } else {
        this.plane.position.y = arc
        this.plane.rotation.z = Math.sign(x) * Math.asin(effectiveX / R)
      }
    }
    // Coverflow: the centered cover is full size, neighbours shrink toward minScale.
    if (this.minScale < 1) {
      const norm = Math.min(Math.abs(this.plane.position.x) / this.width, 1)
      const f = 1 - norm * (1 - this.minScale)
      this.plane.scale.set(this.baseScaleX * f, this.baseScaleY * f, 1)
    }

    // Infinite-loop wrapping only when looping is enabled.
    if (this.loop) {
      const planeOffset = this.plane.scale.x / 2
      const viewportOffset = this.viewport.width / 2
      this.isBefore = this.plane.position.x + planeOffset < -viewportOffset
      this.isAfter = this.plane.position.x - planeOffset > viewportOffset
      if (direction === 'right' && this.isBefore) {
        this.extra -= this.widthTotal
        this.isBefore = this.isAfter = false
      }
      if (direction === 'left' && this.isAfter) {
        this.extra += this.widthTotal
        this.isBefore = this.isAfter = false
      }
    }
  }
  onResize({ screen, viewport } = {}) {
    if (screen) this.screen = screen
    if (viewport) {
      this.viewport = viewport
      if (this.plane.program.uniforms.uViewportSizes) {
        this.plane.program.uniforms.uViewportSizes.value = [this.viewport.width, this.viewport.height]
      }
    }
    this.scale = this.screen.height / 1500
    this.baseScaleY = (this.viewport.height * (this.itemH * this.scale)) / this.screen.height
    this.baseScaleX = (this.viewport.width * (this.itemW * this.scale)) / this.screen.width
    this.plane.scale.y = this.baseScaleY
    this.plane.scale.x = this.baseScaleX
    this.plane.program.uniforms.uPlaneSizes.value = [this.baseScaleX, this.baseScaleY]
    this.width = this.baseScaleX + this.padding
    this.widthTotal = this.width * this.length
    this.x = this.width * this.index
  }
}

class App {
  constructor(container, { items, bend, textColor = '#ffffff', borderRadius = 0, font = 'bold 30px sans-serif', scrollSpeed = 2, scrollEase = 0.05, itemW = 700, itemH = 900, padding = 2, showLabel = true, loop = true, minScale = 1, onActiveChange } = {}) {
    this.container = container
    this.scrollSpeed = scrollSpeed
    this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 }
    this.itemW = itemW
    this.itemH = itemH
    this.padding = padding
    this.showLabel = showLabel
    this.loop = loop
    this.minScale = minScale
    this.onActiveChange = onActiveChange
    this.itemCount = 0
    this.lastActive = -1
    this.createRenderer()
    this.createCamera()
    this.createScene()
    this.onResize()
    this.createGeometry()
    this.createMedias(items, bend, textColor, borderRadius, font)
    this.update()
    this.addEventListeners()
  }
  createRenderer() {
    this.renderer = new Renderer({ alpha: true, antialias: true, dpr: Math.min(window.devicePixelRatio || 1, 2) })
    this.gl = this.renderer.gl
    this.gl.clearColor(0, 0, 0, 0)
    this.container.appendChild(this.gl.canvas)
  }
  createCamera() {
    this.camera = new Camera(this.gl)
    this.camera.fov = 45
    this.camera.position.z = 20
  }
  createScene() {
    this.scene = new Transform()
  }
  createGeometry() {
    // Flat quads (no vertex displacement) — a single segment is plenty and far
    // cheaper to render, which keeps the scroll smooth.
    this.planeGeometry = new Plane(this.gl, { heightSegments: 1, widthSegments: 1 })
  }
  createMedias(items, bend = 1, textColor, borderRadius, font) {
    const galleryItems = items && items.length ? items : []
    this.itemCount = galleryItems.length
    // Duplicate only when looping, so the carousel can feel infinite. A bounded
    // (non-looping) gallery uses the items as-is with clamped scrolling.
    this.mediasImages = this.loop ? galleryItems.concat(galleryItems) : galleryItems
    this.medias = this.mediasImages.map((data, index) => new Media({
      geometry: this.planeGeometry,
      gl: this.gl,
      image: data.image,
      index,
      length: this.mediasImages.length,
      renderer: this.renderer,
      scene: this.scene,
      screen: this.screen,
      text: data.text,
      viewport: this.viewport,
      bend,
      textColor,
      borderRadius,
      font,
      itemW: this.itemW,
      itemH: this.itemH,
      padding: this.padding,
      showLabel: this.showLabel,
      loop: this.loop,
      minScale: this.minScale
    }))
  }
  onTouchDown(e) {
    this.isDown = true
    this.scroll.position = this.scroll.current
    this.start = e.touches ? e.touches[0].clientX : e.clientX
    this.startY = e.touches ? e.touches[0].clientY : e.clientY
    this.engaged = false // true once we confirm a horizontal drag
    this.rejected = false // true if the gesture is a vertical page scroll
  }
  onTouchMove(e) {
    if (!this.isDown || this.rejected) return
    const x = e.touches ? e.touches[0].clientX : e.clientX
    const y = e.touches ? e.touches[0].clientY : e.clientY
    const dx = x - this.start
    const dy = y - this.startY
    // Only drive the gallery once a gesture is clearly horizontal. A mostly
    // vertical gesture is handed back to the page so it scrolls normally.
    if (!this.engaged) {
      if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        this.engaged = true
        this.start = x // anchor here so motion starts smoothly
        this.scroll.position = this.scroll.current
      } else if (Math.abs(dy) > 12 && Math.abs(dy) >= Math.abs(dx)) {
        this.rejected = true
        return
      } else {
        return // intent not yet clear
      }
    }
    const distance = (this.start - x) * (this.scrollSpeed * 0.025)
    this.scroll.target = this.scroll.position + distance
    if (!this.loop && this.medias && this.medias[0]) {
      const max = (this.itemCount - 1) * this.medias[0].width
      this.scroll.target = Math.max(0, Math.min(this.scroll.target, max))
    }
  }
  onTouchUp() {
    this.isDown = false
    if (this.engaged) this.onCheck()
  }
  onCheck() {
    if (!this.medias || !this.medias[0]) return
    const width = this.medias[0].width
    let itemIndex = Math.round(this.scroll.target / width)
    if (!this.loop) itemIndex = Math.max(0, Math.min(itemIndex, this.itemCount - 1))
    this.scroll.target = width * itemIndex
  }
  onResize() {
    this.screen = { width: this.container.clientWidth, height: this.container.clientHeight }
    this.renderer.setSize(this.screen.width, this.screen.height)
    this.camera.perspective({ aspect: this.screen.width / this.screen.height })
    const fov = (this.camera.fov * Math.PI) / 180
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z
    const width = height * this.camera.aspect
    this.viewport = { width, height }
    if (this.medias) this.medias.forEach(media => media.onResize({ screen: this.screen, viewport: this.viewport }))
  }
  update() {
    this.scroll.current = lerp(this.scroll.current, this.scroll.target, this.scroll.ease)
    const direction = this.scroll.current > this.scroll.last ? 'right' : 'left'
    if (this.medias) this.medias.forEach(media => media.update(this.scroll, direction))
    this.renderer.render({ scene: this.scene, camera: this.camera })
    this.scroll.last = this.scroll.current
    // Report which (original) issue is centered so the page can sync its content.
    // Report the centered issue only once the swipe has settled, so we don't
    // trigger React re-renders mid-gesture (which would stutter the scroll).
    if (this.onActiveChange && this.itemCount && this.medias && this.medias[0]) {
      const settled = !this.isDown && Math.abs(this.scroll.current - this.scroll.target) < 0.02
      if (settled) {
        const width = this.medias[0].width
        const raw = Math.round(this.scroll.current / width)
        const active = this.loop
          ? (((raw % this.itemCount) + this.itemCount) % this.itemCount)
          : Math.max(0, Math.min(raw, this.itemCount - 1))
        if (active !== this.lastActive) {
          this.lastActive = active
          this.onActiveChange(active)
        }
      }
    }
    this.raf = window.requestAnimationFrame(this.update.bind(this))
  }
  addEventListeners() {
    this.boundOnResize = this.onResize.bind(this)
    this.boundOnTouchDown = this.onTouchDown.bind(this)
    this.boundOnTouchMove = this.onTouchMove.bind(this)
    this.boundOnTouchUp = this.onTouchUp.bind(this)
    window.addEventListener('resize', this.boundOnResize)
    // Scope interaction to the gallery container — and only react to horizontal
    // drags — so the page keeps its own vertical scroll. No wheel handling.
    const el = this.container
    el.addEventListener('mousedown', this.boundOnTouchDown)
    el.addEventListener('mousemove', this.boundOnTouchMove)
    el.addEventListener('mouseup', this.boundOnTouchUp)
    el.addEventListener('mouseleave', this.boundOnTouchUp)
    el.addEventListener('touchstart', this.boundOnTouchDown, { passive: true })
    el.addEventListener('touchmove', this.boundOnTouchMove, { passive: true })
    el.addEventListener('touchend', this.boundOnTouchUp)
    // Safety: release a drag even if the pointer is lifted outside the canvas.
    window.addEventListener('mouseup', this.boundOnTouchUp)
  }
  destroy() {
    window.cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.boundOnResize)
    window.removeEventListener('mouseup', this.boundOnTouchUp)
    const el = this.container
    if (el) {
      el.removeEventListener('mousedown', this.boundOnTouchDown)
      el.removeEventListener('mousemove', this.boundOnTouchMove)
      el.removeEventListener('mouseup', this.boundOnTouchUp)
      el.removeEventListener('mouseleave', this.boundOnTouchUp)
      el.removeEventListener('touchstart', this.boundOnTouchDown)
      el.removeEventListener('touchmove', this.boundOnTouchMove)
      el.removeEventListener('touchend', this.boundOnTouchUp)
    }
    if (this.renderer && this.renderer.gl && this.renderer.gl.canvas.parentNode) {
      this.renderer.gl.canvas.parentNode.removeChild(this.renderer.gl.canvas)
    }
  }
}

export default function CircularGallery({
  items,
  bend = 3,
  textColor = '#ffffff',
  borderRadius = 0.05,
  font = 'bold 30px sans-serif',
  scrollSpeed = 2,
  scrollEase = 0.05,
  itemW = 700,
  itemH = 900,
  padding = 2,
  showLabel = true,
  loop = true,
  minScale = 1,
  onActiveChange
}) {
  const containerRef = useRef(null)
  // Keep the latest callback in a ref so changing it doesn't rebuild the scene.
  const activeChangeRef = useRef(onActiveChange)
  useEffect(() => { activeChangeRef.current = onActiveChange }, [onActiveChange])
  useEffect(() => {
    if (!containerRef.current) return
    const app = new App(containerRef.current, {
      items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase, itemW, itemH, padding, showLabel, loop, minScale,
      onActiveChange: i => activeChangeRef.current && activeChangeRef.current(i)
    })
    return () => app.destroy()
  }, [items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase, itemW, itemH, padding, showLabel, loop, minScale])
  return <div className="circular-gallery" ref={containerRef} />
}
