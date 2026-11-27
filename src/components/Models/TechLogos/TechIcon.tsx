import { Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import {
  Box3,
  CanvasTexture,
  CatmullRomCurve3,
  Mesh,
  MeshStandardMaterial,
  SRGBColorSpace,
  Vector3,
} from "three";

type TechModel = {
  name: string;
  modelPath?: string;
  kind?: string;
  rotation: number[];
};

const LoadedLogo = ({ path, name }: { path: string; name: string }) => {
  const { scene } = useGLTF(path);
  const fitted = useMemo(() => {
    scene.updateMatrixWorld(true);
    const bounds = new Box3().setFromObject(scene);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const largestSide = Math.max(size.x, size.y, size.z) || 1;
    return { center, scale: 2 / largestSide };
  }, [scene]);

  useEffect(() => {
    if (name !== "Interactive Developer") return;
    scene.traverse((child) => {
      if (child instanceof Mesh && child.name === "Object_5") {
        child.material = new MeshStandardMaterial({ color: "white" });
      }
    });
  }, [scene, name]);

  return (
    <group scale={fitted.scale}>
      <group position={[-fitted.center.x, -fitted.center.y, -fitted.center.z]}>
        <primitive object={scene} />
      </group>
    </group>
  );
};

const TypeScriptLogo = () => {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext("2d");
    if (context) {
      context.fillStyle = "#3178c6";
      context.fillRect(0, 0, 256, 256);
      context.fillStyle = "white";
      context.font = "bold 132px Arial";
      context.textAlign = "right";
      context.textBaseline = "bottom";
      context.fillText("TS", 232, 238);
    }
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    return result;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <group scale={1.1} rotation={[0, -0.16, 0]}>
      <mesh>
        <boxGeometry args={[1.8, 1.8, 0.28]} />
        <meshStandardMaterial color="#3178c6" metalness={0.12} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0, 0.145]}>
        <planeGeometry args={[1.79, 1.79]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  );
};

const JavaLogo = () => {
  const steam = useMemo(
    () =>
      [-0.28, 0, 0.28].map((x) =>
        new CatmullRomCurve3([
          new Vector3(x, 0.25, 0.05),
          new Vector3(x + 0.1, 0.48, 0.05),
          new Vector3(x - 0.08, 0.72, 0.05),
          new Vector3(x + 0.04, 0.98, 0.05),
        ]),
      ),
    [],
  );

  return (
    <group scale={1.18} rotation={[0, -0.22, 0]}>
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.82, 0.82, 0.09, 40]} />
        <meshStandardMaterial color="#73aed8" metalness={0.25} roughness={0.38} />
      </mesh>
      <mesh position={[-0.08, -0.27, 0]}>
        <cylinderGeometry args={[0.52, 0.42, 0.58, 40]} />
        <meshStandardMaterial color="#3178a7" metalness={0.18} roughness={0.42} />
      </mesh>
      <mesh position={[-0.08, 0.03, 0]}>
        <torusGeometry args={[0.47, 0.055, 12, 40]} />
        <meshStandardMaterial color="#a9d5eb" metalness={0.28} roughness={0.35} />
      </mesh>
      <mesh position={[0.48, -0.25, 0]}>
        <torusGeometry args={[0.29, 0.08, 12, 40]} />
        <meshStandardMaterial color="#5da3d0" metalness={0.22} roughness={0.4} />
      </mesh>
      {steam.map((curve, index) => (
        <mesh key={index}>
          <tubeGeometry args={[curve, 24, 0.035, 8, false]} />
          <meshStandardMaterial color="#ed6741" emissive="#a52e20" emissiveIntensity={0.24} />
        </mesh>
      ))}
    </group>
  );
};

const TechIcon = ({ model }: { model: TechModel }) => (
  <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
    <ambientLight intensity={1.2} />
    <directionalLight position={[4, 5, 5]} intensity={2} />
    <OrbitControls enableZoom={false} enablePan={false} />
    <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.2}>
      <group rotation={model.rotation as [number, number, number]}>
        {model.kind === "typescript" ? (
          <TypeScriptLogo />
        ) : model.kind === "java" ? (
          <JavaLogo />
        ) : model.modelPath ? (
          <LoadedLogo path={model.modelPath} name={model.name} />
        ) : null}
      </group>
    </Float>
  </Canvas>
);

export default TechIcon;
