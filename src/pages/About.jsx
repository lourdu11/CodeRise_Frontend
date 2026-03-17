import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Target, Eye, Users, Award, Linkedin, Github, Twitter, Globe, MessageSquare } from 'lucide-react';

const team = [
  { 
    name: "Alex Rivers", 
    role: "Chief Executive Architect", 
    skills: ["Architecture", "Strategy", "Venture"], 
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    socials: { linkedin: "#", github: "#", twitter: "#" }
  },
  { 
    name: "Sarah Chen", 
    role: "Chief Technology Architect", 
    skills: ["Fullstack", "AI", "Scalability"], 
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    socials: { linkedin: "#", github: "#", twitter: "#" }
  },
  { 
    name: "Marcus Thorne", 
    role: "Design Director", 
    skills: ["UI/UX", "Motion", "Brand"], 
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    socials: { linkedin: "#", dribbble: "#", twitter: "#" }
  },
  { 
    name: "Elena Vance", 
    role: "Lead Developer", 
    skills: ["React", "Cloud", "Security"], 
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    socials: { linkedin: "#", github: "#", twitter: "#" }
  },
  { 
    name: "David Park", 
    role: "Product Manager", 
    skills: ["Growth", "Agile", "UGC"], 
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
    socials: { linkedin: "#", twitter: "#" }
  },
];

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20"
    >
      <Helmet>
        <title>About Us | CodeRise</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold font-outfit mb-6"
          >
            The Architects of <span className="gradient-text">CodeRise</span>
          </motion.h1>
          <p className="max-w-2xl mx-auto text-xl italic" style={{ color: 'var(--text-alt)' }}>
            "We don't just develop software; we architect the future."
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass p-10 rounded-3xl border-primary-blue/20"
          >
            <Target className="text-primary-blue mb-6" size={48} />
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="leading-relaxed text-lg" style={{ color: 'var(--text-alt)' }}>
              To empower visionaries with elite digital infrastructure that 
              harmonizes aesthetic brilliance with technical supremacy.
            </p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass p-10 rounded-3xl border-primary-purple/20"
          >
            <Eye className="text-primary-purple mb-6" size={48} />
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="leading-relaxed text-lg" style={{ color: 'var(--text-alt)' }}>
              To establish the global standard for digital excellence, where every 
              interaction is an experience and every deployment is a masterpiece.
            </p>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="mb-32">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Projects Delivered", value: "50+", icon: Award, color: "text-primary-blue" },
              { label: "Lines of Code", value: "1M+", icon: Users, color: "text-primary-purple" },
              { label: "Global Clients", value: "25+", icon: Globe, color: "text-primary-blue" },
              { label: "Innovation Awards", value: "12", icon: Target, color: "text-primary-purple" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl text-center group hover:border-primary-blue/30 transition-colors"
              >
                <stat.icon className={`${stat.color} mb-4 mx-auto group-hover:scale-110 transition-transform`} size={32} />
                <h4 className="text-4xl font-bold mb-2 font-outfit">{stat.value}</h4>
                <p className="text-sm font-medium opacity-60 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-32">
          <h2 className="text-4xl font-bold font-outfit text-center mb-16">Our Core <span className="gradient-text">Values</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Uncompromising Innovation", desc: "We don't follow trends; we define them through radical experimentation and engineering mastery.", icon: "🚀" },
              { title: "Strategic Transparency", desc: "Clear, honest communication and an open architectural process are the bedrock of our partnerships.", icon: "💎" },
              { title: "Cinematic Precision", desc: "Every pixel is deliberate, every interaction is curated, and every line of code is optimized for maximum impact.", icon: "🎬" }
            ].map((value, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-[2rem] border-white/5 hover:border-primary-blue/20 transition-all"
              >
                <div className="text-4xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="leading-relaxed" style={{ color: 'var(--text-alt)' }}>{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-32">
          <h2 className="text-4xl font-bold font-outfit text-center mb-16">Meet the <span className="gradient-text">Visionaries</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, index) => {
              const cardRef = React.useRef(null);
              
              const handleMouseMove = (e) => {
                const card = cardRef.current;
                const { left, top, width, height } = card.getBoundingClientRect();
                const x = (e.clientX - left) / width;
                const y = (e.clientY - top) / height;
                const rotateX = (y - 0.5) * 20;
                const rotateY = (x - 0.5) * -20;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
              };
              
              const handleMouseLeave = () => {
                cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  ref={cardRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="glass p-8 rounded-[2.5rem] text-center border-[var(--surface-border)] transition-all duration-200 ease-out group hover:shadow-2xl hover:shadow-primary-blue/10"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="relative inline-block mb-6" style={{ transform: 'translateZ(60px)' }}>
                    <div className="absolute inset-0 bg-gradient-main rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                    <div className="relative z-10 p-1 rounded-full bg-gradient-to-b from-white/20 to-transparent">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-32 h-32 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                      />
                    </div>
                    
                    {/* Social Hover Overlay */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-20">
                      {member.socials.linkedin && (
                        <a href={member.socials.linkedin} className="p-2 glass rounded-full hover:text-primary-blue transition-colors">
                          <Linkedin size={16} />
                        </a>
                      )}
                      {member.socials.github && (
                        <a href={member.socials.github} className="p-2 glass rounded-full hover:text-primary-purple transition-colors">
                          <Github size={16} />
                        </a>
                      )}
                      {member.socials.twitter && (
                        <a href={member.socials.twitter} className="p-2 glass rounded-full hover:text-primary-blue transition-colors">
                          <Twitter size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-1" style={{ transform: 'translateZ(40px)' }}>{member.name}</h3>
                  <p className="text-primary-blue font-medium mb-6 uppercase tracking-wider text-sm" style={{ transform: 'translateZ(30px)' }}>{member.role}</p>
                  
                  <div className="flex flex-wrap justify-center gap-2 mb-6" style={{ transform: 'translateZ(20px)' }}>
                    {member.skills.map((skill, i) => (
                      <span key={i} className="text-[10px] px-3 py-1 glass rounded-full font-medium" style={{ color: 'var(--text-alt)' }}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 glass rounded-xl text-sm font-bold hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                    style={{ transform: 'translateZ(10px)' }}
                  >
                    <MessageSquare size={16} />
                    View Bio
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Phase 17: Animated Timeline */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold font-outfit text-center mb-20">Our <span className="gradient-text">Journey</span></h2>
          <div className="relative border-l border-white/10 ml-4 md:ml-0 md:flex md:flex-col md:items-center">
            {[
              { year: "2023", title: "The Infrastructure Genesis", desc: "CodeRise was established with a singular mission: to redefine the digital frontier." },
              { year: "2024", title: "Global Expansion", desc: "Scaling our architectural reach and building products for a borderless market." },
              { year: "2025", title: "Future Frontiers", desc: "Leading the global shift towards immersive, cinematic digital realities." }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative mb-20 md:w-1/2 ${index % 2 === 0 ? 'md:mr-auto md:pr-10 text-left md:text-right' : 'md:ml-auto md:pl-10 text-left'}`}
              >
                <div className="absolute top-0 w-4 h-4 bg-primary-blue rounded-full -left-[21px] md:left-auto md:right-[-9px] ring-4 ring-primary-blue/20"></div>
                <span className="text-primary-blue font-bold text-xl mb-2 block">{item.year}</span>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="leading-relaxed" style={{ color: 'var(--text-alt)' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
