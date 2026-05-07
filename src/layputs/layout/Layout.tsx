'use client'

import React, { useState } from 'react'
import { OptionsItems } from '@/src/services/types'
import Home from '@/src/modules/home/Home'
import About from '@/src/modules/about/About'
import Skills from '@/src/modules/skills/Skills'
import Projects from '@/src/modules/projects/Projects'
import Careers from '@/src/modules/careers/Careers'
import Education from '@/src/modules/education/Education'
import Contact from '@/src/modules/contact/Contact'

const CommonLayout = () => {
  const [isOpen, setIsOpen] = useState(false)

  const optionsNavItems: OptionsItems[] = [
    { name: 'home', label: 'Home' },
    { name: 'about', label: 'About' },
    { name: 'skills', label: 'Skills' },
    { name: 'projects', label: 'Projects' },
    { name: 'careers', label: 'Experience' },
    { name: 'education', label: 'Education' },
    { name: 'contact', label: 'Contact' },
  ]

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#f5f8fc] text-slate-800">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-slate-200/80 bg-white/88 px-4 py-3 shadow-[0_18px_50px_rgba(148,163,184,0.18)] backdrop-blur-xl md:px-6">
          <a
            href="#home"
            className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700"
          >
            Anu Mon
          </a>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-2">
              {optionsNavItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={`#${item.name}`}
                    className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-lg text-slate-700 transition hover:bg-slate-100 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {isOpen && (
          <div className="mx-auto mt-3 max-w-6xl rounded-[28px] border border-slate-200 bg-white/95 p-3 shadow-[0_18px_50px_rgba(148,163,184,0.18)] backdrop-blur-xl md:hidden">
            <ul className="flex flex-col gap-2">
              {optionsNavItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={`#${item.name}`}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main className="relative pt-24 md:pt-28">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Careers />
        <Education />
        <Contact />
      </main>
    </div>
  )
}

export default CommonLayout
