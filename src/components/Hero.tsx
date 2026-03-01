import { MapPin, GraduationCap, Award, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-blue-500/10" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-4 animate-fade-in">
          <div className="inline-block">
            <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm mb-6">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              Open to Opportunities
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Adhitya Senaiar
            </span>
          </h1>

          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Flutter Developer & Mobile Architect
          </h2>
        </div>

        <div className="space-y-4 text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              <span>3rd Year Computer Engineering</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>9.7 CGPA</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-gray-400">
            <MapPin className="w-4 h-4" />
            <span>SIES Graduate School of Technology, Thakurli, Maharashtra</span>
          </div>
        </div>

        <div className="pt-8">
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Crafting seamless mobile experiences with Flutter. Building innovative solutions
            that bridge technology and user needs.
          </p>
        </div>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyan-400 animate-bounce hover:text-cyan-300 transition-colors"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
