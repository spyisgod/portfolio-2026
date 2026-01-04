'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Code2, Rocket, Mail, ExternalLink, Cpu, Globe, Gamepad2 } from 'lucide-react';

const projects = [
  {
    title: 'QB-TaxiJob Enhanced',
    description: 'A fully overhauled taxi job for QB-Core with focus on performance and UX.',
    tags: ['Lua', 'FiveM', 'JavaScript'],
    icon: <Gamepad2 className="w-6 h-6" />,
  },
  {
    title: 'Modern Web Portfolio',
    description: 'A high-end, responsive portfolio built with Next.js and Tailwind CSS.',
    tags: ['Next.js', 'React', 'Tailwind'],
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: 'Mail System API',
    description: 'A robust mail server implementation for game-to-web synchronization.',
    tags: ['Node.js', 'TypeScript', 'MySQL'],
    icon: <Cpu className="w-6 h-6" />,
  },
];

export default function Portfolio() {
  return (
    <main className="min-h-screen relative px-6 py-12 md:px-24">
      <div className="bg-mesh" />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <span className="px-4 py-1 rounded-full glass text-sm font-medium text-[#58a6ff] glow">
            Available for exciting projects
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">
            Spy <span className="text-gradient">is God</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Crafting premium game resources and modern web experiences. 
            Turning complex ideas into interactive reality.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex gap-4"
        >
          <button className="px-8 py-3 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-all flex items-center gap-2 cursor-pointer">
            <Rocket className="w-5 h-5" /> View Work
          </button>
          <button className="px-8 py-3 rounded-xl glass font-semibold flex items-center gap-2 hover:bg-white/10 transition-all cursor-pointer">
            <Github className="w-5 h-5" /> GitHub
          </button>
        </motion.div>
      </section>

      {/* Stats/Stack Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 my-24">
        {[
          { label: 'Completed Projects', value: '10+' },
          { label: 'Years Experience', value: '3+' },
          { label: 'Tech Stack', value: 'Full Stack' },
          { label: 'Location', value: 'Turkey' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="glass p-6 text-center"
          >
            <h3 className="text-3xl font-bold text-gradient">{stat.value}</h3>
            <p className="text-sm text-zinc-500 uppercase tracking-widest">{stat.label}</p>
          </motion.div>
        ))}
      </section>

      {/* Projects Grid */}
      <section className="space-y-12 my-32">
        <div className="flex flex-col items-center space-y-2">
          <h2 className="text-4xl font-bold">Featured Projects</h2>
          <div className="h-1 w-24 bg-[#58a6ff] rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="glass p-8 flex flex-col space-y-4 group cursor-pointer"
            >
              <div className="p-3 rounded-lg bg-[#58a6ff1a] text-[#58a6ff] w-fit group-hover:bg-[#58a6ff] group-hover:text-black transition-colors">
                {project.icon}
              </div>
              <h3 className="text-2xl font-bold">{project.title}</h3>
              <p className="text-zinc-400 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, j) => (
                  <span key={j} className="text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-[#58a6ff] font-medium group-hover:translate-x-2 transition-transform pt-4">
                Explore <ExternalLink className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="glass p-12 md:p-24 text-center space-y-8 my-32">
        <h2 className="text-4xl md:text-6xl font-bold">Ready to <span className="text-gradient">Collaborate?</span></h2>
        <p className="text-xl text-zinc-400 max-w-xl mx-auto">
          I'm always open to new opportunities and creative partnerships.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
          <a href="mailto:contact@example.com" className="flex items-center gap-3 px-8 py-4 glass hover:bg-white/10 transition-all justify-center">
            <Mail className="text-[#58a6ff]" /> contact@example.com
          </a>
          <div className="flex items-center gap-3 px-8 py-4 glass justify-center">
            <Code2 className="text-[#8b5cf6]" /> Discord: fdevelopment
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-12 border-t border-white/5 text-zinc-600">
        <p>© 2026 SpyisGod. Built with passion and code.</p>
      </footer>
    </main>
  );
}
