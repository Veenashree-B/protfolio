import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    title: "Software Development Intern",
    subtitle: "Bandhan Technologies",
    location: "Bengaluru",
    date: "05/2026 – Current",
    bullets: [
      "Developed end-to-end features for an AI-powered SDLC automation platform using React, TypeScript, Node.js, Express, and MongoDB, building interactive frontend modules, backend services, and RESTful APIs to support software development workflows.",
      "Implemented multi-provider LLM integration with dynamic, database-driven model configuration, enabling flexible AI model selection across 15+ application services and centralized tracking of token usage.",
      "Optimized AI processing through prompt-token reduction, incremental file diffing, and intelligent repository filtering. Enhanced responsive interfaces and integrated local VS Code project launching to improve application efficiency and developer productivity.",
    ],
  },
  {
    title: "Android Application Development Intern",
    subtitle: "MindMatrix Technologies",
    location: "Bengaluru",
    date: "12/2025 – 04/2026",
    bullets: [
      "Engineered core Android mobile application features integrated with Generative AI capabilities to enhance user functionality.",
      "Collaborated across the mobile development lifecycle, including UI/feature implementation, API integration, and end-to-end testing.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-8 sm:px-12 bg-white text-black max-w-6xl mx-auto">
      <h2 className="text-4xl sm:text-5xl text-center font-bold mb-10 text-black">Professional Experience</h2>
      <div className="grid gap-6 md:grid-cols-1">
        {experiences.map((exp) => (
          <div key={`${exp.title}-${exp.subtitle}`} className="card-bg p-7 rounded-3xl border border-pink-500/20">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div className="flex items-center gap-3 text-slate-900">
                <FaBriefcase className="text-blue-600 shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold">{exp.title}</h3>
                  <p className="text-lg font-semibold text-blue-600">{exp.subtitle}</p>
                </div>
              </div>
              <div className="text-sm font-medium text-slate-600 sm:text-right">
                <p>{exp.date}</p>
                <p>{exp.location}</p>
              </div>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
              {exp.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
