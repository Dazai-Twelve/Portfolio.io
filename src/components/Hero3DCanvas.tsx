import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Hero3DCanvasProps {
  isLightMode?: boolean;
}

export default function Hero3DCanvas({ isLightMode = false }: Hero3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 12;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Lights (essential for premium material shading!)
    const ambientLight = new THREE.AmbientLight(0xffffff, isLightMode ? 0.6 : 0.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(isLightMode ? 0x7c3aed : 0x00d4ff, 1.5, 30);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(isLightMode ? 0xec4899 : 0x7c3aed, 1.2, 30);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // 5. Create Premium Procedural Low-Poly Crystal
    const crystalGroup = new THREE.Group();
    scene.add(crystalGroup);

    // Geometry: Faceted Octahedron / Icosahedron representing a crystal structure
    const crystalGeo = new THREE.OctahedronGeometry(2.5, 1);
    
    // Outer Glass-like Shell
    const outerMat = new THREE.MeshPhongMaterial({
      color: isLightMode ? 0x7c3aed : 0x00d4ff,
      emissive: isLightMode ? 0x2e1065 : 0x070b19,
      shininess: 90,
      flatShading: true,
      transparent: true,
      opacity: 0.6,
      wireframe: false,
    });
    const outerCrystal = new THREE.Mesh(crystalGeo, outerMat);
    crystalGroup.add(outerCrystal);

    // Inner Wireframe Core (Creating the futuristic high-tech blueprint outline)
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: isLightMode ? 0x4f46e5 : 0x00ff87,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const innerCrystal = new THREE.Mesh(crystalGeo, wireframeMat);
    innerCrystal.scale.setScalar(1.02); // Slightly larger to overlap cleanly
    crystalGroup.add(innerCrystal);

    // Floating outer satellite nodes (Micro-crystals orbiting the main crystal)
    const satelliteGroup = new THREE.Group();
    scene.add(satelliteGroup);

    const satGeo = new THREE.OctahedronGeometry(0.3, 0);
    const satMat = new THREE.MeshPhongMaterial({
      color: isLightMode ? 0xec4899 : 0x00ff87,
      flatShading: true,
      shininess: 100,
    });

    const satellites: THREE.Mesh[] = [];
    const satCount = 4;
    for (let i = 0; i < satCount; i++) {
      const sat = new THREE.Mesh(satGeo, satMat);
      // Evenly distribute starting angles
      const angle = (i / satCount) * Math.PI * 2;
      sat.position.set(Math.cos(angle) * 4, (Math.random() - 0.5) * 2, Math.sin(angle) * 4);
      satellites.push(sat);
      satelliteGroup.add(sat);
    }

    // 6. Interaction Easing
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      mouseX = (x / width) * 2 - 1;
      mouseY = -(y / height) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 7. Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Main crystal rotation
      crystalGroup.rotation.y = elapsedTime * 0.25;
      crystalGroup.rotation.x = Math.sin(elapsedTime * 0.5) * 0.15;

      // Small vertex pulsation
      const timeScale = elapsedTime * 1.5;
      outerCrystal.scale.setScalar(1 + Math.sin(timeScale) * 0.04);
      innerCrystal.scale.setScalar(1.02 + Math.sin(timeScale) * 0.04);

      // Rotate and drift the satellite nodes
      satelliteGroup.rotation.y = elapsedTime * 0.15;
      satellites.forEach((sat, index) => {
        sat.position.y += Math.sin(elapsedTime * 2 + index) * 0.005;
        sat.rotation.x += 0.01;
        sat.rotation.y += 0.015;
      });

      // Eased mouse interactivity tracking
      targetX = mouseX * 2.5;
      targetY = mouseY * 2.5;

      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (targetY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    // 8. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      crystalGeo.dispose();
      outerMat.dispose();
      wireframeMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      renderer.dispose();
    };
  }, [isLightMode]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-[300px] lg:h-[450px] relative pointer-events-auto rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing"
      style={{ touchAction: 'none' }}
    />
  );
}
