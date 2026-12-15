import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Cpu, 
  Brain, 
  Eye, 
  Server,
  Terminal,
  Database,
  ArrowRight,
  Trophy,
  Mic,
  MessageSquare,
  Heart
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

const SKILLS = [
  { name: "Voice Agents", detail: "Azure OpenAI Realtime, Pipecat, VAD, STT–LLM–TTS", icon: <Mic className="w-5 h-5 text-pink-400" /> },
  { name: "LLMs & RAG", detail: "Retrieval, context management, prompt engineering", icon: <MessageSquare className="w-5 h-5 text-purple-400" /> },
  { name: "Machine Learning", detail: "PyTorch, TensorFlow, multimodal AI", icon: <Brain className="w-5 h-5 text-blue-400" /> },
  { name: "Computer Vision", detail: "OpenCV, real-time inference", icon: <Eye className="w-5 h-5 text-cyan-400" /> },
  { name: "Data & Vector Search", detail: "Cosmos DB, Azure Blob Storage, vector databases, semantic search", icon: <Database className="w-5 h-5 text-yellow-400" /> },
  { name: "Backend & Integration", detail: "REST APIs, Bot Framework Direct Line, ThreadPoolExecutor", icon: <Server className="w-5 h-5 text-red-400" /> },
  { name: "Edge & Embedded AI", detail: "RTOS, Raspberry Pi, Microsoft Azure", icon: <Cpu className="w-5 h-5 text-green-400" /> },
  { name: "Languages", detail: "Python, C++, C, JavaScript, React Native, HTML", icon: <Terminal className="w-5 h-5 text-orange-400" /> },
];

const EXPERIENCE = [
  {
    company: "Vertex Computer Systems",
    role: "Software Engineer",
    period: "March 2026 - Present",
    description: "Independently implemented major components of Gilbarco's AI call-center voice agent using Python, Azure OpenAI Realtime, Pipecat, VAD and open-source models, working with the team on integration. Built RAG workflows over operational SOPs and support documents with Cosmos DB and Azure Blob Storage. Call testing showed about 90% accuracy with a cascaded STT–LLM–TTS architecture and 75% with the real-time model. Also developed Python backend workflows for an AI resume screener, integrating Microsoft Bot Framework Direct Line and external APIs with concurrent execution."
  },
  {
    company: "Inferigence Quotient",
    role: "Robotics Engineer",
    period: "Feb 2024 - Dec 2025",
    description: "Designed a Ground Proximity Warning System (GPWS) using multi-sensor fusion and Extended Kalman Filters, giving real-time terrain awareness and safety alerts for DRDO and HAL aircraft. Developed real-time embedded and robotic systems in C++ and RTOS, and optimized AI algorithms for Raspberry Pi. Built real-time number plate recognition, a lightweight C++ TIFF image-processing library, and an offline React Native GPWS app."
  },
  {
    company: "Prose Pinnacle",
    role: "Chief Technology Officer",
    period: "Nov 2022 - Dec 2024",
    description: "Led technical innovation for an AI-enhanced storytelling platform. Responsible for architectural decisions, technical roadmap, and scaling core technology infrastructure."
  },
  {
    company: "Moonraft Innovation Labs",
    role: "Intern",
    period: "May 2022 - Aug 2022",
    description: "Developed an intelligent UI/UX Design Comparison Tool using image processing to automate visual consistency checks across web platforms."
  },
  {
    company: "PES University, Bengaluru",
    role: "B.Tech, Electronics and Communication Engineering",
    period: "2020 - 2024",
    description: "Graduated with a foundation in signal processing and estimation theory, alongside three IEEE publications."
  }
];

const ACHIEVEMENTS = [
  {
    title: "Winners of Terrathon",
    org: "Alcoding Club of PESU",
    date: "March 2022",
    description: "Won among 100 participating teams. Developed a stand-alone water quality check which determines the potability of water samples in real time using pH, Turbidity, and TDS sensors."
  },
  {
    title: "2nd Runner Up of Hackezee",
    org: "ECE Department of PESU",
    date: "October 2022",
    description: "Developed an ML model for waste segregation (Wet, Dry, E-waste, Medical) and a robotic arm with pick-and-place mechanism using servo motors."
  },
  {
    title: "Winners of Robofest 2.0",
    org: "IEEE RAS Club of PESU",
    date: "November 2022",
    description: "Created an online simulation of a robotic arm for object pick-and-drop at defined coordinates using ROS and Gazebo."
  },
  {
    title: "Top 6 in Robofest",
    org: "IEEE RAS Club of PESU",
    date: "November 2021",
    description: "Designed a Line following robot with aruco marker scanning using ROS during a 24hr hackathon."
  },
  {
    title: "Sports & Arts",
    org: "PESU & School",
    date: "Ongoing",
    description: "Winners of Inter Department Badminton (B.Tech, 11th & 12th). Represented School for Throwball, Hockey and won tournaments. Part of The Frank Anthony Public School Band."
  }
];

