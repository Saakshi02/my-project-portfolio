import React, { useState, useEffect, useRef } from "react";
import {
  Code,
  Briefcase,
  Award,
  Mail,
  Phone,
  Linkedin,
  Github,
  ChevronRight,
  Terminal,
  Sparkles,
  Rocket,
  TrendingUp,
  Zap,
  Star,
  Coffee,
  Database,
  Layers,
  GitBranch,
  Download,
  Menu,
  X,
  ArrowUp,
  ChevronDown,
} from "lucide-react";

const Portfolio = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [particles, setParticles] = useState([]);
  const sectionRefs = useRef({});

  useEffect(() => {
    // Initialize particles
    const initialParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
    }));
    setParticles(initialParticles);

    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowScrollTop(window.scrollY > 500);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Sakshi-Resume-4.5YOE.pdf";
    link.download = "Sakshi_Senior_Frontend_Developer_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const skills = [
    { name: "React.js", level: 95, color: "#61DAFB" },
    { name: "Next.js", level: 90, color: "#000000" },
    { name: "React Native", level: 88, color: "#61DAFB" },
    { name: "TypeScript", level: 92, color: "#3178C6" },
    { name: "Node.js", level: 85, color: "#339933" },
    { name: "MongoDB", level: 80, color: "#47A248" },
    { name: "GraphQL", level: 82, color: "#E10098" },
    { name: "AWS", level: 78, color: "#FF9900" },
  ];

  const experience = [
    {
      role: "Frontend Developer",
      company: "First Living Spaces (TCG Company)",
      period: "Nov 2023 – Present",
      achievements: [
        "Reduced mobile app size by 25% and improved performance by 30%",
        "Architected Yukio platform from scratch using Next.js and React Native",
        "Mentored 3 junior developers and established coding standards",
        "Implemented deep linking, push notifications, and payment integration",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "Daffodil Software",
      period: "Apr 2021 – Nov 2023",
      achievements: [
        "Built internal component library reducing development time by 20%",
        "Developed responsive applications across healthcare and productivity domains",
        "Led Agile sprints ensuring timely delivery and stakeholder alignment",
      ],
    },
  ];

  const projects = [
    {
      name: "Yukio",
      desc: "Premium residential management platform with web admin and mobile app",
      tech: ["Next.js", "React Native", "TypeScript", "NestJS", "MongoDB"],
      icon: <Rocket className="w-6 h-6" />,
      color: "#FF6B6B",
    },
    {
      name: "Uncomplicate",
      desc: "Task management app with offline support published on App Store & Play Store",
      tech: ["React", "React Native", "Push Notifications"],
      icon: <Terminal className="w-6 h-6" />,
      color: "#4ECDC4",
    },
    {
      name: "Locomo",
      desc: "Agile project management tool with customizable workflows",
      tech: ["React", "Sprint Dashboards", "Team Collaboration"],
      icon: <TrendingUp className="w-6 h-6" />,
      color: "#FFE66D",
    },
  ];

  const stats = [
    {
      label: "Years Experience",
      value: "4.5+",
      icon: <Coffee className="w-8 h-8" />,
    },
    {
      label: "Performance Gain",
      value: "30%",
      icon: <Zap className="w-8 h-8" />,
    },
    {
      label: "App Size Reduction",
      value: "25%",
      icon: <TrendingUp className="w-8 h-8" />,
    },
    {
      label: "Dev Time Saved",
      value: "20%",
      icon: <Star className="w-8 h-8" />,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
      </div>

      {/* Floating Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-30 animate-float-particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${20 + particle.id}s`,
              animationDelay: `${particle.id * 0.1}s`,
            }}
          />
        ))}
      </div>

      {/* Spotlight Effect following cursor */}
      <div
        className="fixed w-96 h-96 rounded-full pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)",
          left: `${mousePosition.x - 192}px`,
          top: `${mousePosition.y - 192}px`,
          transition: "all 0.3s cubic-bezier(0.075, 0.82, 0.165, 1)",
        }}
      />

      {/* Custom Cursor */}
      <div
        className="fixed w-10 h-10 border-2 border-cyan-400 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-150"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-ping opacity-75"></div>
      </div>
      <div
        className="fixed w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-50"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-xl z-40 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold relative group">
            <span className="relative z-10 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
              &lt;Sakshi/&gt;
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["About", "Skills", "Experience", "Projects", "Contact"].map(
              (item, idx) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative group text-gray-300 hover:text-white transition-colors duration-300"
                >
                  <span className="relative z-10">{item}</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                </a>
              )
            )}
            <button
              onClick={handleDownloadResume}
              className="relative group px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-medium overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Resume
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          <button
            className="md:hidden text-cyan-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/5 animate-slide-down">
            <div className="px-6 py-4 space-y-4">
              {["About", "Skills", "Experience", "Projects", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                )
              )}
              <button
                onClick={() => {
                  handleDownloadResume();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-medium w-full justify-center"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-lg shadow-cyan-500/50 z-40 hover:scale-110 transition-transform duration-300 animate-bounce-in"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Hero Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center relative px-6 pt-20"
      >
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div className="space-y-8 animate-fade-in-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-slow"></div>
                <span className="text-sm text-gray-300">
                  Available for opportunities
                </span>
              </div>

              <div>
                <h1 className="text-6xl md:text-8xl font-bold mb-4">
                  <span className="text-gray-500 text-3xl block mb-2 animate-slide-down">
                    Hello, I'm
                  </span>
                  <span className="relative inline-block">
                    <span className="relative z-10 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
                      Sakshi
                    </span>
                    <span className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 blur-2xl opacity-30 animate-pulse-glow"></span>
                  </span>
                </h1>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 mt-4 animate-slide-up">
                  Senior Frontend Developer
                </h2>
                <p
                  className="text-xl text-gray-400 leading-relaxed animate-fade-in"
                  style={{ animationDelay: "0.3s" }}
                >
                  Crafting exceptional digital experiences with{" "}
                  <span className="text-cyan-400 font-semibold">React.js</span>,
                  <span className="text-blue-400 font-semibold"> Next.js</span>,
                  and
                  <span className="text-purple-400 font-semibold">
                    {" "}
                    React Native
                  </span>
                  . Passionate about performance optimization and pixel-perfect
                  implementations.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-4 animate-fade-in"
                style={{ animationDelay: "0.5s" }}
              >
                <a
                  href="#contact"
                  className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-medium overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Let's Connect
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
                <button
                  onClick={handleDownloadResume}
                  className="px-8 py-4 border-2 border-cyan-500 rounded-lg font-medium hover:bg-cyan-500/10 transition-all duration-300 flex items-center gap-2 group"
                >
                  <Download className="w-5 h-5 group-hover:animate-bounce" />
                  Download CV
                </button>
              </div>

              <div
                className="flex gap-4 animate-fade-in"
                style={{ animationDelay: "0.7s" }}
              >
                {[
                  {
                    icon: Mail,
                    href: "mailto:sikkasakshi2@gmail.com",
                    color: "cyan",
                  },
                  {
                    icon: Linkedin,
                    href: "https://www.linkedin.com/in/sakshi-sikka-062a50170/",
                    color: "blue",
                  },
                  { icon: Github, href: "#", color: "purple" },
                  { icon: Phone, href: "tel:9205578316", color: "green" },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target={social.icon === Linkedin ? "_blank" : undefined}
                    rel={
                      social.icon === Linkedin
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={`p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:border-${social.color}-500/50 hover:bg-white/10 transition-all duration-300 group hover:scale-110 hover:-rotate-6`}
                  >
                    <social.icon
                      className={`w-6 h-6 text-${social.color}-400 group-hover:scale-110 transition-transform`}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side - Profile Image */}
            <div className="flex justify-center animate-fade-in-right">
              <div className="relative group">
                {/* Multiple rotating rings */}
                <div className="absolute inset-0 rounded-full animate-spin-slow">
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-400 border-r-blue-500"></div>
                </div>
                <div className="absolute inset-4 rounded-full animate-spin-reverse">
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-b-purple-500 border-l-pink-500"></div>
                </div>

                {/* Glowing effect */}
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 animate-pulse-glow"></div>

                {/* Main image container */}
                <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-black shadow-2xl group-hover:scale-105 transition-transform duration-500">
                  <div className="w-full h-full bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
                    <span className="relative text-9xl font-bold text-white/95 z-10">
                      S
                    </span>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-6 -right-6 px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl shadow-xl animate-float-badge">
                  <span className="text-sm font-bold flex items-center gap-2">
                    <Star className="w-5 h-5" fill="currentColor" />
                    4.5+ Years
                  </span>
                </div>
                <div
                  className="absolute -bottom-6 -left-6 px-5 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl shadow-xl animate-float-badge"
                  style={{ animationDelay: "1s" }}
                >
                  <span className="text-sm font-bold flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    Senior Dev
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 text-cyan-400" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="group relative p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-500 hover:scale-110 hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex justify-center mb-4 text-cyan-400 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-3 text-center">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        ref={(el) => (sectionRefs.current.skills = el)}
        className="py-32 px-6 relative"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2
              className={`text-6xl font-bold mb-6 transition-all duration-1000 ${
                visibleSections.skills
                  ? "animate-slide-up"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Technical Arsenal
              </span>
            </h2>
            <p className="text-gray-400 text-xl">Technologies I master</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className={`group relative p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-500 ${
                  visibleSections.skills ? "animate-slide-in-left" : "opacity-0"
                }`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-semibold text-white">
                    {skill.name}
                  </span>
                  <span className="text-cyan-400 font-bold">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full relative overflow-hidden transition-all duration-1000"
                    style={{
                      width: visibleSections.skills ? `${skill.level}%` : "0%",
                      transitionDelay: `${idx * 0.1}s`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        ref={(el) => (sectionRefs.current.experience = el)}
        className="py-32 px-6 relative"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2
              className={`text-6xl font-bold mb-6 transition-all duration-1000 ${
                visibleSections.experience
                  ? "animate-slide-up"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                Journey & Milestones
              </span>
            </h2>
            <p className="text-gray-400 text-xl">My professional evolution</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500"></div>

            <div className="space-y-16">
              {experience.map((exp, idx) => (
                <div
                  key={idx}
                  className={`relative ${
                    idx % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2 md:ml-auto"
                  } ${
                    visibleSections.experience
                      ? "animate-slide-in-right"
                      : "opacity-0"
                  }`}
                  style={{ animationDelay: `${idx * 0.2}s` }}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute top-8 ${
                      idx % 2 === 0 ? "md:right-0" : "md:left-0"
                    } left-0 md:translate-x-1/2 w-6 h-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full border-4 border-black z-10`}
                  >
                    <div className="absolute inset-0 rounded-full animate-ping bg-cyan-500 opacity-75"></div>
                  </div>

                  <div className="ml-12 md:ml-0 md:mr-12 group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 hover:scale-105">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                        <Briefcase className="w-7 h-7" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-gray-400">
                          <span className="font-semibold text-purple-400">
                            {exp.company}
                          </span>
                          <span>•</span>
                          <span>{exp.period}</span>
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-gray-300"
                        >
                          <ChevronRight className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        ref={(el) => (sectionRefs.current.projects = el)}
        className="py-32 px-6 relative"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2
              className={`text-6xl font-bold mb-6 transition-all duration-1000 ${
                visibleSections.projects
                  ? "animate-slide-up"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                Featured Work
              </span>
            </h2>
            <p className="text-gray-400 text-xl">
              Projects that make an impact
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 hover:-translate-y-4 overflow-hidden ${
                  visibleSections.projects ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 p-8">
                  <div
                    className="p-5 rounded-xl w-fit mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-2xl"
                    style={{ backgroundColor: project.color }}
                  >
                    <div className="text-white">{project.icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-xs text-gray-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-500 opacity-10 rounded-bl-full group-hover:scale-150 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        ref={(el) => (sectionRefs.current.contact = el)}
        className="py-32 px-6 relative"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`text-6xl font-bold mb-8 transition-all duration-1000 ${
              visibleSections.contact ? "animate-scale-in" : "opacity-0"
            }`}
          >
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Let's Create Together
            </span>
          </h2>
          <p className="text-2xl text-gray-400 mb-16">
            Open to relocation and exciting opportunities
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Mail,
                text: "sikkasakshi2@gmail.com",
                href: "mailto:sikkasakshi2@gmail.com",
                label: "Email",
              },
              {
                icon: Phone,
                text: "+91 9205578316",
                href: "tel:9205578316",
                label: "Phone",
              },
              {
                icon: Linkedin,
                text: "Connect on LinkedIn",
                href: "https://www.linkedin.com/in/sakshi-sikka-062a50170/",
                label: "LinkedIn",
              },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target={item.icon === Linkedin ? "_blank" : undefined}
                rel={item.icon === Linkedin ? "noopener noreferrer" : undefined}
                className={`group relative p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-500 hover:scale-110 hover:-translate-y-2 ${
                  visibleSections.contact ? "animate-slide-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <item.icon className="w-8 h-8 text-cyan-400 mx-auto mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                  <div className="text-sm text-gray-500 mb-2">{item.label}</div>
                  <div className="text-gray-300 font-medium">{item.text}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="text-gray-400 text-lg">
            <p className="flex items-center justify-center gap-2">
              📍 Based in{" "}
              <span className="text-cyan-400 font-semibold">
                Gurugram, India
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gray-400 mb-2">
            © 2025 Sakshi. Crafted with passion and precision.
          </p>
          <p className="text-gray-500 text-sm">
            Built with React, Tailwind CSS, and lots of ☕
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes float-particle {
          0%,
          100% {
            transform: translate(0, 0) rotate(0deg);
          }
          33% {
            transform: translate(30px, -30px) rotate(120deg);
          }
          66% {
            transform: translate(-20px, 20px) rotate(240deg);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes pulse-glow {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes float-badge {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .animate-spin-reverse {
          animation: spin-reverse 6s linear infinite;
        }

        .animate-float-badge {
          animation: float-badge 3s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in-left {
          animation: fade-in-left 1s ease-out forwards;
        }

        .animate-fade-in-right {
          animation: fade-in-right 1s ease-out forwards;
        }

        .animate-slide-down {
          animation: slide-down 0.5s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out forwards;
        }

        .animate-scale-in {
          animation: scale-in 0.8s ease-out forwards;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)
            forwards;
        }

        .animate-float-particle {
          animation: float-particle 20s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
