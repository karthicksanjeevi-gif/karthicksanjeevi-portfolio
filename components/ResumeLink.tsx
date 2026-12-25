"use client";
import toast from "react-hot-toast";
import { profile } from "@/lib/profile";

const ResumeLink = ({ className, label = "Download Resume" }: { className: string; label?: string }) =>
  profile.resume ? (
    <a className={className} href={profile.resume} download>{label}</a>
  ) : (
    <button type="button" className={className} onClick={() => toast("Resume not added yet.")}>{label}</button>
  );

export default ResumeLink;
