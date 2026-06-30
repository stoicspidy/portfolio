import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Globe, Server, Database, Cpu, BookOpen, Layers } from 'lucide-react';

const skillGroups = [
  {
    category: 'Programming Languages',
    icon: <Code2 size={22} />,
    color: '#00f5ff',
    shadow: 'rgba(0,245,255,0.3)',
    skills: [
      { name: 'C', level: 85 },
      { name: 'C++', level: 75 },
      { name: 'Java', level: 72 },
      { name: 'Python', level: 80 },
      { name: 'HTML', level: 88 },
      { name: 'JavaScript', level: 78 },
    ],
  },
  {
    category: 'Frontend Development',
    icon: <Globe size={22} />,
    color: '#ec4899',
    shadow: 'rgba(236,72,153,0.3)',
    skills: [
      { name: 'React.js', level: 75 },
      { name: 'HTML5/CSS3', level: 88 },
      { name: 'Tailwind CSS', level: 72 },
      { name: 'JavaScript (ES6+)', level: 78 },
    ],
  },
  {
    category: 'Backend & Tools',
    icon: <Server size={22} />,
    color: '#a855f7',
    shadow: 'rgba(168,85,247,0.3)',
    skills: [
      { name: 'Node.js', level: 70 },
      { name: 'Express.js', level: 68 },
      { name: 'REST APIs', level: 72 },
      { name: 'Git & GitHub', level: 78 },
    ],
  },
  {
    category: 'Database',
    icon: <Database size={22} />,
    color: '#00ff88',
    shadow: 'rgba(0,255,136,0.3)',
    skills: [
      { name: 'MongoDB', level: 68 },
      { name: 'SQL/DBMS', level: 72 },
    ],
  },
  {
    category: 'AI & IoT',
    icon: <Cpu size={22} />,
    color: '#ffd700',
    shadow: 'rgba(255,215,0,0.3)',
    skills: [
      { name: 'Python AI/ML', level: 65 },
      { name: 'Arduino', level: 78 },
      { name: 'ESP8266', level: 72 },
      { name: 'Embedded Systems', level: 70 },
      { name: 'IoT Protocols', level: 68 },
    ],
  },
  {
    category: 'Core Subjects',
    icon: <BookOpen size={22} />,
    color: '#fb923c',
    shadow: 'rgba(251,146,60,0.3)',
    skills: [
      { name: 'OOP', level: 85 },
      { name: 'DBMS', level: 78 },
      { name: 'Operating Systems', level: 72 },
      { name: 'Computer Networks', level: 70 },
    ],
  },
];

const SkillBar = ({ name, level, color, delay }) => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-xs font-mono">
        <span className="text-slate-300">{name}</span>
        <span style={{ color }}>{level}%</span>
      </div>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}99)`, boxShadow: `0 0 8px ${color}60` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

const SkillCard = ({ group, index }) => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card p-6 hover:scale-[1.02] transition-transform duration-300"
      style={{ borderColor: `${group.color}25` }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: `${group.color}15`,
            border: `1px solid ${group.color}40`,
            color: group.color,
            boxShadow: `0 0 15px ${group.shadow}`,
          }}
        >
          {group.icon}
        </div>
        <h3 className="font-bold text-white text-base">{group.category}</h3>
      </div>

      {/* Skill bars */}
      <div className="space-y-3.5">
        {group.skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            color={group.color}
            delay={i * 0.1}
          />
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="skills" className="py-24 relative overflow-hidden" style={{ background: 'rgba(10,15,30,0.4)' }}>
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00f5ff 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Layers size={12} className="inline mr-1" /> Technical Expertise
          </span>
          <h2 className="section-heading text-white">
            Skills & <span className="neon-text">Technologies</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A broad skill set spanning software development, hardware integration, AI exploration,
            and creative design.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.category} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
