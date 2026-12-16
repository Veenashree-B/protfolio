import { FaBook } from "react-icons/fa";

const publications = [
  {
    title: "Survey on Cloud-Based Anomaly Detection in E-Commerce using Machine Learning",
    desc: "Published research focusing on ML-based intrusion and fraud detection techniques in cloud environment.",
  },
];

export default function Publications() {
  return (
    <section id="publication" className="py-20 px-8 sm:px-12 bg-white text-black max-w-6xl mx-auto">
      <h2 className="text-4xl sm:text-5xl text-center font-bold mb-10 text-black">Publication</h2>
      <div className="grid gap-4 md:grid-cols-1">
        {publications.map((pub) => (
          <div key={pub.title} className="card-bg p-6 rounded-2xl border border-cyan-500/20 text-center">
            <div className="flex items-center gap-3 mb-3 text-slate-900 justify-center">
              <FaBook className="text-indigo-600 shrink-0" />
              <h3 className="text-xl font-semibold">{pub.title}</h3>
            </div>
            <p className="text-slate-700">{pub.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}