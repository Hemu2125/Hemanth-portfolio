import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function CSSBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-500/10 blur-[140px] animate-pulse" />
      <div
        className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-600/10 blur-[140px] animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-[30%] right-[20%] w-[30%] h-[30%] rounded-full bg-blue-400/8 blur-[100px] animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute border rounded-full opacity-10"
          style={{
            width: `${20 + Math.random() * 60}px`,
            height: `${20 + Math.random() * 60}px`,
            left: `${5 + Math.random() * 90}%`,
            top: `${5 + Math.random() * 90}%`,
            borderColor: i % 2 === 0 ? "#4f9cf9" : "#7c3aed",
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
            opacity: [0.05, 0.2, 0.05],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 4,
          }}
        />
      ))}

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #4f9cf9 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}

function ThreeBackgroundInner() {
  const [webglFailed, setWebglFailed] = useState(false);
  const [ThreeComp, setThreeComp] = useState(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    import("./ThreeScene").then((mod) => {
      setThreeComp(() => mod.default);
    }).catch(() => {
      setWebglFailed(true);
    });
  }, []);

  if (webglFailed) return <CSSBackground />;
  if (!ThreeComp) return <CSSBackground />;
  return <ThreeComp />;
}

export default function ThreeBackground() {
  return <ThreeBackgroundInner />;
}
