"use client";
import { motion } from "framer-motion";

export default function Projects() {
    const projects = [
        // --- NEW PROJECTS ADDED HERE ---
        {
            title: "Gym Attendance Management System",
            desc: "Full-stack gym management system with biometric fingerprint-based attendance tracking and real-time check-in/check-out. Features customer management, membership package tracking, revenue analytics, and automated expired membership alerts. Tech Stack: Next.js, TypeScript, Firebase, Bun, Railway.",
            demo: "https://gym-attendance-frounend-ux6i.vercel.app/",
        },
        {
            title: "Bainance (Crypto Dashboard)",
            desc: "AI-powered crypto analysis platform with real-time trading signals, 29+ technical indicators, and IP tracking system. Features multi-timeframe signal engine, live Binance API, order book analysis, and advanced pattern detection. Tech Stack: Next.js, TypeScript, Firebase, Binance API.",
            demo: "https://bainance-k9yl.vercel.app/",
        },
        {
            title: "OMI Card Game",
            desc: "Web-based implementation of the traditional card game Omi. Features game logic, interactive UI, and multiplayer functionality. Tech Stack: React, Firebase.",
            demo: "https://omi-game-f5674.web.app/",
        },
        {
            title: "React Native Expo Tabs",
            desc: "A mobile application template featuring tab-based navigation. Built to demonstrate smooth transitions and structure using Expo Router. Tech Stack: React Native, Expo.",
            github: "https://github.com/chamod533/react-native-expo-tabs"
        },
        // --- EXISTING PROJECTS ---
        {
            title: "AI Code Explainer",
            desc: "Web app to help developers understand code using Groq AI API. Features: line-by-line explanations, bug detection, suggestions. Frontend: React (Firebase), Backend: Node.js/Express (Railway). Demonstrates full-stack dev & AI integration.",
            demo: "https://ai-code-explainer-716e6.web.app/",
            github: "https://github.com/chamod533/ai-code-explainer-backend"
        },
        {
            title: "PetCare (E-Commerce Platform)",
            desc: "Full-featured online store for pet products. Features: product browsing, authentication, cart & checkout, Stripe payments, admin dashboard, MongoDB backend. Tech Stack: MERN + Stripe.",
            github: "https://github.com/chamod533"
        },
        {
            title: "Real-Time Weather App",
            desc: "React app fetching live weather by city. Features: OpenWeatherMap API integration, Firebase Firestore for search history, responsive UI.",
            demo: "https://weather-app-64e03.web.app/",
            github: "https://github.com/chamod533/Weather-App"
        },
        {
            title: "React Movie Search App",
            desc: "Built with Vite, uses movie API to show details and posters. Features: dynamic search, deployed on Firebase.",
            demo: "https://movie-app-41fd1.web.app/",
            github: "https://github.com/chamod533/movie-app"
        },
        {
            title: "Doctor Channeling System",
            desc: "Responsive hospital appointment booking system. Features: online appointment booking, responsive UI. Tech: HTML, CSS, Bootstrap, PHP, HeidiSQL.",
            github: "https://github.com/chamod533/hospital-appointment-management"
        },
        {
            title: "Movie Hall Seat Booking System",
            desc: "Complete seat booking app using C# WinForms and MySQL. Features: movie/showtime selection, real-time seat availability, prevents duplicate bookings. Tech Stack: C# (.NET 8, WinForms), MySQL, Visual Studio Code.",
            github: "https://github.com/chamod533/MovieHallBookingGUI"
        },
        {
            title: "Sales Data Analysis System",
            desc: "Desktop-based system for Sampath Food City to automate sales monitoring. Features: User Registration & Login, Sales Data Analysis Dashboard, MySQL Database Integration, Clean Swing UI. Tech Stack: Java, Swing, MySQL, JDBC. Status: In Progress.",
            github: "https://github.com/chamod533/Sampath-Sales-Analysis"
        },
        {
            title: "Music Playlist Manager",
            desc: "Desktop app using Java Swing. Features: add/remove tracks, sequential/shuffled playback, playlist sorting, graphical interface, OOP & Abstract Data Types.",
            github: "https://github.com/chamod533/PlaylistManager"
        },
    ];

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
                    Let's Talk
                </a>
            </nav>

            {/* MAIN PROJECTS SECTION */}
            <div className="flex flex-col md:flex-row h-[calc(100vh-96px)]">
                {/* LEFT SIDE - scrollbar hidden */}
                <div className="flex-1 bg-black text-white p-16 flex flex-col justify-start overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    <motion.h1
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-5xl font-bold mb-6"
                    >
                        My Projects
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 1 }}
                        className="text-lg mb-10"
                    >
                        Here are some of the projects I have built.
                    </motion.p>

                    <motion.ul
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="flex flex-col gap-6 text-lg"
                    >
                        {projects.map((project, index) => (
                            <motion.li
                                key={index}
                                whileHover={{ scale: 1.03 }}
                                className="bg-lime-300 text-black font-semibold px-5 py-4 rounded-xl shadow-lg cursor-pointer transition transform"
                            >
                                <strong>⭐ {project.title}</strong>
                                <p className="mt-2 text-sm font-normal">{project.desc}</p>

                                <div className="mt-3 flex gap-6 text-sm underline">
                                    {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>}
                                    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
                                </div>
                            </motion.li>
                        ))}
                    </motion.ul>
                </div>

                {/* RIGHT SIDE IMAGE */}
                <div
                    style={{
                        flex: 0.6,
                        background: "#a4ff00",
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    <img
                        src="/cham.png"
                        alt="Portfolio Person"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full object-cover object-top"
                    />
                </div>
            </div>
        </div>
    );
}