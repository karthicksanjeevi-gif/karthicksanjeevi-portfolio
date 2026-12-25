"use client";

import { motion } from "framer-motion";

import ParticlesContainer from "@/components/ParticlesContainer";
import ProjectsBtn from "@/components/ProjectsBtn";
import HeroActions from "@/components/HeroActions";
import Avatar from "@/components/Avatar";
import { fadeIn } from "@/variants";

const Hero = () => {
  return (
    <div className="relative bg-primary/60 min-h-svh xl:h-svh overflow-hidden">
      <div className="w-full h-full bg-linear-to-r from-primary/10 via-black/30 to-black/10">
        <div className="text-center flex flex-col justify-center py-32 xl:pb-0 xl:pt-40 xl:text-left min-h-full container relative z-10 mx-auto">
          <motion.h1
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h1"
          >
            KARTHICK<br /> <span className="text-accent">SANJEEVI T</span>
          </motion.h1>

          <motion.p
            variants={fadeIn("down", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-sm xl:max-w-xl mx-auto xl:mx-0 mb-6"
          >
            <strong className="block text-xl text-white">AI/ML Developer</strong>
            I&apos;m an Artificial Intelligence and Machine Learning student passionate about building intelligent applications using Machine Learning, Generative AI, and modern software technologies.
            <span className="block mt-2 text-white">&ldquo;Building Intelligent Solutions for Tomorrow.&rdquo;</span>
          </motion.p>

          <Avatar className="flex xl:hidden mb-10" />
          <HeroActions />
          <div className="flex justify-center xl:hidden relative">
            <ProjectsBtn />
          </div>
          <motion.div
            variants={fadeIn("down", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="hidden xl:flex"
          >
            <ProjectsBtn />
          </motion.div>
        </div>
      </div>
      <div className="w-7xl h-full absolute right-0 bottom-0 pointer-events-none">
        <div
          role="img"
          className="bg-none xl:bg-explosion xl:bg-cover xl:bg-right xl:bg-no-repeat w-full h-full absolute mix-blend-color-dodge translate-z-0"
          aria-hidden
        />

        <ParticlesContainer />

        <motion.div
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-full h-full max-w-184.25 max-h-169.5 absolute -bottom-32 lg:bottom-0 lg:right-[8%]"
        >
          <Avatar />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
