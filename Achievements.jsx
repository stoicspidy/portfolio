import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Trophy, Award, Star, Zap } from 'lucide-react';

const achievements = [
  {
    icon: <Trophy size={28} />,
    title: 'Third Prize – Paper Presentation',
    subtitle: 'AI Companion Robot',
    org: 'KSR Institute of Technology',
    color: '#ffd700',
    shadow: 'rgba(255,215,0,0.4)',
    gradient: 'from-yellow-400/20 to-amber-600/10',
    badge: '🥉 3rd Place',
  },
  {
    icon: <Zap size={28} />,
    title: 'KIOT Ideathon Finalist',
    subtitle: 'XPLogo Travel Web Application',
    org: '24-Hour Hackathon – KIOT, Salem',
    color: '#00f5ff',
    shadow: 'rgba(0,245,255,0.4)',
    gradient: 'from-cyan-400/20 to-blue-600/10',
    badge: '🏆 Finalist',
  },
  {
    icon: <Award size={28} />,
    title: 'Prize Winner – Quiz Competition',
    subtitle: 'Inter-College Quiz',
    org: 'Sona College of Technology',
    color: '#a855f7',
    shadow: 'rgba(168,85,247,0.4)',
    gradient: 'from-purple-400/20 to-pink-600/10',
    badge: '🎖️ Winner',
  },
];

const AchievementCard = ({ achievement, index }) => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.2, ease: [0.23, 1, 0.32, 1] }}
      className="glass-card p-8 relative overflow-hidden group"
      style={{ borderColor: `${achievement.color}25` }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${achievement.color}, transparent)` }}
      />

      {/* Background glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${achievement.color}08 0%, transparent 70%)` }}
      />

      {/* Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={inView ? { scale: 1, rotate: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.2 + 0.3, type: 'spring', bounce: 0.4 }}
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto"
        style={{
          background: `${achievement.color}15`,
          border: `1px solid ${achievement.color}40`,
          color: achievement.color,
          boxShadow: `0 0 20px ${achievement.shadow}`,
        }}
      >
        {achievement.icon}
      </motion.div>

      {/* Badge */}
      <div className="text-center mb-4">
        <span
          className="inline-block px-3 py-1 text-xs font-mono font-bold rounded-full mb-4"
          style={{
            background: `${achievement.color}15`,
            color: achievement.color,
            border: `1px solid ${achievement.color}30`,
          }}
        >
          {achievement.badge}
        </span>
      </div>

      {/* Content */}
      <div className="text-center">
        <h3 className="text-lg font-bold text-white mb-2 leading-snug">{achievement.title}</h3>
        <p className="text-sm font-mono mb-2" style={{ color: achievement.color }}>
          {achievement.subtitle}
        </p>
        <p className="text-xs text-slate-500">{achievement.org}</p>
      </div>

      {/* Decorative corner stars */}
      <Star
        size={12}
        className="absolute top-4 right-4 opacity-20"
        style={{ color: achievement.color }}
        fill="currentColor"
      />
      <Star
        size={8}
        className="absolute bottom-4 left-4 opacity-15"
        style={{ color: achievement.color }}
        fill="currentColor"
      />
    </motion.div>
  );
};

const Achievements = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="achievements"
      className="py-24 relative overflow-hidden"
      style={{ background: 'rgba(10,15,30,0.5)' }}
    >
      {/* Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #ffd700 0%, transparent 70%)' }}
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
            <Trophy size={12} className="inline mr-1" /> Recognition
          </span>
          <h2 className="section-heading text-white">
            Achievements & <span className="neon-text">Awards</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Recognition earned through competitive technical events and inter-college competitions.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => (
            <AchievementCard key={index} achievement={achievement} index={index} />
          ))}
        </div>

        {/* Bottom tag */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-12 text-slate-500 text-sm font-mono"
        >
          More achievements to come — the journey continues 🚀
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
