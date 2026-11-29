import { use, useEffect, useRef, type RefObject } from "react";
import { Chair } from "./Room";
import { useFrame } from "@react-three/fiber";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import {
  AnimationMixer,
  Euler,
  LoopRepeat,
  MathUtils,
  Quaternion,
  Vector3,
  type AnimationAction,
  type AnimationClip,
  type Group,
  type Object3D,
} from "three";

const INTRO_DURATION = 3.8;

type LoadedAvatar = { avatar: Group; animations: AnimationClip[] };
let avatarPromise: Promise<LoadedAvatar> | null = null;

async function loadAvatar(): Promise<LoadedAvatar> {
  try {
    if (!("DecompressionStream" in window)) throw new Error("DecompressionStream unavailable");
    const response = await fetch("/models/developer-typing.glb.gz");
    if (!response.ok || !response.body) throw new Error("Compressed avatar unavailable");
    const buffer = response.headers.get("content-encoding")?.includes("gzip")
      ? await response.arrayBuffer()
      : await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    const gltf = await new GLTFLoader().parseAsync(buffer, "/models/");
    return { avatar: gltf.scene, animations: gltf.animations };
  } catch {
    const { FBXLoader } = await import("three/addons/loaders/FBXLoader.js");
    const avatar = await new FBXLoader().loadAsync("/models/developer-typing.fbx");
    return { avatar, animations: avatar.animations };
  }
}

const DeveloperAvatar = ({ mouseRef }: { mouseRef: RefObject<Group | null> }) => {
  const { avatar, animations } = use(avatarPromise ??= loadAvatar());
  const groupRef = useRef<Group>(null);
  const mixerRef = useRef<AnimationMixer | null>(null);
  const actionRef = useRef<AnimationAction | null>(null);
  const introTime = useRef(0);
  const introFinished = useRef(false);
  const workTime = useRef(0);
  const baseArm = useRef<Quaternion | null>(null);
  const baseForearm = useRef<Quaternion | null>(null);
  const armEuler = useRef(new Euler());
  const forearmEuler = useRef(new Euler());
  const offset = useRef(new Quaternion());
  const mouseTarget = useRef(new Vector3());
  const handPosition = useRef(new Vector3());
  const jointPosition = useRef(new Vector3());
  const toHand = useRef(new Vector3());
  const toTarget = useRef(new Vector3());
  const correction = useRef(new Quaternion());
  const identity = useRef(new Quaternion());
  const arm = avatar.getObjectByName("RightArm");
  const forearm = avatar.getObjectByName("RightForeArm");
  const hand = avatar.getObjectByName("RightHand");

  const aimJoint = (joint: Object3D, target: Vector3, strength: number) => {
    const parent = joint.parent;
    if (!parent || !hand) return;
    joint.getWorldPosition(jointPosition.current);
    hand.getWorldPosition(handPosition.current);
    parent.worldToLocal(jointPosition.current);
    parent.worldToLocal(handPosition.current);
    parent.worldToLocal(toTarget.current.copy(target));
    toHand.current.subVectors(handPosition.current, jointPosition.current).normalize();
    toTarget.current.sub(jointPosition.current).normalize();
    if (toHand.current.lengthSq() === 0 || toTarget.current.lengthSq() === 0) return;
    correction.current.setFromUnitVectors(toHand.current, toTarget.current);
    correction.current.slerpQuaternions(identity.current, correction.current, strength);
    joint.quaternion.premultiply(correction.current);
    joint.updateWorldMatrix(false, true);
  };

  useEffect(() => {
    const clip = animations[0];
    if (!clip) return;
    const mixer = new AnimationMixer(avatar);
    const action = mixer.clipAction(clip);

    action.reset().setLoop(LoopRepeat, Infinity).play();
    mixer.update(0.001);
    action.paused = true;
    mixerRef.current = mixer;
    actionRef.current = action;
    baseArm.current = arm?.quaternion.clone() ?? null;
    baseForearm.current = forearm?.quaternion.clone() ?? null;
    introTime.current = 0;
    introFinished.current = false;
    workTime.current = 0;
    if (groupRef.current) groupRef.current.rotation.y = Math.PI;

    return () => {
      action.stop();
      mixer.stopAllAction();
      mixerRef.current = null;
      actionRef.current = null;
      if (arm && baseArm.current) arm.quaternion.copy(baseArm.current);
      if (forearm && baseForearm.current) {
        forearm.quaternion.copy(baseForearm.current);
      }
    };
  }, [avatar, animations, arm, forearm]);

  useFrame((_, delta) => {
    const frameDelta = Math.min(delta, 0.05);
    mixerRef.current?.update(frameDelta);
    const group = groupRef.current;
    const action = actionRef.current;
    if (!group || !action) return;

    if (introFinished.current) {
      workTime.current += frameDelta;
      const cycle = workTime.current % 8;
      const mouseUse =
        MathUtils.smoothstep(cycle, 0.4, 0.9) *
        (1 - MathUtils.smoothstep(cycle, 4.4, 5.1));
      if (mouseRef.current) {
        mouseRef.current.position.set(
          -1.35 + mouseUse * (0.06 * Math.sin(workTime.current * 3.2)),
          0,
          0.35 + mouseUse * (0.04 * Math.sin(workTime.current * 2.3)),
        );
        mouseRef.current.updateWorldMatrix(true, false);
      }
      if (mouseUse > 0.01 && mouseRef.current && arm && forearm && hand) {
        mouseTarget.current.set(1.443, 1.78, -1.94);
        mouseRef.current.localToWorld(mouseTarget.current);
        group.updateWorldMatrix(true, true);
        for (let index = 0; index < 4; index++) {
          aimJoint(forearm, mouseTarget.current, 0.55 * mouseUse);
          aimJoint(arm, mouseTarget.current, 0.5 * mouseUse);
        }
      }
      return;
    }

    const time = Math.min(introTime.current + frameDelta, INTRO_DURATION);
    introTime.current = time;

    const turnToViewer = MathUtils.smoothstep(time, 0, 0.9);
    const turnBack = MathUtils.smoothstep(time, 2.8, INTRO_DURATION);
    group.rotation.y = MathUtils.lerp(
      Math.PI,
      Math.PI / 4,
      turnToViewer * (1 - turnBack),
    );

    const armRaised =
      MathUtils.smoothstep(time, 0.4, 1.0) *
      (1 - MathUtils.smoothstep(time, 2.5, 3.1));
    const wave =
      Math.sin((time - 1.1) * Math.PI * 4) *
      MathUtils.smoothstep(time, 1.0, 1.2) *
      (1 - MathUtils.smoothstep(time, 2.3, 2.6));

    if (arm && baseArm.current) {
      arm.quaternion
        .copy(baseArm.current)
        .multiply(offset.current.setFromEuler(armEuler.current.set(-1.5 * armRaised, 0, 0)));
    }
    if (forearm && baseForearm.current) {
      forearm.quaternion
        .copy(baseForearm.current)
        .multiply(offset.current.setFromEuler(forearmEuler.current.set(0, 0, 0.4 * wave)));
    }

    if (time === INTRO_DURATION) {
      introFinished.current = true;
      action.paused = false;
      action.reset().play();
    }
  });

  return (
    <group
      ref={groupRef}
      position={[-0.55, 0, -0.8]}
      rotation={[0, Math.PI, 0]}
    >
      <Chair />
      <group position={[0, 0.36, 0]} scale={2}>
        <primitive object={avatar} />
      </group>
    </group>
  );
};

export default DeveloperAvatar;
