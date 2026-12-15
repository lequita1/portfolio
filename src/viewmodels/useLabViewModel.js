import { useCallback, useEffect, useRef, useState } from 'react';
import { createThreeLabEngine } from '../services/threeLabEngine';

export const LAB_SHAPES = [
  { id: 'octahedron', label: 'Octahedron' },
  { id: 'icosahedron', label: 'Icosahedron' },
  { id: 'torusKnot', label: 'Torus Knot' },
];

export function useLabViewModel() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  const [shape, setShape] = useState('octahedron');
  const [wireframe, setWireframe] = useState(true);
  const [particleCount, setParticleCount] = useState(120);
  const [gravityOn, setGravityOn] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    const engine = createThreeLabEngine(canvasRef.current, {
      shape,
      wireframe,
      particleCount,
      gravityOn,
    });
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.updateConfig({ shape, wireframe, particleCount, gravityOn });
  }, [shape, wireframe, particleCount, gravityOn]);

  const toggleWireframe = useCallback(() => setWireframe((v) => !v), []);
  const cycleParticles = useCallback(
    () => setParticleCount((n) => (n === 120 ? 240 : 120)),
    []
  );
  const toggleGravity = useCallback(() => setGravityOn((v) => !v), []);
  const resetCamera = useCallback(() => {
    engineRef.current?.resetCamera();
    engineRef.current?.pulsePhysics();
  }, []);

  return {
    canvasRef,
    shape,
    shapes: LAB_SHAPES,
    wireframe,
    particleCount,
    gravityOn,
    setShape,
    toggleWireframe,
    cycleParticles,
    toggleGravity,
    resetCamera,
  };
}
