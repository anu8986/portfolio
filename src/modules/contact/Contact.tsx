import React from 'react'

const Contact = () => {
  return (
    <section id="contact" className="portfolio-section pb-12">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <p className="portfolio-eyebrow">Contact</p>
          <h2 className="portfolio-title">Let&apos;s connect</h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="portfolio-panel p-6 md:p-7">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal-700">Phone</p>
            <p className="mt-3 text-base text-slate-700">+91-9894797757</p>
          </div>

          <div className="portfolio-panel p-6 md:p-7">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal-700">Email</p>
            <p className="mt-3 break-all text-base text-slate-700">anu32108986@gmail.com</p>
          </div>

          <div className="portfolio-panel p-6 md:p-7">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal-700">
              LinkedIn
            </p>
            <a
              href="https://www.linkedin.com/in/anu-mon/"
              target="_blank"
              className="mt-3 block break-all  cursor-pointer text-base text-slate-700 transition hover:text-teal-700"
            >
              linkedin.com/in/anu-mon
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
