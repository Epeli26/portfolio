"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "E-Commerce Platform Redesign",
    description: "A complete overhaul of a boutique brand's online store resulting in a 40% increase in mobile conversions. Integrated payment gateways and optimized inventory management.",
    tech: ["Next.js", "Tailwind CSS", "Stripe API"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
  },
  {
    title: "SaaS Marketing Website",
    description: "Designed and developed a lightning-fast, high-converting marketing site for a B2B software startup. Focused on seamless animations and SEO.",
    tech: ["React", "Framer Motion", "Sanity CMS"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
  }
];

export function Projects() {
  return (
    <section id="work" className="py-24 px-6 md:px-12 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-black dark:text-white">
            Selected Work
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            A showcase of recent projects where I helped businesses scale, improve their branding, and increase their online revenue.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center`}
            >
              {/* Image Container */}
              <div className="w-full md:w-1/2 group relative overflow-hidden rounded-2xl aspect-[4/3] bg-neutral-100 dark:bg-neutral-900 border border-black/5 dark:border-white/5">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content Container */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-black dark:text-white">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
                  {project.description}
                </p>
                <div className="flex items-center gap-4">
                  <a href={project.link} className="flex items-center gap-2 text-sm font-semibold hover:text-yellow-500 transition-colors">
                    <ExternalLink size={18} /> Live Site
                  </a>
                  <a href={project.github} className="flex items-center gap-2 text-sm font-semibold hover:text-yellow-500 transition-colors">
                    <Github size={18} /> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
