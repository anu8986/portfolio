import React from 'react'
import { ExperienceItem } from '@/src/services/types'

const Careers = () => {
  const experience: ExperienceItem[] = [
    {
      company: 'Wibits Web Solution',
      role: 'Full Stack Developer',
      period: 'Nov 2025 - Present',
      points: [
        'Currently working as a Full Stack Developer, building modern web applications across frontend and backend workflows.',
        'Contributing to scalable product features with React, Node.js, API integration, and database-driven development.',
      ],
    },
    {
      company: 'Webdots Technologies',
      role: 'MERN Stack Developer',
      period: 'Jul 2024 - Aug 2025',
      points: [
        'Developed and maintained a full-stack Gate Management System to monitor and control the entry and exit of vehicles and personnel.',
        'Created responsive UI components with React.js and Tailwind CSS, using Redux for state management and real-time updates.',
        'Integrated RESTful APIs to manage visitor logs, vehicle records, and access permissions securely between frontend and backend.',
        'Built backend services with Node.js and Express.js and designed MongoDB schemas for roles, logs, and vehicle data.',
        'Implemented JWT-based authentication and role-based access control for secure sessions and protected data access.',
        'Improved maintainability through reusable components, layered validation, and a scalable application structure.',
      ],
    },
    {
      company: 'Alo Info Tech',
      role: 'Software Developer Intern',
      period: 'May 2024 - Jul 2024',
      points: [
        'Performed manual testing for production applications including FastX and a food delivery application.',
        'Identified and reported bugs and inconsistencies, helping the team improve stability before release.',
        'Worked with developers and QA teammates to validate test cases and strengthen the testing process.',
        'Tested multiple user scenarios to support smooth UI behavior, data flow, and overall user experience.',
      ],
    },
  ]

  return (
    <section id="careers" className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <p className="portfolio-eyebrow">Experience</p>
          <h2 className="portfolio-title">Professional work history</h2>
        </div>

        <div className="mt-8 space-y-6">
          {experience.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="portfolio-panel p-6 md:p-7"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900">{item.company}</h3>
                  <p className="mt-2 text-sm font-medium uppercase tracking-[0.18em] text-teal-700">
                    {item.role}
                  </p>
                </div>
                <span className="portfolio-chip rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.18em]">
                  {item.period}
                </span>
              </div>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="portfolio-soft-card rounded-2xl px-4 py-3"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Careers
