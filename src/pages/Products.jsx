export default function Products() {
  const cards = [
    {title: 'Online Learning Platform', desc: 'Personalized, AI-powered learning modules with practical, interdisciplinary tracks.'},
    {title: 'Seasonal Camps (DK · CN)', desc: 'Summer & Winter camps blending sustainability, leadership and creativity.'},
    {title: 'Teacher Training & Workshops', desc: 'Hands-on upskilling for educators and corporate teams.'},
  ]
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white drop-shadow">Programs & Services</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {cards.map(card => (
            <div key={card.title} className="card">
              <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
              <p className="mt-3 text-slate-700">{card.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl bg-white/20 p-5 text-white/90">
          Future: International High School / Folk High School.
        </div>
      </div>
    </section>
  )
}
