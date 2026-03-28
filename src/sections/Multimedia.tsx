import React from 'react';
import { motion } from 'framer-motion';
import { Play, Book, Video, Mail, Globe, BrainCircuit } from 'lucide-react';

const Multimedia: React.FC = () => {
  return (
    <>
      <section id="multimedia" className="py-24 bg-white dark:bg-blue-950">
        <div className="section-container text-center">
            <h2 className="text-4xl font-bold mb-16">Multimedia <span className="text-primary">Library</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Video Card */}
                <motion.div 
                    whileHover={{ y: -10 }}
                    className="group rounded-3xl overflow-hidden glass border border-primary/5 hover:border-primary/20"
                >
                    <div className="aspect-video bg-blue-900 flex items-center justify-center relative">
                        <Play size={48} className="text-white opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all cursor-pointer" />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 to-transparent flex items-end p-4">
                            <span className="text-sm font-medium text-white/80">ML Basics (YouTube Placeholder)</span>
                        </div>
                    </div>
                    <div className="p-6 text-left">
                        <span className="text-xs font-bold text-primary uppercase mb-2 block">Video Lesson</span>
                        <h4 className="text-lg font-bold mb-2">Introduction to Artificial Intelligence</h4>
                        <p className="text-sm text-primary dark:text-blue-400">A detailed deep-dive into the history and foundations of AI.</p>
                    </div>
                </motion.div>

                {/* PDF/Note Card */}
                <motion.div 
                    whileHover={{ y: -10 }}
                    className="group rounded-3xl overflow-hidden glass border border-secondary/5 hover:border-secondary/20"
                >
                    <div className="aspect-video bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                        <Book size={48} className="text-secondary opacity-50 group-hover:opacity-100 transition-all" />
                    </div>
                    <div className="p-6 text-left">
                        <span className="text-xs font-bold text-secondary uppercase mb-2 block">Cheat Sheet</span>
                        <h4 className="text-lg font-bold mb-2">Algorithm Decision Tree</h4>
                        <p className="text-sm text-primary dark:text-blue-400">Downloadable guide to choosing the right algorithm for your data.</p>
                    </div>
                </motion.div>

                {/* Link Card */}
                <motion.div 
                    whileHover={{ y: -10 }}
                    className="group rounded-3xl overflow-hidden glass border border-accent/5 hover:border-accent/20"
                >
                    <div className="aspect-video bg-gradient-to-br from-accent/20 to-teal-500/20 flex items-center justify-center">
                        <Video size={48} className="text-accent opacity-50 group-hover:opacity-100 transition-all" />
                    </div>
                    <div className="p-6 text-left">
                        <span className="text-xs font-bold text-accent uppercase mb-2 block">External Resources</span>
                        <h4 className="text-lg font-bold mb-2">Community Explainers</h4>
                        <p className="text-sm text-primary dark:text-blue-400">Curation of best ML tutorials from around the web.</p>
                    </div>
                </motion.div>
            </div>
        </div>
      </section>

      <footer className="py-16 bg-blue-900 text-white mt-24">
          <div className="section-container">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="p-1 rounded bg-primary text-white"><BrainCircuit size={20} /></div>
                        <span className="text-xl font-bold tracking-tight">ML Master</span>
                    </div>
                    <p className="text-blue-400 max-w-sm mb-8">
                        The world's first interactive visual guide to learning Machine Learning. 
                        Democratizing complex AI concepts for everyone.
                    </p>
                    <div className="flex gap-4">
                        <motion.a href="#" whileHover={{ y: -3 }} className="p-2 rounded-full bg-white/5 hover:bg-primary transition-colors"><Globe size={18} /></motion.a>
                        <motion.a href="#" whileHover={{ y: -3 }} className="p-2 rounded-full bg-white/5 hover:bg-primary transition-colors"><Globe size={18} /></motion.a>
                        <motion.a href="#" whileHover={{ y: -3 }} className="p-2 rounded-full bg-white/5 hover:bg-primary transition-colors"><Mail size={18} /></motion.a>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold mb-6">Explore</h4>
                    <ul className="space-y-4 text-blue-400 text-sm">
                        <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
                        <li><a href="#intro" className="hover:text-primary transition-colors">Introduction</a></li>
                        <li><a href="#types" className="hover:text-primary transition-colors">ML Types</a></li>
                        <li><a href="#algorithms" className="hover:text-primary transition-colors">Algorithms</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold mb-6">Support</h4>
                    <ul className="space-y-4 text-blue-400 text-sm">
                        <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                    </ul>
                  </div>
              </div>
              <div className="pt-8 mt-16 border-t border-white/5 text-center text-primary text-sm flex flex-col gap-2">
                  <p>© {new Date().getFullYear()} ML Master Learning Portal. All rights reserved.</p>
                  <p className="text-blue-400">Created by <span className="font-semibold text-secondary">Shouri P Jalandar</span> under the guidance of <span className="font-semibold text-accent">Rashmi Jain</span></p>
              </div>
          </div>
      </footer>
    </>
  );
};

export default Multimedia;
