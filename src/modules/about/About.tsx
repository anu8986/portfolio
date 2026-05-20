import { AboutInfo } from '@/src/services/types'
import React from 'react'

const About = () => {
  const aboutdetails: AboutInfo[] = [
    {
      name: 'Anu Mon',
      info: `Full Stack Developer with 2 years of hands-on experience in modern web development.
Skilled in building responsive and scalable applications using React.js, Next.js, Node.js, and MongoDB.
Passionate about creating clean, user-friendly, and performance-focused interfaces.
Experienced in frontend development, backend APIs, authentication, and database management.
Strong understanding of JavaScript, TypeScript, REST APIs, and responsive design principles.
Worked on real-world projects including dashboards, chat applications, and automation platforms.
Focused on writing reusable, maintainable, and efficient code for long-term scalability.
Interested in modern UI/UX design and smooth user experience across devices.
Continuously learning new technologies and improving development workflows.
Enjoy turning creative ideas into practical and impactful digital solutions.`,
    },
  ]

  return (
    <section id="about" className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-panel mx-auto max-w-4xl p-8 text-center md:p-12">
          <p className="portfolio-eyebrow">About</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
            {aboutdetails[0]?.name}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            {aboutdetails[0]?.info}
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
