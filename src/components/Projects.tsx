import { MapPin, MessageSquare, Film, CheckSquare, TrendingUp, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Smart Bus Tracker',
    description: 'A comprehensive mobile solution for urban transit featuring real-time bus tracking and a virtualized environment tailored for both conductors and passengers.',
    icon: MapPin,
    tags: ['Flutter', 'Real-time', 'Mobile'],
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Twitter Sentiment Analysis',
    description: 'A machine learning model using NLP techniques to classify sentiments and detect misinformation with high accuracy.',
    icon: MessageSquare,
    tags: ['Python', 'NLP', 'ML'],
    gradient: 'from-blue-500 to-purple-500',
  },
  {
    title: 'Movie Prediction System',
    description: 'A data science project involving EDA and predictive modeling using Python, Pandas, and Scikit-learn.',
    icon: Film,
    tags: ['Python', 'Pandas', 'Scikit-learn'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Todo App',
    description: 'A task management application featuring real-time synchronization, intuitive UI, and efficient task organization with Flutter.',
    icon: CheckSquare,
    tags: ['Flutter', 'Dart', 'Mobile'],
    gradient: 'from-pink-500 to-red-500',
  },
  {
    title: 'Sales Prediction',
    description: 'A predictive model forecasting trends based on historical data and feature engineering.',
    icon: TrendingUp,
    tags: ['Python', 'Data Science', 'Forecasting'],
    gradient: 'from-orange-500 to-cyan-500',
  },
];

export default function Projects() {
  return (
    <section className="py-24 px-4 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Building solutions that make a difference
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl"
                   style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />

              <div className="relative">
                <div className={`inline-flex p-4 bg-gradient-to-br ${project.gradient} rounded-xl mb-6`}>
                  <project.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-sm text-cyan-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
