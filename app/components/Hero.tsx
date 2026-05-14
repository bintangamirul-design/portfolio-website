export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-block bg-blue-600/20 text-blue-400 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-blue-600/30">
          Available for Freelance & Collaboration
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Bintang Amirul<br />
          <span className="text-blue-400">Gusni</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 mb-4 font-medium">
          ML Engineer & Full-Stack Developer
        </p>
        <p className="text-slate-500 max-w-2xl mx-auto mb-10 text-lg">
          Building intelligent systems — from data to web application.
          Specializing in Machine Learning (Tabular, Computer Vision, NLP) and Full-Stack Web Development.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors">
            View Projects
          </a>
          <a href="#contact" className="border border-slate-600 hover:border-blue-400 text-slate-300 hover:text-blue-400 font-semibold px-8 py-3 rounded-lg transition-colors">
            Contact Me
          </a>
        </div>
        <div className="flex gap-6 justify-center mt-10">
          <a href="https://github.com/bintangamirul-design" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors text-sm">
            GitHub
          </a>
          <a href="https://linkedin.com/in/bintang-amirul" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors text-sm">
            LinkedIn
          </a>
          <a href="mailto:bintangamirul@gmail.com" className="text-slate-500 hover:text-white transition-colors text-sm">
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
