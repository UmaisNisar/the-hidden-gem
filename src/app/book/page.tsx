"use client";

import { useEffect } from "react";
import { InlineWidget } from "react-calendly";
import { CALENDLY_URL } from "@/lib/constants";

export default function BookPage() {
  useEffect(() => {
    // Ensure Calendly script is loaded
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.head.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-center">
            Schedule Your Shoot
          </h1>
          <p className="text-xl text-gray-400 text-center mb-12">
            Book a session to capture your athletic moments
          </p>
          <div className="bg-white rounded-lg p-4">
            <InlineWidget
              url={CALENDLY_URL}
              styles={{
                height: "700px",
                width: "100%",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
