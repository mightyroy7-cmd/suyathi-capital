export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
          Suyathi Capital
        </h1>

        <p className="mt-6 text-gray-400 text-lg md:text-2xl max-w-2xl">
          Trade smarter. Unlock significantly higher profit potential with advanced capital strategies.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition">
            Start Investing
          </button>

          <button className="border border-gray-700 px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
            View Performance
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-32 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10">

          <div className="border border-gray-800 rounded-3xl p-8 bg-zinc-900">
            <h2 className="text-2xl font-semibold">
              Higher Profit Potential
            </h2>

            <p className="mt-4 text-gray-400">
              Advanced trading systems designed to maximize growth opportunities.
            </p>
          </div>

          <div className="border border-gray-800 rounded-3xl p-8 bg-zinc-900">
            <h2 className="text-2xl font-semibold">
              AI-Driven Insights
            </h2>

            <p className="mt-4 text-gray-400">
              Smart market analysis powered by modern data intelligence.
            </p>
          </div>

          <div className="border border-gray-800 rounded-3xl p-8 bg-zinc-900">
            <h2 className="text-2xl font-semibold">
              Risk Optimization
            </h2>

            <p className="mt-4 text-gray-400">
              Institutional-level strategy built for modern investors.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-40 text-center px-6">
        <h2 className="text-5xl md:text-7xl font-bold">
          The Future of Trading Starts Here.
        </h2>

        <button className="mt-10 bg-white text-black px-8 py-4 rounded-full text-lg hover:scale-105 transition">
          Join Suyathi Capital
        </button>
      </section>

    </main>
  );
}