import * as THREE from 'three';

// 1. Set dimensions
const w = window.innerWidth;
const h = window.innerHeight;

// 2. Create scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101010);

// 3. Create camera
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 4.5;

// 4. Create renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

// 5. Create Torus Knot
const geometry = new THREE.TorusKnotGeometry(1, 0.35, 256, 64);

const material = new THREE.MeshLambertMaterial({
    color: 0xffffff
});

const knot = new THREE.Mesh(geometry, material);
scene.add(knot);

// 6. Add lighting
const hemisphereLight = new THREE.HemisphereLight(
    0x002288,
    0x00ccff,
    3.0
);

scene.add(hemisphereLight);

// 7. Animation
function animate() {
    knot.rotation.x += 0.01;
    knot.rotation.y += 0.02;

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// 8. Handle window resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});