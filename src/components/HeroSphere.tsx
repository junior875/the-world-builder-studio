import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SphereProps {
  scrollProgress: number;
  mouseX: number;
  mouseY: number;
}

const SphereCore = ({ scrollProgress, mouseX, mouseY }: SphereProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const wireRef1 = useRef<THREE.Mesh>(null);
  const wireRef2 = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const targetRotationX = useRef(0);
  const targetRotationY = useRef(0);

  const { nodePositions, linePositions } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const count = 80;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 2;
      nodes.push(new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      ));
    }

    const nodeArr = new Float32Array(count * 3);
    nodes.forEach((n, i) => {
      nodeArr[i * 3] = n.x;
      nodeArr[i * 3 + 1] = n.y;
      nodeArr[i * 3 + 2] = n.z;
    });

    const lines: number[] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.3) {
          lines.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lines.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    return { nodePositions: nodeArr, linePositions: new Float32Array(lines) };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    targetRotationX.current = mouseY * 0.3;
    targetRotationY.current = mouseX * 0.5;
    
    if (groupRef.current) {
      groupRef.current.rotation.y += (targetRotationY.current + t * 0.08 - groupRef.current.rotation.y) * 0.03;
      groupRef.current.rotation.x += (targetRotationX.current - groupRef.current.rotation.x) * 0.03;
      groupRef.current.position.x = scrollProgress * 3 + mouseX * 0.5;
      groupRef.current.position.y = mouseY * 0.3;
    }
    if (wireRef1.current) {
      wireRef1.current.rotation.y = t * 0.1;
    }
    if (wireRef2.current) {
      wireRef2.current.rotation.y = -t * 0.07;
      wireRef2.current.rotation.x = t * 0.04;
    }
    if (pointsRef.current) {
      const mat = pointsRef.current.material as THREE.PointsMaterial;
      mat.size = 0.04 + Math.sin(t * 1.5) * 0.015;
      mat.opacity = 0.6 + Math.sin(t * 2) * 0.2;
    }
    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.08 + Math.sin(t * 1.2) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={wireRef1}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial color="#1D9E75" wireframe transparent opacity={0.08} />
      </mesh>

      <mesh ref={wireRef2}>
        <sphereGeometry args={[2.1, 20, 20]} />
        <meshBasicMaterial color="#1D9E75" wireframe transparent opacity={0.04} />
      </mesh>

      <mesh>
        <sphereGeometry args={[2.2, 16, 16]} />
        <meshBasicMaterial color="#1D9E75" wireframe transparent opacity={0.02} />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#1D9E75" size={0.06} transparent opacity={0.8} sizeAttenuation />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#1D9E75" transparent opacity={0.1} />
      </lineSegments>
    </group>
  );
};

interface HeroSphereProps {
  mouseX?: number;
  mouseY?: number;
}

const HeroSphere = ({ mouseX = 0, mouseY = 0 }: HeroSphereProps) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 hidden md:block pointer-events-none">
      {isVisible && (
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 50 }}
          style={{ position: 'absolute', inset: 0 }}
          gl={{ antialias: true, alpha: true }}
        >
          <SphereCore scrollProgress={scrollProgress} mouseX={mouseX} mouseY={mouseY} />
        </Canvas>
      )}
    </div>
  );
};

export default HeroSphere;
