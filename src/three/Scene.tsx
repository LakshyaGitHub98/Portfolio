"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Core from "./Core";
import Lights from "./Lights";
import Modules from "./Modules";

function ScrollRig() {
  const { camera, invalidate } = useThree();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: "#story",
      start: "top top",
      endTrigger: "#projects",
      end: "center center",
      onUpdate: ({ progress }) => setProgress(progress),
    });
    setProgress(trigger.progress);
    return () => trigger.kill();
  }, []);

  useEffect(() => { invalidate(); }, [invalidate, progress]);

  useFrame(() => {
    camera.position.z = 6.8 + 1.8 * progress;
  });

  return (
    <>
      <Core scrollProgress={0.45 * progress} particleCount={400} />
      <Modules scrollProgress={0.45 * progress} />
    </>
  );
}

export default function Scene() {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    const onLost = () => setFailed(true);
    element?.addEventListener("webglcontextlost", onLost, true);
    return () => element?.removeEventListener("webglcontextlost", onLost, true);
  }, []);

  if (failed) return null;

  return (
    <div ref={container} className="story-canvas" data-ready={ready}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.8], fov: 45 }}
        fallback={null} gl={{ antialias: true, alpha: false }} frameloop="demand"
        style={{ background: "#100e0d" }} onCreated={({ gl }) => {
          gl.setClearColor("#100e0d");
          setReady(true);
        }}>
        <Lights />
        <ScrollRig />
      </Canvas>
    </div>
  );
}
