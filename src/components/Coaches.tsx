"use client";

import { academy } from "@/data/academy";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";

export default function Coaches() {
  return (
    <section id="coaches" className="bg-[rgb(4,19,49)] py-32">

      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <h2 className="text-white text-5xl md:text-6xl font-bold text-center mb-16">
            Meet Our Coaches
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">

          {academy.coaches.map((coach) => (
            <motion.div
              key={coach.id}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="
                bg-gradient-to-br
                from-slate-900
                to-slate-800
                rounded-3xl
                overflow-hidden
                border
                border-slate-700
              "
            >

              <div
                className="
                h-72
                bg-gradient-to-br
                from-cyan-500
                to-blue-700
                flex
                items-center
                justify-center
                text-7xl
                font-black
                text-white
                "
              >
                {coach.name.charAt(0)}
              </div>

              <div className="p-6">

                <h3 className="text-white text-2xl font-bold">
                  {coach.name}
                </h3>

                <p className="text-cyan-400 mt-2">
                  {coach.role}
                </p>

                <p className="text-gray-400 mt-3">
                  Experience: {coach.experience}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}