export default function Vision() {
  return (
    <section className="bg-white/70 backdrop-blur py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Who we are</h2>
          <p className="mt-4 text-slate-700">
            Data4Plant / EduRoot is building an international education and innovation platform that connects the Blue Economy, ESG thinking, and transformative lifelong learning.
          </p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700">
            <li className="p-3 rounded-xl bg-white shadow-sm">Sustainability, leadership & social innovation</li>
            <li className="p-3 rounded-xl bg-white shadow-sm">Blue Finance & climate-smart thinking</li>
            <li className="p-3 rounded-xl bg-white shadow-sm">Green technology & AI for public good</li>
            <li className="p-3 rounded-xl bg-white shadow-sm">Well-being, music & personal growth</li>
          </ul>
        </div>
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-slate-900">Problems we address</h3>
          <ul className="list-disc pl-6 text-slate-700">
            <li>Lack of interdisciplinary skills</li>
            <li>Low happiness and high stress</li>
            <li>Gap between education and job market</li>
          </ul>
          <h3 className="text-2xl font-semibold text-slate-900 pt-4">Our solution</h3>
          <ul className="list-disc pl-6 text-slate-700">
            <li>Interdisciplinary education: AI, Blue Finance, Leadership, Team Building</li>
            <li>Well-being enhancement: Music therapy & emotional intelligence</li>
            <li>Flexible learning: Online + Offline + Seasonal Camps</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
