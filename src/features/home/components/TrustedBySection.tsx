"use client";

import { Play } from "lucide-react";

const testimonials = [
  {
    name: "GreenFields Co-op",
    text: "Our farmers now share soil data and crop insights in real-time — yields are up 40%.",
    color: "text-green-600",
  },
  {
    name: "Alphaxard",
    text: "I use this platform to connect with experts. My production has increased 2x.",
    color: "text-emerald-600",
  },
  {
    name: "AgriSmart",
    text: "With this platform, we no longer struggle to reach agronomists during planting season.",
    color: "text-lime-700",
  },
  {
    name: "SoilSense",
    text: "Sharing pest alerts and soil health data here helps us act faster and save our crops.",
    color: "text-amber-700",
  },
  {
    name: "HarvestLink",
    text: "This tool has become the central hub for all our field reports and expert advice.",
    color: "text-orange-700",
  },
  {
    name: "FarmIQ",
    text: "AI recommendations on irrigation and weather planning save us hours every week.",
    color: "text-green-700",
  },
];

export default function TrustedBySection() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-background/80 via-background to-background/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center md:text-left">
          Trusted by farmers and experts
        </h2>

        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg p-8 flex flex-col justify-between hover:bg-white/15 transition">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                SmartKuku
              </h3>
              <p className="text-xl md:text-2xl italic text-muted-foreground mb-6 leading-relaxed">
                “The platform helped us reach poultry farmers. We diagnosed crop
                diseases in minutes, increased yields by 40%, and cut input
                costs — an indispensable partner for modern farmers.”
              </p>
            </div>
            <a
              href="#"
              className="text-primary font-medium hover:underline mt-4"
            >
              Read the full story →
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
              alt="Customer testimonial"
              className="rounded-2xl shadow-md w-full h-full object-cover opacity-90 hover:opacity-100 transition"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="bg-white/70 backdrop-blur-md p-4 rounded-full shadow-lg hover:bg-white transition">
                <Play className="w-6 h-6 text-gray-800" />
              </button>
            </div>
          </div>
        </div>

       
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-md p-6 hover:bg-white/15 transition"
            >
              <h4 className={`text-sm font-semibold mb-2 ${item.color || ""}`}>
                {item.name}
              </h4>
              <p className="text-muted-foreground text-base leading-relaxed">
                {item.text} →
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
