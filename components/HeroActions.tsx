import Link from "next/link";
import ResumeLink from "@/components/ResumeLink";

const cls = "rounded-full border border-white/40 px-6 py-3 hover:border-accent transition-colors";

const HeroActions = () => (
  <div className="flex flex-wrap gap-3 justify-center xl:justify-start mb-8">
    <Link href="/work" className={`${cls} bg-accent border-accent`}>Explore My Work</Link>
    <ResumeLink className={cls} />
    <Link href="/contact" className={cls}>Let&apos;s Connect</Link>
  </div>
);

export default HeroActions;
