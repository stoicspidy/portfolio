import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Cpu, Palette, GraduationCap, Target, User } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: 'easeOut' },
  }),
};

const StatCard = ({ value, label, icon }) => (
  <motion.div
    variants={fadeUp}
    className="glass-card p-5 text-center flex flex-col items-center gap-2"
  >
    <div className="text-cyan-400 mb-1">{icon}</div>
    <div className="text-2xl font-black neon-text">{value}</div>
    <div className="text-xs text-slate-400 font-mono">{label}</div>
  </motion.div>
);

const InfoBlock = ({ icon, title, items }) => (
  <motion.div variants={fadeUp} className="glass-card p-6">
    <div className="flex items-center gap-3 mb-4">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.2)' }}
      >
        {icon}
      </div>
      <h3 className="font-bold text-white text-lg">{title}</h3>
    </div>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-slate-400 text-sm leading-relaxed">
          <span className="text-cyan-400 mt-0.5 flex-shrink-0">▸</span>
          {item}
        </li>
      ))}
    </ul>
  </motion.div>
);

const About = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative bg */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="section-tag">
              <User size={12} className="inline mr-1" /> About Me
            </span>
            <h2 className="section-heading text-white">
              Who I <span className="neon-text">Am</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Computer Science and Engineering student at KIOT, Salem — building at the intersection
              of software, AI, IoT, and creative technology.
            </p>
          </motion.div>

          {/* Main grid */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left – story */}
            <div className="space-y-6">
              <motion.div variants={fadeUp} className="glass-card p-7">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <GraduationCap className="text-cyan-400" size={22} />
                  My Journey
                </h3>
                <div className="space-y-4 text-slate-400 leading-relaxed">
                  <p>
                    I'm <span className="text-white font-semibold">RAGURAM A</span>, a Computer
                    Science Engineering student at{' '}
                    <span className="text-cyan-400">Knowledge Institute of Technology (KIOT)</span>,
                    Salem, with a current CGPA of 7.8/10.
                  </p>
                  <p>
                    My journey into technology started with curiosity about how things work — from
                    microcontrollers to modern web frameworks. I've explored the full spectrum: from
                    soldering IoT circuits to building responsive web UIs.
                  </p>
                  <p>
                    As a <span className="text-purple-400">Project Lead</span> in the XPLogo
                    hackathon, I led a team to the finals of a 24-hour hackathon, which deepened my
                    interest in real-world software products and team-driven development.
                  </p>
                </div>
              </motion.div>

              {/* Objective */}
              <motion.div
                variants={fadeUp}
                className="glass-card p-7 relative overflow-hidden"
                style={{ borderColor: 'rgba(168,85,247,0.25)' }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: 'linear-gradient(90deg, transparent, #a855f7, transparent)' }}
                />
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <Target className="text-purple-400" size={22} />
                  Career Objective
                </h3>
                <p className="text-slate-400 leading-relaxed italic text-sm">
                  "Computer Science and Engineering student seeking internship opportunities to apply
                  programming and problem-solving skills in a professional environment. Passionate about
                  software development, emerging technologies, digital design, and building practical
                  solutions through continuous learning and teamwork."
                </p>
              </motion.div>
            </div>

            {/* Right – structured blocks */}
            <div className="space-y-6">
              <InfoBlock
                icon={<Code2 size={20} className="text-cyan-400" />}
                title="Technical Interests"
                items={[
                  'Software Development & Full Stack Technologies',
                  'Artificial Intelligence, Data Analytics & Intelligent Systems',
                  'IoT, Embedded Systems & Hardware-Software Integration',
                ]}
              />

              <InfoBlock
                icon={<Palette size={20} className="text-pink-400" />}
                title="Creative Interests"
                items={[
                  'Digital Art & Pixel Art Design',
                  'UI/Game Asset Creation',
                  'Creative coding and interactive experiences',
                ]}
              />

              <InfoBlock
                icon={<Target size={20} className="text-purple-400" />}
                title="Future Goals"
                items={[
                  'Secure an internship in software development or AI engineering',
                  'Contribute to open-source AI and IoT projects',
                  'Build Kai — a fully autonomous personal AI assistant',
                  'Master full-stack development and cloud architectures',
                ]}
              />
            </div>
          </div>

          {/* Stats */}
          <motion.div
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10"
          >
            <StatCard value="7.8/10" label="Current CGPA" icon={<GraduationCap size={22} />} />
            <StatCard value="5+" label="Projects Built" icon={<Code2 size={22} />} />
            <StatCard value="3" label="Achievements" icon={<Target size={22} />} />
            <StatCard value="2028" label="Expected Graduation" icon={<Cpu size={22} />} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
