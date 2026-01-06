import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Cpu, 
  Code, 
  Brain, 
  Wifi, 
  Radio, 
  Eye, 
  Server,
  Terminal,
  Database,
  ArrowRight
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

const SKILLS = [
  { name: "Robotics & ROS", icon: <Cpu className="w-5 h-5 text-blue-400" /> },
  { name: "Computer Vision", icon: <Eye className="w-5 h-5 text-purple-400" /> },
  { name: "Machine Learning", icon: <Brain className="w-5 h-5 text-pink-400" /> },
  { name: "IoT & Embedded", icon: <Wifi className="w-5 h-5 text-green-400" /> },
  { name: "Signal Processing", icon: <Radio className="w-5 h-5 text-yellow-400" /> },
  { name: "React Native", icon: <Code className="w-5 h-5 text-cyan-400" /> },
  { name: "Python & C++", icon: <Terminal className="w-5 h-5 text-orange-400" /> },
  { name: "Backend Dev", icon: <Server className="w-5 h-5 text-red-400" /> },
];

const EXPERIENCE = [
  {
    company: "Inferigence Quotient",
    role: "Robotics Engineer",
    period: "July 2024 - Dec 2025",
    description: "Developed GPWS for aircraft simulation, configured RTOS for embedded systems, implemented Extended Kalman Filter (EKF) for sensor fusion, and built a cross-platform React Native mobile app."
  },
  {
    company: "Inferigence Quotient",
    role: "Robotics Engineer Intern",
    period: "Feb 2024 - June 2024",
    description: "Designed Aruco bot for precision navigation and developed an Automatic License Plate Recognition (ALPR) system using computer vision."
  },
  {
    company: "ProsePinnacle",
    role: "Chief Technology Officer",
    period: "Nov 2023 - Present",
    description: "Founding team member responsible for technical strategy, product roadmap, and overseeing the development of core technology infrastructure."
  },
  {
    company: "Moonraft Innovation Labs",
    role: "Intern",
    period: "May 2022 - Aug 2022",
    description: "Created a comprehensive UI/UX Design Comparison Tool to streamline design review processes and improve team collaboration."
  }
];

