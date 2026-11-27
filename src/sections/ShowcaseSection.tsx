import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger} from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger)

const ShowcaseSection = () => {

    const sectionRef = useRef<HTMLElement>(null);
    const project1Ref = useRef<HTMLDivElement>(null);
    const project2Ref = useRef<HTMLAnchorElement>(null);
    const project3Ref = useRef<HTMLAnchorElement>(null);

    useGSAP(() => {
        const projects = [project1Ref.current, project2Ref.current, project3Ref.current];

        projects.forEach((card, index) => {
            if (!card) return

            gsap.fromTo(
                card,
                {
                    y: 50, opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom-=100'
                    }
                }
            )
        })

        gsap.fromTo(sectionRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.5 }
        )
    }, []);

    return (
        <section id="work" ref={sectionRef} className="app-showcase">
            <div className="w-full">

                <div className="showcaselayout">
                    {/* LEFT */}
                    <div className="first-project-wrapper" ref={project1Ref}>
                        <div className="image-wrapper">
                            <img src="/images/erp-system.png" alt="Bissinger OS — Enterprise Resource Planning Platform" />
                        </div>
                        <div className="text-content">
                            <h2>Enterprise Resource Planning Platform</h2>
                            <p className="text-white-50 md:text-xl">
                                A custom-built ERP platform designed to digitize business operations, automate workflows and centralize business data.
                            </p>
                        </div>
                    </div>

                    {/* RIGHT */}
                    {/* RIGHT */}
                    <div className="project-list-wrapper overflow-hidden">

                        <a className="project block cursor-pointer" ref={project2Ref} href="https://github.com/lorenzo689/World-Atlas" target="_blank" rel="noopener noreferrer">
                            <div className="image-wrapper">
                                <img
                                    src="/images/interactive-history.jpg"
                                    alt="Interactive Historical Explorer"
                                />
                            </div>
                            <h2>Interactive Historical Explorer</h2>
                        </a>

                        <a className="project block cursor-pointer" ref={project3Ref} href="https://github.com/lorenzo689" target="_blank" rel="noopener noreferrer">
                            <div className="image-wrapper">
                                <img
                                    src="/images/engineering-lab.jpg"
                                    alt="Engineering Lab"
                                />
                            </div>
                            <h2>Engineering Lab</h2>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default ShowcaseSection
