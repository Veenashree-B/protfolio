import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    degree: "B.E. CSE - Data Science",
    institution: "SJB Institute of Technology",
    score: "8.5 CGPA",
    period: "12/2022 – 05/2026",
    location: "Bengaluru",
  },
  {
    degree: "Higher Secondary (XII)",
    institution: "MES MPL Prof Sastry PU College",
    score: "95.01%",
    period: "05/2020 – 08/2021",
    location: "Bengaluru",
  },
];

export default function About() {
  return (
    <section id="education" className="py-20 px-8 sm:px-12 bg-white text-black max-w-6xl mx-auto">
      <h2 className="text-4xl sm:text-5xl text-center font-bold mb-10 text-black">Education Qualifications</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {education.map((edu) => (
          <div key={edu.degree} className="rounded-3xl card-bg p-7 border border-slate-200 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <FaGraduationCap className="text-blue-600 text-2xl mt-1 shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                <p className="text-base font-medium text-slate-700">{edu.institution}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/80 text-sm">
              <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 font-semibold text-blue-700">
                {edu.score}
              </span>
              <span className="text-slate-600 font-medium">
                {edu.period} · {edu.location}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}