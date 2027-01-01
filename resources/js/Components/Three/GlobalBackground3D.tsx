import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import type { Group } from 'three';

function ScrollScene() {
    const groupRef = useRef<Group>(null);
    const scrollYRef = useRef(0);

    useEffect(() => {
        const onScroll = () => {
            scrollYRef.current = window.scrollY;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useFrame((state, delta) => {
        if (!groupRef.current) return;
        const scrollProgress = scrollYRef.current * 0.0015;
        const targetRotY = scrollProgress + state.pointer.x * 0.25;
        const targetRotX = scrollProgress * 0.5 - state.pointer.y * 0.25;

        groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * delta * 2.5;
        groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * delta * 2.5;
        groupRef.current.position.y = -(scrollYRef.current * 0.002) % 4;
    });

    return (
        <group ref={groupRef}>
            <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
                <mesh position={[-3.5, 1.5, -3]} rotation={[0.5, 0.3, 0]}>
                    <octahedronGeometry args={[0.9, 0]} />
                    <meshStandardMaterial color="#404040" wireframe transparent opacity={0.25} />
                </mesh>

                <mesh position={[3.8, -1.2, -4]} rotation={[0.2, 0.8, 0.4]}>
                    <torusGeometry args={[1.2, 0.03, 16, 64]} />
                    <meshStandardMaterial color="#525252" wireframe transparent opacity={0.25} />
                </mesh>

                <mesh position={[-2.2, -2.8, -3.5]} rotation={[1.1, 0.4, 0]}>
                    <icosahedronGeometry args={[0.75, 0]} />
                    <meshStandardMaterial color="#404040" wireframe transparent opacity={0.2} />
                </mesh>
            </Float>

            <Sparkles
                count={70}
                scale={12}
                size={1.4}
                speed={0.25}
                opacity={0.35}
                color="#D4D4D8"
            />
        </group>
    );
}

export default function GlobalBackground3D() {
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        try {
            const canvas = document.createElement('canvas');
            setEnabled(Boolean(window.WebGL2RenderingContext && canvas.getContext('webgl2')));
        } catch {
            setEnabled(false);
        }
    }, []);

    if (!enabled) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-0">
            <Suspense fallback={null}>
                <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 50 }}>
                    <ambientLight intensity={0.3} />
                    <ScrollScene />
                </Canvas>
            </Suspense>
        </div>
    );
}
