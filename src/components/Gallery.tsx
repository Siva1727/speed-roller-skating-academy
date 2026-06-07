"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/Reveal";

const images = [
  {
    id: 1,
    url: "dharapram-summer-camp.jpeg",
    title: "Summer Camp – Dharapuram (2026)",
    description:
      "A fun-filled and energetic skating camp conducted in Dharapuram, focused on developing skating skills, confidence, balance, and discipline among young skaters. Participants enjoyed expert coaching, interactive activities, and a motivating learning environment.",
  },
  {
    id: 2,
    url: "noida.jpeg",
    title: "RSFI Coach & Referee Seminar – Noida (2026)",
    description:
      "Participation in the Roller Skating Federation of India (RSFI) Coach and Referee Seminar held in Noida. The program provided advanced training, updated technical knowledge, officiating standards, and professional development opportunities for skating coaches and referees.",
  },
  {
    id: 3,
    url: "vellakovil-summer-camp.jpeg",
    title: "Summer Camp – Vellakovil (2026)",
    description:
      "A successful summer skating camp organized in Vellakovil, bringing together aspiring skaters to enhance their technique, fitness, and overall performance. The camp encouraged teamwork, sportsmanship, and a passion for roller skating.",
  },
  {
    id: 4,
    url: "/gallery/1.jpg",
    title: "State Championship",
    description:
      "Our students won multiple medals and represented the academy with pride.",
  },
  {
    id: 5,
    url: "/gallery/2.jpg",
    title: "Speed Training",
    description:
      "Focused practice sessions to improve speed, balance, and endurance.",
  },
  {
    id: 6,
    url: "/gallery/3.jpg",
    title: "Beginner Classes",
    description:
      "Safe and fun learning environment for young skaters.",
  },
];

export default function Gallery() {
  const [page, setPage] = useState(0);

  const imagesPerPage = 3;

  const totalPages = Math.ceil(
    images.length / imagesPerPage
  );

  const currentImages = images.slice(
    page * imagesPerPage,
    (page + 1) * imagesPerPage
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
      id="gallery"
      className="
      py-32
      bg-[rgb(2,25,71)]
      relative
      overflow-hidden
      "
    >
      {/* Glow Effect */}
      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[600px]
        h-[600px]
        bg-cyan-500
        opacity-20
        blur-[180px]
        pointer-events-none
        "
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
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
            Academy Gallery
          </h2>
        </Reveal>

        <AnimatePresence mode="wait">

          <motion.div
            key={page}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="
            grid
            md:grid-cols-3
            gap-6
            "
          >
            {currentImages.map((image) => (
  <div
    key={image.id}
    className="
    overflow-hidden
    rounded-3xl
    bg-white/5
    border
    border-white/10
    backdrop-blur-md
    group
    "
  >
    {/* Image */}
    <div className="overflow-hidden">
      <img
        src={image.url}
        alt={image.title}
        className="
        w-full
        h-52
        object-cover
        transition-all
        duration-500
        group-hover:scale-110
        "
      />
    </div>

    {/* Content */}
    <div className="p-5">
      <h3
        className="
        text-cyan-400
        text-xl
        font-bold
        mb-2
        "
      >
        {image.title}
      </h3>

      <p
        className="
        text-gray-300
        text-sm
        leading-relaxed
        "
      >
        {image.description}
      </p>
    </div>
  </div>
))}
          </motion.div>

        </AnimatePresence>

        {/* Navigation Arrows */}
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
            transition
            hover:bg-white/20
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
            transition
            hover:bg-white/20
            "
          >
            <ChevronRight className="text-white" />
          </button>

        </div>

        {/* Page Indicators */}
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