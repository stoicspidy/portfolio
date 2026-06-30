import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink, Layers, RefreshCw, AlertTriangle, Loader2, Star } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

const FALLBACK_PROJECTS = [
  {
    _id: '1',
    title: 'XPLogo – Travel Web Application',
    description:
      'Led a team in developing a travel-focused web application. Advanced to the final round of a 24-hour hackathon. The platform provides immersive travel discovery features and destination planning tools.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: true,
    role: 'Project Lead',
  },
  {
    _id: '2',
    title: 'Fingerprint Attendance System',
    description:
      'Developed an IoT-based attendance system using biometric authentication. Integrated fingerprint verification with automated attendance tracking using ESP8266 and R307 fingerprint sensor.',
    technologies: ['ESP8266', 'R307 Sensor', 'Arduino', 'IoT'],
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: true,
    role: 'Developer',
  },
  {
    _id: '3',
    title: 'Smart Device-to-PC Controller',
    description:
      'Enabled smartphones to function as PC game controllers and graphics tablets. Implemented QR-based pairing and wireless communication for seamless device integration.',
    technologies: ['IoT', 'Wireless Comm', 'Mobile Integration', 'QR Pairing'],
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: false,
    role: 'Developer',
  },
  {
    _id: '4',
    title: 'Sketch-to-Binary GUI Tool',
    description:
      'Developed a drawing tool that converts sketches into binary data for LED/OLED displays. Designed to simplify graphics generation for embedded-system developers.',
    technologies: ['Python', 'GUI (Tkinter)', 'Embedded Systems'],
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: false,
    role: 'Developer',
  },
  {
    _id: '5',
    title: 'Kai – Personal AI Assistant',
    description:
      'Building an AI-powered assistant for voice interaction and task automation. Exploring conversational AI and productivity-focused features. Currently an ongoing personal R&D project.',
    technologies: ['Python', 'AI/NLP', 'Voice Processing', 'Automation'],
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: true,
    role: 'Creator (Ongoing)',
  },
];

const TECH_COLORS = {
  'React.js': '#61dafb',
  'Node.js': '#6cc24a',
  'MongoDB': '#47a248',
  'Express.js': '#ffffff',
  'Python': '#ffd43b',
  'Arduino': '#00979d',
  'ESP8266': '#00f5ff',
  'IoT': '#f97316',
  'AI/NLP': '#a855f7',
  'AI': '#a855f7',
  'Voice Processing': '#ec4899',
  default: '#94a3b8',
};

const getTechColor = (tech) => TECH_COLORS[tech] || TECH_COLORS.default;

const ProjectCard = ({ project, index }) => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="project-card glass-card flex flex-col h-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ borderColor: hovered ? 'rgba(0,245,255,0.3)' : 'rgba(0,245,255,0.1)' }}
    >
      {/* Card top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 transition-all duration-500"
        style={{
          background: hovered
            ? 'linear-gradient(90deg, #00f5ff, #a855f7, #ec4899)'
            : 'transparent',
        }}
      />

      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {project.featured && (
              <span
                className="flex items-center gap-1 px-2 py-0.5 text-xs font-mono font-semibold rounded-full"
                style={{ background: 'rgba(255,215,0,0.15)', color: '#ffd700', border: '1px solid rgba(255,215,0,0.3)' }}
              >
                <Star size={10} fill="currentColor" /> Featured
              </span>
            )}
            {project.role && (
              <span
                className="px-2 py-0.5 text-xs font-mono font-semibold rounded-full"
                style={{ background: 'rgba(0,245,255,0.1)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.25)' }}
              >
                {project.role}
              </span>
            )}
          </div>
          <div className="flex gap-2 flex-shrink-0">
            {project.github && project.github !== '#' && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-400 hover:text-white transition-all"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                whileHover={{ scale: 1.1, borderColor: 'rgba(255,255,255,0.25)' }}
                aria-label="GitHub"
              >
                <Github size={16} />
              </motion.a>
            )}
            {project.demo && project.demo !== '#' && (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 transition-all"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                whileHover={{ scale: 1.1, borderColor: 'rgba(0,245,255,0.3)' }}
                aria-label="Live Demo"
              >
                <ExternalLink size={16} />
              </motion.a>
            )}
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-2 leading-snug">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{project.description}</p>
      </div>

      {/* Tech stack */}
      <div className="px-6 pb-6 mt-auto">
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-xs font-mono font-medium transition-all"
              style={{
                background: `${getTechColor(tech)}15`,
                color: getTechColor(tech),
                border: `1px solid ${getTechColor(tech)}30`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(0,245,255,0.05) 0%, transparent 70%)' }}
      />
    </motion.div>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API_URL}/api/projects`, { timeout: 5000 });
      const data = res.data?.data || res.data;
      if (Array.isArray(data) && data.length > 0) {
        setProjects(data);
        setUsingFallback(false);
      } else {
        setProjects(FALLBACK_PROJECTS);
        setUsingFallback(true);
      }
    } catch {
      setProjects(FALLBACK_PROJECTS);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div
        className="absolute top-1/2 right-0 w-80 h-80 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Layers size={12} className="inline mr-1" /> Portfolio
          </span>
          <h2 className="section-heading text-white">
            Featured <span className="neon-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Real projects built with passion — from IoT systems to web apps and AI tools.
          </p>

          {usingFallback && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs text-amber-400"
              style={{ background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.25)' }}
            >
              <AlertTriangle size={14} />
              Showing local data — connect MongoDB for live sync
              <button onClick={fetchProjects} className="hover:text-white transition-colors">
                <RefreshCw size={12} />
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
              <Loader2 size={40} className="text-cyan-400" />
            </motion.div>
            <p className="text-slate-400 font-mono text-sm">Fetching projects...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project._id || i} project={project} index={i} />
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/stoicspidy"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Github size={18} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
