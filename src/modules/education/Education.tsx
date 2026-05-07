import React from 'react'
import { EducationItem } from '@/src/services/types'

const Education = () => {
  const education: EducationItem[] = [
    {
      degree: 'BE - Mechanical Engineering',
      institution: 'Christ The King Engineering College',
      location: 'Karamadai, Coimbatore',
      period: '2021 - 2024',
    },
    {
      degree: 'Diploma - Mechanical Engineering',
      institution: 'Maria Polytechnic College',
      location: 'Kumarankudi Chenkodi Post, Kanyakumari District',
      period: '2018 - 2021',
    },
  ]

  return (
    <section id="education" className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <p className="portfolio-eyebrow">Education</p>
          <h2 className="portfolio-title">Academic background and qualifications</h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {education.map((item) => (
            <div
              key={`${item.institution}-${item.period}`}
              className="portfolio-panel p-6 md:p-7"
            >
              <p className="text-lg font-semibold text-slate-900">{item.degree}</p>
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.16em] text-teal-700">
                {item.institution}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.location}</p>
              <p className="portfolio-chip mt-5 inline-flex rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.18em]">
                {item.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
