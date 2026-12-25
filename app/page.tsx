"use client";
import { motion } from "framer-motion";
import About from "@/app/about/page";
import Contact from "@/app/contact/page";
import Services from "@/app/services/page";
import Work from "@/app/work/page";
import Hero from "@/components/Hero";

// All sections on one scrolling page. The menu still opens each page on its own.
const Home = () => (
  <main className="h-full overflow-y-auto overflow-x-hidden scroll-smooth">
    <Hero />
    {[About, Services, Work, Contact].map((Section, i) => (
      <motion.section
        key={i}
        className="stack relative overflow-hidden"
        initial={{ opacity: 0, y: 80, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
        style={{ transformPerspective: 1000 }}
      >
        <Section />
      </motion.section>
    ))}
  </main>
);

export default Home;
