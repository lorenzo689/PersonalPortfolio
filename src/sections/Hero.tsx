import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { words } from '../constants'
import Button from '../components/Button'
import { useGSAP } from "@gsap/react"
import gsap from 'gsap'
import AnimatedCounter from '../components/AnimatedCounter'

gsap.registerPlugin(useGSAP)

const HeroExperience = lazy(() => import('../components/HeroModels/HeroExperience'))

const Hero = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [active, setActive] = useState(true);
    const [showScene, setShowScene] = useState(false);

    useEffect(() => {
        if ('requestIdleCallback' in window) {
            const id = window.requestIdleCallback(() => setShowScene(true), { timeout: 1200 });
            return () => window.cancelIdleCallback(id);
        }
        const id = setTimeout(() => setShowScene(true), 250);
        return () => clearTimeout(id);
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    useGSAP(() => {
        gsap.fromTo('.hero-text h1',
            {
                y: 50,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                stagger: 0.2,
                duration: 1,
                ease: 'power2.inOut'
            },
            )
    })

    return (
        <section ref={sectionRef} id="hero" className="relative overflow-hidden">
            <div className="absolute top-0 left-0 z-10">
                <img src="/images/bg.png" alt="background" />
            </div>

            <div className="hero-layout">
                {/* LEFT: HERO CONTENT */}
                <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
                    <div className="flex flex-col gap-7">
                        <div className="hero-text">
                            <h1>Shaping
                            <span className="slide">
                                <span className="wrapper">
                                    {words.map((word, index) => (
                                        <span key={`${word.text}-${index}`} className="flex items-center
                                        md:gap-3 gap-1 pb-2">
                                            <img
                                                src={word.imgPath}
                                                alt={word.text}
                                                className="xl:size-12 md:size-10 size-7 md:p-2 p-1
                                                rounded-full bg-white-50"
                                            />

                                            <span>{word.text}</span>
                                        </span>
                                    ))}
                                </span>
                            </span>

                            </h1>
                            <h1>into Real Projects</h1>
                            <h1>that Deliver Results</h1>
                        </div>
                        <p className="text-white-50 md:text-xl relative z-10
                        pointer-events-none">
                            Hi, I'm Lorenzo, a developer based in germany with a passion for
                            code.
                        </p>
                        <Button
                            className="md:w-80 md:h-16 w-60 h-12"
                            id="button"
                            text="See my Work"
                        />
                    </div>
                </header>
                <figure>
                    <div className="hero-3d-layout">
                        {showScene && <Suspense fallback={null}>
                            <HeroExperience active={active} />
                        </Suspense>}
                    </div>
                </figure>
            </div>
            <AnimatedCounter />
        </section>
    )
}
export default Hero
