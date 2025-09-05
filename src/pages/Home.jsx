export default function Home() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight drop-shadow-sm">
              Empowering Minds · Lifting Spirits · Connecting the World
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-800/90 max-w-2xl">
              We connect <span className="font-semibold">AI, Blue Finance, Leadership</span> and <span className="font-semibold">Music Therapy</span> to build a global education and well-being platform for future talent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/products" className="rounded-xl bg-white/90 backdrop-blur px-5 py-3 font-semibold ring-1 ring-white/60 hover:bg-white transition">Explore programs</a>
              <a href="/contact" className="rounded-xl bg-slate-900 text-white px-5 py-3 font-semibold hover:shadow-lg hover:-translate-y-0.5 transition">Partner with us</a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img src="/src/assets/banner.png" alt="Banner" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
