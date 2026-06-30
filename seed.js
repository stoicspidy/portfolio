require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./src/models/Project');

const projects = [
  {
    title: 'XPLogo – Travel Web Application',
    description:
      'Led a team in developing a travel-focused web application. Advanced to the final round of a 24-hour hackathon. The platform provides users with immersive travel discovery features and destination planning tools.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
    image: '',
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: true,
    role: 'Project Lead',
  },
  {
    title: 'Fingerprint Attendance System',
    description:
      'Developed an IoT-based attendance system using biometric authentication. Integrated fingerprint verification with automated attendance tracking using ESP8266 and R307 fingerprint sensor.',
    technologies: ['ESP8266', 'R307 Fingerprint Sensor', 'Arduino', 'IoT'],
    image: '',
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: true,
    role: 'Developer',
  },
  {
    title: 'Smart Device-to-PC Controller System',
    description:
      'Enabled smartphones to function as PC game controllers and graphics tablets. Implemented QR-based pairing and wireless communication for seamless device integration.',
    technologies: ['IoT', 'Wireless Communication', 'Mobile Integration', 'QR Pairing'],
    image: '',
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: false,
    role: 'Developer',
  },
  {
    title: 'Sketch-to-Binary GUI Tool',
    description:
      'Developed a drawing tool that converts sketches into binary data for LED/OLED displays. Designed to simplify graphics generation for embedded-system developers.',
    technologies: ['Python', 'GUI Development', 'Embedded Systems', 'Tkinter'],
    image: '',
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: false,
    role: 'Developer',
  },
  {
    title: 'Kai – Personal AI Assistant',
    description:
      'Building an AI-powered assistant for voice interaction and task automation. Exploring conversational AI and productivity-focused features. Currently an ongoing personal R&D project.',
    technologies: ['Python', 'AI', 'Voice Processing', 'Automation', 'NLP'],
    image: '',
    github: 'https://github.com/stoicspidy',
    demo: '#',
    featured: true,
    role: 'Creator (Ongoing)',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Project.deleteMany({});
    console.log('🗑️  Cleared existing projects');

    await Project.insertMany(projects);
    console.log(`🌱 Seeded ${projects.length} projects successfully`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seed();
