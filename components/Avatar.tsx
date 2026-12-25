"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

// Photo card that tilts in 3D toward the pointer.
const Avatar = ({ className = "hidden xl:flex h-169.5" }: { className?: string }) => {
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      if (card.current) card.current.style.transform = `rotateY(${x * 30}deg) rotateX(${-y * 20}deg)`;
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);

  return (
    <div className={`${className} w-full items-center justify-center pointer-events-none select-none perspective-[900px]`}>
      <div className="float-3d transform-3d">
        <div ref={card} className="relative w-60 h-72 xl:w-88 xl:h-104 transform-3d transition-transform duration-200">
          <div className="absolute inset-0 rounded-3xl bg-accent/40 -translate-z-10 rotate-6" />
          <Image src="/karthick.jpg" alt="Karthick Sanjeevi T" fill sizes="352px" priority className="rounded-3xl object-cover border border-white/30" />
          {["AI / ML", "Full-stack", "Python"].map((t, i) => (
            <span key={t} className={`absolute translate-z-16 rounded-full bg-[#4b3792] border border-white/30 px-4 py-1 text-sm ${["-left-6 top-8", "-right-6 top-1/2", "left-6 -bottom-4"][i]}`}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Avatar;
