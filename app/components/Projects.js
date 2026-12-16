const projects = [
  {
    title: "Cloud-Based Anomaly Detection System",
    desc: "Built an end-to-end anomaly detection solution with data simulation, ML model training (Isolation Forest, One-Class SVM, Autoencoder), Flask REST API integration, and a Streamlit dashboard backed by MongoDB.",
    tags: ["Python", "ML", "Flask", "Streamlit", "MongoDB", "Scikit-learn"],
  },
  {
    title: "E-Commerce Sales Analytics Platform",
    desc: "Developed a backend-driven e-commerce analytics platform using Node.js, Express.js, and MongoDB to analyze sales trends, customer behavior patterns, and visual insights for data-driven decisions.",
    tags: ["Node.js", "Express.js", "MongoDB"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-8 sm:px-12 bg-white text-black max-w-6xl mx-auto">
      <h2 className="text-4xl sm:text-5xl text-center font-bold mb-10 text-black">Featured Projects</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <div key={project.title} className="card-bg p-7 rounded-3xl border border-violet-500/20 transition hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(91,35,255,0.2)] flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-center text-slate-900">{project.title}</h3>
              <p className="text-slate-700 leading-relaxed mb-6 text-center">{project.desc}</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-slate-50 border border-violet-500/20 text-sm font-medium text-slate-800">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}