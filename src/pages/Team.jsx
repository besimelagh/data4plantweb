export default function Team() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Team, Partners & Collaborators</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="font-semibold">Team Strengths</h3>
            <p className="mt-2 text-slate-700">International education, music & AI background; cross‑sector expertise; partners in Sweden, Norway, Denmark.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="font-semibold">Key Partners</h3>
            <p className="mt-2 text-slate-700">RMC · Linnaeus University · China Port College · Nordic cooperation network.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="font-semibold">Collaborators</h3>
            <p className="mt-2 text-slate-700">Green technology groups (LED, PV glass) for smart learning spaces; ESG materials & supply‑chain cases.</p>
          </div>
        </div>
        <div className="mt-8 rounded-2xl border border-slate-200 p-6">
          <h3 className="font-semibold">Roadmap</h3>
          <ol className="mt-3 list-decimal pl-6 text-slate-700">
            <li>Pilot courses in Denmark</li>
            <li>International camps (Denmark–China)</li>
            <li>International High School / Folk High School</li>
            <li>Business chambers & international fairs</li>
          </ol>
        </div>
      </div>
    </section>
  )
}
