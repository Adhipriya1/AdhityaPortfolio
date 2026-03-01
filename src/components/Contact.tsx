import { Mail, Linkedin, Github, Send, ExternalLink } from 'lucide-react';

const socials = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/adhipriya1',
    icon: Linkedin,
    username: '@adhipriya1',
    color: 'hover:bg-blue-500/10 hover:border-blue-500/50',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/Adhipriya1',
    icon: Github,
    username: '@Adhipriya1',
    color: 'hover:bg-purple-500/10 hover:border-purple-500/50',
  },
  {
    name: 'Email',
    url: 'mailto:senaiaradhitya@gmail.com',
    icon: Mail,
    username: 'senaiaradhitya@gmail.com',
    color: 'hover:bg-cyan-500/10 hover:border-cyan-500/50',
  },
];

export default function Contact() {
  return (
    <section className="py-24 px-4 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 via-transparent to-transparent" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Open to opportunities and collaborations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 transition-all duration-300 ${social.color} hover:transform hover:-translate-y-2`}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all">
                  <social.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1 flex items-center gap-2 justify-center">
                    {social.name}
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-sm text-gray-400 break-all">
                    {social.username}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Send className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xl font-semibold text-white">Get in Touch</h3>
          </div>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            I'm always interested in hearing about new opportunities, innovative projects,
            or just connecting with fellow developers. Feel free to reach out!
          </p>
          <a
            href="mailto:senaiaradhitya@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105"
          >
            <Mail className="w-5 h-5" />
            Send Email
          </a>
        </div>

        <footer className="mt-16 pt-8 border-t border-slate-800 text-center text-gray-500 text-sm">
          <p>© Adhitya Senaiar.</p>
        </footer>
      </div>
    </section>
  );
}
