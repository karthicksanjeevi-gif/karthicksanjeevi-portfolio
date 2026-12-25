"use client";
import { FaCubes, FaEye, FaRobot, FaComments, FaLanguage, FaCrosshairs } from "react-icons/fa6";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { projects } from "@/lib/profile";

import "swiper/css";
import "swiper/css/pagination";

const icons = [FaCubes, FaEye, FaRobot, FaComments, FaLanguage, FaCrosshairs];
const btn = "rounded-full border border-white/30 px-4 py-1 hover:border-accent";

const WorkSlider = () => (
  <Swiper spaceBetween={16} breakpoints={{ 768: { slidesPerView: 2 } }} pagination={{ clickable: true }} modules={[Pagination]} className="pb-10!">
    {projects.map((p, i) => {
      const Icon = icons[i];
      return (
        <SwiperSlide key={p.title} className="h-auto!">
          <article className="h-full flex flex-col gap-3 text-left rounded-lg border border-white/10 bg-[rgba(65,47,123,0.25)] p-5 hover:border-accent transition-colors">
            <div className="h-28 rounded-lg flex items-center justify-center bg-linear-to-br from-[#4a22bd] to-[#e838cc] perspective-[500px]" aria-hidden>
              <Icon className="text-6xl float-3d drop-shadow-2xl" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <div className="text-sm text-accent">{p.category}{p.status && `, ${p.status.toLowerCase()}`}</div>
            </div>
            <p className="text-sm leading-normal!">{p.description}</p>
            {p.features && (
              <details className="text-sm text-white/70">
                <summary className="cursor-pointer">Features</summary>
                <ul className="list-disc pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </details>
            )}
            {p.tech.length > 0 && <div className="text-xs text-white/50">{p.tech.join(", ")}</div>}
            <div className="mt-auto flex gap-2 text-sm">
              {p.github ? <a className={btn} href={p.github} target="_blank" rel="noreferrer">GitHub</a> : <span className={`${btn} opacity-40`}>GitHub link not added</span>}
              {p.demo && <a className={btn} href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>}
            </div>
          </article>
        </SwiperSlide>
      );
    })}
  </Swiper>
);

export default WorkSlider;