const PROJECTS = [
  {
    title: "Pick & Place Robotic Arm",
    description: "A 4-DOF robotic arm capable of identifying objects using YOLO object detection and sorting them based on classification.",
    tags: ["Robotics", "Python", "YOLO", "OpenCV", "Arduino"]
  },
  {
    title: "Fire Detection System",
    description: "IoT-based fire detection using ESP32-CAM and image processing algorithms to send real-time alerts.",
    tags: ["IoT", "ESP32", "Image Processing", "C++"]
  },
  {
    title: "Fruit Ordering System",
    description: "Automated ordering system using computer vision to identify fruit quality and type, integrated with a web interface.",
    tags: ["Python", "Selenium", "OpenCV", "Web Dev"]
  },
  {
    title: "Automated Writing Machine",
    description: "CNC-based writing machine controlled via Arduino and Raspberry Pi, capable of converting digital text to handwriting.",
    tags: ["CNC", "Arduino", "Raspberry Pi", "G-Code"]
  },
  {
    title: "Virtual Music Controller",
    description: "AI-powered gesture control system for music playback manipulation using hand tracking.",
    tags: ["AI", "MediaPipe", "Python", "HCI"]
  },
  {
    title: "S-Band Telemetry Decoder",
    description: "Software-defined radio tool for decoding real-time satellite telemetry data from S-band transmissions.",
    tags: ["SDR", "GNU Radio", "Signal Processing", "SatCom"]
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative px-4 pt-20">
        {/* Abstract Background Blobs */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] -z-10" />

        <div className="container max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 mb-6 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary">
              Robotics Engineer & Developer
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
              Hello, I'm <br />
              <span className="text-gradient-primary">Deekshitha K G</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Passionate to research, solve problems and implement them in daily life. 
              Specializing in Robotics, Embedded Systems, and AI.
            </p>
            <div className="flex gap-4">
              <ScrollLink to="projects" smooth={true} duration={500} offset={-100}>
                <button className="px-8 py-4 bg-primary hover:bg-primary/90 rounded-xl font-semibold text-white transition-all hover:scale-105 flex items-center gap-2">
                  View My Work <ArrowRight className="w-4 h-4" />
                </button>
              </ScrollLink>
              <ScrollLink to="contact" smooth={true} duration={500} offset={-100}>
                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-white transition-all">
                  Contact Me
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
            {/* 3D-ish floating elements representation */}
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-blue-500/30 rounded-full blur-3xl" />
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="glass-card p-6 rounded-2xl animate-[float_6s_ease-in-out_infinite]">
                    <Cpu className="w-10 h-10 text-primary mb-2" />
                    <h3 className="font-bold">Embedded</h3>
                    <p className="text-xs text-muted-foreground">RTOS & Firmware</p>
                  </div>
                  <div className="glass-card p-6 rounded-2xl animate-[float_7s_ease-in-out_infinite_1s]">
                    <Eye className="w-10 h-10 text-blue-400 mb-2" />
                    <h3 className="font-bold">Vision</h3>
                    <p className="text-xs text-muted-foreground">Object Detection</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="glass-card p-6 rounded-2xl animate-[float_5s_ease-in-out_infinite_0.5s]">
                    <Brain className="w-10 h-10 text-pink-400 mb-2" />
                    <h3 className="font-bold">AI & ML</h3>
                    <p className="text-xs text-muted-foreground">Neural Networks</p>
                  </div>
                  <div className="glass-card p-6 rounded-2xl animate-[float_8s_ease-in-out_infinite_1.5s]">
                    <Wifi className="w-10 h-10 text-green-400 mb-2" />
                    <h3 className="font-bold">IoT</h3>
                    <p className="text-xs text-muted-foreground">Smart Systems</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-secondary/20">
        <div className="container max-w-4xl mx-auto px-4">
          <SectionHeading title="About Me" subtitle="My journey into the world of technology" center />
          
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I am a Robotics Engineer with a B.Tech in Electronics and Communication Engineering from PES University.
              My passion lies at the intersection of hardware and software—building intelligent systems that interact with the physical world.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              With professional experience in RTOS, Computer Vision, and Full Stack Development, I enjoy tackling complex challenges
              ranging from satellite telemetry decoding to automated robotic systems. I thrive in environments that require continuous learning and innovation.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/10">
              <div className="text-center">
                <h4 className="text-3xl font-bold text-white mb-1">2+</h4>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="text-center">
                <h4 className="text-3xl font-bold text-white mb-1">10+</h4>
                <p className="text-sm text-muted-foreground">Projects Built</p>
              </div>
              <div className="text-center">
                <h4 className="text-3xl font-bold text-white mb-1">3</h4>
                <p className="text-sm text-muted-foreground">Publications</p>
              </div>
              <div className="text-center">
                <h4 className="text-3xl font-bold text-white mb-1">100%</h4>
                <p className="text-sm text-muted-foreground">Commitment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionHeading title="Technical Arsenal" subtitle="Tools and technologies I work with" center />
          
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-secondary/20">
        <div className="container max-w-5xl mx-auto px-4">
          <SectionHeading title="Work Experience" />
          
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
                {/* Timeline Dot */}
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
          <SectionHeading title="Featured Projects" subtitle="A selection of my technical endeavors" />
          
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
      <section id="publications" className="py-24">
        <div className="container max-w-5xl mx-auto px-4">
          <SectionHeading title="Research & Publications" subtitle="Academic contributions to robotics and signal processing" center />
          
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
                    Read Paper <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-secondary/20">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <SectionHeading title="Let's Connect" subtitle="Have a project in mind or want to discuss robotics?" />
              <p className="text-muted-foreground mb-8 text-lg">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              
              <div className="space-y-6">
                <a href="mailto:deekkshitha02@gmail.com" className="flex items-center gap-4 text-white hover:text-primary transition-colors p-4 rounded-xl bg-white/5 hover:bg-white/10">
                  <div className="p-3 rounded-full bg-primary/20 text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email Me</p>
                    <p className="font-medium">deekkshitha02@gmail.com</p>
                  </div>
                </a>
                
                <a href="https://www.linkedin.com/in/deekshitha-kg-87b5421a7/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-white hover:text-primary transition-colors p-4 rounded-xl bg-white/5 hover:bg-white/10">
                  <div className="p-3 rounded-full bg-primary/20 text-primary">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                    <p className="font-medium">Deekshitha K G</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-white p-4 rounded-xl bg-white/5">
                  <div className="p-3 rounded-full bg-primary/20 text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">Bangalore, India</p>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm />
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
