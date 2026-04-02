// Three.js Setup
const container = document.getElementById('three-canvas-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Lighting - Soft and warm for gold/white theme
const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xc5a059, 1.5); // Warm gold light
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0xffffff, 1); // Bright white light
pointLight2.position.set(-5, -5, 2);
scene.add(pointLight2);

// Particles / Data Points (Gold color)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 4000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 20;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.004,
    color: 0xc5a059, // Gold color
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Central Geometry (Elegant Gold Wireframe)
const geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 150, 20);
const material = new THREE.MeshPhongMaterial({
    color: 0xc5a059,
    wireframe: true,
    transparent: true,
    opacity: 0.3
});
const centralObject = new THREE.Mesh(geometry, material);
scene.add(centralObject);

const innerGeometry = new THREE.SphereGeometry(1.0, 32, 32);
const innerMaterial = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.15
});
const innerObject = new THREE.Mesh(innerGeometry, innerMaterial);
scene.add(innerObject);

camera.position.z = 6;

// Mouse Tracking for Interactive Parallax
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) - 0.5;
    mouseY = (event.clientY / window.innerHeight) - 0.5;
});

// Animation Loop
const animate = () => {
    requestAnimationFrame(animate);

    // Elegant, slow rotation
    centralObject.rotation.y += 0.001;
    centralObject.rotation.x += 0.0003;
    innerObject.rotation.y -= 0.0015;
    particlesMesh.rotation.y += 0.0004;

    // Smooth Interactive movement
    const targetX = mouseX * 0.3;
    const targetY = mouseY * 0.3;
    
    scene.rotation.y += 0.02 * (targetX - scene.rotation.y);
    scene.rotation.x += 0.02 * (targetY - scene.rotation.x);

    renderer.render(scene, camera);
};

animate();

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// GSAP Animations for Content
gsap.from('.hero-content .label', {
    duration: 1.2,
    y: 30,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.hero-content h1', {
    duration: 1.5,
    y: 50,
    opacity: 0,
    ease: 'power4.out',
    delay: 0.3
});

gsap.from('.hero-content p', {
    duration: 1.5,
    y: 40,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.6
});

gsap.from('.hero-btns', {
    duration: 1.2,
    y: 30,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.9
});

// Reveal animations on scroll
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        duration: 1.5,
        y: 80,
        opacity: 0,
        delay: index * 0.2,
        ease: 'power3.out'
    });
});

gsap.from('.about-text', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 75%'
    },
    duration: 1.5,
    x: -80,
    opacity: 0,
    ease: 'power3.out'
});

const statItems = document.querySelectorAll('.stat-item');
statItems.forEach((stat, index) => {
    gsap.from(stat, {
        scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 90%'
        },
        duration: 1.2,
        y: 40,
        opacity: 0,
        delay: index * 0.25,
        ease: 'power2.out'
    });
});
