"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";
import { FaCss3, FaGitAlt, FaGithub, FaHtml5, FaJs, FaReact } from "react-icons/fa";
import type { IconType } from "react-icons";

import Circles from "@/components/Circles";
import { fadeIn } from "@/variants";

type AboutInfoItem = {
  title: string;
  stage?: string;
  icons?: IconType[];
};

type AboutDataItem = {
  title: string;
  info: AboutInfoItem[];
};

const aboutData: AboutDataItem[] = [
  { title: "skills", info: [
    { title: "Languages: Python, Java, C, SQL" },
    { title: "AI/ML: Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, NLP, OpenCV, OCR, YOLO, Kalman Filter" },
    { title: "Generative AI: LLMs, RAG, Prompt Engineering, Agentic AI, Multi-Agent Systems, Gemini API" },
    { title: "Web: HTML, CSS, JavaScript, TypeScript, React, FastAPI, REST APIs, MongoDB", icons: [FaHtml5, FaCss3, FaJs, FaReact] },
    { title: "Tools: Git, GitHub, VS Code, Figma, Vercel", icons: [FaGitAlt, FaGithub] },
  ] },
  { title: "experience", info: [
    { title: "AI Intern, CodeAlpha", stage: "October 2026" },
    { title: "Gained practical AI development experience across chatbot, translation and computer vision work." },
    { title: "Projects: FAQ Chatbot, Multilingual Translator, Object Detection Model" },
  ] },
  { title: "education", info: [
    { title: "B.Tech, Artificial Intelligence and Machine Learning" },
    { title: "Sri Shakthi Institute of Engineering and Technology", stage: "2024 - 2028, CGPA 7.23/10" },
    { title: "Interests: AI, Machine Learning, Deep Learning, Data Structures and Algorithms, DBMS, Software Engineering" },
    { title: "HSC 80%, A.R.C. Matriculation Higher Secondary School, Coimbatore", stage: "2023 - 2024" },
    { title: "Goal: full-time opportunities in AI, ML and Software Development" },
  ] },
  { title: "certification", info: [
    { title: "Mathematical Foundations of Generative AI, NPTEL – IISc Bangalore", stage: "12 weeks" },
    { title: "ELITE + SILVER, consolidated score 77%, 4 recommended credits" },
    { title: "Successfully completed the 12-week NPTEL course offered by IISc Bangalore." },
    { title: "Applied Accelerated Artificial Intelligence, NPTEL, score 66%", stage: "Jul - Oct 2026" },
    { title: "AI Fluency for Students, Anthropic", stage: "October 2026" },
  ] },
  { title: "achievements", info: [
    { title: "NPTEL ELITE + SILVER, 77%" },
    { title: "CodeAlpha AI Internship, completed" },
    { title: "Built practical AI, computer vision and Generative AI applications" },
    { title: "LeetCode problem solving and AI hackathons" },
  ] },
];

const About = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="h-full overflow-y-auto bg-primary/30 py-32 text-center xl:text-left">
      <Circles />

      <div className="container mx-auto min-h-full flex flex-col items-center xl:flex-row gap-x-6">
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2"
          >
            Hello! I&apos;m <span className="text-accent">Karthick.</span>
          </motion.h2>
          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="max-w-125 mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0"
          >
            I&apos;m Karthick Sanjeevi T., an AI and Machine Learning student passionate about building intelligent applications. My interests include AI, ML, Generative AI, LLMs, RAG and Agentic AI. I enjoy turning ideas into real applications, and have worked on AI-powered accessibility, chatbots, computer vision and local AI processing. Technology should create meaningful experiences, not just solve problems. I&apos;m currently focused on sharpening my skills, building impactful AI products and pursuing AI/ML Engineer roles.
          </motion.p>

          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8"
          >
            <div className="flex flex-1 xl:gap-x-6">
              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={6} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Projects.
                </div>
              </div>

              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={1} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Internship.
                </div>
              </div>

              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={12} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Week NPTEL course.
                </div>
              </div>

              <div className="relative flex-1">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={77} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Percent NPTEL score.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex flex-col w-full xl:max-w-[48%] xl:h-120"
        >
          <div className="flex flex-wrap justify-center gap-4 mx-auto xl:mx-0 mb-4">
            {aboutData.map((item, itemI) => (
              <div
                key={itemI}
                className={`${
                  index === itemI &&
                  "text-accent after:w-full after:bg-accent after:transition-all after:duration-300"
                } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-0.5 after:bg-white after:absolute after:-bottom-1 after:left-0`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </div>
            ))}
          </div>

          <div className="py-2 xl:py-6 flex flex-col gap-y-2 xl:gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item, itemI) => (
              <div
                key={itemI}
                className="flex flex-wrap justify-center xl:justify-start gap-x-2 items-center text-center text-white/60"
              >
                <div className="font-light mb-2 md:mb-0">{item.title}</div>
                {item.stage && <div className="text-accent">{item.stage}</div>}

                <div className="flex gap-x-4">
                  {item.icons?.map((Icon, iconI) => (
                    <div key={iconI} className="text-2xl text-white">
                      <Icon />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
