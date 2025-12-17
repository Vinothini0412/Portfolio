import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaPython, FaJava, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaReact, FaDatabase, FaArrowDown } from 'react-icons/fa';
import { SiSpringboot, SiHibernate, SiMysql, SiBootstrap } from 'react-icons/si';
import profileImage from '../assets/profile.png';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-900 text-white overflow-hidden font-sans selection:bg-pink-500 selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex flex-col justify-center items-center relative px-6 pt-20">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    {/* Animated Background Blobs */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"
                    />
                    <motion.div
                        animate={{
                            scale: [1, 1.5, 1],
                            x: [0, 100, 0],
                        }}
                        transition={{
                            duration: 25,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute top-[20%] right-[-10%] w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"
                    />
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            y: [0, -50, 0],
                        }}
                        transition={{
                            duration: 30,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"
                    />
                </div>

                <div className="z-10 text-center max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8 relative inline-block group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
                        <img
                            src={profileImage}
                            alt="Vinothini"
                            className="relative w-48 h-48 md:w-56 md:h-56 object-cover rounded-full border-4 border-white/10 shadow-2xl"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="mb-6"
                    >
                        <span className="px-4 py-2 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-300 text-sm font-medium tracking-wider uppercase backdrop-blur-sm">
                            Open to Work
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-8xl font-black mb-6 tracking-tight"
                    >
                        Hi, I'm <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">Vinothini</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl md:text-3xl text-gray-400 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
                    >
                        Full Stack Web Developer crafting user-friendly interfaces and robust backends powered by <span className="text-white font-medium">Python</span> & <span className="text-white font-medium">Java</span>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex justify-center flex-wrap gap-6 mb-16"
                    >
                        <SocialLink icon={<FaGithub />} href="https://github.com/VinothiniGit" label="GitHub" />
                        <SocialLink icon={<FaLinkedin />} href="https://www.linkedin.com/in/vinothini-chandrasekar" label="LinkedIn" />
                        <SocialLink icon={<FaEnvelope />} href="mailto:vinothini4122001@gmail.com" label="Email" />
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-500 cursor-pointer"
                    onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                >
                    <FaArrowDown size={24} />
                </motion.div>
            </section>

            {/* About Section */}
            <section id="about" className="py-20 bg-slate-900/50">
                <div className="container mx-auto px-6">
                    <SectionTitle title="About Me" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="space-y-6 text-lg text-gray-300 leading-relaxed"
                        >
                            <p>
                                I am a <strong>B.Tech Information Technology</strong> graduate from <strong>Anna University (UCE Tindivanam)</strong> with a CGPA of <strong>7.6/10</strong>. I am currently working as a <strong>Software Developer</strong> at <strong>Keera Innovations</strong>.
                            </p>
                            <p>
                                My journey bridges the gap between complex backend logic and intuitive frontend design. With a strong foundation in <strong>Python</strong> and <strong>Java</strong>, I specialize in building full-stack web applications that are scalable, secure, and user-centric.
                            </p>
                            <p>
                                I have hands-on experience from internships at <strong>Tap Academy</strong> and <strong>Retech Solutions</strong>, where I worked on real-world projects involving travel apps and security frameworks.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="bg-slate-800/50 p-8 rounded-2xl border border-white/5 backdrop-blur-sm"
                        >
                            <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">Education</h3>
                            <div className="space-y-6">
                                <EducationItem
                                    year="2021 - 2025"
                                    degree="B.Tech Information Technology"
                                    school="Anna University (UCE Tindivanam)"
                                    score="CGPA: 7.6 / 10"
                                />
                                <EducationItem
                                    year="2020 - 2021"
                                    degree="Higher Secondary"
                                    school="St. Anne's Girls Higher Secondary School"
                                    score="90%"
                                />
                                <EducationItem
                                    year="2018 - 2019"
                                    degree="Secondary Education"
                                    school="St. Anne's Girls Higher Secondary School"
                                    score="85%"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 bg-slate-800/30">
                <div className="container mx-auto px-6">
                    <SectionTitle title="Technical Skills" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <SkillCategory title="Languages" delay={0}>
                            <SkillItem icon={<FaPython className="text-blue-400" />} name="Python" />
                            <SkillItem icon={<FaJava className="text-orange-500" />} name="Java" />
                            <SkillItem icon={<FaJs className="text-yellow-400" />} name="JavaScript" />
                        </SkillCategory>

                        <SkillCategory title="Frontend" delay={0.1}>
                            <SkillItem icon={<FaReact className="text-cyan-400" />} name="React" />
                            <SkillItem icon={<FaReact className="text-cyan-400" />} name="React Native" />
                            <SkillItem icon={<FaHtml5 className="text-orange-600" />} name="HTML5" />
                            <SkillItem icon={<FaCss3Alt className="text-blue-500" />} name="CSS3" />
                        </SkillCategory>

                        <SkillCategory title="Backend" delay={0.2}>
                            <SkillItem icon={<FaNodeJs className="text-green-500" />} name="Node.js" />
                            <SkillItem icon={<SiSpringboot className="text-green-400" />} name="SpringBoot" />
                            <SkillItem icon={<SiHibernate className="text-gray-400" />} name="Hibernate" />
                        </SkillCategory>

                        <SkillCategory title="Database & Others" delay={0.3}>
                            <SkillItem icon={<SiMysql className="text-blue-300" />} name="MySQL" />
                            <SkillItem icon={<SiBootstrap className="text-purple-500" />} name="Bootstrap" />
                            <SkillItem icon={<FaDatabase className="text-gray-300" />} name="JDBC/JSP" />
                        </SkillCategory>
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="py-20 bg-slate-900/50">
                <div className="container mx-auto px-6">
                    <SectionTitle title="Experience" />
                    <div className="max-w-4xl mx-auto space-y-8">
                        <ExperienceCard
                            role="Software Developer"
                            company="Keera Innovations"
                            period="Present"
                            description={[
                                "Working as a Software Developer contributing to core product development.",
                                "Collaborating with the team to build scalable and efficient software solutions."
                            ]}
                        />
                        <ExperienceCard
                            role="Full Stack Web Development (JAVA) - Internship"
                            company="Tap Academy, Bangalore"
                            period="Feb 2025 - Jul 2025"
                            description={[
                                "Built complete web applications using Java technologies—JDBC, JSP, Servlets.",
                                "Crafted user-friendly front-end interfaces with HTML, CSS, and JavaScript.",
                                "Improved app performance and collaboration by debugging and using version control."
                            ]}
                        />
                        <ExperienceCard
                            role="Full Stack Web Development (PYTHON) - Internship"
                            company="Retech Solutions Pvt. Ltd., Chennai"
                            period="May 2024 - Jun 2024"
                            description={[
                                "Built a Django-based travel and tourism web app for booking and planning.",
                                "Delivered responsive front-end experiences using HTML, CSS, Bootstrap, and JavaScript.",
                                "Enabled seamless functionality and internal collaboration by crafting REST APIs."
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-20 bg-slate-800/30">
                <div className="container mx-auto px-6">
                    <SectionTitle title="Featured Projects" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <ProjectCard
                            title="Homee App"
                            subtitle="Mobile Application"
                            date="2025"
                            tech={['React Native', 'Mobile UI', 'JavaScript']}
                            description="Developed a cross-platform mobile application using React Native, delivering a seamless user experience for home services. Implemented intuitive navigation and real-time updates."
                        />
                        <ProjectCard
                            title="Keera Innovations Website"
                            subtitle="Corporate Frontend"
                            date="2025"
                            tech={['React', 'Tailwind CSS', 'Framer Motion']}
                            description="Designed and built the responsive official website for Keera Innovations. Focused on modern aesthetics, performance optimization, and rigorous testing for a smooth user interface."
                        />
                        <ProjectCard
                            title="E-commerce Website"
                            subtitle="Full Stack Platform"
                            date="2025"
                            tech={['Node.js', 'Express', 'MongoDB']}
                            description="Built a scalable e-commerce application backend and frontend integration using Node.js. Features include user authentication, product catalog management, and secure payment processing."
                        />
                        <ProjectCard
                            title="VANETs Security Framework"
                            subtitle="Aggregate Signature Based Authentication"
                            date="May 2025"
                            tech={['Java', 'Cryptography', 'Networks']}
                            description="Built a security framework for VANETs using aggregate signature schemes to ensure message integrity and authenticity. Designed batch signature verification algorithms to boost scalability and speed up verification protecting against forgery."
                        />
                        <ProjectCard
                            title="Face Recognition System"
                            subtitle="Real-time Detection & Matching"
                            date="Jan 2024"
                            tech={['Python', 'OpenCV', 'ML']}
                            description="Developed a real-time face recognition system using Python and OpenCV. Implemented detection, encoding, and matching of faces on the fly with preprocessing to boost accuracy. Created a user-friendly interface for attendance tracking."
                        />
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 min-h-[50vh] flex flex-col justify-center bg-gradient-to-t from-black to-slate-900">
                <div className="container mx-auto px-6 text-center">
                    <SectionTitle title="Get In Touch" center />

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-gray-400 mb-10 max-w-2xl mx-auto text-lg"
                    >
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row justify-center items-center gap-6"
                    >
                        <a href="mailto:vinothini4122001@gmail.com" className="flex items-center space-x-3 bg-white/5 hover:bg-white/10 px-8 py-4 rounded-full border border-white/10 transition-all group">
                            <FaEnvelope className="text-pink-500 text-xl group-hover:scale-110 transition-transform" />
                            <span className="text-lg">vinothini4122001@gmail.com</span>
                        </a>
                        <a href="tel:9363305834" className="flex items-center space-x-3 bg-white/5 hover:bg-white/10 px-8 py-4 rounded-full border border-white/10 transition-all group">
                            <FaPhone className="text-purple-500 text-xl group-hover:scale-110 transition-transform" />
                            <span className="text-lg">+91 9363305834</span>
                        </a>
                    </motion.div>

                    <footer className="mt-20 text-gray-600 text-sm">
                        <p>&copy; 2025 Vinothini Chandrasekar. All rights reserved.</p>

                    </footer>
                </div>
            </section>

        </div>
    );
};

// --- Components ---

const SectionTitle = ({ title, center }) => (
    <motion.h2
        initial={{ opacity: 0, x: center ? 0 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className={`text-3xl md:text-5xl font-bold mb-16 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent ${center ? 'text-center' : ''}`}
    >
        {title}
    </motion.h2>
);

const SocialLink = ({ icon, href, label }) => (
    <motion.a
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 hover:text-white text-gray-300 transition-all backdrop-blur-sm border border-white/5"
        aria-label={label}
    >
        <span className="text-xl">{icon}</span>
    </motion.a>
);

const EducationItem = ({ year, degree, school, score }) => (
    <div className="relative pl-6 border-l-2 border-purple-500/30">
        <div className="absolute top-0 left-[-7px] w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
        <div className="text-sm text-purple-400 font-mono mb-1">{year}</div>
        <div className="text-lg font-bold text-white">{degree}</div>
        <div className="text-gray-400">{school}</div>
        <div className="text-sm text-gray-500 mt-1">{score}</div>
    </div>
);

const SkillCategory = ({ title, children, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        viewport={{ once: true }}
        className="bg-slate-900/40 p-6 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors"
    >
        <h3 className="text-xl font-semibold mb-6 text-center text-gray-200">{title}</h3>
        <div className="flex flex-wrap justify-center gap-4">
            {children}
        </div>
    </motion.div>
);

const SkillItem = ({ icon, name }) => (
    <div className="flex flex-col items-center gap-2 group p-2">
        <div className="text-3xl group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">{icon}</div>
        <span className="text-xs text-gray-400 group-hover:text-white transition-colors">{name}</span>
    </div>
);

const ExperienceCard = ({ role, company, period, description }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="bg-slate-800/40 p-8 rounded-2xl border border-white/5 hover:bg-slate-800/60 transition-all"
    >
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <div>
                <h3 className="text-2xl font-bold text-white mb-1 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">{role}</h3>
                <div className="text-lg text-purple-400">{company}</div>
            </div>
            <div className="mt-2 md:mt-0 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-gray-400 whitespace-nowrap">
                {period}
            </div>
        </div>
        <ul className="space-y-2 text-gray-300 list-disc list-outside ml-5">
            {description.map((item, i) => (
                <li key={i} className="pl-2">{item}</li>
            ))}
        </ul>
    </motion.div>
);

const ProjectCard = ({ title, subtitle, date, tech, description }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -5 }}
        viewport={{ once: true }}
        className="group relative bg-gradient-to-tr from-slate-900 to-slate-800 p-8 rounded-2xl border border-white/5 overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-purple-500/20 transition-all"></div>

        <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">{title}</h3>
                    <div className="text-sm text-gray-500 mt-1">{subtitle}</div>
                </div>
                <span className="text-xs font-mono text-gray-500 border border-white/10 px-2 py-1 rounded">{date}</span>
            </div>

            <p className="text-gray-400 mb-6 leading-relaxed line-clamp-4 hover:line-clamp-none transition-all">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
                {tech.map((t) => (
                    <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-purple-300 border border-purple-500/20">
                        {t}
                    </span>
                ))}
            </div>
        </div>
    </motion.div>
);

export default LandingPage;
