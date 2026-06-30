import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Mail, Phone, Linkedin, Github, MapPin, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || '';

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'arraguram2006@gmail.com',
    href: 'mailto:arraguram2006@gmail.com',
    color: '#00f5ff',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: '+91 7305943820',
    href: 'tel:+917305943820',
    color: '#a855f7',
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    value: 'raguram-a-2316ba375',
    href: 'https://linkedin.com/in/raguram-a-2316ba375',
    color: '#0077b5',
  },
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    value: 'stoicspidy',
    href: 'https://github.com/stoicspidy',
    color: '#f0f6fc',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: 'Salem, Tamil Nadu, India',
    href: null,
    color: '#ec4899',
  },
];

const InputField = ({ label, id, type = 'text', value, onChange, placeholder, error, rows }) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="block text-sm font-medium text-slate-300">
      {label} <span className="text-red-400">*</span>
    </label>
    {rows ? (
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 resize-none outline-none transition-all duration-200 ${
          error ? 'border-red-400/50' : 'border-slate-700/50 focus:border-cyan-400/50'
        }`}
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: `1px solid ${error ? 'rgba(248,113,113,0.5)' : 'rgba(255,255,255,0.08)'}`,
          caretColor: '#00f5ff',
        }}
        onFocus={(e) => { e.target.style.borderColor = 'rgba(0,245,255,0.4)'; e.target.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.08)'; }}
        onBlur={(e) => { e.target.style.borderColor = error ? 'rgba(248,113,113,0.5)' : 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
      />
    ) : (
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-all duration-200"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: `1px solid ${error ? 'rgba(248,113,113,0.5)' : 'rgba(255,255,255,0.08)'}`,
          caretColor: '#00f5ff',
        }}
        onFocus={(e) => { e.target.style.borderColor = 'rgba(0,245,255,0.4)'; e.target.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.08)'; }}
        onBlur={(e) => { e.target.style.borderColor = error ? 'rgba(248,113,113,0.5)' : 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
      />
    )}
    {error && (
      <p className="text-xs text-red-400 flex items-center gap-1">
        <XCircle size={12} /> {error}
      </p>
    )}
  </div>
);

const Contact = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);

    try {
      await axios.post(`${API_URL}/api/contact`, form, { timeout: 8000 });
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      toast.success('Message sent! I\'ll get back to you soon 🚀', {
        style: { background: '#0d1424', color: '#e2e8f0', border: '1px solid rgba(0,245,255,0.2)' },
        iconTheme: { primary: '#00f5ff', secondary: '#030712' },
      });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to send. Please try emailing directly.';
      toast.error(msg, {
        style: { background: '#0d1424', color: '#e2e8f0', border: '1px solid rgba(248,113,113,0.2)' },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Mail size={12} className="inline mr-1" /> Get in Touch
          </span>
          <h2 className="section-heading text-white">
            Let's <span className="neon-text">Connect</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Open to internships, collaborations, and interesting projects. Drop a message!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="glass-card p-7">
              <h3 className="text-xl font-bold text-white mb-6">Contact Details</h3>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <motion.div
                    key={info.label}
                    className="flex items-center gap-4 group"
                    whileHover={{ x: 4 }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
                      style={{
                        background: `${info.color}15`,
                        border: `1px solid ${info.color}30`,
                        color: info.color,
                      }}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-mono mb-0.5">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-sm text-slate-300 hover:text-white transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className="text-sm text-slate-300">{info.value}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA block */}
            <div
              className="glass-card p-6 text-center"
              style={{ borderColor: 'rgba(0,245,255,0.2)' }}
            >
              <p className="text-slate-400 text-sm mb-4">Prefer a quick chat?</p>
              <div className="flex gap-3 justify-center">
                <a href="https://linkedin.com/in/raguram-a-2316ba375" target="_blank" rel="noopener noreferrer"
                  className="btn-primary text-xs px-4 py-2 flex items-center gap-2">
                  <Linkedin size={14} /> LinkedIn
                </a>
                <a href="https://github.com/stoicspidy" target="_blank" rel="noopener noreferrer"
                  className="btn-secondary text-xs px-4 py-2 flex items-center gap-2">
                  <Github size={14} /> GitHub
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="glass-card p-7">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-10"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(0,245,255,0.15)', border: '1px solid rgba(0,245,255,0.4)' }}
                  >
                    <CheckCircle size={32} className="text-cyan-400" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-400 text-sm mb-6">Thanks for reaching out. I'll respond soon!</p>
                  <button onClick={() => setSubmitted(false)} className="btn-secondary text-sm">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>
                  <InputField
                    id="contact-name"
                    label="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    error={errors.name}
                  />
                  <InputField
                    id="contact-email"
                    label="Email Address"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    error={errors.email}
                  />
                  <InputField
                    id="contact-message"
                    label="Message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    error={errors.message}
                    rows={5}
                  />
                  <motion.button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2 py-3.5"
                    disabled={submitting}
                    whileHover={{ scale: submitting ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
