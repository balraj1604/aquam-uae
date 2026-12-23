import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMonolith, createLandscape, createAtmosphere } from './models';
import { evaluateStory } from './story';

export interface MonolithScene { update: (progress: number) => void; resize: () => void; dispose: () => void }
export function createScene(host: HTMLElement): MonolithScene {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor('#F4EFE6', 0);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 65);
  camera.position.set(0, 1.1, 9.1);
  camera.lookAt(0, 0.13, 0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = new RoomEnvironment();
  const environmentMap = pmrem.fromScene(environment, 0.04);
  scene.environment = environmentMap.texture;
  environment.dispose(); pmrem.dispose();
  scene.add(new THREE.HemisphereLight('#fff7e7', '#a79984', 2.3));
  const key = new THREE.DirectionalLight('#fff0d9', 4.4);
  key.position.set(-3, 8, 5); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -5; key.shadow.camera.right = 5;
  key.shadow.camera.top = 5; key.shadow.camera.bottom = -5;
  key.shadow.normalBias = 0.025; key.shadow.bias = -0.0003;
  scene.add(key);
  const edge = new THREE.DirectionalLight('#ffe0af', 2.8); edge.position.set(4, 3, -2); scene.add(edge);
  const fill = new THREE.RectAreaLight('#fffdf4', 5, 3, 5); fill.position.set(-3, 2, 2); fill.lookAt(0, 0, 0); scene.add(fill);
  const model = createMonolith(); scene.add(model.root);
  const landscape = createLandscape(); scene.add(landscape.group);
  const atmosphere = createAtmosphere(); scene.add(atmosphere.points, atmosphere.rings);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.16 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.409; shadow.receiveShadow = true; scene.add(shadow);
  let current = 0;
  let disposed = false;
  const mobile = () => host.clientWidth < 550;
  const update = (progress: number) => {
    if (disposed) return;
    current = progress;
    const state = evaluateStory(progress);
    model.root.rotation.y = state.rotation;
    model.root.position.y = -state.dune * 0.02;
    model.panels.forEach((panel, i) => {
      const side = i === 0 ? -1 : 1;
      panel.position.x = side * (0.283 + state.open * 1.04);
      panel.position.z = -state.open * 0.16;
      panel.rotation.y = side * state.open * 0.28;
    });
    model.crown.position.y = 1.13 + state.open * 0.39;
    const offsets = [[-0.4, 0.22, 0.12], [0.32, 0.09, 0.55], [-0.42, -0.1, 0.66], [-0.44, -0.13, 0.34], [0.43, -0.13, 0.28]];
    model.assemblies.forEach((group, i) => {
      group.position.copy(model.bases[i]);
      group.position.x += offsets[i][0] * state.reveal[i];
      group.position.y += offsets[i][1] * state.reveal[i];
      group.position.z += (offsets[i][2] + state.focus[i] * 0.15) * state.reveal[i];
      group.rotation.y = (i % 2 === 0 ? 0.05 : -0.07) * state.reveal[i];
      model.highlights[i].emissiveIntensity = state.focus[i] * 0.27;
    });
    model.filters.children.forEach(child => {
      if (child.name.startsWith('cartridge-')) {
        const index = Number(child.name.slice(-1));
        child.position.x = (index - 1) * (0.25 + state.reveal[2] * 0.08);
        child.position.y = index === 1 ? state.reveal[2] * 0.04 : 0;
      }
    });
    model.guideMaterial.opacity = state.open * 0.18;
    landscape.plinth.scale.set(0.68 + state.dune * 0.32, 0.15 + state.dune * 0.85, 0.68 + state.dune * 0.32);
    landscape.plinth.position.y = -1.42 - 0.09 * state.dune;
    landscape.dunes.visible = state.dune > 0.001;
    landscape.dunes.position.y = (1 - state.dune) * -2;
    atmosphere.points.material.opacity = 0.75 * state.droplets;
    atmosphere.seeds.forEach((seed, i) => {
      const converge = state.condensation * (i % 3 === 0 ? 0.7 : 0.2);
      atmosphere.positions[i * 3] = (seed.x + Math.sin(progress * 18 + seed.phase) * 0.1) * (1 - converge);
      atmosphere.positions[i * 3 + 1] = seed.y + Math.sin(progress * 12 + seed.phase) * 0.12;
      atmosphere.positions[i * 3 + 2] = seed.z * (1 - converge) + converge * 0.7;
    });
    atmosphere.points.geometry.attributes.position.needsUpdate = true;
    atmosphere.rings.scale.setScalar(1 + state.open * 0.16);
    atmosphere.rings.visible = state.dune < 0.75;
    camera.position.z = (mobile() ? 8.0 : 8.4) + state.open * (mobile() ? 1.4 : 0.7);
    camera.position.y = 1.1 - state.open * 0.25;
    camera.lookAt(0, 0.12, 0);
    renderer.render(scene, camera);
  };
  const resize = () => {
    if (disposed) return;
    const width = host.clientWidth, height = host.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / Math.max(height, 1);
    const visual = host.parentElement!.getBoundingClientRect();
    const centerOffset = visual.left + visual.width / 2 - width / 2;
    camera.setViewOffset(width, height, -centerOffset, 0, width, height);
    // Narrow screens keep the entire exploded mechanism inside its dedicated stage.
    camera.fov = mobile() ? 36 : 33;
    camera.updateProjectionMatrix(); update(current);
  };
  const observer = new ResizeObserver(resize); observer.observe(host); resize();
  return { update, resize, dispose: () => {
    disposed = true; observer.disconnect();
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    scene.traverse(object => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) geometries.add(mesh.geometry);
      if (mesh.material) (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach(material => {
        materials.add(material);
        Object.values(material).forEach(value => { if (value instanceof THREE.Texture) textures.add(value); });
      });
    });
    geometries.forEach(geometry => geometry.dispose()); materials.forEach(material => material.dispose()); textures.forEach(texture => texture.dispose());
    environmentMap.dispose(); renderer.dispose(); renderer.domElement.remove();
  } };
}