const HOBBY_IMAGES = [
  { src: "/hobbies/trekking.png", alt: "Trekking" },
  { src: "/hobbies/meditation.png", alt: "Meditation" },
  { src: "/hobbies/cooking.png", alt: "Cooking" },
  { src: "/hobbies/band.png", alt: "School Band" },
  { src: "/hobbies/singing1.png", alt: "Singing Performance" },
  { src: "/hobbies/singing2.png", alt: "Solo Singing" },
];

const PROJECTS = [
  {
    title: "AI Call-Center Voice Agent",
    description: "Voice agent for Gilbarco's support calls, grounded in operational SOPs through RAG. Compared a real-time model with a cascaded STT–LLM–TTS pipeline, which reached about 90% accuracy in call testing.",
    tags: ["Voice AI", "RAG", "Azure OpenAI Realtime", "Pipecat", "Python"]
  },
  {
    title: "AI Resume Screener",
    description: "Backend workflows that process candidate profiles and evaluate resumes against job descriptions, with external API integrations and concurrent execution.",
    tags: ["AI", "Python", "Bot Framework", "REST APIs"]
  },
  {
    title: "AI-Powered GPWS for Aircraft",
    description: "An intelligent Ground Proximity Warning System for aircraft and helicopters. Fuses multiple sensors with Extended Kalman Filters for real-time terrain alerts, with an offline mobile app that needs no network.",
    tags: ["AI", "RTOS", "C++", "Robotics", "React Native"]
  },
  {
    title: "Real-Time Number Plate Recognition",
    description: "Computer vision pipeline that reads vehicle number plates in real time, backed by a lightweight C++ TIFF image-processing library for embedded vision.",
    tags: ["Computer Vision", "Deep Learning", "C++", "Edge AI"]
  },
  {
    title: "Autonomous Pick & Place Arm",
    description: "Self-learning robotic arm using YOLOv5 for intelligent object classification. Features a master-slave configuration with high-precision pick and place capabilities.",
    tags: ["AI", "YOLOv5", "Computer Vision", "Robotics", "Python"]
  },
  {
    title: "Intelligent Fire Detection",
    description: "Neural-based fire detection model deployed on ESP32. Uses custom image processing algorithms for robust detection in high-stakes environments like rockets.",
    tags: ["AI", "Embedded", "C++", "Image Processing", "IoT"]
  },
  {
    title: "S-Band Satellite Decoder",
    description: "TCS-funded research into automated demodulation and decoding of satellite telemetry. Leverages SDR and custom signal processing scripts for satellite tracking.",
    tags: ["Signal Processing", "SDR", "GNU Radio", "SatCom"]
  },
  {
    title: "Gesture-Controlled AI DJ",
    description: "Computer vision application for real-time music manipulation via hand tracking. Uses AI to map complex gestures to audio parameters.",
    tags: ["AI", "Computer Vision", "Python", "HCI"]
  },
  {
    title: "Smart Fruit Quality Analyzer",
    description: "Computer vision pipeline for fruit classification and automated procurement. Uses deep learning to assess quality and Selenium for process automation.",
    tags: ["AI", "Deep Learning", "Python", "Selenium"]
  },
  {
    title: "CNC Handwriting Machine",
    description: "Robotic writing system converting digital inputs into precise handwriting. Uses Python for trajectory generation and coordinate transformation.",
    tags: ["Robotics", "Python", "Arduino", "Raspberry Pi"]
  },
  {
    title: "Real-time Object Detection",
    description: "Robust 10-class object detection system built with TensorFlow and YOLOv5. Optimized for high-accuracy inference with custom-trained datasets.",
    tags: ["AI", "TensorFlow", "YOLOv5", "Deep Learning"]
  }
];

