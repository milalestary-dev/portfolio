import { Component, Suspense, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import SceneObject from '@/Components/Three/SceneObject';
import WebGLFallback from '@/Components/Three/WebGLFallback';

interface ErrorBoundaryProps {
    fallback: ReactNode;
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

function isWebGL2Supported(): boolean {
    if (typeof window === 'undefined') {
        return false;
    }
    try {
        const canvas = document.createElement('canvas');
        return Boolean(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
    } catch {
        return false;
    }
}

export default function HeroScene() {
    const [supported, setSupported] = useState<boolean>(true);

    useEffect(() => {
        setSupported(isWebGL2Supported());
    }, []);

    if (!supported) {
        return <WebGLFallback />;
    }

    return (
        <CanvasErrorBoundary fallback={<WebGLFallback />}>
            <Suspense fallback={null}>
                <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4.5], fov: 45 }}>
                    <ambientLight intensity={0.4} />
                    <directionalLight position={[5, 5, 5]} intensity={1.2} />
                    <Environment preset="city" />
                    <SceneObject />
                </Canvas>
            </Suspense>
        </CanvasErrorBoundary>
    );
}
