const navLinks = [
    {
        name: "Work",
        link: "#work",
    },
    {
        name: "Experience",
        link: "#experience",
    },
    {
        name: "Skills",
        link: "#skills",
    },
    {
        name: "Activity",
        link: "#activity",
    },
];

const words = [
    { text: "Ideas", imgPath: "/images/ideas.svg" },
    { text: "Concepts", imgPath: "/images/concepts.svg" },
    { text: "Designs", imgPath: "/images/designs.svg" },
    { text: "Code", imgPath: "/images/code.svg" },
    { text: "Ideas", imgPath: "/images/ideas.svg" },
    { text: "Concepts", imgPath: "/images/concepts.svg" },
    { text: "Designs", imgPath: "/images/designs.svg" },
    { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
    { value: 2, suffix: "+", label: "Years of Professional Experience" },
    { value: 2, suffix: "", label: "Companies Worked With" },
    { value: 2, suffix: "", label: "Major Software Projects" },
    { value: 2027, suffix: "", label: "Expected Graduation" },
];

const technologyMarqueeItems = [
    "Java",
    "Spring Boot",
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Redis",
    "Apache Kafka",
    "Elasticsearch",
    "Docker",
    "Three.js",
    "Tailwind CSS",
    "Git",
    "GitHub Actions",
    "Linux",
    "Hibernate",
    "Prisma",
    "Maven",
    "Flyway",
    "Testcontainers",
    "OpenTelemetry",
    "Vite",
    "SQL",
    "HTML5",
    "CSS3",
    "SAP",
    "ABAP",
];

const abilities = [
    {
        imgPath: "/images/industry-experience.svg",
        title: "Industry Experience",
        desc: "Gaining hands-on experience in enterprise IT at Heidelberg University Hospital and developing business software for Bissinger Lights.",
    },
    {
        imgPath: "/images/student-software-engineer.svg",
        title: "Student & Software Engineer",
        desc: "Pursuing a B.Sc. in Business Information Systems at DHBW Mannheim, specializing in Software Engineering and graduating in 2027.",
    },
    {
        imgPath: "/images/driven-by-curiosity.svg",
        title: "Areas of Interest",
        desc: "I am particularly interested in Software Engineering, Cloud Technologies, Distributed Systems and Cybersecurity.",
    },
];

const techStackImgs = [
    {
        name: "React Developer",
        imgPath: "/images/logos/react.png",
    },
    {
        name: "Python Developer",
        imgPath: "/images/logos/python.svg",
    },
    {
        name: "Backend Developer",
        imgPath: "/images/logos/node.png",
    },
    {
        name: "Interactive Developer",
        imgPath: "/images/logos/three.png",
    },
    {
        name: "Project Manager",
        imgPath: "/images/logos/git.svg",
    },
];

const techStackIcons = [
    { name: "React Developer", modelPath: "/models/react_logo-transformed.glb", rotation: [0, 0, 0] },
    { name: "TypeScript Developer", kind: "typescript", rotation: [0, 0, 0] },
    { name: "Java Developer", kind: "java", rotation: [0, 0, 0] },
    { name: "Interactive Developer", modelPath: "/models/three.js-transformed.glb", rotation: [0, 0, 0] },
    { name: "Project Manager", modelPath: "/models/git-svg-transformed.glb", rotation: [0, -Math.PI / 4, 0] },
];
const expCards = [
    {
        iconPath: "/images/industry-experience.svg",
        category: "Professional Experience",
        organization: "Bissinger Lights",
        summary: "Developing software for real-world business operations.",
        location: "Germany",
        title: "Software Engineer",
        date: "August 2026 – Present",
        focusLabel: "Responsibilities",
        responsibilities: [
            "Development of a custom ERP platform",
            "Full-stack engineering and database design",
            "Software security, testing and deployment",
        ],
        technologies: "TypeScript · NestJS · Next.js · PostgreSQL",
    },
    {
        iconPath: "/images/hospital-experience.svg",
        category: "Dual Study Partner",
        organization: "Heidelberg University Hospital",
        summary: "Developing SAP applications and researching ways to modernize hospital workflows.",
        location: "Heidelberg, Germany",
        title: "Dual Student – Business Information Systems (Software Engineering)",
        date: "October 2024 – Present",
        focusLabel: "Responsibilities",
        responsibilities: [
            "Developed SAP ABAP reports to digitize manual processes in Plant Maintenance and Materials Management",
            "Researched a SAP Fiori solution for incident management using workflow analysis and HCI principles",
            "Evaluated SAP CAP, RAP and existing ABAP for an S/4HANA modernization project",
        ],
        technologies: "SAP ABAP · SAP Fiori · SAP PM/MM · SAP CAP/RAP",
    },
    {
        iconPath: "/images/student-software-engineer.svg",
        category: "Higher Education",
        organization: "DHBW Mannheim",
        summary: "B.Sc. in Business Information Systems, specializing in Software Engineering.",
        location: "Mannheim, Germany",
        title: "B.Sc. Business Information Systems",
        date: "October 2024 – Autumn 2027 (expected)",
        focusLabel: "Academic Focus · Selected Elective Modules",
        responsibilities: [
            "Software Engineering within a dual B.Sc. in Business Information Systems",
            "Elective module · Advanced IT: operating systems, communication systems and concurrency in Java",
            "Elective module · Advanced Practical IT Security: reverse engineering, binary analysis and password recovery",
        ],
        technologies: "Java · Git · Ghidra · IT Security",
    },
];
const expLogos = [
    {
        name: "logo1",
        imgPath: "/images/logo1.png",
    },
    {
        name: "logo2",
        imgPath: "/images/logo2.png",
    },
    {
        name: "logo3",
        imgPath: "/images/logo3.png",
    },
];

const socialImgs = [
    {
        name: "insta",
        imgPath: "/images/insta.png",
    },
    {
        name: "fb",
        imgPath: "/images/fb.png",
    },
    {
        name: "x",
        imgPath: "/images/x.png",
    },
    {
        name: "linkedin",
        imgPath: "/images/linkedin.png",
    },
];

export {
    words,
    abilities,
    technologyMarqueeItems,
    counterItems,
    expCards,
    expLogos,
    socialImgs,
    techStackIcons,
    techStackImgs,
    navLinks,
};