const PUBLICATIONS = [
  {
    title: "Design of a Real-Time Tracking and Telemetry Parsing System for S-band Satellites",
    journal: "2023 IEEE Asia-Pacific Conference on Geoscience, Electronics and Remote Sensing Technology (AGERS)",
    link: "https://ieeexplore.ieee.org/abstract/document/10490573",
    description: "Explores SDR-based ground station monitoring and telemetry parsing for S-band satellite communications."
  },
  {
    title: "GNU Radio based Satellite Communication Tool",
    journal: "2024 IEEE Space, Aerospace and Defence Conference (SPACE)",
    link: "https://ieeexplore.ieee.org/abstract/document/10668338",
    description: "Focuses on developing open-source satellite communication tools for decoding and parsing telemetry."
  },
  {
    title: "Automated Handwriting Machine",
    journal: "2023 IEEE 8th International Conference for Convergence in Technology (I2CT)",
    link: "https://ieeexplore.ieee.org/abstract/document/10126330",
    description: "Presents the design and implementation of a CNC-based robotic system for high-accuracy handwriting reproduction."
  }
];

export default function Home() {
  const [currentHobby, setCurrentHobby] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHobby((prev) => (prev + 1) % HOBBY_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative px-4 pt-20">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] -z-10" />

        <div className="container max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 mb-6 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary">
              Forward Deployed AI Engineer
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
              Deploying <br />
              <span className="text-gradient-primary">Intelligent Systems</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Hello, I'm Deekshitha K G. I build voice agents, RAG systems and edge AI for real-world problems, from rapid prototype to integration and testing.
            </p>
            <div className="flex gap-4">
              <ScrollLink to="projects" smooth={true} duration={500} offset={-100}>
                <button className="px-8 py-4 bg-primary hover:bg-primary/90 rounded-xl font-semibold text-white transition-all hover:scale-105 flex items-center gap-2">
                  See My Work <ArrowRight className="w-4 h-4" />
                </button>
              </ScrollLink>
              <ScrollLink to="contact" smooth={true} duration={500} offset={-100}>
                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-white transition-all">
                  Get in Touch
                </button>
              </ScrollLink>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-blue-500/30 rounded-full blur-3xl" />
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="glass-card p-6 rounded-2xl animate-[float_6s_ease-in-out_infinite]">
                    <Mic className="w-10 h-10 text-pink-400 mb-2" />
                    <h3 className="font-bold text-white">Voice Agents</h3>
                    <p className="text-xs text-muted-foreground">Speech, LLMs & Realtime</p>
                  </div>
                  <div className="glass-card p-6 rounded-2xl animate-[float_7s_ease-in-out_infinite_1s]">
                    <Eye className="w-10 h-10 text-blue-400 mb-2" />
                    <h3 className="font-bold text-white">Vision AI</h3>
                    <p className="text-xs text-muted-foreground">Real-Time Recognition</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="glass-card p-6 rounded-2xl animate-[float_5s_ease-in-out_infinite_0.5s]">
                    <MessageSquare className="w-10 h-10 text-primary mb-2" />
                    <h3 className="font-bold text-white">LLMs & RAG</h3>
                    <p className="text-xs text-muted-foreground">Grounded in Real Documents</p>
                  </div>
                  <div className="glass-card p-6 rounded-2xl animate-[float_8s_ease-in-out_infinite_1.5s]">
                    <Cpu className="w-10 h-10 text-green-400 mb-2" />
                    <h3 className="font-bold text-white">Edge AI</h3>
                    <p className="text-xs text-muted-foreground">On-Device Intelligence</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-secondary/20 overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionHeading title="About Me" subtitle="Taking AI from prototype to the place it is needed" center />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="glass-card p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  I am an <span className="text-primary font-semibold">Forward Deployed AI Engineer</span> who works close to the problem: understanding how people operate, prototyping quickly, and integrating AI into the systems they already use.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My work spans voice agents, RAG and LLM workflows, computer vision and multimodal AI, with roots in robotics, signal processing and embedded systems. I adapt quickly to new domains, from customer support and recruitment to aviation and satellites.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-6 rounded-2xl text-center">
                  <h4 className="text-3xl font-bold text-white mb-1">2+</h4>
                  <p className="text-sm text-muted-foreground">Years in AI/Robotics</p>
                </div>
                <div className="glass-card p-6 rounded-2xl text-center">
                  <h4 className="text-3xl font-bold text-white mb-1">12+</h4>
                  <p className="text-sm text-muted-foreground">Intelligent Systems</p>
                </div>
                <div className="glass-card p-6 rounded-2xl text-center">
                  <h4 className="text-3xl font-bold text-white mb-1">3</h4>
                  <p className="text-sm text-muted-foreground">IEEE Publications</p>
                </div>
                <div className="glass-card p-6 rounded-2xl text-center">
                  <h4 className="text-3xl font-bold text-white mb-1">100%</h4>
                  <p className="text-sm text-muted-foreground">Innovation Driven</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="glass-card p-8 rounded-3xl">
                <div className="flex items-center gap-3 mb-6">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                  <h3 className="text-2xl font-bold text-white">Achievements</h3>
                </div>
                <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-white/10">
                  {ACHIEVEMENTS.map((ach, i) => (
                    <div key={i} className="border-l-2 border-primary/30 pl-4 py-1">
                      <h4 className="font-bold text-white">{ach.title}</h4>
                      <p className="text-xs text-primary/80 mb-1">{ach.org} • {ach.date}</p>
                      <p className="text-sm text-muted-foreground">{ach.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="py-24 bg-secondary/10">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionHeading title="Beyond the Code" subtitle="Recharging through creativity and exploration" center />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex flex-wrap gap-4">
                {["Trekking", "Amateur Singing", "Cooking", "Travelling", "Meditation"].map((hobby) => (
                  <span key={hobby} className="px-6 py-3 rounded-full bg-white/5 border border-white/10 font-medium text-white/90">
                    {hobby}
                  </span>
                ))}
              </div>
              <p className="text-xl text-muted-foreground italic leading-relaxed">
                "Maintaining a balance between technical rigour and personal creativity is where I find my greatest inspiration."
              </p>
            </div>

            <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentHobby}
                  src={HOBBY_IMAGES[currentHobby].src}
                  alt={HOBBY_IMAGES[currentHobby].alt}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 1 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm font-medium tracking-widest uppercase opacity-80 mb-1">Current Focus</p>
                <h4 className="text-2xl font-bold">{HOBBY_IMAGES[currentHobby].alt}</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionHeading title="Technical Expertise" subtitle="From LLMs and voice to vision and the edge" center />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-6 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors group"
              >
                <div className="p-3 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
                  {skill.icon}
                </div>
                <span className="font-medium text-center">{skill.name}</span>
                <span className="text-xs text-muted-foreground text-center leading-relaxed">{skill.detail}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-secondary/20">
        <div className="container max-w-5xl mx-auto px-4">
          <SectionHeading title="Professional Journey" />
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
            {EXPERIENCE.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 md:pl-12 group"
              >
                <div className="absolute left-0 top-1.5 mt-1.5 h-3 w-3 rounded-full border border-primary bg-background group-hover:bg-primary transition-colors" />
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                  <h3 className="text-xl font-bold font-display text-white">{job.role}</h3>
                  <span className="text-primary font-medium">@ {job.company}</span>
                  <span className="text-sm text-muted-foreground md:ml-auto">{job.period}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed max-w-3xl">
                  {job.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionHeading title="Projects" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={index}
                index={index}
                {...project}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-24 bg-secondary/20">
        <div className="container max-w-5xl mx-auto px-4">
          <SectionHeading title="Research & Publications" subtitle="IEEE contributions to Robotics and Satellite Communication" center />
          
          <div className="grid grid-cols-1 gap-6">
            {PUBLICATIONS.map((pub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-primary/50 transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                      {pub.title}
                    </h3>
                    <p className="text-primary/80 font-medium mb-3 text-sm">
                      {pub.journal}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {pub.description}
                    </p>
                  </div>
                  <a 
                    href={pub.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-medium text-white transition-all whitespace-nowrap"
                  >
                    Read on IEEE Xplore <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionHeading title="Contact" center />
          <div className="max-w-3xl mx-auto">
            <p className="text-muted-foreground mb-12 text-lg text-center leading-relaxed">
              I'm always looking for ambitious problems to solve with AI. Let's build something intelligent together.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a href="mailto:deekkshitha02@gmail.com" className="flex flex-col items-center text-center gap-4 text-white hover:text-primary transition-all p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 group">
                <div className="p-4 rounded-full bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                  <Mail className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email Me</p>
                  <p className="font-semibold text-lg">deekkshitha02@gmail.com</p>
                </div>
              </a>
              
              <a href="https://www.linkedin.com/in/deekshitha-kg-87b5421a7/" target="_blank" rel="noreferrer" className="flex flex-col items-center text-center gap-4 text-white hover:text-primary transition-all p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 group">
                <div className="p-4 rounded-full bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                  <Linkedin className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">LinkedIn</p>
                  <p className="font-semibold text-lg">Deekshitha K G</p>
                </div>
              </a>

              <div className="flex flex-col items-center text-center gap-4 text-white p-8 rounded-3xl bg-white/5 border border-white/10 group">
                <div className="p-4 rounded-full bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="font-semibold text-lg">Bangalore, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Deekshitha K G. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
