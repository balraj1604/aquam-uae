import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const palette = { bronze: '#8B6B4A', obsidian: '#141210', stone: '#EAE1D3', paper: '#F4EFE6', copper: '#AF7950', steel: '#C4C3BA' };
function noiseTexture(kind: 'bronze' | 'stone') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = kind === 'bronze' ? '#b29a7d' : '#ded0b9';
  ctx.fillRect(0, 0, 256, 256);
  let seed = 1647;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 2200; i++) {
    const shade = Math.floor(60 + random() * 150);
    ctx.strokeStyle = `rgba(${shade},${shade},${shade},${kind === 'bronze' ? 0.16 : 0.06})`;
    ctx.lineWidth = kind === 'bronze' ? 0.5 : 1 + random() * 2;
    ctx.beginPath();
    const x = random() * 256, y = random() * 256;
    ctx.moveTo(x, y);
    ctx.lineTo(kind === 'bronze' ? x : x + 70 + random() * 80, kind === 'bronze' ? y + 60 + random() * 100 : y + random() * 2);
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
function mark(text: string, width = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, width, 64);
  ctx.fillStyle = '#d5c4ac';
  ctx.font = '22px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(text, width / 2, 39);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.12), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }));
}
function box(w: number, h: number, d: number, material: THREE.Material, radius = 0.012) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, radius), material);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
function cylinder(r: number, h: number, material: THREE.Material, rTop = r) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, r, h, 32), material);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
function tube(points: number[][], radius: number, material: THREE.Material) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p[0], p[1], p[2])));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, radius, 12, false), material);
  mesh.castShadow = true;
  return mesh;
}
const place = <T extends THREE.Object3D>(parent: THREE.Object3D, object: T, x: number, y: number, z: number): T => { object.position.set(x, y, z); parent.add(object); return object; };

