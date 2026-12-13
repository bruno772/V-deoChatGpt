import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import type { SceneDefinition, SceneEntity, ShortStory, SurfaceStyle } from "./types";
import { grass, cobble, stone, planks, brick, roof } from "../../templates/bridge/paint";
import { cameraAt, entityAt, sceneAt } from "./timeline";

function makeCharacterTexture(shirtColor: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create the character drawing canvas.");

  const ink = "#302832";
  const skin = "#e9ad82";
  const skinShade = "#c98265";
  const hair = "#382b2b";
  const pants = "#344b68";
  const shoe = "#302832";

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Soft painted shadow behind the silhouette.
  ctx.save();
  ctx.shadowColor = "rgba(31, 30, 43, 0.22)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 10;

  // Legs and shoes.
  ctx.lineWidth = 43;
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(218, 520); ctx.quadraticCurveTo(207, 600, 190, 674);
  ctx.moveTo(294, 520); ctx.quadraticCurveTo(308, 596, 326, 674);
  ctx.stroke();
  ctx.lineWidth = 29;
  ctx.strokeStyle = pants;
  ctx.beginPath();
  ctx.moveTo(218, 518); ctx.quadraticCurveTo(207, 590, 190, 665);
  ctx.moveTo(294, 518); ctx.quadraticCurveTo(308, 590, 326, 665);
  ctx.stroke();

  ctx.fillStyle = shoe;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(169, 686, 43, 19, -0.12, 0, Math.PI * 2);
  ctx.ellipse(347, 686, 43, 19, 0.12, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  // Arms, with skin visible below short sleeves.
  ctx.lineWidth = 37;
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(160, 300); ctx.quadraticCurveTo(126, 385, 116, 474);
  ctx.moveTo(352, 300); ctx.quadraticCurveTo(386, 385, 396, 474);
  ctx.stroke();
  ctx.lineWidth = 24;
  ctx.strokeStyle = skin;
  ctx.beginPath();
  ctx.moveTo(158, 338); ctx.quadraticCurveTo(132, 410, 116, 474);
  ctx.moveTo(354, 338); ctx.quadraticCurveTo(380, 410, 396, 474);
  ctx.stroke();
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(112, 485, 18, 25, -0.2, 0, Math.PI * 2);
  ctx.ellipse(400, 485, 18, 25, 0.2, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  // Neck.
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.roundRect(220, 220, 72, 92, 24);
  ctx.fill(); ctx.stroke();

  // Torso with a warm fabric gradient.
  const shirt = ctx.createLinearGradient(120, 260, 390, 535);
  shirt.addColorStop(0, shirtColor);
  shirt.addColorStop(1, "#a94f43");
  ctx.fillStyle = shirt;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(180, 265);
  ctx.quadraticCurveTo(140, 273, 137, 320);
  ctx.lineTo(154, 492);
  ctx.quadraticCurveTo(256, 532, 358, 492);
  ctx.lineTo(375, 320);
  ctx.quadraticCurveTo(372, 273, 332, 265);
  ctx.quadraticCurveTo(256, 300, 180, 265);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Shirt collar and small fabric details.
  ctx.fillStyle = "#f6d5ae";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(211, 267); ctx.lineTo(256, 309); ctx.lineTo(301, 267);
  ctx.quadraticCurveTo(256, 330, 211, 267);
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.42)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(173, 350); ctx.lineTo(183, 467);
  ctx.moveTo(339, 350); ctx.lineTo(329, 467);
  ctx.stroke();

  // Ears and face.
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.ellipse(160, 164, 25, 39, 0, 0, Math.PI * 2);
  ctx.ellipse(352, 164, 25, 39, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  const face = ctx.createLinearGradient(160, 80, 360, 280);
  face.addColorStop(0, "#ffd0a3");
  face.addColorStop(1, skinShade);
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.ellipse(256, 159, 105, 130, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  // Hair cap and side locks.
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.moveTo(151, 153);
  ctx.quadraticCurveTo(132, 43, 250, 31);
  ctx.quadraticCurveTo(373, 28, 362, 155);
  ctx.quadraticCurveTo(337, 108, 304, 105);
  ctx.quadraticCurveTo(250, 132, 190, 103);
  ctx.quadraticCurveTo(178, 137, 151, 153);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(153, 119); ctx.quadraticCurveTo(141, 189, 169, 220);
  ctx.moveTo(359, 119); ctx.quadraticCurveTo(371, 189, 343, 220);
  ctx.lineWidth = 24;
  ctx.stroke();

  // Eyebrows, eyes and highlights.
  ctx.strokeStyle = ink;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(193, 157); ctx.quadraticCurveTo(216, 143, 237, 156);
  ctx.moveTo(275, 156); ctx.quadraticCurveTo(296, 143, 319, 157);
  ctx.stroke();
  ctx.fillStyle = "#fff8e9";
  ctx.beginPath();
  ctx.ellipse(216, 181, 17, 21, 0, 0, Math.PI * 2);
  ctx.ellipse(296, 181, 17, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#342b32";
  ctx.beginPath();
  ctx.arc(220, 183, 9, 0, Math.PI * 2);
  ctx.arc(292, 183, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(223, 179, 3.5, 0, Math.PI * 2);
  ctx.arc(295, 179, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Nose, cheeks and friendly smile.
  ctx.strokeStyle = "#b97862";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(256, 184); ctx.quadraticCurveTo(244, 218, 260, 221);
  ctx.stroke();
  ctx.fillStyle = "rgba(209, 105, 100, 0.22)";
  ctx.beginPath();
  ctx.ellipse(190, 222, 21, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(322, 222, 21, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#713f43";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(222, 239); ctx.quadraticCurveTo(256, 268, 290, 239);
  ctx.stroke();

  ctx.restore();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function surfaceTexture(surface?: SurfaceStyle, color = "#a94f43") {
  switch (surface) {
    case "grass": return grass();
    case "cobble": return cobble();
    case "stone": return stone();
    case "wood": return planks();
    case "brick": return brick();
    case "roof": return roof(color);
    default: return null;
  }
}

const Primitive: React.FC<{ entity: SceneEntity; frame: number }> = ({ entity, frame }) => {
  const pose = entityAt(entity, frame);
  const geometry = useMemo(() => {
    switch (entity.kind) {
      case "sphere": return new THREE.SphereGeometry(0.5, 40, 32);
      case "cylinder": return new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
      case "plane": return new THREE.PlaneGeometry(1, 1);
      default: return new THREE.BoxGeometry(1, 1, 1);
    }
  }, [entity.kind]);
  const surface = useMemo(() => entity.kind === "character" ? null : surfaceTexture(entity.surface, entity.color), [entity.kind, entity.surface, entity.color]);
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: surface ? "#ffffff" : entity.color,
    map: surface,
    roughness: entity.roughness ?? 0.86,
    metalness: entity.metalness ?? 0,
    side: entity.kind === "plane" ? THREE.DoubleSide : THREE.FrontSide,
  }), [entity.color, entity.roughness, entity.metalness, entity.kind, surface]);
  const characterTexture = useMemo(
    () => entity.kind === "character" ? makeCharacterTexture(entity.color) : null,
    [entity.kind, entity.color]
  );

  React.useEffect(() => () => {
    geometry.dispose();
    material.dispose();
    characterTexture?.dispose();
  }, [geometry, material, characterTexture]);

  if (entity.kind === "character") {
    const walking = Boolean(entity.motion?.length);
    const phase = frame * 0.22;
    const bob = walking ? Math.abs(Math.sin(phase)) * 0.055 : Math.sin(frame * 0.055) * 0.012;
    const lean = walking ? Math.sin(phase) * 0.035 : 0;
    return (
      <group position={[pose.position[0], pose.position[1], pose.position[2]]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]} scale={[0.48 * pose.scale[0], 0.19, 1]}>
          <circleGeometry args={[1, 32]} />
          <meshBasicMaterial color="#343044" transparent opacity={0.2} depthWrite={false} />
        </mesh>
        <sprite
          position={[0, 1.02 + bob, 0]}
          rotation={[0, 0, lean]}
          scale={[1.52 * pose.scale[0], 2.28 * pose.scale[1], pose.scale[2]]}
        >
          <spriteMaterial map={characterTexture!} transparent alphaTest={0.04} depthWrite={false} />
        </sprite>
      </group>
    );
  }

  const base = entity.dimensions ?? [1, 1, 1];
  const scale: [number, number, number] = [
    base[0] * pose.scale[0],
    base[1] * pose.scale[1],
    base[2] * pose.scale[2],
  ];
  return (
    <mesh geometry={geometry} material={material} position={pose.position} rotation={pose.rotation} scale={scale} castShadow receiveShadow />
  );
};

const SceneContent: React.FC<{ scene: SceneDefinition; frame: number }> = ({ scene, frame }) => {
  const { camera, scene: threeScene } = useThree();
  const pose = cameraAt(scene, frame);
  const background = useMemo(() => new THREE.Color(scene.background), [scene.background]);
  const fog = useMemo(
    () => scene.fog ? new THREE.Fog(scene.fog.color, scene.fog.near, scene.fog.far) : null,
    [scene.fog?.color, scene.fog?.near, scene.fog?.far]
  );

  camera.position.set(...pose.position);
  camera.lookAt(...pose.lookAt);
  if (camera instanceof THREE.PerspectiveCamera) {
    camera.fov = pose.fov;
    camera.updateProjectionMatrix();
  }
  threeScene.background = background;
  threeScene.fog = fog;

  return (
    <>
      <hemisphereLight args={["#fff1d8", "#53634f", 1.25]} />
      <ambientLight intensity={0.32} />
      <directionalLight
        position={[7, 11, 6]}
        intensity={2.35}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.00015}
        shadow-normalBias={0.035}
      />
      <directionalLight position={[-7, 5, -5]} intensity={0.72} color="#a9caff" />
      <pointLight position={[0, 5, 5]} intensity={0.38} color="#ffd6ad" distance={24} />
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
      <ThreeCanvas
        width={story.width}
        height={story.height}
        shadows
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 4, 10], fov: 40, near: 0.1, far: 500 }}
      >
        <SceneContent scene={scene} frame={localFrame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
