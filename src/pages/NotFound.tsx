import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="bg-[#0a0a0a] px-5 pb-24 pt-[172px] md:px-10 md:pb-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 font-mono text-[13px] uppercase tracking-[0.2em] text-white/70">Error 404</p>
        <h1 className="mb-6 font-bebas text-[clamp(48px,9vw,120px)] leading-[0.9] text-white">
          Page not <span className="text-signal">found.</span>
        </h1>
        <p className="mb-10 max-w-[46ch] font-serif text-[18px] leading-relaxed text-white/75">
          This link is wrong or the page has moved. <span lang="bn" className="font-bengali">পাতাটি খুঁজে পাওয়া যায়নি।</span>
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/" className="border-2 border-white bg-white px-8 pb-[13px] pt-[17px] font-bebas text-[22px] leading-none tracking-wide text-ink">
            Home
          </Link>
          <Link to="/advertise" className="border-2 border-signal bg-signal px-8 pb-[13px] pt-[17px] font-bebas text-[22px] leading-none tracking-wide text-white">
            Advertise
          </Link>
        </div>
      </div>
    </main>
  )
}