export function createMonolith() {
  const root = new THREE.Group();
  const bronzeTexture = noiseTexture('bronze');
  const bronze = new THREE.MeshPhysicalMaterial({ color: palette.bronze, metalness: 0.88, roughness: 0.31, map: bronzeTexture, bumpMap: bronzeTexture, bumpScale: 0.012, anisotropy: 0.55, anisotropyRotation: Math.PI / 2 });
  const black = new THREE.MeshStandardMaterial({ color: palette.obsidian, roughness: 0.32, metalness: 0.35 });
  const steel = new THREE.MeshStandardMaterial({ color: palette.steel, metalness: 0.94, roughness: 0.23 });
  const chrome = new THREE.MeshPhysicalMaterial({ color: '#e4e1d7', metalness: 1, roughness: 0.12, clearcoat: 1 });
  const copper = new THREE.MeshStandardMaterial({ color: palette.copper, metalness: 0.83, roughness: 0.29 });
  const cream = new THREE.MeshStandardMaterial({ color: '#e3ded2', roughness: 0.55, metalness: 0.08 });
  const glass = new THREE.MeshPhysicalMaterial({ color: '#f6f4eb', transmission: 0.95, thickness: 0.06, ior: 1.46, roughness: 0.06, transparent: true, opacity: 0.65, side: THREE.DoubleSide });
  const water = new THREE.MeshPhysicalMaterial({ color: '#b7ccc6', transmission: 0.85, transparent: true, opacity: 0.68, thickness: 0.3, roughness: 0.04, ior: 1.333, metalness: 0.04 });
  const back = place(root, box(1.04, 2.34, 0.06, black), 0, -0.13, -0.44);
  const chassis = new THREE.Group();
  root.add(chassis);
  for (const x of [-0.5, 0.5]) place(chassis, box(0.035, 2.36, 0.035, steel), x, -0.12, -0.39);
  place(chassis, box(1.09, 0.12, 0.94, black), 0, -1.34, 0);
  const crown = new THREE.Group();
  place(root, crown, 0, 1.13, 0);
  place(crown, box(1.14, 0.24, 1.02, black), 0, 0, 0);
  place(crown, box(0.19, 0.006, 0.12, new THREE.MeshStandardMaterial({ color: '#080908', metalness: 0.25, roughness: 0.15 })), 0.31, 0.124, -0.2);
  const brand = mark('A Q U A M'); brand.position.set(0, -0.01, 0.513); crown.add(brand);
  place(crown, cylinder(0.055, 0.03, chrome), 0.26, 0.14, 0.13);
  crown.add(tube([[0.26, 0.15, 0.13], [0.26, 0.65, 0.13], [0.23, 0.77, 0.13], [0.02, 0.78, 0.13], [-0.06, 0.68, 0.13], [-0.06, 0.58, 0.13]], 0.021, chrome));
  const cup = new THREE.Group();
  place(crown, cup, -0.06, 0.32, 0.13);
  const cupShell = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.36, 40, 1, true), glass);
  cup.add(cupShell);
  place(cup, cylinder(0.09, 0.018, glass), 0, -0.175, 0);
  place(cup, cylinder(0.089, 0.23, water, 0.104), 0, -0.05, 0);
  for (const y of [-0.17, 0.18]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(y > 0 ? 0.115 : 0.09, 0.006, 8, 40), chrome);
    rim.rotation.x = Math.PI / 2; place(cup, rim, 0, y, 0);
  }

  const panels = [-1, 1].map(side => {
    const panel = new THREE.Group();
    place(root, panel, side * 0.283, -0.12, 0);
    place(panel, box(0.558, 2.32, 0.048, bronze, 0.007), 0, 0, 0.487);
    place(panel, box(0.046, 2.32, 0.96, bronze, 0.007), side * 0.265, 0, 0);
    if (side === -1) place(panel, box(0.018, 0.44, 0.014, black, 0.005), 0.21, 0.2, 0.518);
    return panel;
  });

  const assemblies: THREE.Group[] = [];
  const bases: THREE.Vector3[] = [];
  const highlights: THREE.MeshStandardMaterial[] = [];
  const makeAssembly = (x: number, y: number, z: number, name: string) => {
    const group = new THREE.Group(); group.name = name;
    place(root, group, x, y, z); assemblies.push(group); bases.push(group.position.clone());
    const material = new THREE.MeshStandardMaterial({ color: palette.bronze, metalness: 0.7, roughness: 0.35, emissive: '#b68a49', emissiveIntensity: 0 });
    highlights.push(material);
    return { group, material };
  };
  const intake = makeAssembly(0, 0.75, 0, 'HEPA + carbon intake');
  place(intake.group, box(0.9, 0.27, 0.61, black), 0, 0, 0);
  place(intake.group, box(0.78, 0.23, 0.04, cream), 0, 0, 0.322);
  for (let i = 0; i < 23; i++) place(intake.group, box(0.012, 0.225, 0.045, intake.material, 0.002), -0.37 + i * 0.034, 0, 0.353);
  for (let i = 0; i < 7; i++) place(intake.group, box(0.78, 0.012, 0.02, black, 0.001), 0, -0.1 + i * 0.034, 0.38);

  const condenser = makeAssembly(0, 0.25, -0.02, 'Atmospheric condenser');
  place(condenser.group, box(0.92, 0.43, 0.48, black), 0, 0, -0.04);
  for (let i = 0; i < 29; i++) place(condenser.group, box(0.012, 0.4, 0.5, i % 3 === 0 ? condenser.material : copper, 0.002), -0.43 + i * 0.03, 0, 0.02);
  for (let row = 0; row < 3; row++) {
    const y = -0.14 + row * 0.14;
    condenser.group.add(tube([[-0.44, y, 0.28], [-0.46, y + 0.045, 0.31], [-0.4, y + 0.07, 0.33], [0.4, y + 0.07, 0.33], [0.46, y + 0.02, 0.29]], 0.018, copper));
  }

  const filters = makeAssembly(-0.1, -0.37, 0.16, 'Three-stage filtration');
  for (let i = 0; i < 3; i++) {
    const cartridge = new THREE.Group(); cartridge.name = `cartridge-${i}`;
    place(filters.group, cartridge, -0.25 + i * 0.25, 0, 0);
    place(cartridge, cylinder(0.092, 0.52, cream), 0, 0, 0);
    place(cartridge, cylinder(0.104, 0.065, filters.material), 0, 0.26, 0);
    place(cartridge, cylinder(0.096, 0.035, steel), 0, -0.26, 0);
    const number = mark(`0${i + 1}`); number.scale.setScalar(0.3); place(cartridge, number, 0, 0.04, 0.095);
    for (const y of [-0.17, 0.18]) place(cartridge, cylinder(0.094, 0.015, black), 0, y, 0);
  }
  filters.group.add(tube([[-0.35, 0.31, 0], [-0.25, 0.36, 0], [0.25, 0.36, 0], [0.34, 0.29, 0]], 0.018, chrome));

  const mineral = makeAssembly(-0.28, -0.96, 0.16, 'Natural-stone mineral chamber');
  place(mineral.group, cylinder(0.19, 0.39, glass), 0, 0, 0);
  for (const y of [-0.2, 0.2]) place(mineral.group, cylinder(0.2, 0.045, mineral.material), 0, y, 0);
  const stones = ['#d2c4a8', '#b3a08a', '#e2d6c1', '#8f8071'].map(color => new THREE.MeshStandardMaterial({ color, roughness: 0.9 }));
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39996, r = 0.09 * Math.sqrt((i % 7) / 7);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.042 + (i % 3) * 0.008, 0), stones[i % stones.length]);
    rock.rotation.set(i, i * 0.4, i * 1.7);
    place(mineral.group, rock, Math.cos(a) * r, -0.13 + Math.floor(i / 5) * 0.05, Math.sin(a) * r);
  }
  const uv = makeAssembly(0.18, -0.82, -0.11, 'UV-C loop + chilled tank');
  place(uv.group, cylinder(0.235, 0.7, steel), 0, 0, -0.08);
  for (const y of [-0.34, 0.34]) place(uv.group, cylinder(0.238, 0.025, uv.material), 0, y, -0.08);
  const quartz = new THREE.MeshPhysicalMaterial({ color: '#e3f0e6', transparent: true, opacity: 0.52, transmission: 0.6, roughness: 0.1, emissive: '#cbded2', emissiveIntensity: 0.25 });
  place(uv.group, cylinder(0.052, 0.59, quartz), 0.28, 0, 0.17);
  place(uv.group, cylinder(0.018, 0.51, new THREE.MeshStandardMaterial({ color: '#edf4e7', emissive: '#c6e2ca', emissiveIntensity: 0.8 })), 0.28, 0, 0.17);
  uv.group.add(tube([[0, 0.37, -0.08], [0, 0.44, 0.1], [0.28, 0.42, 0.17], [0.28, 0.3, 0.17]], 0.018, chrome));
  uv.group.add(tube([[0.28, -0.3, 0.17], [0.28, -0.41, 0.17], [0, -0.43, -0.08], [0, -0.35, -0.08]], 0.018, chrome));
  const tankMark = mark('9L / UV-C'); tankMark.scale.setScalar(0.6); place(uv.group, tankMark, 0, 0, 0.159);

  // Fine assembly guides reinforce the architectural exploded drawing.
  const guideMaterial = new THREE.LineDashedMaterial({ color: palette.bronze, transparent: true, opacity: 0, dashSize: 0.035, gapSize: 0.045 });
  const guides = new THREE.Group(); root.add(guides);
  for (const y of [0.75, 0.25, -0.37, -0.96]) {
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.65, y, 0), new THREE.Vector3(1.65, y, 0)]), guideMaterial);
    line.computeLineDistances(); guides.add(line);
  }
  return { root, panels, crown, back, assemblies, bases, highlights, guideMaterial, filters: filters.group, glass, textures: [bronzeTexture] };
}

