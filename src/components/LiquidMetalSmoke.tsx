import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const fragmentShader = `
precision mediump float;

uniform float u_time;
uniform vec2 u_mouse;
uniform vec2 u_resolution;

varying vec2 vUv;

const int NOISE_OCTAVES = 6;
const float eps = 0.01;

const vec3 colorDark  = vec3(0.07, 0.08, 0.11);
const vec3 colorLight = vec3(0.91, 0.53, 0.23);

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec3 fade(vec3 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }

float cnoise(vec3 P) {
  vec3 Pi0 = floor(P);
  vec3 Pi1 = Pi0 + vec3(1.0);
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P);
  vec3 Pf1 = Pf0 - vec3(1.0);
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x, gy0.x, gz0.x);
  vec3 g100 = vec3(gx0.y, gy0.y, gz0.y);
  vec3 g010 = vec3(gx0.z, gy0.z, gz0.z);
  vec3 g110 = vec3(gx0.w, gy0.w, gz0.w);
  vec3 g001 = vec3(gx1.x, gy1.x, gz1.x);
  vec3 g101 = vec3(gx1.y, gy1.y, gz1.y);
  vec3 g011 = vec3(gx1.z, gy1.z, gz1.z);
  vec3 g111 = vec3(gx1.w, gy1.w, gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000,g000), dot(g010,g010), dot(g100,g100), dot(g110,g110)));
  g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001,g001), dot(g011,g011), dot(g101,g101), dot(g111,g111)));
  g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
  return 2.2 * n_xyz;
}

float psrdnoise3(vec3 x, vec3 period, float alpha, out vec3 gradient) {
  vec3 uvw = floor(x);
  vec3 f0 = fract(x);

  float i0, j0, k0, i1, j1, k1, i2, j2, k2, i3, j3, k3, i4, j4, k4, i5, j5, k5, i6, j6, k6, i7, j7, k7;
  i0 = uvw.x; j0 = uvw.y; k0 = uvw.z;
  i1 = i0 + 1.0; j1 = j0; k1 = k0;
  i2 = i0; j2 = j0 + 1.0; k2 = k0;
  i3 = i0 + 1.0; j3 = j0 + 1.0; k3 = k0;
  i4 = i0; j4 = j0; k4 = k0 + 1.0;
  i5 = i0 + 1.0; j5 = j0; k5 = k0 + 1.0;
  i6 = i0; j6 = j0 + 1.0; k6 = k0 + 1.0;
  i7 = i0 + 1.0; j7 = j0 + 1.0; k7 = k0 + 1.0;

  vec3 f1 = f0;
  vec3 f2 = f0 - vec3(1.0);

  float d0 = dot(f1, f1);
  float d1 = dot(f1 - vec3(1.0, 0.0, 0.0), f1 - vec3(1.0, 0.0, 0.0));
  float d2 = dot(f1 - vec3(0.0, 1.0, 0.0), f1 - vec3(0.0, 1.0, 0.0));
  float d3 = dot(f1 - vec3(1.0, 1.0, 0.0), f1 - vec3(1.0, 1.0, 0.0));
  float d4 = dot(f1 - vec3(0.0, 0.0, 1.0), f1 - vec3(0.0, 0.0, 1.0));
  float d5 = dot(f1 - vec3(1.0, 0.0, 1.0), f1 - vec3(1.0, 0.0, 1.0));
  float d6 = dot(f1 - vec3(0.0, 1.0, 1.0), f1 - vec3(0.0, 1.0, 1.0));
  float d7 = dot(f1 - vec3(1.0, 1.0, 1.0), f1 - vec3(1.0, 1.0, 1.0));

  vec3 w = fade(f1);

  float rank3, rank2, rank1;
  rank3 = (d0 < d1) ? 0.0 : 1.0;
  rank3 += (d0 < d2) ? 0.0 : 1.0;
  rank3 += (d0 < d4) ? 0.0 : 1.0;
  rank2 = 3.0 - rank3;
  rank2 -= (d0 > d1) ? 1.0 : 0.0;
  rank2 -= (d0 > d2) ? 1.0 : 0.0;
  rank2 -= (d0 > d4) ? 1.0 : 0.0;
  rank1 = 3.0 - rank2 - rank3;

  float i1_, j1_, k1_, i2_, j2_, k2_, i3_, j3_, k3_;
  i1_ = (rank1 == 0.0) ? 0.0 : (rank1 == 1.0) ? 1.0 : 0.0;
  j1_ = (rank1 == 0.0) ? 1.0 : (rank1 == 1.0) ? 0.0 : 0.0;
  k1_ = 3.0 - i1_ - j1_;

  i2_ = (rank2 == 0.0) ? 0.0 : (rank2 == 1.0) ? 1.0 : 0.0;
  j2_ = (rank2 == 0.0) ? 1.0 : (rank2 == 1.0) ? 0.0 : 0.0;
  k2_ = 3.0 - i2_ - j2_;

  i3_ = (rank3 == 0.0) ? 0.0 : (rank3 == 1.0) ? 1.0 : 0.0;
  j3_ = (rank3 == 0.0) ? 1.0 : (rank3 == 1.0) ? 0.0 : 0.0;
  k3_ = 3.0 - i3_ - j3_;

  vec4 p0 = permute(permute(permute(
    vec4(i0, i1_, i2_, i3_) + vec4(0.0, 1.0, 2.0, 3.0)
  ) + vec4(j0, j1_, j2_, j3_)) + vec4(k0, k1_, k2_, k3_));

  float th00 = p0.x / 289.0 * 6.28318530718;
  float th01 = p0.y / 289.0 * 6.28318530718;
  float th02 = p0.z / 289.0 * 6.28318530718;
  float th03 = p0.w / 289.0 * 6.28318530718;

  float cs00 = cos(th00 + alpha); float sn00 = sin(th00 + alpha);
  float cs01 = cos(th01 + alpha); float sn01 = sin(th01 + alpha);
  float cs02 = cos(th02 + alpha); float sn02 = sin(th02 + alpha);
  float cs03 = cos(th03 + alpha); float sn03 = sin(th03 + alpha);

  vec3 g0 = vec3(cs00 - sn00, sn00 + cs00, 0.0);
  vec3 g1 = vec3(cs01 - sn01, sn01 + cs01, 0.0);
  vec3 g2 = vec3(cs02 - sn02, sn02 + cs02, 0.0);
  vec3 g3 = vec3(cs03 - sn03, sn03 + cs03, 0.0);

  g0 = normalize(g0 - vec3(0.0, 0.0, dot(g0, vec3(i0, j0, k0))));
  g1 = normalize(g1 - vec3(0.0, 0.0, dot(g1, vec3(i1_, j1_, k1_))));
  g2 = normalize(g2 - vec3(0.0, 0.0, dot(g2, vec3(i2_, j2_, k2_))));
  g3 = normalize(g3 - vec3(0.0, 0.0, dot(g3, vec3(i3_, j3_, k3_))));

  g0 *= 1.0 / dot(g0, g0);
  g1 *= 1.0 / dot(g1, g1);
  g2 *= 1.0 / dot(g2, g2);
  g3 *= 1.0 / dot(g3, g3);

  g0 = vec3(g0.x, g0.y, 0.0);
  g1 = vec3(g1.x, g1.y, 0.0);
  g2 = vec3(g2.x, g2.y, 0.0);
  g3 = vec3(g3.x, g3.y, 0.0);

  g0 *= dot(g0, vec3(i0, j0, k0));
  g1 *= dot(g1, vec3(i1_, j1_, k1_));
  g2 *= dot(g2, vec3(i2_, j2_, k2_));
  g3 *= dot(g3, vec3(i3_, j3_, k3_));

  float w0 = max(0.5 - d0, 0.0); w0 = w0 * w0; w0 = w0 * w0;
  float w1 = max(0.5 - dot(f1 - vec3(i1_,j1_,k1_), f1 - vec3(i1_,j1_,k1_)), 0.0); w1 = w1*w1; w1 = w1*w1;
  float w2 = max(0.5 - dot(f1 - vec3(i2_,j2_,k2_), f1 - vec3(i2_,j2_,k2_)), 0.0); w2 = w2*w2; w2 = w2*w2;
  float w3 = max(0.5 - dot(f1 - vec3(i3_,j3_,k3_), f1 - vec3(i3_,j3_,k3_)), 0.0); w3 = w3*w3; w3 = w3*w3;

  float n = dot(w0*g0, vec3(1.0)) + dot(w1*g1, vec3(1.0)) + dot(w2*g2, vec3(1.0)) + dot(w3*g3, vec3(1.0));

  float dnx = w0 * g0.x + w1 * g1.x + w2 * g2.x + w3 * g3.x;
  float dny = w0 * g0.y + w1 * g1.y + w2 * g2.y + w3 * g3.y;
  float dnz = w0 * g0.z + w1 * g1.z + w2 * g2.z + w3 * g3.z;

  gradient = vec3(dnx, dny, dnz) * 14.0 + 0.5;
  return n * 14.0 + 0.5;
}

void main() {
  vec3 finalColor = vec3(0.0);
  vec2 uv = vUv;
  float t = u_time * 0.18;

  float mouseDist = 0.0;
  float mouseInfluence = 0.0;
  if (u_mouse.x > 0.0) {
    mouseDist = distance(u_mouse, uv);
    mouseInfluence = smoothstep(0.5, 0.0, mouseDist) * 0.4;
  }

  vec3 baseNoisePos = vec3(uv * 2.5, t * 0.3 + mouseInfluence);
  float baseNoise = cnoise(baseNoisePos);
  float valley = smoothstep(0.35, -0.2, baseNoise);
  float mixFactor = valley * 0.9 + 0.05;
  vec3 colorPos = vec3(uv * 2.0, t * 0.25);
  float colorNoise = cnoise(colorPos);
  float colorMix = smoothstep(-0.3, 0.4, colorNoise);
  colorMix = mix(colorMix, 1.0 - colorMix, mixFactor);

  vec3 baseColor = mix(colorDark, colorLight, colorMix);

  vec3 turbulencePos = vec3(uv * 3.0, t * 0.4);
  float turbulenceNoise = cnoise(turbulencePos);
  float turbulenceMask = smoothstep(0.0, 0.6, turbulenceNoise);
  turbulenceMask += cnoise(turbulencePos * 2.0 + vec3(0.0, t * 0.3, 0.0)) * 0.3;
  turbulenceMask = clamp(turbulenceMask, 0.0, 1.0);

  vec3 swirlPos = vec3(uv * 3.5 + vec2(t * 0.15, sin(t * 0.2) * 0.2), t * 0.3);
  float swirlNoise = cnoise(swirlPos);
  float swirlMask = smoothstep(0.2, 0.5, swirlNoise);
  swirlMask += cnoise(vec3(uv * 5.0, t * 0.25 + 1.0)) * 0.3;
  swirlMask = clamp(swirlMask * turbulenceMask, 0.0, 1.0);
  vec3 swirlColor = mix(baseColor, colorLight * 1.3, swirlMask);

  float turbulenceChannel = cnoise(vec3(uv * 6.0, t * 0.5 + 2.0)) * 0.5 + 0.5;
  turbulenceChannel = smoothstep(0.3, 0.7, turbulenceChannel);
  swirlColor = mix(swirlColor, colorLight * 1.4, turbulenceChannel * swirlMask * 0.6);
  finalColor = swirlColor;

  vec3 gradient;
  vec3 _unused = vec3(0.0);
  psrdnoise3(vec3(uv * 4.0, t * 0.3), vec3(0.0), 0.0, gradient);
  gradient = gradient * 0.5 + 0.5;
  vec3 volPos = vec3(uv * 4.0, t * 0.5);
  float volNoise = cnoise(volPos);
  float volMask = smoothstep(0.1, 0.5, volNoise);
  vec3 volPos2 = vec3(uv * 3.0 + vec2(t * 0.1, 0.0), t * 0.4 + 3.0);
  volMask = volMask * smoothstep(0.2, 0.4, cnoise(volPos2));
  finalColor += colorLight * volMask * 0.3;

  float vignette = 1.0 - smoothstep(0.3, 1.0, length(uv - 0.5) * 1.2);
  finalColor = mix(finalColor * 0.6, finalColor, vignette);

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

export default function LiquidMetalSmoke() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const uniforms = {
      u_time: { value: 0.0 },
      u_mouse: { value: new THREE.Vector2(0.0, 0.0) },
      u_resolution: { value: new THREE.Vector2(container.offsetWidth, container.offsetHeight) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const clock = new THREE.Clock();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = 1.0 - e.clientY / window.innerHeight;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = 0;
      mouseRef.current.y = 0;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      renderer.setSize(w, h);
      uniforms.u_resolution.value.set(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    const animate = () => {
      uniforms.u_time.value = clock.getElapsedTime();
      uniforms.u_mouse.value.set(mouseRef.current.x, mouseRef.current.y);
      renderer.render(scene, camera);
      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
