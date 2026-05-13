import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background dark gradient / subtle effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.1)_0,transparent_50%)] z-0"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-balance">
            Unleash Your <span className="text-[#ea580c]">Velocity</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto text-balance">
            Experience the pinnacle of engineering and design. Our motorcycles are built for those who demand performance, style, and uncompromised power.
          </p>
          <div className="flex gap-4">
            <Link 
              href="/models" 
              className="px-8 py-4 bg-[#ea580c] hover:bg-[#c2410c] text-white rounded-full font-semibold transition-all shadow-[0_0_15px_rgba(234,88,12,0.5)] hover:shadow-[0_0_25px_rgba(234,88,12,0.7)]"
            >
              Explore Models
            </Link>
            <Link 
              href="/about" 
              className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full font-semibold transition-all border border-zinc-700 hover:border-zinc-500"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Feature section */}
      <section className="w-full py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-16 text-center">Engineered for <span className="text-[#ea580c]">Perfection</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl glassmorphism flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-[#ea580c]/10 flex items-center justify-center text-[#ea580c] mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Hyper Performance</h3>
              <p className="text-zinc-400">Class-leading horsepower and torque that pushes the limits of what is possible on two wheels.</p>
            </div>
            
            <div className="p-8 rounded-2xl glassmorphism flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-[#ea580c]/10 flex items-center justify-center text-[#ea580c] mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Advanced Safety</h3>
              <p className="text-zinc-400">State-of-the-art electronics and braking systems ensuring you stay in control at all times.</p>
            </div>

            <div className="p-8 rounded-2xl glassmorphism flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-[#ea580c]/10 flex items-center justify-center text-[#ea580c] mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Aggressive Design</h3>
              <p className="text-zinc-400">Aerodynamic curves and a striking presence that demands attention on every street.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
