import { Code2, Braces, Database, Globe, Brain, GitBranch } from 'lucide-react';

const skills = [
  {
    category: 'Primary',
    items: [
      { name: 'Flutter', level: 'Intermediate', icon: Code2 },
      { name: 'Dart', level: 'Intermediate', icon: Braces },
    ],
  },
  {
    category: 'Languages',
    items: [
      { name: 'Python', level: 'Intermediate', icon: Code2 },
      { name: 'Java', level: 'Intermediate', icon: Code2 },
      { name: 'C', level: 'Intermediate', icon: Code2 },
    ],
  },
  {
    category: 'Specializations',
    items: [
      { name: 'Data Structures', icon: Database },
      { name: 'Web Development', icon: Globe },
      { name: 'Machine Learning', icon: Brain },
    ],
  },
];

export default function TechStack() {
  return (
    <section className="py-24 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Technologies and tools I work with
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skillGroup) => (
            <div
              key={skillGroup.category}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-cyan-400 mb-6">
                {skillGroup.category}
              </h3>
              <div className="space-y-4">
                {skillGroup.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-4 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-all duration-300"
                  >
                    <div className="p-2 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                      <skill.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-white">{skill.name}</div>
                      {skill.level && (
                        <div className="text-sm text-gray-400">{skill.level}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-full text-gray-300">
            <GitBranch className="w-4 h-4 text-cyan-400" />
            <span>Tools: Scikit-learn, Pandas, HTML/CSS/JS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
