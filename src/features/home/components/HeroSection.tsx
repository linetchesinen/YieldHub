import heroImage from "@/assets/hero_top2.svg"
import { Button } from "@/components/ui/button"
import { Link } from "react-router"

function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 py-12 text-foreground">
      <div className="w-full max-w-3xl ">
        <img
          src={heroImage}
          alt="Farming teamwork illustration"
          className="w-full h-[300px] object-contain mx-auto"
        />
      </div>

      <header className="flex flex-col items-center gap-6 max-w-5xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-foreground">
          Grow <span className="">smarter </span> with expert guidance.
        </h1>

        <h2 className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
          The agriculture workspace where farmers and experts come together to
          boost yields, solve challenges, and share knowledge.
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
         <Link to="/auth/signup">
           <Button variant="default">Get started free</Button>
         </Link>
         <Button variant="outline">Request a demo</Button>
        </div>
      </header>
    </section>
  )
}

export default HeroSection
