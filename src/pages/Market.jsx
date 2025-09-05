export default function Market() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Market & Audience</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xl font-semibold">Opportunity</h3>
            <ul className="mt-3 list-disc pl-6 text-slate-700">
              <li>Global EdTech market &gt; $300B</li>
              <li>Rapid growth in well-being & mental health</li>
              <li>Nordic education brand with global appeal</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xl font-semibold">Target Customers</h3>
            <ul className="mt-3 list-disc pl-6 text-slate-700">
              <li>Youth 16+ and university students</li>
              <li>Professionals & entrepreneurs</li>
              <li>People seeking happiness & well-being</li>
              <li>Educational institutions & enterprises</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 rounded-2xl border border-slate-200 p-6">
          <h3 className="text-xl font-semibold">Go-to-Market & Acquisition</h3>
          <p className="mt-3 text-slate-700">University partnerships · Social media & community · Free trial classes · International partners.</p>
        </div>
      </div>
    </section>
  )
}
