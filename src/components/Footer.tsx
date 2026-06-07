import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { academy } from "@/data/academy";

export default function Footer() {
  return (
    <footer
      className="
      bg-[rgb(2,25,71)]
      border-t
      border-white/10
      py-16
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        text-center
        "
      >
        {/* Academy Name */}
        <h2
          className="
          text-white
          text-3xl
          md:text-4xl
          font-bold
          "
        >
          Speed Roller Skating Academy
        </h2>

        {/* Tagline */}
        <p
          className="
          text-gray-400
          mt-4
          "
        >
          Training Future Champions • Building Confidence • Inspiring Excellence
        </p>

        {/* Social Links */}
        <div className="flex justify-center gap-5 mt-8">
          <a
            href={academy.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="
            p-3
            rounded-full
            bg-white/5
            border
            border-white/10
            text-white
            hover:text-cyan-400
            hover:border-cyan-400
            hover:scale-110
            transition-all
            duration-300
            "
          >
            <FaInstagram size={22} />
          </a>

          <a
            href={academy.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="
            p-3
            rounded-full
            bg-white/5
            border
            border-white/10
            text-white
            hover:text-cyan-400
            hover:border-cyan-400
            hover:scale-110
            transition-all
            duration-300
            "
          >
            <FaFacebookF size={22} />
          </a>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 my-8" />

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          © 2026 Speed Roller Skating Academy. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}