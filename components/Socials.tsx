import { RiGithubLine, RiLinkedinLine, RiMailLine } from "react-icons/ri";
import { profile } from "@/lib/profile";

const items = [
  { name: "GitHub", link: profile.github, Icon: RiGithubLine },
  { name: "LinkedIn", link: profile.linkedin, Icon: RiLinkedinLine },
  { name: "Email", link: profile.email && `mailto:${profile.email}`, Icon: RiMailLine },
];

const Socials = () => (
  <div className="flex items-center gap-x-5 text-lg">
    {items.map(({ name, link, Icon }) =>
      link ? (
        <a key={name} title={name} aria-label={name} href={link} target="_blank" rel="noreferrer" className="hover:text-accent"><Icon aria-hidden /></a>
      ) : (
        <span key={name} title={`${name}: not added yet`} className="opacity-40"><Icon aria-hidden /></span>
      ),
    )}
  </div>
);

export default Socials;
