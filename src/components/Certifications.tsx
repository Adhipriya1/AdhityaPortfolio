import { Award, Trophy, BookOpen, BarChart } from 'lucide-react';

const certifications = [
  {
    title: 'Udemy Certified Java Developer',
    issuer: 'Udemy',
    icon: BookOpen,
    type: 'Certification',
  },
  {
    title: 'Computer Graphics',
    issuer: 'NPTEL',
    icon: BookOpen,
    type: 'Certification',
  },
  {
    title: 'Data Structures using Python',
    issuer: 'NPTEL',
    icon: BookOpen,
    type: 'Certification',
  },
  {
    title: 'Data Analytics Simulation',
    issuer: 'Tata Group',
    icon: BarChart,
    type: 'Simulation',
  },
];

const hackathons = [
  {
    title: 'Smart India Hackathon',
    type: 'Internal',
    icon: Trophy,
  },
];

export default function Certifications() {
  return (
    <section className="py-24 px-4 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Certifications & Achievements
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Continuous learning and competitive programming
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-bold text-white">Certifications</h3>
            </div>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                      <cert.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        {cert.title}
                      </h4>
                      <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <span>{cert.issuer}</span>
                        <span>•</span>
                        <span className="text-cyan-400">{cert.type}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <Trophy className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-bold text-white">Hackathons</h3>
            </div>
            <div className="space-y-4">
              {hackathons.map((hackathon) => (
                <div
                  key={hackathon.title}
                  className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg shadow-lg shadow-cyan-500/30">
                      <hackathon.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        {hackathon.title}
                      </h4>
                      <div className="text-gray-400 text-sm">
                        Active participant in various hackathons
                      </div>
                      <span className="inline-block mt-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-xs text-cyan-400">
                        {hackathon.type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
                <p className="text-gray-400 text-sm leading-relaxed">
                  Active participant in competitive programming and hackathons, continuously
                  exploring new technologies and solving real-world problems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
