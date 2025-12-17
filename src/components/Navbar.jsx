import React from 'react';
import { motion } from 'framer-motion';
import resumeFile from '../assets/Vinothini_Resume.pdf';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-opacity-30 bg-black backdrop-blur-md border-b border-white/10">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent"
                >
                    Portfolio.
                </motion.div>

                <div className="hidden md:flex space-x-8">
                    {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item, index) => (
                        <motion.a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="text-gray-300 hover:text-white transition-colors hover:underline decoration-pink-500 decoration-2 underline-offset-4"
                        >
                            {item}
                        </motion.a>
                    ))}
                </div>

                <motion.a
                    href={resumeFile}
                    download="Vinothini_Resume.pdf"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all transform hover:-translate-y-0.5 inline-block"
                >
                    Resume
                </motion.a>
                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
                        {isOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-white/10"
                >
                    <div className="flex flex-col items-center py-8 space-y-6">
                        {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setIsOpen(false)}
                                className="text-xl text-gray-300 hover:text-white hover:text-pink-500 transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                        <a
                            href={resumeFile}
                            download="Vinothini_Resume.pdf"
                            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-medium shadow-lg shadow-purple-500/30"
                        >
                            Resume
                        </a>
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
