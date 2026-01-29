import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "QKD-Based Secure Healthcare Application",
      description: "Built a quantum key distribution system for secure healthcare data transmission with end-to-end encryption and secure patient data management.",
      tags: ["Quantum Cryptography", "Python", "Healthcare", "Security"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "AI-Based Threat Detection System",
      description: "Developed an intelligent threat detection system using deep learning models for real-time security monitoring and anomaly detection.",
      tags: ["Deep Learning", "Computer Vision", "Security", "Python"],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "AI Mathematical Olympiad (AIMO)",
      description: "Achieved a score of 39 in the Kaggle AIMO competition by developing advanced mathematical reasoning models with sophisticated architecture design.",
      tags: ["Kaggle", "Mathematical Reasoning", "PyTorch", "NLP"],
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      title: "Secure ML Analytics Pipeline",
      description: "Designed and deployed a production-grade ML analytics pipeline with Docker containerization, automated workflows, and cloud integration.",
      tags: ["MLOps", "Docker", "Cloud", "CI/CD"],
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`} />

              <div className="relative h-full p-8 rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-gray-700/50 group-hover:border-blue-500/50 transition-all duration-500">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-xl" />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-gray-800/80 hover:bg-gray-700 border border-gray-700 hover:border-blue-500 transition-all duration-300 group/btn"
                    >
                      <Github className="w-5 h-5 text-gray-400 group-hover/btn:text-blue-400 transition-colors" />
                    </a>
                    <button className="p-2 rounded-lg bg-gray-800/80 hover:bg-gray-700 border border-gray-700 hover:border-blue-500 transition-all duration-300 group/btn">
                      <ExternalLink className="w-5 h-5 text-gray-400 group-hover/btn:text-blue-400 transition-colors" />
                    </button>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 rounded-lg bg-gray-800/80 border border-gray-700 text-gray-400 text-sm hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
