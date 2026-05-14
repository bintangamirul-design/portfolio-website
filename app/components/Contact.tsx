const contacts = [
  { label: "Email", value: "bintangamirul@gmail.com", url: "mailto:bintangamirul@gmail.com", icon: "✉️" },
  { label: "GitHub", value: "github.com/bintangamirul-design", url: "https://github.com/bintangamirul-design", icon: "💻" },
  { label: "LinkedIn", value: "linkedin.com/in/bintang-amirul", url: "https://linkedin.com/in/bintang-amirul", icon: "💼" },
  { label: "WhatsApp", value: "Chat via WhatsApp", url: "https://wa.me/62", icon: "💬" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-800/30">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Contact</h2>
        <div className="w-12 h-1 bg-blue-500 mb-6 mx-auto"></div>
        <p className="text-slate-400 mb-12 text-lg">
          Butuh bantuan skripsi ML/data, project web, atau mau kolaborasi? Hubungi saya.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {contacts.map((c) => (
            <a key={c.label} href={c.url} target="_blank" rel="noopener noreferrer"
              className="bg-slate-800 border border-slate-700 hover:border-blue-500 rounded-xl p-5 flex items-center gap-4 transition-all hover:-translate-y-1 text-left">
              <span className="text-2xl">{c.icon}</span>
              <div>
                <div className="text-slate-400 text-xs mb-1">{c.label}</div>
                <div className="text-white text-sm font-medium">{c.value}</div>
              </div>
            </a>
          ))}
        </div>
        <a href="mailto:bintangamirul@gmail.com"
          className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-10 py-4 rounded-lg transition-colors inline-block text-lg">
          Send Email
        </a>
      </div>
    </section>
  );
}
