import React from 'react'
import { ProjectItem } from '@/src/services/types'

const Projects = () => {
  const projects: ProjectItem[] = [
    {
      title: 'Gate Management System',
      category: 'Full Stack Web App',
      description:
        'Built to monitor and manage vehicle and visitor entry and exit with secure access workflows and real-time record handling.',
    },
    {
      title: 'E-Commerce Fashion Store',
      category: 'E-Commerce Platform',
      description:
        'Designed for product browsing, shopping flow, and a smooth storefront experience with modern UI patterns.',
    },
    {
      title: 'Food Delivery',
      category: 'Service Platform',
      description:
        'Created to support ordering, delivery flow, and user-friendly interactions across customer-facing screens.',
    },
    {
      title: 'CRM for Social Media Monitoring',
      category: 'Business CRM',
      description:
        'Structured to help teams track social activity, organize engagement data, and monitor communication workflows.',
    },
    {
      title: 'HRMS Management',
      category: 'Internal Management System',
      description:
        'Developed to support employee records, workflow management, and structured administrative operations.',
    },
    {
      title: 'School Management',
      category: 'Education System',
      description:
        'Built to handle academic administration, student-related workflows, and day-to-day school operations.',
    },
  ]

  return (
    <section id="projects" className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <p className="portfolio-eyebrow">Projects</p>
          <h2 className="portfolio-title">Selected work across products and platforms</h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div key={project.title} className="portfolio-panel p-6 md:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
                {project.category}
              </p>
              <h3 className="mt-4 text-2xl font-semibold leading-tight text-slate-900">
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
