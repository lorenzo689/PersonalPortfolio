import { useEffect, useRef } from "react";
import { useFBX } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
  AnimationMixer,
  Euler,
  LoopRepeat,
  MathUtils,
  Quaternion,
  type AnimationAction,
  type Group,
} from "three";

const INTRO_DURATION = 3.8;

const DeveloperAvatar = () => {
  const avatar = useFBX("/models/developer-typing.fbx");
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
  const arm = avatar.getObjectByName("RightArm");
  const forearm = avatar.getObjectByName("RightForeArm");

  useEffect(() => {
    const clip = avatar.animations[0];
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
  }, [avatar, arm, forearm]);

  useFrame((_, delta) => {
    mixerRef.current?.update(delta);
    const group = groupRef.current;
    const action = actionRef.current;
    if (!group || !action) return;

    if (introFinished.current) {
      workTime.current += delta;
      const cycle = workTime.current % 8;
      const mouseUse =
        MathUtils.smoothstep(cycle, 0.4, 0.9) *
        (1 - MathUtils.smoothstep(cycle, 2.6, 3.1));

      if (arm) {
        arm.quaternion.multiply(
          offset.current.setFromEuler(
            armEuler.current.set(-0.45 * mouseUse, 0, 0.55 * mouseUse),
          ),
        );
      }
      if (forearm) {
        forearm.quaternion.multiply(
          offset.current.setFromEuler(
            forearmEuler.current.set(0, 0, 0.06 * mouseUse * Math.sin(workTime.current * 12)),
          ),
        );
      }
      return;
    }

    const time = Math.min(introTime.current + delta, INTRO_DURATION);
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
      position={[-0.55, 0.36, -0.8]}
      rotation={[0, Math.PI, 0]}
      scale={2}
    >
      <primitive object={avatar} />
    </group>
  );
};

useFBX.preload("/models/developer-typing.fbx");

export default DeveloperAvatar;
