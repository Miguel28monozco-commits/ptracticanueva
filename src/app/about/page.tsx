import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col flex-1 pb-24">
      {/* Hero section for about page */}
      <div className="relative w-full py-32 bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,12,0.15)_0,transparent_60%)] z-0"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            The <span className="text-[#ea580c]">Velocity</span> Story
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Born from a passion for raw speed and uncompromising design, Velocity Moto was founded to redefine the boundaries of two-wheeled performance.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-6 mt-16 max-w-4xl">
        <div className="grid gap-12 md:gap-24">
          <section className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4">Our Heritage</h2>
              <div className="w-12 h-1 bg-[#ea580c] mb-6"></div>
              <p className="text-zinc-300 leading-relaxed text-lg">
                Since our inception, we have been driven by a single purpose: to craft machines that connect rider and road in perfect harmony. Our engineering team brings decades of experience from premier racing classes to the streets, ensuring every Velocity motorcycle carries championship DNA.
              </p>
            </div>
            <div className="w-full md:w-1/2 aspect-square md:aspect-[4/3] bg-zinc-900 rounded-2xl border border-zinc-800 flex items-center justify-center p-8">
              <span className="text-zinc-600">Heritage Image</span>
            </div>
          </section>

          <section className="flex flex-col md:flex-row-reverse gap-8 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4">Uncompromising Quality</h2>
              <div className="w-12 h-1 bg-[#ea580c] mb-6"></div>
              <p className="text-zinc-300 leading-relaxed text-lg">
                We source only the finest materials—aerospace-grade aluminum, lightweight carbon fiber, and precision-forged steel. Each motorcycle is hand-assembled by master technicians who obsess over every torque spec and tolerance.
              </p>
            </div>
            <div className="w-full md:w-1/2 aspect-square md:aspect-[4/3] bg-zinc-900 rounded-2xl border border-zinc-800 flex items-center justify-center p-8">
              <span className="text-zinc-600">Quality Image</span>
            </div>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-24 p-12 rounded-3xl bg-gradient-to-b from-zinc-900 to-black border border-zinc-800 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to ride?</h2>
          <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
            Experience the Velocity difference for yourself. Visit our models page to find your perfect machine.
          </p>
          <Link 
            href="/models" 
            className="inline-block px-8 py-4 bg-[#ea580c] hover:bg-[#c2410c] text-white rounded-full font-semibold transition-all shadow-[0_0_15px_rgba(234,88,12,0.3)] hover:shadow-[0_0_25px_rgba(234,88,12,0.6)]"
          >
            View Our Lineup
          </Link>
        </div>
      </div>
    </div>
  );
}
