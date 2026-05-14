const skillGroups = [
  {
    category: "Machine Learning",
    icon: "🤖",
    skills: ["Python", "XGBoost", "SMOTE", "Scikit-learn", "TensorFlow", "PyTorch", "Pandas", "NumPy"],
  },
  {
    category: "Computer Vision",
    icon: "👁",
    skills: ["CNN", "Transfer Learning", "MobileNet", "ResNet", "OpenCV", "Image Classification"],
  },
  {
    category: "NLP & Text",
    icon: "💬",
    skills: ["IndoBERT", "HuggingFace", "TF-IDF", "Sastrawi", "Topic Modeling", "Sentiment Analysis"],
  },
  {
    category: "Web Development",
    icon: "🌐",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "REST API"],
  },
  {
    category: "Tools & DevOps",
    icon: "🛠",
    skills: ["Git", "GitHub", "Linux", "Vercel", "VS Code", "Jupyter"],
  },
  {
    category: "Cybersecurity (In Progress)",
    icon: "🔐",
    skills: ["Network Security", "CCNA (Learning)", "Wireshark", "Intrusion Detection"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-2">Skills</h2>
        <div className="w-12 h-1 bg-blue-500 mb-12"></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="font-semibold text-white">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="text-xs bg-slate-700 hover:bg-blue-600/30 hover:text-blue-300 text-slate-300 px-3 py-1 rounded-full transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
