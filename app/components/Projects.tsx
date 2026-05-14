const projects = [
  {
    title: "UNSW-NB15 Network Intrusion Detection",
    desc: "Network Intrusion Detection System menggunakan SMOTE + XGBoost pada dataset UNSW-NB15. Menangani class imbalance pada 9 kategori serangan jaringan.",
    tags: ["XGBoost", "SMOTE", "Python", "Cybersecurity"],
    url: "https://github.com/bintangamirul-design/unsw-nb15-smote-xgboost",
    badge: "Skripsi",
  },
  {
    title: "Heart Disease Classification",
    desc: "Klasifikasi penyakit jantung menggunakan SMOTE + XGBoost pada UCI Heart Disease dataset.",
    tags: ["XGBoost", "SMOTE", "Scikit-learn"],
    url: "https://github.com/bintangamirul-design/heart-disease-classification",
    badge: "ML",
  },
  {
    title: "Diabetes Prediction Multi-Model",
    desc: "Perbandingan XGBoost, Random Forest, dan Logistic Regression dengan SMOTE pada Pima Indian Diabetes dataset.",
    tags: ["XGBoost", "Random Forest", "SMOTE"],
    url: "https://github.com/bintangamirul-design/diabetes-prediction-smote",
    badge: "ML",
  },
  {
    title: "Leaf Image Classification",
    desc: "Klasifikasi penyakit tanaman dari gambar daun menggunakan Transfer Learning (MobileNet/ResNet).",
    tags: ["Transfer Learning", "MobileNet", "Computer Vision"],
    url: "https://github.com/bintangamirul-design/leaf-image-classification",
    badge: "CV",
  },
  {
    title: "Twitter Sentiment Analysis (Indonesian)",
    desc: "Analisis sentimen tweet bahasa Indonesia menggunakan IndoBERT dan TF-IDF + SVM.",
    tags: ["IndoBERT", "NLP", "Sastrawi", "Python"],
    url: "https://github.com/bintangamirul-design/twitter-sentiment-indonesian",
    badge: "NLP",
  },
  {
    title: "YouTube Comment Analyzer",
    desc: "Topic modeling dan analisis sentimen komentar YouTube menggunakan YouTube Data API.",
    tags: ["NLP", "Topic Modeling", "YouTube API"],
    url: "https://github.com/bintangamirul-design/youtube-comment-analyzer",
    badge: "NLP",
  },
];

const badgeColor: Record<string, string> = {
  Skripsi: "bg-purple-600/20 text-purple-400 border-purple-600/30",
  ML: "bg-blue-600/20 text-blue-400 border-blue-600/30",
  CV: "bg-green-600/20 text-green-400 border-green-600/30",
  NLP: "bg-orange-600/20 text-orange-400 border-orange-600/30",
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-800/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-2">Projects</h2>
        <div className="w-12 h-1 bg-blue-500 mb-12"></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <a key={p.title} href={p.url} target="_blank" rel="noopener noreferrer"
              className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all hover:-translate-y-1 group">
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-medium px-2 py-1 rounded-full border ${badgeColor[p.badge]}`}>
                  {p.badge}
                </span>
                <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-2 leading-snug">{p.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="https://github.com/bintangamirul-design" target="_blank" rel="noopener noreferrer"
            className="border border-slate-600 hover:border-blue-400 text-slate-300 hover:text-blue-400 font-medium px-6 py-3 rounded-lg transition-colors inline-block">
            View All on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
