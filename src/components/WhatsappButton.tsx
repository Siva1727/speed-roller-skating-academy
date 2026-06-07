"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsappButton() {
  return (
    <a
      href="https://wa.me/916374146622"
      target="_blank"
      rel="noopener noreferrer"
      className="
      fixed
      bottom-6
      right-6
      z-50
      bg-green-500
      p-4
      rounded-full
      shadow-lg
      hover:scale-110
      transition
      "
    >
      <MessageCircle
        size={28}
        className="text-white"
      />
    </a>
  );
}