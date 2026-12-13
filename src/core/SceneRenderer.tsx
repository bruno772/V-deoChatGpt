import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, continueRender, delayRender, getRemotionEnvironment } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import type { Outfit, SideOpts } from "../../templates/bridge/toon";
import { bodyFront, bodySide, townsfolk, soldier, KID, OFFICER, SKINS, Pen } from "../../templates/bridge/toon";
import { cardShade, CARD_K } from "../../templates/bridge/cardshade";
import { twoTone, TONE, CHAR } from "../../templates/bridge/shade";
import { LIGHTS, LOOK } from "../../templates/bridge/lights";
import { InkPass, NOINK } from "../../templates/bridge/ink";
import { LensBlur, GrainEffect } from "../../templates/bridge/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "../../templates/bridge/grade";
import { grass, cobble, stone, planks, brick, roof } from "../../templates/bridge/paint";
import { untone } from "../../templates/bridge/shade";
import { OriginalSky } from "./OriginalSky";
import type { SceneDefinition, SceneEntity, ShortStory, CharacterStyle, CharacterMode } from "./types";
import { cameraAt, entityAt, sceneLayersAt } from "./timeline";
import { buildWorld } from "./world-builder";

const IS_STUDIO = getRemotionEnvironment().isStudio;

function surfaceTexture(surface?: SceneEntity["surface"], color = "#a94f43") {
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

function outfitFor(style: CharacterStyle = "townsfolk", variant = 0, jacketColor?: string): Outfit {
  const base = style === "soldier" ? soldier(variant)
    : style === "kid" ? { ...KID, skin: SKINS[variant % SKINS.length] }
    : style === "officer" ? { ...soldier(variant, OFFICER) }
    : townsfolk(variant);
  return jacketColor ? { ...base, jacket: jacketColor } : base;
}

const Character: React.FC<{ entity: SceneEntity; frame: number }> = ({ entity, frame }) => {
  const { camera } = useThree();
  const pose = entityAt(entity, frame);
  const canvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 600; c.height = 1000;
    return c;
  }, []);
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 1;
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [canvas]);
  const outfit = useMemo(() => outfitFor(entity.characterStyle, entity.characterVariant ?? 0, entity.color), [entity.characterStyle, entity.characterVariant, entity.color]);
  const material = useMemo(() => cardShade(new THREE.MeshLambertMaterial({
    map: texture, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, depthWrite: true,
  })), [texture]);
  const depthMaterial = useMemo(() => new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking, map: texture, alphaTest: 0.5, side: THREE.DoubleSide,
  }), [texture]);

  // Match the source cast: use a profile drawing when the character travels across the camera,
  // and keep the front drawing when the movement points mostly toward/away from the camera.
  const travel = entity.motion?.length
    ? new THREE.Vector3(
        (entity.motion[entity.motion.length - 1].position ?? entity.position)[0] - (entity.motion[0].position ?? entity.position)[0],
        0,
        (entity.motion[entity.motion.length - 1].position ?? entity.position)[2] - (entity.motion[0].position ?? entity.position)[2],
      )
    : new THREE.Vector3();
  const cameraRight = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
  const screenTravel = travel.dot(cameraRight);
  const useProfile = travel.lengthSq() > 0.0001 && Math.abs(screenTravel) / travel.length() > 0.57;
  const mirrorProfile = screenTravel < 0;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create the original toon drawing canvas.");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (useProfile) {
    const sideMode: SideOpts["mode"] = entity.characterMode === "stand" ? "stand" : "march";
    bodySide(new Pen(ctx), outfit, {
      phase: frame / 30, expr: entity.expression ?? "neutral",
      mode: sideMode, light: -Math.PI / 4, seed: entity.characterSeed ?? 3,
    });
  } else {
    bodyFront(new Pen(ctx), outfit, {
      phase: frame / 30, expr: entity.expression ?? "neutral",
      mode: entity.characterMode ?? (entity.motion?.length ? "march" : "stand") as CharacterMode,
      facing: entity.characterFacing ?? 0,
      tilt: entity.characterTilt ?? 0,
      headTilt: entity.characterHeadTilt ?? 0,
      wave: entity.characterWave,
      light: -Math.PI / 4, seed: entity.characterSeed ?? 3,
    });
  }
  texture.needsUpdate = true;

  useEffect(() => () => { texture.dispose(); material.dispose(); depthMaterial.dispose(); }, [texture, material, depthMaterial]);

  const yaw = Math.atan2(camera.position.x - pose.position[0], camera.position.z - pose.position[2]);
  const size: [number, number, number] = [1.296 * pose.scale[0] * (useProfile && mirrorProfile ? -1 : 1), 2.16 * pose.scale[1], pose.scale[2]];
  return (
    <group position={pose.position} onUpdate={(self) => self.traverse((object) => object.layers.set(NOINK))}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 0]} scale={[0.46 * pose.scale[0], 0.16, 1]}>
        <circleGeometry args={[1, 40]} />
        <meshBasicMaterial color="#30243a" transparent opacity={0.2} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.026 * pose.scale[1], 0]} rotation={[0, yaw, 0]} scale={size} customDepthMaterial={depthMaterial} castShadow receiveShadow onBeforeRender={(renderer) => { const rt = renderer.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : renderer.domElement.height) / 1920; }}>
        <planeGeometry args={[1, 1]} />
        <primitive object={material} attach="material" />
      </mesh>
    </group>
  );
};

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
  const surface = useMemo(() => surfaceTexture(entity.surface, entity.color), [entity.surface, entity.color]);
  const material = useMemo(() => twoTone(new THREE.MeshLambertMaterial({
    color: surface ? "#ffffff" : entity.color,
    map: surface,
    side: entity.kind === "plane" ? THREE.DoubleSide : THREE.FrontSide,
  })), [entity.color, entity.kind, surface]);

  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  if (entity.kind === "character") return <Character entity={entity} frame={frame} />;
  const base = entity.dimensions ?? [1, 1, 1];
  const scale: [number, number, number] = [base[0] * pose.scale[0], base[1] * pose.scale[1], base[2] * pose.scale[2]];
  return <mesh geometry={geometry} material={material} position={pose.position} rotation={pose.rotation} scale={scale} castShadow receiveShadow />;
};

