export default function Footer() {
  return (
    <footer className="bg-white/70 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-600 text-sm">© {new Date().getFullYear()} Data4Plant EduRoot. All rights reserved.</p>
        <div className="text-slate-600 text-sm">Privacy · Terms · Accessibility</div>
      </div>
    </footer>
  )
}
