import { FaAward } from "react-icons/fa";

const certifications = [
  { title: "Claude Developer Foundation", issuer: "Anthropic" },
  { title: "GitHub Copilot: GH 300", issuer: "Microsoft" },
  { title: "Power BI for Business Professionals", issuer: "Infosys Springboard" },
  { title: "Git skill up", issuer: "Geeks for Geeks" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-8 sm:px-12 bg-white text-black max-w-6xl mx-auto">
      <h2 className="text-4xl sm:text-5xl text-center font-bold mb-10 text-black">Certifications</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => (
          <div key={cert.title} className="card-bg p-5 rounded-2xl border border-cyan-500/20 flex items-center gap-3">
            <FaAward className="text-violet-600 text-xl shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{cert.title}</h3>
              <p className="text-sm text-slate-600">{cert.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
