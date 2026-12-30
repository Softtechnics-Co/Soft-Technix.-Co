"use client";

// Inspired by React Bits' ShinyText: a light band sweeps across the text in a loop.
export default function ShinyText({ text, className = "" }) {
  return (
    <span
      className={`bg-clip-text text-transparent bg-[length:200%_100%] animate-[shine_3s_linear_infinite] bg-gradient-to-r from-violet via-white to-violet ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(110deg, #AD50EB 40%, #ffffff 50%, #AD50EB 60%)",
      }}
    >
      {text}
      <style jsx>{`
        @keyframes shine {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
        span {
          animation: shine 3.5s linear infinite;
        }
      `}</style>
    </span>
  );
}
