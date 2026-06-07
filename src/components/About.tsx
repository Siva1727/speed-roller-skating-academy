"use client";

import { academy } from "@/data/academy";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import Reveal from "@/components/Reveal";

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="bg-[rgb(4,19,49)] text-white py-32"
    >
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="text-5xl md:text-6xl font-bold mb-12 text-center">
            Our Achievements
          </h2>
        </Reveal>
        

        <div className="grid md:grid-cols-3 gap-8">

          {academy.stats.map((item) => (
            <div
              key={item.label}
              className="
                p-8
                rounded-3xl
                bg-gradient-to-br
                from-slate-900
                to-slate-800
                border
                border-slate-700
                text-center
                hover:scale-105
                transition
                duration-300
              "
            >
              <h3 className="text-5xl font-black text-cyan-400">

                {inView && (
                  <CountUp
                    end={item.value}
                    duration={2}
                  />
                )}

                +
              </h3>

              <p className="mt-4 text-gray-300">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}