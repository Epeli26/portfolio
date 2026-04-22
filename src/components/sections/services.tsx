"use client";

import { Code2, Smartphone, Zap, Search } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Custom Web Development",
    description:
      "Bespoke websites tailored to your brand. From corporate sites to dynamic web applications, built with modern and scalable technologies.",
    icon: <Code2 className="w-8 h-8 text-yellow-500" />,
  },
  {
    title: "E-Commerce Solutions",
    description:
      "High-converting online stores that drive sales. Secure, fast, and optimized for an exceptional shopping experience.",
    icon: <Smartphone className="w-8 h-8 text-yellow-500" />,
  },
  {
    title: "Performance Optimization",
    description:
      "Lightning-fast load times. I audit and optimize your site to ensure it performs at its peak, reducing bounce rates.",
    icon: <Zap className="w-8 h-8 text-yellow-500" />,
  },
  {
    title: "SEO & Accessibility",
    description:
      "Websites designed to rank higher on Google and be accessible to everyone, ensuring you reach the widest possible audience.",
    icon: <Search className="w-8 h-8 text-yellow-500" />,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-zinc-50 dark:bg-neutral-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-black dark:text-white">
            What I Do
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            I specialize in building high-quality, conversion-focused websites that help businesses grow. 
            No cookie-cutter templates—just tailored digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-white dark:bg-black rounded-2xl border border-black/5 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-black dark:text-white">
                {service.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
