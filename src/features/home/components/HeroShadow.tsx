import { Button } from "@/components/ui/button";
import { Link } from "react-router";

function HeroSectionShadow() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 py-24 text-foreground overflow-hidden">
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-blue-100/40 blur-3xl animate-pulse"></div>
        <div className="absolute w-[900px] h-[900px] rounded-full bg-yellow-100/40 blur-3xl animate-pulse delay-2000"></div>
      </div>

      <header className="relative z-10 flex flex-col items-center gap-6 max-w-5xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-foreground">
          Grow <span className="text-accent">smarter</span> with expert guidance.
        </h1>

        <h2 className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
          The agriculture workspace where farmers and experts come together to
          boost yields, solve challenges, and share knowledge.
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <Link to="/auth/signup">
           <Button variant="default">Get started free</Button>
         </Link>
          <Link to="/contact">
           <Button variant="outline">Get in touch</Button>
         </Link>
        </div>
      </header>
    </section>
  );
}

export default HeroSectionShadow;
