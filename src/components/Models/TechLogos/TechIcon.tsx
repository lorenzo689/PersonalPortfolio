import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";

export type SceneKind = "react" | "typescript" | "java" | "three" | "git";
const scenes: Record<SceneKind, { file: string; color: string; code: string; result: string }> = {
  react: { file: "App.tsx", color: "#91d5e4", code: "function App() {\n  return (\n    <main>\n      <h1>Hello World</h1>\n    </main>\n  );\n}", result: "Hello World" },
  typescript: { file: "user.ts", color: "#76b5ec", code: "interface User {\n  id: number;\n  name: string;\n}\nconst user: User = {\n  id: 1,\n  name: 'Lorenzo'\n};", result: "Type check passed" },
  java: { file: "HelloController.java", color: "#e9a373", code: "@RestController\nclass HelloController {\n  @GetMapping(\"/hello\")\n  String hello() {\n    return \"Hello World\";\n  }\n}", result: "GET /hello → Hello World" },
  three: { file: "scene.ts", color: "#d3d7dc", code: "const mesh = new THREE.Mesh(\n  geometry,\n  material\n);\nscene.add(mesh);\nmesh.rotation.y += 0.01;", result: "Scene running" },
  git: { file: "Terminal", color: "#ee8066", code: "$ git add .\n$ git commit -m 'feat: idea'\n[main] 3 files changed\n$ git push origin main", result: "✓ Push successful" },
};

export default function TechIcon({ kind, active, reducedMotion }: { kind: SceneKind; active: boolean; reducedMotion: boolean }) {
  const scene = scenes[kind];
  const drag = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null);
  const rotation = useRef({ x: -7, y: 12 });
  const windowRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const code = codeRef.current;
    const result = resultRef.current;
    const cursor = cursorRef.current;
    if (!code || !result || !cursor) return;
    if (!active || reducedMotion) {
      code.textContent = scene.code;
      result.textContent = scene.result;
      cursor.hidden = true;
      return;
    }
    let count = 0;
    code.textContent = "";
    result.textContent = "";
    cursor.hidden = false;
    const draw = () => {
      count = Math.min(scene.code.length, count + 4);
      code.textContent = scene.code.slice(0, count);
      if (count === scene.code.length) {
        result.textContent = scene.result;
        cursor.hidden = true;
        window.clearInterval(timer);
      }
    };
    const timer = window.setInterval(draw, 180);
    return () => window.clearInterval(timer);
  }, [active, reducedMotion, scene]);

  const applyRotation = (x: number, y: number) => {
    rotation.current = { x: Math.max(-30, Math.min(30, x)), y: Math.max(-45, Math.min(45, y)) };
    if (windowRef.current) windowRef.current.style.transform = `rotateX(${rotation.current.x}deg) rotateY(${rotation.current.y}deg)`;
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, y: event.clientY, startX: rotation.current.x, startY: rotation.current.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    applyRotation(drag.current.startX - (event.clientY - drag.current.y) * 0.3, drag.current.startY + (event.clientX - drag.current.x) * 0.3);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, [number, number]> = { ArrowLeft: [0, -8], ArrowRight: [0, 8], ArrowUp: [-8, 0], ArrowDown: [8, 0] };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    applyRotation(rotation.current.x + step[0], rotation.current.y + step[1]);
  };

  return <div className="code-scene" tabIndex={0} role="img" aria-label={`${kind} code editor. Drag or use arrow keys to rotate.`}
    onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { drag.current = null; }}
    onPointerCancel={() => { drag.current = null; }} onKeyDown={onKeyDown}>
    <div ref={windowRef} className="code-scene-window" style={{ transform: "rotateX(-7deg) rotateY(12deg)" }}>
      <div className="code-scene-title"><span className="code-scene-dots" aria-hidden="true"><i /><i /><i /></span><span>{scene.file}</span></div>
      <pre style={{ color: scene.color }}><code ref={codeRef}>{scene.code}</code><span ref={cursorRef} className="code-scene-cursor" aria-hidden="true">▍</span></pre>
      <div ref={resultRef} className="code-scene-result" style={{ color: scene.color }}>{scene.result}</div>
      {kind === "three" && <div className="code-scene-cube" aria-hidden="true">◇</div>}
    </div>
  </div>;
}