const makeBloom = () => new BloomEffect({
  blendFunction: BlendFunction.ADD, intensity: 0.5,
  luminanceThreshold: 1.0, luminanceSmoothing: 0.2,
  mipmapBlur: true, levels: 6, radius: 0.6,
});

const OriginalPostStack: React.FC<{ light: "day" | "golden"; focus?: number; cInf?: number }> = ({ light, focus = 12, cInf = 0 }) => {
  const { camera, scene } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const fx = useMemo(() => ({
    ink: new InkPass(scene, cam),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
    grain: new GrainEffect({ amount: 0.025, cellPx: 1.5 }),
  }), [camera, scene]);

  useEffect(() => () => {
    fx.ink.dispose();
    fx.lens.dispose();
    fx.bloom.dispose();
    fx.tone.dispose();
    fx.grade.dispose();
    fx.grain.dispose();
  }, [fx]);

  const frame = useCurrentFrame();
  fx.lens.focus = focus;
  fx.lens.cInf = cInf;
  gradeFor(fx.grade, light);
  fx.grain.seed = frame;

  return (
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null} />
      {!IS_STUDIO && <primitive object={fx.lens.pre} dispose={null} />}
      {!IS_STUDIO && <primitive object={fx.lens.main} dispose={null} />}
      <primitive object={fx.bloom} dispose={null} />
      <primitive object={fx.tone} dispose={null} />
      <primitive object={fx.grade} dispose={null} />
      {/* Grain is intentionally available but disabled, matching the source short's default. */}
    </EffectComposer>
  );
};

const Settle: React.FC = () => {
  const frame = useCurrentFrame();
  const advance = useThree((state) => state.advance);
  useEffect(() => {
    const handle = delayRender("settle original post-processing");
    const id = requestAnimationFrame(() => {
      advance(performance.now());
      continueRender(handle);
    });
    return () => {
      cancelAnimationFrame(id);
      continueRender(handle);
    };
  }, [frame, advance]);
  return null;
};

