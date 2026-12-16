import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-28 pb-16 text-black bg-white"
    >
      <div className="w-full max-w-4xl flex flex-col items-center text-center gap-8">
        <div>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight text-black mb-1">
            Hi,
          </h1>
          <h2 className="text-4xl sm:text-6xl font-extrabold leading-tight text-blue-600 mb-3">
            I&apos;m Veenashree Basavaraju
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Software Engineer | Full-Stack
          </h3>
          <p className="text-base sm:text-lg text-slate-700 mb-2 leading-relaxed max-w-3xl mx-auto">
            Full-Stack Software Engineer experienced in building end-to-end web applications, RESTful APIs, and AI-powered platforms. Proven track record across two software internships delivering production features with React, Node.js, Express, MongoDB, and multi-provider LLM integrations. Skilled in optimizing AI processing workflows and database architecture.
          </p>
        </div>

        <div className="w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden border-[5px] border-blue-500 shadow-2xl">
          <Image
            src="/profile.jpg"
            alt="Veenashree Basavaraju"
            width={400}
            height={400}
            preload
            className="object-cover object-top w-full h-full"
          />
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 border border-blue-300 text-slate-900 font-semibold text-sm sm:text-base">
              ⭐ B.E. CSE (Data Science) · 8.5 CGPA
            </span>
            <span className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 border border-slate-300 text-slate-800 font-medium text-sm sm:text-base">
              📍 Bengaluru, India
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:blveenashree@gmail.com"
              className="rounded-full bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-500 shadow-md"
            >
              Let&apos;s Connect
            </a>
            <a
              href="#experience"
              className="rounded-full border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600"
            >
              View Experience
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}