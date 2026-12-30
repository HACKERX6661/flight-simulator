/**
 * Post-processing pipeline:
 *
 *   RenderPass (HDR, 4× MSAA)
 *     → GodRaysPass   real-time screen-space radial occlusion light scattering:
 *                     marches from each pixel toward the sun's actual screen
 *                     position, accumulating bright sky/sun samples. Ridges,
 *                     towers and bridge arches in front of the sun are dark, so
 *                     they carve shafts and silhouettes out of the glow.
 *     → UnrealBloomPass  HDR sun, lava, lit windows, afterburner and boom ring
 *     → OutputPass    ACES filmic tone mapping + sRGB output
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { atmo, SUN_DIR } from '../shaders/shared';

const GodRaysShader = {
  name: 'GodRaysShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uSun: { value: new THREE.Vector2(0.5, 0.8) },
    uIntensity: { value: 0.0 },
    uDecay: { value: 0.955 },
    uDensity: { value: 0.86 },
    uWeight: { value: 0.011 },
    uThreshold: { value: 1.5 },
    uTint: { value: new THREE.Color(1.0, 0.86, 0.66) }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uSun;
    uniform float uIntensity;
    uniform float uDecay;
    uniform float uDensity;
    uniform float uWeight;
    uniform float uThreshold;
    uniform vec3 uTint;
    varying vec2 vUv;

    const int SAMPLES = 40;

    void main() {
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      if (uIntensity <= 0.001) {
        gl_FragColor = vec4(base, 1.0);
        return;
      }

      // March from this pixel toward the sun in screen space. Only HDR-bright
      // samples above the threshold contribute, so geometry blocking the sun
      // (dark terrain, towers, arches) leaves unlit gaps: real occlusion shafts.
      vec2 delta = (uSun - vUv) * uDensity / float(SAMPLES);
      vec2 uv = vUv;
      float jitter = fract(sin(dot(vUv * vec2(1234.5, 5678.9), vec2(12.9898, 78.233))) * 43758.5453);
      uv += delta * jitter;
      float illum = 1.0;
      vec3 acc = vec3(0.0);
      for (int i = 0; i < SAMPLES; i++) {
        uv += delta;
        vec2 suv = clamp(uv, vec2(0.001), vec2(0.999));
        vec3 s = texture2D(tDiffuse, suv).rgb;
        float lum = max(s.r, max(s.g, s.b));
        // Soft-knee threshold keeps the sky body from washing out the screen.
        float w = max(lum - uThreshold, 0.0) / (lum + 0.001);
        acc += s * w * illum;
        illum *= uDecay;
      }
      acc *= uWeight * uIntensity;
      // Fade near the frame edges so the effect never hard-clips at the border.
      vec2 e = smoothstep(vec2(0.0), vec2(0.08), vUv) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - vUv);
      float edge = e.x * e.y;
      // Keep highlights from blowing out: shafts are additive light only.
      gl_FragColor = vec4(base + acc * uTint * edge, 1.0);
    }
  `
};

export class Pipeline {
  readonly composer: EffectComposer;
  readonly godPass: ShaderPass;
  readonly bloomPass: UnrealBloomPass;
  private readonly sunWorld = new THREE.Vector3();
  private readonly camDir = new THREE.Vector3();
  private sunVis = 0;

  constructor(
    private readonly renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera
  ) {
    const size = renderer.getSize(new THREE.Vector2());
    const pr = renderer.getPixelRatio();
    const rt = new THREE.WebGLRenderTarget(Math.max(2, Math.floor(size.x * pr)), Math.max(2, Math.floor(size.y * pr)), {
      type: THREE.HalfFloatType,
      samples: 4
    });
    this.composer = new EffectComposer(renderer, rt);
    this.composer.addPass(new RenderPass(scene, camera));

    this.godPass = new ShaderPass(GodRaysShader);
    this.godPass.uniforms.uTint.value.copy(atmo.uSunColor.value).lerp(new THREE.Color(1, 0.9, 0.75), 0.5);
    this.composer.addPass(this.godPass);

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(Math.max(2, size.x), Math.max(2, size.y)), 0.3, 0.48, 1.08);
    this.composer.addPass(this.bloomPass);

    this.composer.addPass(new OutputPass());
  }

  get passCount(): number {
    return this.composer.passes.length;
  }

  setSize(width: number, height: number, pixelRatio: number): void {
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(width, height, false);
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);
    this.bloomPass.setSize(Math.max(2, Math.floor(width * pixelRatio * 0.5)), Math.max(2, Math.floor(height * pixelRatio * 0.5)));
  }

  /**
   * Project the sun into screen space and work out how strongly its shafts
   * should be visible (0 when behind the camera or well off-screen).
   */
  update(dt: number, camera: THREE.PerspectiveCamera, boost = 0): void {
    this.sunWorld.copy(camera.position).addScaledVector(SUN_DIR, 5000);
    this.sunWorld.project(camera);
    const u = this.godPass.uniforms.uSun.value as THREE.Vector2;
    u.set(this.sunWorld.x * 0.5 + 0.5, this.sunWorld.y * 0.5 + 0.5);

    camera.getWorldDirection(this.camDir);
    const facing = this.camDir.dot(SUN_DIR);
    // On-screen falloff: strong when the sun is in frame, faint spill when just outside.
    const off = Math.hypot(this.sunWorld.x, this.sunWorld.y);
    const onScreen = 1 - THREE.MathUtils.smoothstep(off, 0.85, 1.65);
    const inFront = THREE.MathUtils.smoothstep(facing, -0.05, 0.25);
    // No shafts once the sun has set (or is barely on the horizon).
    const sunUp = THREE.MathUtils.smoothstep(SUN_DIR.y, -0.03, 0.1);
    const target = (inFront * (0.25 + 0.75 * onScreen) + boost) * 0.85 * sunUp;
    this.sunVis += (target - this.sunVis) * Math.min(1, dt * 3.2);
    this.godPass.uniforms.uIntensity.value = this.sunVis;
    (this.godPass.uniforms.uTint.value as THREE.Color).copy(atmo.uSunColor.value).lerp(new THREE.Color(1, 0.9, 0.72), 0.45);
    this.bloomPass.strength = 0.3 + boost * 0.35;
  }

  render(dt: number): void {
    this.composer.render(dt);
  }
}
