import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import type { SceneDefinition, SceneEntity, ShortStory } from "./types";
import { cameraAt, entityAt, sceneAt } from "./timeline";

const Primitive: React.FC<{ entity: SceneEntity; frame: number }> = ({ entity, frame }) => {
  const pose = entityAt(entity, frame);
  const geometry = useMemo(() => {
    switch (entity.kind) {
      case "sphere": return new THREE.SphereGeometry(0.5, 32, 24);
      case "cylinder": return new THREE.CylinderGeometry(0.5, 0.5, 1, 24);
      case "plane": return new THREE.PlaneGeometry(1, 1);
      default: return new THREE.BoxGeometry(1, 1, 1);
    }
  }, [entity.kind]);
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: entity.color,
    roughness: entity.roughness ?? 0.78,
    metalness: entity.metalness ?? 0,
    side: entity.kind === "plane" ? THREE.DoubleSide : THREE.FrontSide,
  }), [entity.color, entity.roughness, entity.metalness, entity.kind]);

  React.useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  if (entity.kind === "character") {
    return (
      <group position={pose.position} rotation={pose.rotation} scale={pose.scale}>
        <mesh position={[0, 0.62, 0]}>
          <sphereGeometry args={[0.27, 24, 20]} />
          <meshStandardMaterial color={entity.color} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <capsuleGeometry args={[0.22, 0.72, 5, 12]} />
          <meshStandardMaterial color={entity.color} roughness={0.9} />
        </mesh>
      </group>
    );
  }

  return (
    <mesh geometry={geometry} material={material} position={pose.position} rotation={pose.rotation} scale={entity.dimensions ?? pose.scale} castShadow receiveShadow />
  );
};

const SceneContent: React.FC<{ scene: SceneDefinition; frame: number }> = ({ scene, frame }) => {
  const { camera, scene: threeScene } = useThree();
  const pose = cameraAt(scene, frame);
  camera.position.set(...pose.position);
  camera.lookAt(...pose.lookAt);
  if (camera instanceof THREE.PerspectiveCamera) {
    camera.fov = pose.fov;
    camera.updateProjectionMatrix();
  }
  threeScene.background = new THREE.Color(scene.background);
  threeScene.fog = scene.fog ? new THREE.Fog(scene.fog.color, scene.fog.near, scene.fog.far) : null;

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[8, 12, 7]} intensity={2.1} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <directionalLight position={[-6, 5, -4]} intensity={0.45} color="#b8d2ff" />
      {scene.entities.map((entity) => <Primitive key={entity.id} entity={entity} frame={frame} />)}
    </>
  );
};

export const SceneRenderer: React.FC<{ story: ShortStory }> = ({ story }) => {
  const frame = useCurrentFrame();
  const scene = sceneAt(story.scenes, frame);
  const localFrame = frame - scene.start;
  return (
    <AbsoluteFill style={{ backgroundColor: scene.background }}>
      <ThreeCanvas width={story.width} height={story.height} shadows gl={{ antialias: true, powerPreference: "high-performance" }} camera={{ position: [0, 4, 10], fov: 40, near: 0.1, far: 500 }}>
        <SceneContent scene={scene} frame={localFrame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
