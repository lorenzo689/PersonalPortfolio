import { Canvas, useThree } from "@react-three/fiber"
import { useEffect, useRef } from "react"
import type { Group } from "three"
import { OrbitControls } from "@react-three/drei"
import { useMediaQuery } from 'react-responsive'
import { Room } from './Room';
import HeroLights from './HeroLights';
import DeveloperAvatar from './DeveloperAvatar'

function FrameScheduler({ active }: { active: boolean }) {
    const invalidate = useThree((state) => state.invalidate);
    useEffect(() => {
        invalidate();
        if (!active) return;
        const draw = () => { if (!document.hidden) invalidate(); };
        const timer = window.setInterval(draw, 33);
        document.addEventListener('visibilitychange', draw);
        return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', draw); };
    }, [active, invalidate]);
    return null;
}

const HeroExperience = ({ active }: { active: boolean }) => {
    const mouseRef = useRef<Group>(null);

    const isTablet = useMediaQuery({
        query: '(max-width: 1024px)'
    });

    const isMobile = useMediaQuery({
        query: '(max-width: 768px)'
    });

    return (
        <Canvas camera={{ position: [0, 0, 15], fov: 45}} dpr={[1, 1.5]} frameloop="demand" gl={{ antialias: false, powerPreference: 'high-performance' }}>
            <FrameScheduler active={active} />

            <OrbitControls
                enablePan={false}
                enableZoom={!isTablet}
                maxDistance={20}
                minDistance={5}
                minPolarAngle={Math.PI / 5}
                maxPolarAngle={Math.PI / 2}
            />

            <HeroLights />

            <group
                scale={isMobile ? 0.7 : 1}
                position={[0, -3.5, 0]}
                rotation={[0, -Math.PI / 4, 0]}
            >
                <Room mouseRef={mouseRef} />
                <DeveloperAvatar mouseRef={mouseRef} />
            </group>
        </Canvas>
    )
}
export default HeroExperience
