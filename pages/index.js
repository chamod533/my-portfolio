"use client";
import { motion } from "framer-motion";

import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Home() {
  const fullText = "I'M A DEVELOPER";
  const [text, setText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) clearInterval(interval);
    }, 150); // typing speed in ms

    return () => clearInterval(interval);
  }, []);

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

      {/* MAIN SECTION */}
      <div style={{ display: "flex", height: "calc(100vh - 80px)" }}>

        {/* LEFT */}
        <div
          style={{
            flex: 1,
            background: "black",
            color: "white",
            padding: "100px",
          }}
        >
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ fontSize: "55px", marginBottom: "10px" }}
          >
            I'm Chamod
          </motion.h1>


          {/* TYPING EFFECT */}
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            style={{
              fontSize: "28px",
              background: "#c6ff4d",
              display: "inline-block",
              padding: "6px 10px",
              color: "black",
              minHeight: "38px",
              fontFamily: "monospace",
            }}
          >
            {text}
            <span className="animate-pulse">|</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            style={{ marginTop: "40px" }}
          >
            <a
              href="/projects"
              style={{
                padding: "12px 20px",
                background: "#c6ff4d",
                color: "black",
                borderRadius: "6px",
                textDecoration: "none",
                fontSize: "18px",
                fontWeight: "bold",
                display: "inline-block",
              }}
            >
              Get in touch →
            </a>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{
              marginTop: "60px",
              display: "flex",
              gap: "40px",
              fontSize: "20px",
              alignItems: "center",
            }}
          >
            <div>
              <strong style={{ color: "#c6ff4d" }}>8+</strong>
              <p>Projects Completed</p>
            </div>

            <div>
              <strong style={{ color: "#c6ff4d" }}>25+</strong>
              <p>Technologies Learned</p>
            </div>

            {/* GITHUB & LINKEDIN ICONS */}
            <div className="flex gap-6 items-center mt-2">
              <a
                href="https://github.com/chamod533"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-black text-6xl"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/chamod-w-dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-black text-6xl"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>

        </div>

        {/* RIGHT */}
        <div
          style={{
            flex: 0.5,
            background: "#a4ff00",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            paddingLeft: "40px",
            position: "relative",
            overflow: "visible",
          }}
        >
          {/* Background glow (optional, like before) */}
          <div
            style={{
              position: "absolute",
              top: "-50px",
              left: "-50px",
              width: "500px",
              height: "500px",
              background: "radial-gradient(circle, rgba(198,255,77,0.3) 0%, transparent 70%)",
              borderRadius: "50%",
              zIndex: 5,
            }}
          />

          {/* Image */}
          <img
            src="/cham.png"
            alt="Portfolio Person"
            style={{
              position: "absolute",
              left: "-275px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "665px",
              height: "auto",
              borderRadius: "10px",
              zIndex: 10,
              maxWidth: "none",
            }}
          />

          {/* Experience & Tech Logos */}
          <div
            style={{
              position: "absolute",
              right: "20px",
              top: "69%",
              transform: "translateY(-50%)",
              display: "flex",
              flexDirection: "column",

              gap: "20px",
              zIndex: 15,
            }}
          >
            {/* Example icons, replace with your logos */}
            <img src="/re.png" alt="React" style={{ width: "45px", height: "45px", border: "none", borderRadius: "20px" }} />
            <img src="node.png" alt="Node.js" style={{ width: "45px", height: "45px", border: "none", borderRadius: "20px" }} />
            <img src="/java.png" alt="Java" style={{ width: "45px", height: "45px", border: "none", borderRadius: "20px" }} />


            <img src="/mongo.png" alt="MongoDB" style={{ width: "45px", height: "45px", border: "none", borderRadius: "20px" }} />

          </div>
        </div>



      </div>
    </div>
  );
}
