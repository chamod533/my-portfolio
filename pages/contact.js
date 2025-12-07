import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendMessage = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await addDoc(collection(db, "contacts"), {
        name,
        email,
        message,
        createdAt: serverTimestamp(),
      });

      setStatus("✔ Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("❌ Failed to send message!");
    }

    setLoading(false);
  };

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

      {/* MAIN CONTACT SECTION */}
      <div className="flex flex-col md:flex-row h-[calc(100vh-96px)]">
        {/* LEFT SIDE */}
        <div className="flex-1 bg-black text-white p-16 flex flex-col justify-center">
          <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-lg mb-10">
            Have a project in mind or want to connect? Fill out the form and I’ll get back to you!
          </p>

          {/* CONTACT FORM */}
          <form className="flex flex-col gap-6" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-4 rounded-lg bg-gray-800 text-white focus:outline-none"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-4 rounded-lg bg-gray-800 text-white focus:outline-none"
              required
            />

            <textarea
              placeholder="Your Message"
              rows="6"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="p-4 rounded-lg bg-gray-800 text-white focus:outline-none"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-lime-300 text-black font-bold px-6 py-3 rounded-lg hover:bg-lime-400"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* STATUS MESSAGE */}
          {status && (
            <p className="mt-4 text-lg font-semibold text-lime-300">{status}</p>
          )}
        </div>
      </div>
    </div>
  );
}
