"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            id="home"
            className="
            min-h-screen
      flex
      items-center
      justify-center
      relative
      bg-gradient-to-b
      from-black
      via-slate-900
      to-black
      overflow-hidden
      "
        >
            <video
                autoPlay
                muted
                loop
                playsInline
                className="
    absolute
    inset-0
    w-full
    h-full
    object-cover
  "
            >
                <source
                    src="/videos/skating.mp4"
                    type="video/mp4"
                />
            </video>
            <div
                className="
    absolute
    inset-0
    bg-black/60
  "
            />
            <div
                className="
  absolute
  top-20
  left-20

  w-72
  h-72

  bg-cyan-500/20

  rounded-full

  blur-[120px]
  "
            />

            <div
                className="
  absolute
  bottom-20
  right-20

  w-96
  h-96

  bg-blue-500/20

  rounded-full

  blur-[150px]
  "
            />
            <div className="text-center z-10 px-6 max-w-5xl">
                <div
                    className="
  inline-flex

  px-4
  py-2

  rounded-full

  border
  border-cyan-500/30

  bg-cyan-500/10

  text-white-500

  mb-6
  "
                >
                    Championship Training Academy
                </div>

                <motion.h1
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="
          text-white
          text-5xl
          md:text-8xl
          font-black
          "
                >
                    MASTER THE
                    <br />

                    <span className="text-cyan-400">
                        ART OF SKATING
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="
          text-gray-300
          mt-6
          text-lg
          "
                >
                    Professional Coaching • Championship Training
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">

                    {/* Book Free Trial */}
                    <a href="#contact">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="
      px-8
      py-4
      rounded-full
      bg-cyan-500
      text-black
      font-bold
      shadow-[0_0_25px_rgba(34,211,238,0.4)]
      "
                        >
                            Book Free Trial
                        </motion.button>
                    </a>

                    {/* Watch Academy Tour */}
                    <a href="#gallery">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="
      px-8
      py-4
      rounded-full
      border
      border-cyan-400
      text-cyan-400
      font-bold
      backdrop-blur-md
      "
                        >
                            Watch Academy Tour
                        </motion.button>
                    </a>

                </div>

            </div>
            <div
                className="
    absolute
    inset-0
    bg-[radial-gradient(circle_at_center,#06b6d4_0%,transparent_60%)]
    opacity-20
    "
            />
        </section>
    );
}