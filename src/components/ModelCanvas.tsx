import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { EXRLoader } from 'three-stdlib';
import { GLTF } from 'three-stdlib';

type GLTFResult = GLTF & {
  nodes: { [key: string]: THREE.Mesh };
  materials: { [key: string]: THREE.Material };
};

function EnvironmentEXR({ path }: { path: string }) {
  const { scene, gl } = useThree();
  const exr = useLoader(EXRLoader as any, path) as any;
  const pmrem = useMemo(() => new THREE.PMREMGenerator(gl), [gl]);

  useEffect(() => {
    if (!exr) return;
    const envMap = pmrem.fromEquirectangular(exr).texture;
    scene.environment = envMap;
    scene.background = new THREE.Color('#0a0a0a');
    return () => {
      scene.environment = null;
      envMap.dispose();
    };
  }, [exr, pmrem, scene]);

  return null;
}

function SpinningModel({ url }: { url: string }) {
  const group = useRef<THREE.Group>(null!);
  const { scene: gltf } = useGLTF(url) as unknown as GLTFResult;

  // Apply a physical material override to emphasize metallic look
  useEffect(() => {
    gltf.traverse((obj: any) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        const mat = new THREE.MeshPhysicalMaterial({
          metalness: 1.0,
          roughness: 0.2,
          envMapIntensity: 1.0,
          clearcoat: 0.6,
          clearcoatRoughness: 0.1,
        });
        obj.material = mat;
      }
    });
  }, [gltf]);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.4;
    }
  });

  return <primitive ref={group} object={gltf} position={[0, -0.2, 0]} />;
}

export const ModelCanvas: React.FC = () => {
  return (
    <div className="w-full h-[60vh] md:h-[80vh] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [1.4, 1.2, 1.8], fov: 45 }}>
        <color attach="background" args={["#0a0a0a"]} />
        <EnvironmentEXR path="/assets/metal.exr" />
        <hemisphereLight intensity={0.4} groundColor={new THREE.Color('#111')} />
        <directionalLight position={[3, 4, 2]} intensity={2} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
        <SpinningModel url="/assets/model.glb" />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <shadowMaterial opacity={0.25} />
        </mesh>
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
};

useGLTF.preload('/assets/model.glb');
