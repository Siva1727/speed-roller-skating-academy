"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { academy } from "@/data/academy";
import Reveal from "@/components/Reveal";

const testimonials = academy.testimonials;

export default function Testimonials() {
  const [page, setPage] = useState(0);

  const reviewsPerPage = 3;

  const totalPages = Math.ceil(
    testimonials.length / reviewsPerPage
  );

  const currentReviews = testimonials.slice(
    page * reviewsPerPage,
    (page + 1) * reviewsPerPage
  );

  const nextPage = () => {
    if (page < totalPages - 1) {
      setPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  return (
    <section
      id="testimonials"
      className="py-32 bg-[rgb(2,25,71)]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <h2
            className="
          text-white
          text-5xl
          md:text-6xl
          font-bold
          text-center
          mb-16
          "
          >
            What Parents Say
          </h2>
        </Reveal>

        <AnimatePresence mode="wait">

          <motion.div
            key={page}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {currentReviews.map((review) => (
              <div
                key={review.id}
                className="
                bg-white/5
                backdrop-blur-md
                border
                border-white/10
                rounded-3xl
                p-8
                "
              >
                <div className="text-yellow-400 text-xl">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="text-gray-300 mt-4">
                  "{review.review}"
                </p>

                <h4 className="text-cyan-400 mt-6 font-semibold">
                  {review.name}
                </h4>
              </div>
            ))}
          </motion.div>

        </AnimatePresence>

        {/* Arrows */}
        <div className="flex justify-center gap-4 mt-12">

          <button
            onClick={prevPage}
            disabled={page === 0}
            className="
            p-4
            rounded-full
            bg-white/10
            backdrop-blur-md
            border
            border-white/10
            disabled:opacity-30
            hover:bg-white/20
            transition
            "
          >
            <ChevronLeft className="text-white" />
          </button>

          <button
            onClick={nextPage}
            disabled={page === totalPages - 1}
            className="
            p-4
            rounded-full
            bg-white/10
            backdrop-blur-md
            border
            border-white/10
            disabled:opacity-30
            hover:bg-white/20
            transition
            "
          >
            <ChevronRight className="text-white" />
          </button>

        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-6">

          {Array.from({
            length: totalPages,
          }).map((_, index) => (
            <div
              key={index}
              className={`
                h-2
                rounded-full
                transition-all
                duration-300
                ${page === index
                  ? "w-10 bg-cyan-400"
                  : "w-2 bg-white/30"
                }
              `}
            />
          ))}

        </div>

      </div>
    </section>
  );
}