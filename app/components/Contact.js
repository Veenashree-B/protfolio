import { FaLinkedin, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-8 sm:px-12 bg-white text-black">
      <h2 className="text-4xl sm:text-5xl text-center font-bold mb-8 text-black">Let&apos;s Connect</h2>

      <div className="max-w-3xl mx-auto p-8 rounded-3xl card-bg border border-teal-400/20">
        <div className="flex flex-col sm:flex-row justify-around items-center gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3 text-black">
            <FaEnvelope className="text-emerald-500 shrink-0" />
            <div>
              <p className="font-semibold text-black">Email</p>
              <a href="mailto:blveenashree@gmail.com" className="text-slate-700 hover:text-blue-600 transition">
                blveenashree@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 text-black">
            <FaMapMarkerAlt className="text-rose-500 shrink-0" />
            <div>
              <p className="font-semibold text-black">Location</p>
              <p className="text-slate-700">Bengaluru, India</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-black">
            <FaLinkedin className="text-[#0A66C2] shrink-0" />
            <a className="text-slate-800 font-medium hover:text-[#0A66C2] transition" href="https://www.linkedin.com/in/veenashree-b-20a69329a/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>

          <div className="flex items-center gap-3 text-black">
            <FaGithub className="text-black shrink-0" />
            <a className="text-slate-800 font-medium hover:text-blue-600 transition" href="https://github.com/veenashree" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-slate-800 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="tel:+919535157281" className="hover:text-blue-600 transition">Phone: +91 9535157281</a>
          <span className="hidden sm:inline text-slate-400">•</span>
          <a href="mailto:blveenashree@gmail.com" className="font-medium text-blue-600 hover:text-blue-500 transition">Send Email</a>
        </div>
      </div>
    </section>
  );
}