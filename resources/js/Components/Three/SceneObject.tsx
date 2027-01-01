import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import type { Group, Mesh } from 'three';

export default function SceneObject() {
    const groupRef = useRef<Group>(null);
    const outerRef = useRef<Mesh>(null);
    const innerRef = useRef<Mesh>(null);
    const ringOneRef = useRef<Mesh>(null);
    const ringTwoRef = useRef<Mesh>(null);

    useFrame((state, delta) => {
        if (groupRef.current) {
            const targetX = state.pointer.x * 0.4;
            const targetY = state.pointer.y * 0.4;
            groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * delta * 3;
            groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * delta * 3;
        }
        if (outerRef.current) {
            outerRef.current.rotation.y += delta * 0.2;
            outerRef.current.rotation.z += delta * 0.12;
        }
        if (innerRef.current) {
            innerRef.current.rotation.y -= delta * 0.3;
            innerRef.current.rotation.x += delta * 0.18;
        }
        if (ringOneRef.current) {
            ringOneRef.current.rotation.z += delta * 0.45;
        }
        if (ringTwoRef.current) {
            ringTwoRef.current.rotation.z -= delta * 0.35;
        }
    });

    return (
        <>
            <OrbitControls enableZoom={false} enablePan={false} />
            <group ref={groupRef}>
                <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
                    <mesh ref={innerRef}>
                        <icosahedronGeometry args={[0.95, 1]} />
                        <meshStandardMaterial
                            color="#161616"
                            metalness={0.92}
                            roughness={0.12}
                        />
                    </mesh>

                    <mesh ref={outerRef}>
                        <icosahedronGeometry args={[1.35, 1]} />
                        <meshStandardMaterial
                            color="#71717A"
                            wireframe
                            transparent
                            opacity={0.35}
                        />
                    </mesh>

                    <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.2, 0]}>
                        <torusGeometry args={[1.75, 0.015, 16, 100]} />
                        <meshStandardMaterial color="#A1A1AA" metalness={0.8} roughness={0.2} />
                    </mesh>

                    <mesh ref={ringTwoRef} rotation={[-Math.PI / 3, -0.3, 0]}>
                        <torusGeometry args={[1.95, 0.012, 16, 100]} />
                        <meshStandardMaterial color="#52525B" metalness={0.8} roughness={0.2} />
                    </mesh>
                </Float>

                <Sparkles
                    count={45}
                    scale={5}
                    size={1.4}
                    speed={0.4}
                    opacity={0.45}
                    color="#E5E5E5"
                />
            </group>
        </>
    );
}
