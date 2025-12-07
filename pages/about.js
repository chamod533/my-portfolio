"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="font-sans">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-12 py-6 bg-black text-white">
        <h2 className="text-lime-300 text-2xl font-bold">Chamod.</h2>
        <div className="hidden md:flex gap-8 text-lg">
          <a href="/" className="hover:text-lime-300">HOME</a>
         
          <a href="/projects" className="hover:text-lime-300">PROJECTS</a>
          <a href="/about" className="hover:text-lime-300">ABOUT ME</a>
          <a href="/contact" className="hover:text-lime-300">CONTACT</a>
        </div>
        <a
          href="/contact"
          className="bg-lime-300 text-black font-bold px-6 py-2 rounded-lg hover:bg-lime-400"
        >
          Let’s Talk
        </a>
      </nav>

      {/* MAIN ABOUT SECTION */}
      <div className="flex flex-col md:flex-row h-[calc(100vh-96px)]">

        {/* LEFT SIDE - Black Background */}
        <div className="flex-1 bg-black text-white p-16 flex flex-col justify-center">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl font-bold mb-6"
          >
            About Me
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-lg mb-10"
          >
            Hello! I'm <strong className="text-lime-300">Chamod</strong>, a passionate Software Developer
            specializing in MERN Stack, Next.js, Firebase, and modern JavaScript
            technologies.
            <br /><br />
            I enjoy building clean, fast, and scalable web applications — from
            simple portfolio sites to real-world full-stack systems like Gym
            Management Systems and Pet Care Applications.
            <br /><br />
            I am always learning new technologies and improving my skills every day.
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-2xl font-semibold mb-6"
          >
            My Skills
          </motion.h2>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="flex flex-wrap gap-6 text-lg"
          >
            {[
              "JavaScript / Java",
              "React / Next.js",
              "Node.js / Express.js",
              "MongoDB / Firebase",
              "Tailwind CSS / UI Design",
            ].map((skill, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-lime-300 text-black font-semibold px-5 py-3 rounded-xl shadow-lg cursor-pointer transition transform"
              >
                {skill}
              </motion.li>
            ))}
          </motion.ul>

          
        </div>

        {/* RIGHT SIDE - Optional Green Accent or Image */}
        <div
          style={{
            flex: 0.6,
            background: "#a4ff00",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
             src="/cham.png"
                        alt="Portfolio Person"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover", // makes the image fill fully
                            borderRadius: "0px", 
            }}
          />
        </div>

      </div>
    </div>
  );
}