const SceneContent: React.FC<{ scene: SceneDefinition; frame: number }> = ({ scene, frame }) => {
  const { camera, scene: threeScene } = useThree();
  const pose = cameraAt(scene, frame);
  const lightName = scene.light ?? "day";
  const preset = LIGHTS[lightName];
  const look = LOOK[lightName];
  camera.position.set(...pose.position);
  camera.lookAt(...pose.lookAt);
  if (camera instanceof THREE.PerspectiveCamera) {
    camera.fov = pose.fov;
    camera.near = 0.2;
    camera.far = 1500;
    camera.updateProjectionMatrix();
  }
  TONE.uLitCol.value.set(...preset.lit);
  TONE.uShadeCol.value.set(...preset.shade);
  TONE.uShadeLift.value.set(...preset.lift);
  TONE.uLambert.value = preset.lambert;
  TONE.uSideK.value = preset.sideK;
  TONE.uTerm.value = preset.term;
  TONE.uBounce.value.set(...look.bounce);
  TONE.uSat.value = look.sat;
  CHAR.uCharTint.value.set(...preset.charTint);
  CHAR.uCharShade.value = preset.charShade;
  CHAR.uGrad.value = preset.charGrad;
  CHAR.uBodyGrad.value = preset.bodyGrad;
  CHAR.uSideTint.value.set(...preset.sideTint);
  const az = THREE.MathUtils.degToRad(preset.az);
  const el = THREE.MathUtils.degToRad(preset.el);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const sunDirection = forward.multiplyScalar(Math.cos(az) * Math.cos(el))
    .addScaledVector(right, Math.sin(az) * Math.cos(el))
    .addScaledVector(up, Math.sin(el));
  const sunPosition = camera.position.clone().addScaledVector(sunDirection, 100);
  const environment = useMemo(() => scene.environment ? buildWorld(scene.environment) : null, [scene.environment]);
  const background = useMemo(() => new THREE.Color(scene.background), [scene.background]);
  const fog = useMemo(() => {
    if (scene.fog) return new THREE.Fog(scene.fog.color, scene.fog.near, scene.fog.far);
    if (scene.environment) return new THREE.Fog(untone(preset.fog), preset.fogNear, preset.fogFar);
    return null;
  }, [scene.fog?.color, scene.fog?.near, scene.fog?.far, scene.environment, preset.fog, preset.fogNear, preset.fogFar]);
  threeScene.background = scene.environment ? null : background;
  threeScene.fog = fog;

  return (
    <>
      <hemisphereLight args={[preset.sky, preset.ground, preset.hemiI]} />
      <ambientLight intensity={0.12} />
      <directionalLight
        position={sunPosition.toArray() as [number, number, number]} target-position={camera.position.toArray() as [number, number, number]} intensity={preset.sunI} color={preset.sunCol}
        castShadow shadow-mapSize-width={IS_STUDIO ? 1024 : 2048} shadow-mapSize-height={IS_STUDIO ? 1024 : 2048}
        shadow-camera-left={-14} shadow-camera-right={14}
        shadow-camera-top={14} shadow-camera-bottom={-14}
        shadow-bias={preset.bias} shadow-normalBias={preset.normalBias}
      />
      <directionalLight position={[-7, 5, -5]} intensity={0.18} color={preset.sky} />
      {environment && <primitive object={environment} dispose={null} />}
      {environment && <OriginalSky light={lightName} />}
      {scene.entities.map((entity) => <Primitive key={entity.id} entity={entity} frame={frame} />)}
      <OriginalPostStack light={lightName} focus={scene.depthOfField?.focus} cInf={scene.depthOfField?.cInf} />
    </>
  );
};

const SceneLayerView: React.FC<{ story: ShortStory; scene: SceneDefinition; localFrame: number; alpha: number }> = ({ story, scene, localFrame, alpha }) => (
  <AbsoluteFill style={{ opacity: alpha, backgroundColor: scene.background }}>
    <ThreeCanvas
      width={story.width} height={story.height} dpr={IS_STUDIO ? 0.5 : 1} shadows
      gl={{ antialias: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: true, toneMappingExposure: 1.0 }}
      camera={{ position: [0, 4, 10], fov: 40, near: 0.2, far: 1500 }}
    >
      <SceneContent scene={scene} frame={localFrame} />
      <Settle />
    </ThreeCanvas>
  </AbsoluteFill>
);

export const SceneRenderer: React.FC<{ story: ShortStory }> = ({ story }) => {
  const frame = useCurrentFrame();
  const layers = sceneLayersAt(story.scenes, frame);
  return (
    <AbsoluteFill style={{ backgroundColor: layers[0].scene.background }}>
      {layers.map((layer) => (
        <SceneLayerView
          key={layer.scene.id}
          story={story}
          scene={layer.scene}
          localFrame={layer.localFrame}
          alpha={layer.alpha}
        />
      ))}
    </AbsoluteFill>
  );
};
