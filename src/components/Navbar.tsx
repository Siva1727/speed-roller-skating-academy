"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import useActiveSection from "@/hooks/useActiveSection";

export default function Navbar() {
  const active = useActiveSection();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "About", href: "about" },
    { name: "Programs", href: "programs" },
    { name: "Coaches", href: "coaches" },
    { name: "Gallery", href: "gallery" },
    { name: "Reviews", href: "testimonials" },
    { name: "Contact", href: "contact" },
  ];

  return (
    <nav className="fixed top-4 left-0 w-full z-50 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Main Navbar */}
        <div
          className="
          flex
          items-center
          justify-between

          bg-white/5
          backdrop-blur-xl

          border
          border-white/10

          rounded-full

          px-6
          py-3

          shadow-[0_0_40px_rgba(34,211,238,0.1)]
          "
        >
          {/* Logo Section */}
          <div className="flex items-center gap-3">

            <div className="relative w-12 h-12">
              <Image
                src="/logo.png"
                alt="Skating Academy Logo"
                fill
                sizes="48px"
                className="object-contain"
                priority
              />
            </div>

            <div>
              <h1 className="text-white text-lg font-bold leading-none">
                Velocity
              </h1>

              <p className="text-cyan-400 text-xs">
                Skating Academy
              </p>
            </div>

          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">

            {links.map((link) => (
              <a
                key={link.href}
                href={`#${link.href}`}
                className={`
                  transition-all
                  duration-300
                  hover:text-cyan-400

                  ${
                    active === link.href
                      ? "text-cyan-400"
                      : "text-white"
                  }
                `}
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden cursor-pointer"
          >
            {isOpen ? (
              <X className="text-white" size={28} />
            ) : (
              <Menu className="text-white" size={28} />
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>

          {isOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: -20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
              transition={{
                duration: 0.25,
              }}
              className="
              md:hidden

              mt-3

              bg-white/10
              backdrop-blur-xl

              border
              border-white/10

              rounded-3xl

              p-6
              "
            >
              <div className="flex flex-col gap-5">

                {links.map((link) => (
                  <a
                    key={link.href}
                    href={`#${link.href}`}
                    onClick={() => setIsOpen(false)}
                    className={`
                      transition

                      ${
                        active === link.href
                          ? "text-cyan-400"
                          : "text-white"
                      }
                    `}
                  >
                    {link.name}
                  </a>
                ))}

              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </nav>
  );
}