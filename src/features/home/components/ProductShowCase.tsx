import showcaseImage from "@/assets/product2.png";

export default function ProductShowcaseSection() {
  return (
    <section className="w-full pb-20">
      <div className="max-w-6xl mx-auto text-center px-6 flex flex-col items-center gap-8">
        <div className="relative w-full mt-10 max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-blue-100">
          <img
            src={showcaseImage}
            alt="YieldHub platform showcase"
            className="w-full h-auto object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
