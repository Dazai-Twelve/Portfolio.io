import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Background3DProps {
  isLightMode?: boolean;
}

export default function Background3D({ isLightMode = false }: Background3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 25;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); // Optimizing performance
    container.appendChild(renderer.domElement);

    // Color definitions
    const dotColor = isLightMode ? new THREE.Color('#7c3aed') : new THREE.Color('#00d4ff');
    const lineColor = isLightMode ? new THREE.Color('#cbd5e1') : new THREE.Color('#1e1e30');

    // 4. Create particle constellation
    const count = 150;
    const positions = new Float32Array(count * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    // Spreading particles in 3D space
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 45;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.01,
      });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.15,
      color: dotColor,
      transparent: true,
      opacity: isLightMode ? 0.3 : 0.45,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Lines geometry for connections
    const lineMaterial = new THREE.LineBasicMaterial({
      color: lineColor,
      transparent: true,
      opacity: isLightMode ? 0.15 : 0.25,
      blending: THREE.AdditiveBlending,
    });

    // We'll create dynamic lines inside the render loop using an array of line segments
    const lineGeometry = new THREE.BufferGeometry();
    const lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineMesh);

    // 5. Interaction Tracking
    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width) * 2 - 1;
      mouseY = -(e.clientY / height) * 2 + 1;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // 6. Animation loop
    const animate = () => {
      const positionAttr = geometry.attributes.position;
      const coords = positionAttr.array as Float32Array;

      // Update particle positions
      for (let i = 0; i < count; i++) {
        // Move according to velocity
        coords[i * 3] += velocities[i].x;
        coords[i * 3 + 1] += velocities[i].y;
        coords[i * 3 + 2] += velocities[i].z;

        // Bounce inside virtual container
        if (Math.abs(coords[i * 3]) > 25) velocities[i].x *= -1;
        if (Math.abs(coords[i * 3 + 1]) > 15) velocities[i].y *= -1;
        if (Math.abs(coords[i * 3 + 2]) > 15) velocities[i].z *= -1;
      }
      positionAttr.needsUpdate = true;

      // Calculate connection lines dynamically
      const linePositions: number[] = [];
      const maxDistance = 6.0;

      for (let i = 0; i < count; i++) {
        const x1 = coords[i * 3];
        const y1 = coords[i * 3 + 1];
        const z1 = coords[i * 3 + 2];

        for (let j = i + 1; j < count; j++) {
          const x2 = coords[j * 3];
          const y2 = coords[j * 3 + 1];
          const z2 = coords[j * 3 + 2];

          const dx = x1 - x2;
          const dy = y1 - y2;
          const dz = z1 - z2;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDistance) {
            linePositions.push(x1, y1, z1);
            linePositions.push(x2, y2, z2);
          }
        }
      }

      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      lineGeometry.attributes.position.needsUpdate = true;

      // Parallax rotation based on scroll & mouse
      const scrollRotation = (scrollY / height) * 0.2;
      scene.rotation.y = mouseX * 0.05 + scrollRotation * 0.3;
      scene.rotation.x = mouseY * 0.05 + scrollRotation * 0.1;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    // 7. Resize handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, [isLightMode]);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none"
    />
  );
}
