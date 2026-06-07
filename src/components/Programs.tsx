"use client";

import { academy } from "@/data/academy";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";

export default function Programs() {
  return (
    <section id="programs" className="bg-[rgb(4,19,49)] py-32">

      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="text-white text-5xl md:text-6xl font-bold text-center mb-12">
            Training Programs
          </h2>
        </Reveal>



        <div className="grid md:grid-cols-3 gap-8">

          {academy.programs.map((program) => (
            <motion.div
              key={program.title}
              whileHover={{
                scale: 1.05,
                rotateX: 5,
                rotateY: 5,
              }}
              className="
                bg-slate-900
                border
                border-slate-700
                rounded-3xl
                p-8
                text-white
              "
            >
              <h3 className="text-2xl font-bold mb-4 text-cyan-400">
                {program.title}
              </h3>

              <p className="text-gray-300">
                {program.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}