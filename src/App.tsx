import React from "react";

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Navbar */}
      <header className="w-full border-b border-slate-800">
        <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-sm font-bold">
              LF
            </span>
            <span className="font-semibold text-lg">LandingFront</span>
          </div>
          <div className="hidden sm:flex gap-6 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition">Características</a>
            <a href="#about" className="hover:text-white transition">Sobre el proyecto</a>
            <a href="#contact" className="hover:text-white transition">Contacto</a>
          </div>
          <button className="text-sm px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition">
            Empezar
          </button>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Una landing simple con{" "}
              <span className="text-blue-400">React, Vite, TypeScript y Tailwind</span>.
            </h1>
            <p className="text-slate-300 mb-6">
              Este proyecto existe para servir como base limpia y mantenible para futuros
              frontends. Utiliza un stack moderno y buenas prácticas de arquitectura.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 font-medium transition">
                Ver código
              </button>
              <button className="px-6 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 transition">
                Documentación
              </button>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <p className="text-xs font-mono text-blue-300 mb-3">stack.config.ts</p>
            <div className="bg-slate-950 rounded-xl p-4 text-sm font-mono text-slate-200 space-y-1 overflow-auto">
              <p><span className="text-blue-400">stack</span> = &#123;</p>
              <p className="pl-4"><span className="text-emerald-400">framework</span>: "React",</p>
              <p className="pl-4"><span className="text-emerald-400">bundler</span>: "Vite",</p>
              <p className="pl-4"><span className="text-emerald-400">language</span>: "TypeScript",</p>
              <p className="pl-4"><span className="text-emerald-400">styles</span>: "TailwindCSS",</p>
              <p className="pl-4"><span className="text-emerald-400">principios</span>: ["granularidad", "mantenibilidad", "bajo acoplamiento", "alta cohesión"]</p>
              <p>&#125;</p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-slate-800">
          <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
              <h3 className="font-semibold mb-2">Stack moderno</h3>
              <p className="text-sm text-slate-300">
                React + Vite + TypeScript + TailwindCSS para desarrollo rápido y escalable.
              </p>
            </div>
            <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
              <h3 className="font-semibold mb-2">Código mantenible</h3>
              <p className="text-sm text-slate-300">
                Pensado para crecer aplicando principios de buena arquitectura front-end.
              </p>
            </div>
            <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
              <h3 className="font-semibold mb-2">Base reusable</h3>
              <p className="text-sm text-slate-300">
                Usa este proyecto como punto de partida para tus futuras interfaces.
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-slate-800">
          <div className="max-w-5xl mx-auto px-4 py-12">
            <h2 className="text-2xl font-bold mb-3">¿Cuál es el propósito de LandingFront?</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              LandingFront está pensado como un proyecto simple pero sólido que ilustra cómo
              combinar React, Vite, TypeScript y TailwindCSS en una arquitectura limpia.
              Puedes extender esta base añadiendo rutas, features, servicios y componentes
              reutilizables según las necesidades de tus futuros proyectos.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-800">
          <div className="max-w-5xl mx-auto px-4 py-12">
            <h2 className="text-2xl font-bold mb-4">Contacto</h2>
            <p className="text-sm text-slate-300 mb-4">
              Puedes adaptar esta sección para enlazar a tu portafolio, GitHub o LinkedIn.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <a
                href="#"
                className="px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 transition"
              >
                Ver GitHub
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 transition"
              >
                Ver LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-4">
        <div className="max-w-5xl mx-auto px-4 text-xs text-slate-500 flex justify-between">
          <span>© {new Date().getFullYear()} LandingFront</span>
          <span>Hecho con React, Vite, TS y TailwindCSS</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
