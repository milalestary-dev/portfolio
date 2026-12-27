import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import type { Mesh } from 'three';

export default function SceneObject() {
    const meshRef = useRef<Mesh>(null);

    useFrame((_, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.25;
            meshRef.current.rotation.x += delta * 0.1;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
            <mesh ref={meshRef}>
                <torusKnotGeometry args={[1, 0.32, 128, 32]} />
                <meshStandardMaterial
                    color="#1a1a1a"
                    metalness={0.85}
                    roughness={0.2}
                />
            </mesh>
        </Float>
    );
}
