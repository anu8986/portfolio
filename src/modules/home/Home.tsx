import React from 'react'

const Home = () => {
  return (
    <section id="home" className="portfolio-section relative isolate overflow-hidden">
      <div className="home-mesh absolute inset-0 -z-20 opacity-60" />
      <div className="home-glow home-glow-one absolute -left-16 top-20 -z-10" />
      <div className="home-glow home-glow-two absolute right-0 top-28 -z-10" />
      <div className="home-glow home-glow-three absolute bottom-16 left-1/3 -z-10" />

      <div className="portfolio-container">
        <div className="grid min-h-[calc(100vh-8rem)] items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)]">
          <div className="max-w-3xl">
            <p className="portfolio-eyebrow">Home</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Full stack developer crafting clean and modern web applications.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              I build responsive interfaces, practical backend systems, and smooth user
              experiences with a simple design approach and a strong focus on usability.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-500"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-teal-50 hover:text-teal-800"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="portfolio-panel p-6 md:p-8">
            <div className="space-y-5">
              <a href="#skills" className="block rounded-[24px] transition hover:-translate-y-0.5">
                <div className="portfolio-soft-card rounded-[24px] p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
                    Frontend
                  </p>
                  <p className="mt-3 text-lg font-medium text-slate-900">
                    React, Next.js, Tailwind CSS, Redux...
                  </p>
                </div>
              </a>

              <a href="#skills" className="block rounded-[24px] transition hover:-translate-y-0.5">
                <div className="portfolio-soft-card rounded-[24px] p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
                    Backend
                  </p>
                  <p className="mt-3 text-lg font-medium text-slate-900">
                    Node.js, Express.js, MongoDB, JWT...
                  </p>
                </div>
              </a>

              <div className="portfolio-soft-card rounded-[24px] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
                  Approach
                </p>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  Minimal UI, consistent structure, scalable code, and products that feel easy to
                  use from the first screen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
