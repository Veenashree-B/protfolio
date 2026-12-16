const skillCategories = [
  {
    title: "Programming",
    items: ["C", "Python", "HTML", "CSS", "Java", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Flask", "REST APIs"],
  },
  {
    title: "Frontend & AI",
    items: ["React", "Multi-Provider LLMs", "Generative AI", "Scikit-learn", "Streamlit"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "SQL"],
  },
  {
    title: "Tools & Platforms",
    items: ["Tableau", "Power BI", "Excel", "Jupyter Notebook", "GitHub", "VS Code"],
  },
  {
    title: "Core Competencies",
    items: ["Problem-Solving", "Analytical Thinking", "Communication", "Team Collaboration"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-8 sm:px-12 bg-white text-black max-w-6xl mx-auto">
      <h2 className="text-4xl sm:text-5xl text-center font-bold mb-6 text-black">Tech Stack & Skills</h2>
      <p className="text-center text-slate-700 mb-12 max-w-2xl mx-auto">
        Technologies, platforms, and engineering capabilities used to build full-stack web applications, RESTful APIs, and AI-powered workflows.
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="rounded-3xl card-bg p-6 border border-violet-500/20">
            <h3 className="text-xl font-bold mb-4 text-center text-slate-900">{cat.title}</h3>
            <div className="flex flex-wrap gap-2.5 justify-center">
              {cat.items.map((skill) => (
                <span key={skill} className="px-3 py-1 rounded-full bg-slate-50 border border-violet-400/30 text-sm font-medium text-slate-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}