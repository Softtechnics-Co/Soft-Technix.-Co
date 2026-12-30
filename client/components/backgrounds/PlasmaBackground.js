"use client";

// Inspired by "Plasma" style backgrounds: soft, slowly-morphing color blobs
// blurred together. Pure CSS/SVG filter — no canvas needed, cheap to render.
export default function PlasmaBackground({ className = "" }) {
  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden pointer-events-none ${className}`}>
      <div className="relative w-full h-full opacity-60 dark:opacity-80" style={{ filter: "blur(60px)" }}>
        <span className="plasma-blob plasma-a" />
        <span className="plasma-blob plasma-b" />
        <span className="plasma-blob plasma-c" />
      </div>
      <style jsx>{`
        .plasma-blob {
          position: absolute;
          border-radius: 9999px;
          width: 42%;
          height: 42%;
        }
        .plasma-a {
          top: -10%;
          left: 5%;
          background: #ad50eb;
          animation: plasmaMoveA 14s ease-in-out infinite;
        }
        .plasma-b {
          top: 30%;
          right: 0%;
          background: #4fd8c8;
          animation: plasmaMoveB 18s ease-in-out infinite;
        }
        .plasma-c {
          bottom: -15%;
          left: 30%;
          background: #7c2fb5;
          animation: plasmaMoveC 16s ease-in-out infinite;
        }
        @keyframes plasmaMoveA {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(6%, 10%) scale(1.15); }
        }
        @keyframes plasmaMoveB {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-8%, 6%) scale(0.9); }
        }
        @keyframes plasmaMoveC {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(5%, -8%) scale(1.1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .plasma-blob { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
