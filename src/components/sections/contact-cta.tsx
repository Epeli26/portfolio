"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function ContactCTA() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-neutral-900 text-white relative overflow-hidden">
      {/* Abstract Background Design */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-yellow-500 blur-[100px]"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-blue-500 blur-[100px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Ready to start your project?
          </h2>
          <p className="text-xl md:text-2xl text-neutral-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            I help businesses create modern web experiences that convert. Let's build something great together.
          </p>
          
          <Button
            size="lg"
            className="rounded-full px-10 py-7 text-lg font-semibold bg-yellow-500 hover:bg-yellow-400 text-black shadow-xl hover:shadow-yellow-500/25 transition-all duration-300"
          >
            Get a Custom Quote
          </Button>

          <p className="mt-8 text-neutral-500 text-sm">
            Or email me directly at <a href="mailto:hello@example.com" className="text-neutral-400 hover:text-white underline underline-offset-4 decoration-neutral-700">hello@example.com</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