export function createLandscape() {
  const group = new THREE.Group();
  const texture = noiseTexture('stone');
  const material = new THREE.MeshStandardMaterial({ color: palette.stone, roughness: 0.91, map: texture, bumpMap: texture, bumpScale: 0.025 });
  const plinth = box(2.05, 0.2, 1.75, material, 0.015);
  place(group, plinth, 0, -1.51, 0);
  const dunes = new THREE.Group(); group.add(dunes);
  for (let k = 0; k < 3; k++) {
    const geo = new THREE.PlaneGeometry(25, 12, 100, 45);
    geo.rotateX(-Math.PI / 2);
    const positions = geo.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i), z = positions.getZ(i);
      const crest = Math.sin(x * 0.28 + k * 1.6) * 0.9 + Math.sin(x * 0.62 + z * 0.17) * 0.35;
      positions.setY(i, Math.exp(-Math.pow((z + 1.5) / 2.8, 2)) * (1.1 + crest));
    }
    geo.computeVertexNormals();
    const dune = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: ['#9c6132', '#a56c3d', '#ba8854'][k], roughness: 1, side: THREE.DoubleSide }));
    dune.position.set(k * 1.6 - 1.8, -1.8 - k * 0.08, -5 - k * 3);
    dune.receiveShadow = true; dunes.add(dune);
  }
  return { group, plinth, dunes, texture };
}

export function createAtmosphere() {
  const count = 100;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const seeds: { x: number; y: number; z: number; phase: number }[] = [];
  for (let i = 0; i < count; i++) {
    const phase = i * 2.39996;
    seeds.push({ x: Math.cos(phase) * (1.2 + (i % 13) * 0.13), y: ((i * 0.618) % 1) * 4.6 - 1.8, z: Math.sin(phase) * 1.6, phase });
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(28, 22, 1, 32, 32, 28);
  gradient.addColorStop(0, 'rgba(255,255,255,1)'); gradient.addColorStop(0.23, 'rgba(235,243,235,0.9)'); gradient.addColorStop(0.48, 'rgba(142,171,166,0.55)'); gradient.addColorStop(1, 'rgba(142,171,166,0)');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.PointsMaterial({ size: 0.065, map: texture, transparent: true, opacity: 0.75, depthWrite: false, sizeAttenuation: true });
  const points = new THREE.Points(geometry, material);
  const rings = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.2 + i * 0.35, 1.205 + i * 0.35, 128), new THREE.MeshBasicMaterial({ color: palette.bronze, transparent: true, opacity: 0.11 - i * 0.025, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = -1.405; rings.add(ring);
  }
  return { points, positions, seeds, rings, texture };
}
