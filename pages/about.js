"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="font-sans">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 bg-black text-white">
        <h2 className="text-lime-300 text-2xl font-bold">Chamod.</h2>
        <div className="hidden md:flex gap-8 text-lg">
          <a href="/" className="hover:text-lime-300 transition">HOME</a>
          <a href="/projects" className="hover:text-lime-300 transition">PROJECTS</a>
          <a href="/about" className="text-lime-300">ABOUT ME</a>
          <a href="/contact" className="hover:text-lime-300 transition">CONTACT</a>
        </div>
        <a
          href="/contact"
          className="bg-lime-300 text-black font-bold px-6 py-2 rounded-lg hover:bg-lime-400 transition"
        >
          Let's Talk
        </a>
      </nav>

      {/* MAIN ABOUT SECTION */}
      <div className="flex flex-col md:flex-row min-h-[calc(100vh-96px)]">
        {/* LEFT SIDE - Black Background */}
        <div className="flex-1 bg-black text-white p-8 md:p-16 flex flex-col justify-center">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            About Me
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-base md:text-lg mb-8 leading-relaxed"
          >
            <p className="mb-4">
              Hey! I'm <strong className="text-lime-300">Chamod Wickramasinghe</strong>,
              a results-driven Associate Software Engineer from Kandy, Sri Lanka.
            </p>
            <p className="mb-4">
              I specialize in <strong>Full-Stack & Mobile development</strong> using React, React Native,
              TypeScript, Spring Boot, and PostgreSQL. I architected and shipped the <strong className="text-lime-300">senehe.lk</strong> mobile
              app to production for iOS and Android — a live social matchmaking platform.
            </p>
            <p className="mb-4">
              On the backend, I optimized the core matching API and reduced response time by <strong className="text-lime-300">73%</strong>,
              and increased user re-engagement <strong className="text-lime-300">40%</strong> by implementing Firebase Cloud Messaging.
              I also manage AWS infrastructure with <strong className="text-lime-300">99.9% uptime</strong>.
            </p>
            <p>
              I love building scalable systems end-to-end: from biometric gym management apps to
              AI-powered crypto analysis platforms with 29+ technical indicators.
            </p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-2xl font-semibold mb-6"
          >
            Tech Stack
          </motion.h2>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap gap-3 md:gap-4 text-sm md:text-base mb-8"
          >
            {[
              "TypeScript / JavaScript",
              "Java / Spring Boot",
              "React / React Native",
              "Next.js / Node.js",
              "PostgreSQL / MySQL",
              "Firebase / Firestore",
              "AWS EC2 / Docker",
              "Tailwind CSS / Figma",
              "REST APIs / Microservices",
            ].map((skill, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-lime-300 text-black font-semibold px-4 py-2 md:px-5 md:py-3 rounded-xl shadow-lg cursor-pointer transition"
              >
                {skill}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="https://github.com/chamod533"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-lime-300 text-lime-300 font-semibold px-6 py-3 rounded-lg hover:bg-lime-300 hover:text-black transition"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/chamod-w-dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-lime-300 text-lime-300 font-semibold px-6 py-3 rounded-lg hover:bg-lime-300 hover:text-black transition"
            >
              LinkedIn
            </a>
            <a
              href="/projects"
              className="bg-lime-300 text-black font-bold px-6 py-3 rounded-lg hover:bg-lime-400 transition"
            >
              View Projects
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE - Image - FIXED */}
        <div className="md:flex-[0.6] bg-[#a4ff00] relative overflow-hidden min-h- md:min-h-0">
          <img
            src="/cham.png"
            alt="Chamod Wickramasinghe"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}