import React from 'react'
import { SkillCategory } from '@/src/services/types'

const Skills = () => {
  const skillGroups: SkillCategory[] = [
    {
      title: 'Frontend',
      skills: [
        'HTML5',
        'CSS3',
        'JavaScript (ES6+)',
        'Bootstrap',
        'Redux',
        'Tailwind CSS',
        'React Native',
        'React JS',
        'Next.js',
      ],
    },
    {
      title: 'Backend',
      skills: [
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT',
        'RESTful API',
        'PHP',
        'Laravel',
        'codeigniter 3',
        'Java',
        'Spring Boot',
      ],
    },
    {
      title: 'Tools',
      skills: [
        'Git',
        'GitHub',
        'GitLab',
        'Postman',
        'Thunder Client',
        'Figma',
        'VS Code',
        'Slack',
        'Material UI',
        'Vite',
        'AI',
      ],
    },
  ]

  return (
    <section id="skills" className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <p className="portfolio-eyebrow">Skills</p>
          <h2 className="portfolio-title">Technologies I use to build products</h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="portfolio-panel p-6 md:p-7">
              <h3 className="text-2xl font-semibold text-slate-900">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="portfolio-chip rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
