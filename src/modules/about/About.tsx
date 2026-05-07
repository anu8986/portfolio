import { AboutInfo } from '@/src/services/types'
import React from 'react'

const About = () => {
  const aboutdetails: AboutInfo[] = [
    {
      name: 'Anu Mon',
      info: `Full Stack Developer with 2 years of hands-on experience building scalable and responsive web applications using React.js, Node.js, and MongoDB. I enjoy creating maintainable systems, practical automation, and modern interfaces that stay easy to use.`,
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
