"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    if (!heroRef.current || !carRef.current) return;

    const car = carRef.current;
    const road = heroRef.current.querySelector(".road") as HTMLElement;

    const letters = heroRef.current.querySelectorAll(".headline-letter");
    const topStats = heroRef.current.querySelectorAll(".top-stat");
    const bottomStats = heroRef.current.querySelectorAll(".bottom-stat");

    const roadWidth = road.offsetWidth;
    const carWidth = car.offsetWidth;
    const endX = roadWidth - carWidth * 0.1;

    gsap.set(letters, { opacity: 0, y: 40 });
    gsap.set(topStats, { opacity: 0, y: 40 });
    gsap.set(bottomStats, { opacity: 0, y: 40 });

    const handleWheel = (e: WheelEvent) => {
      // Prevent actual page movement
      e.preventDefault();
      window.scrollTo(0, 0);

      progressRef.current += e.deltaY * 0.0006;
      progressRef.current = Math.max(0, Math.min(1, progressRef.current));

      const progress = progressRef.current;

      gsap.to(car, {
        x: endX * progress,
        duration: 0.1,
        ease: "power2.out",
      });

      letters.forEach((letter, i) => {
        const revealPoint = i / letters.length;
        if (progress > revealPoint) {
          gsap.to(letter, { opacity: 1, y: 0, duration: 0.2 });
        } else {
          gsap.to(letter, { opacity: 0, y: 40, duration: 0.2 });
        }
      });

      if (progress > 0.3) {
        gsap.to(topStats, { opacity: 1, y: 0, stagger: 0.1 });
      } else {
        gsap.to(topStats, { opacity: 0, y: 40 });
      }

      if (progress > 0.6) {
        gsap.to(bottomStats, { opacity: 1, y: 0, stagger: 0.1 });
      } else {
        gsap.to(bottomStats, { opacity: 0, y: 40 });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="h-screen flex flex-col justify-center items-center gap-16"
    >
      {/* Top Stats */}
      <div className="flex gap-12">
        <div className="top-stat bg-lime-400 rounded-xl p-8 w-72 text-center">
          <h2 className="text-5xl font-bold">58%</h2>
          <p>Increase in pick up point use</p>
        </div>

        <div className="top-stat bg-neutral-900 text-white rounded-xl p-8 w-72 text-center">
          <h2 className="text-5xl font-bold">27%</h2>
          <p>Increase in pick up point use</p>
        </div>
      </div>

      {/* Road */}
      <div className="road relative bg-green-500 h-48 w-full overflow-hidden flex items-center justify-center">
        <h1 className="absolute inset-0 flex items-center justify-center whitespace-nowrap">
          {"WELCOME ITZFIZZ".split("").map((letter, i) => (
            <span
              key={i}
              className="headline-letter inline-block text-[8vw] font-extrabold tracking-[0.12em] text-black"
            >
              {letter}
            </span>
          ))}
        </h1>

        <img
          ref={carRef}
          src="/car.png"
          alt="car"
          className="absolute left-0 h-48 z-20"
        />
      </div>

      {/* Bottom Stats */}
      <div className="flex gap-12">
        <div className="bottom-stat bg-sky-400 rounded-xl p-8 w-72 text-center">
          <h2 className="text-5xl font-bold">23%</h2>
          <p>Decreased in customer phone calls</p>
        </div>

        <div className="bottom-stat bg-orange-500 rounded-xl p-8 w-72 text-center">
          <h2 className="text-5xl font-bold">40%</h2>
          <p>Decreased in customer phone calls</p>
        </div>
      </div>
    </section>
  );
}