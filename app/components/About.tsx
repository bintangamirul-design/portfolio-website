export default function About() {
  const stats = [
    { value: "8+", label: "Klien Skripsi" },
    { value: "4", label: "Jurusan Berbeda" },
    { value: "3", label: "Area ML" },
    { value: "2+", label: "Tahun Pengalaman" },
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-2">About Me</h2>
        <div className="w-12 h-1 bg-blue-500 mb-12"></div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-slate-400 leading-relaxed mb-4">
              Saya <span className="text-white font-medium">Bintang Amirul Gusni, S.Kom</span> — ML Engineer dan Full-Stack Developer dari Pekanbaru, Indonesia.
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              Skripsi saya fokus pada <span className="text-blue-400">Network Intrusion Detection</span> menggunakan SMOTE + XGBoost pada dataset UNSW-NB15. Dari sana saya mengembangkan keahlian di 3 area ML: data tabular, computer vision, dan NLP.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Aktif sebagai <span className="text-blue-400">mentor skripsi</span> untuk mahasiswa TI, SI, Manajemen, dan Pendidikan Informatika. Target jangka panjang: jalur cybersecurity (CCNA → CEH → OSCP).
            </p>
            <a href="mailto:bintangamirul@gmail.com" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors inline-block">
              Get In Touch
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-slate-800 rounded-xl p-6 text-center border border-slate-700">
                <div className="text-3xl font-bold text-blue-400 mb-1">{s.value}</div>
                <div className="text-slate-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
