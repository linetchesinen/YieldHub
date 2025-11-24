"use client";

import { Leaf, Users, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router";

export default function AboutPage() {
  return (
    <section className="flex my-20">
      <div className="max-w-6xl mx-auto text-center flex flex-col gap-5">

        <h1 className="text-5xl md:text-6xl font-extrabold text-foreground mb-6">
         <span className="text-accent"> About </span>AgriConnect
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          We’re building the bridge between farmers, experts, and technology.
          Our mission is to empower agricultural communities with real-time
          insights, collaboration, and AI-driven intelligence for a smarter, more
          sustainable future.
        </p>

        <Link to ="/auth/signup" 
        >
          <Button variant="outline">Get Started</Button>
        </Link>
    
      </div>
    </section>
  );
}
