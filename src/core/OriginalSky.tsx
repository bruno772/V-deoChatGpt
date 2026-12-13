import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { cloudHD, ctex } from "../../templates/bridge/paint";
import { LIGHTS, LOOK } from "../../templates/bridge/lights";
import { NOINK } from "../../templates/bridge/ink";
import { untone } from "../../templates/bridge/shade";

const discTexture = () => ctex("originalSkySunDisc", 128, 128, (g) => {
  const gradient = g.createRadialGradient(64, 64, 58, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gradient;
  g.fillRect(0, 0, 128, 128);
});

const haloTexture = () => ctex("originalSkySunHalo", 256, 256, (g) => {
  const image = g.createImageData(256, 256);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
    const radius = Math.hypot(x - 127.5, y - 127.5) / 128;
    const alpha = (0.55 * Math.exp(-((radius / 0.25) ** 2)) + 0.35 * Math.exp(-((radius / 0.6) ** 2)))
      * (1 - Math.min(1, Math.max(0, (radius - 0.8) / 0.2)));
    const index = (y * 256 + x) * 4;
    image.data[index] = image.data[index + 1] = image.data[index + 2] = 255;
    image.data[index + 3] = Math.round(255 * Math.min(1, alpha));
  }
  g.putImageData(image, 0, 0);
});

function createOriginalSky(light: "day" | "golden") {
  const group = new THREE.Group();
  const look = LOOK[light];
  const preset = LIGHTS[light];
  const uniforms: Record<string, THREE.IUniform> = {
    c0: { value: untone(look.sky.c[0]) },
    c1: { value: untone(look.sky.c[1]) },
    c2: { value: untone(look.sky.c[2]) },
    c3: { value: untone(look.sky.c[3]) },
    c4: { value: untone(look.sky.c[4]) },
    e: { value: new THREE.Vector4(
      THREE.MathUtils.degToRad(look.sky.e[1]), THREE.MathUtils.degToRad(look.sky.e[2]),
      THREE.MathUtils.degToRad(look.sky.e[3]), THREE.MathUtils.degToRad(look.sky.e[4]),
    ) },
  };
  const skyMaterial = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
      void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
        vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el));
        c = mix(c, c2, smoothstep(e.x, e.y, el));
        c = mix(c, c3, smoothstep(e.y, e.z, el));
        c = mix(c, c4, smoothstep(e.z, e.w, el));
        gl_FragColor = vec4(c, 1.0); }`,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), skyMaterial);
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  sky.layers.set(NOINK);
  group.add(sky);
  group.userData.sky = sky;

  const sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({
    map: discTexture(), color: new THREE.Color(6.0, 4.4, 2.4), fog: false, depthWrite: false,
  }));
  const sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTexture(), color: new THREE.Color(preset.sunDisc).multiplyScalar(1.3),
    fog: false, depthWrite: false, depthTest: true, transparent: true, blending: THREE.AdditiveBlending,
  }));
  sunDisc.renderOrder = -0.5;
  sunHalo.renderOrder = 5;
  sunDisc.visible = sunHalo.visible = light === "golden";
  for (const sprite of [sunDisc, sunHalo]) {
    sprite.frustumCulled = false;
    sprite.layers.set(NOINK);
    group.add(sprite);
  }
  group.userData.sunDisc = sunDisc;
  group.userData.sunHalo = sunHalo;

  const cloudMaps = [0, 1, 2, 3].map((seed) => cloudHD(seed, look.cloud));
  const clouds: THREE.Mesh[] = [];
  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2 + 0.3;
    const distance = 620 + (i % 3) * 60;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({
      map: cloudMaps[i % 4], color: new THREE.Color(1.1, 1.1, 1.1),
      transparent: true, depthWrite: false, fog: false,
    }));
    const width = 130 + (i % 4) * 30;
    mesh.position.set(Math.cos(angle) * distance, 120 + (i % 4) * 38, Math.sin(angle) * distance);
    mesh.scale.set(width, width / 2, 1);
    mesh.layers.set(NOINK);
    clouds.push(mesh);
    group.add(mesh);
  }
  group.userData.clouds = clouds;
  return group;
}

/** The original five-stop painted sky, clouds and sunset sprites from the bridge short. */
export const OriginalSky: React.FC<{ light: "day" | "golden" }> = ({ light }) => {
  const { camera } = useThree();
  const group = useMemo(() => createOriginalSky(light), [light]);
  const sky = group.userData.sky as THREE.Mesh;
  const sunDisc = group.userData.sunDisc as THREE.Sprite;
  const sunHalo = group.userData.sunHalo as THREE.Sprite;
  const clouds = group.userData.clouds as THREE.Mesh[];

  camera.updateMatrixWorld();
  sky.position.copy(camera.position);
  if (light === "golden") {
    const preset = LIGHTS[light];
    const azimuth = THREE.MathUtils.degToRad(preset.az);
    const elevation = THREE.MathUtils.degToRad(preset.el);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const direction = forward.multiplyScalar(Math.cos(azimuth) * Math.cos(elevation))
      .addScaledVector(right, Math.sin(azimuth) * Math.cos(elevation))
      .addScaledVector(up, Math.sin(elevation));
    sunDisc.position.copy(camera.position).addScaledVector(direction, 900);
    sunDisc.scale.setScalar(2 * 900 * Math.tan(THREE.MathUtils.degToRad(1.7)));
    sunHalo.position.copy(sunDisc.position);
    sunHalo.scale.setScalar(2 * 900 * Math.tan(THREE.MathUtils.degToRad(24)));
  }
  for (const cloud of clouds) cloud.lookAt(camera.position.x, cloud.position.y, camera.position.z);

  return <primitive object={group} dispose={null} />;
};
