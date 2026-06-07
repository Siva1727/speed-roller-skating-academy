"use client";

import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setShowPopup(true);

        setName("");
        setEmail("");
        setMessage("");
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="bg-[rgb(4,19,49)] py-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <h2 className="text-white text-5xl md:text-6xl font-bold text-center mb-16">
            Contact Us
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>
            <h3 className="text-white text-3xl font-bold mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Phone className="text-cyan-400" />
                <span className="text-gray-300">
                  +91 6374146622
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-cyan-400" />
                <span className="text-gray-300 break-all">
                  speedrollerskatingacademyvkl@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-cyan-400" />
                <span className="text-gray-300">
                  Tiruppur, Tamil Nadu
                </span>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div
            className="
            bg-white/5
            backdrop-blur-md
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                required
                className="
                w-full
                p-4
                rounded-xl
                bg-black/30
                border
                border-white/10
                text-white
                outline-none
                focus:border-cyan-400
                "
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
                className="
                w-full
                p-4
                rounded-xl
                bg-black/30
                border
                border-white/10
                text-white
                outline-none
                focus:border-cyan-400
                "
              />

              <textarea
                rows={5}
                placeholder="Message"
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                required
                className="
                w-full
                p-4
                rounded-xl
                bg-black/30
                border
                border-white/10
                text-white
                outline-none
                focus:border-cyan-400
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                w-full
                py-4
                rounded-xl
                bg-cyan-500
                text-black
                font-bold
                transition-all
                hover:scale-[1.02]
                disabled:opacity-50
                disabled:cursor-not-allowed
                shadow-[0_0_30px_rgba(34,211,238,0.3)]
                "
              >
                {loading
                  ? "Sending..."
                  : "Send Message"}
              </button>

            </form>
          </div>

        </div>
      </div>
      {showPopup && (
        <div
          className="
    fixed
    inset-0
    bg-black/60
    backdrop-blur-sm
    flex
    items-center
    justify-center
    z-[9999]
    "
        >
          <div
            className="
      bg-[rgb(2,25,71)]
      border
      border-cyan-400/30
      rounded-3xl
      p-8
      max-w-md
      mx-4
      text-center
      shadow-[0_0_40px_rgba(34,211,238,0.25)]
      "
          >
            <div className="text-5xl mb-4">
              🎉
            </div>

            <h3 className="text-white text-2xl font-bold mb-3">
              Thank You!
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Thanks for your interest in Speed Roller Skating Academy.
              We have received your message and will contact you shortly.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="
        mt-6
        px-8
        py-3
        rounded-full
        bg-cyan-500
        text-black
        font-semibold
        hover:scale-105
        transition
        "
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}