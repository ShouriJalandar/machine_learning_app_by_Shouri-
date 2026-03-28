import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, LayoutGrid, Award, BrainCircuit } from 'lucide-react';

const MLTypes: React.FC = () => {
  const [activeType, setActiveType] = useState(0);

  const types = [
    {
      title: "Supervised Learning",
      description: "Learning with a teacher. We give the model labeled data (input + correct answer).",
      example: "Spam Classification",
      icon: <CheckCircle2 className="text-secondary" />,
      color: "from-pink-500 to-rose-500",
      videoSrc: "/videos/Supervised_Learning_Explained_With_Video.mp4",
      content: (
        <div className="relative h-64 flex items-center justify-center bg-blue-100 dark:bg-blue-800 rounded-3xl overflow-hidden p-8">
          <div className="flex items-center gap-8">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="p-4 bg-white dark:bg-blue-700 rounded-xl shadow-lg border border-blue-200 dark:border-blue-600"
            >
              <div className="w-8 h-8 rounded-full bg-blue-200 dark:bg-blue-600 mb-2" />
              <div className="h-2 w-12 bg-blue-200 dark:bg-blue-600 rounded" />
            </motion.div>
            
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/30">
              <BrainCircuit size={32} />
            </div>

            <motion.div
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: 100, opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="flex flex-col items-center"
            >
              <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold font-mono">
                SPAM!
              </div>
            </motion.div>
          </div>
          <div className="absolute bottom-4 text-xs font-mono text-blue-400 uppercase tracking-widest">
            Labeled Data → Model → Prediction
          </div>
        </div>
      )
    },
    {
      title: "Unsupervised Learning",
      description: "Learning without a teacher. The model finds hidden patterns or groupings in unlabeled data.",
      example: "Customer Segmentation",
      icon: <LayoutGrid className="text-cyan-500" />,
      color: "from-cyan-500 to-blue-500",
      videoSrc: "", // Example: "/videos/unsupervised.mp4" (Place video in public/videos folder)
      content: (
        <div className="relative h-64 flex items-center justify-center bg-blue-100 dark:bg-blue-800 rounded-3xl overflow-hidden p-8">
          <div className="relative w-full h-full">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * 200 - 100 + (window.innerWidth / 10), 
                  y: Math.random() * 150 - 75 + 100 
                }}
                animate={{ 
                  x: i < 6 ? 50 : 250, 
                  y: i < 6 ? 50 : 150 
                }}
                transition={{ repeat: Infinity, repeatType: "reverse", duration: 2, delay: i * 0.1 }}
                className={`absolute w-4 h-4 rounded-full ${i < 6 ? 'bg-cyan-400' : 'bg-blue-400'}`}
              />
            ))}
          </div>
          <div className="absolute bottom-4 text-xs font-mono text-blue-400 uppercase tracking-widest">
            Unlabeled Data → Clustering → Patterns
          </div>
        </div>
      )
    },
    {
      title: "Reinforcement Learning",
      description: "Learning through trial and error. An agent learns to make decisions by receiving rewards or penalties.",
      example: "Game AI (AlphaGo)",
      icon: <Award className="text-amber-500" />,
      color: "from-amber-500 to-orange-500",
      videoSrc: "", // Example: "/videos/reinforcement.mp4" (Place video in public/videos folder)
      content: (
        <div className="relative h-64 flex items-center justify-center bg-blue-100 dark:bg-blue-800 rounded-3xl overflow-hidden p-8">
          <div className="relative w-full flex items-center justify-between px-10">
            <motion.div
              animate={{ 
                x: [0, 200, 0],
                rotate: [0, 0, 180, 180, 0]
              }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white text-xl"
            >
              🤖
            </motion.div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-green-500/20 border border-green-500 rounded-lg flex items-center justify-center text-accent">
                +1
              </div>
              <div className="w-10 h-10 bg-red-500/20 border border-red-500 rounded-lg flex items-center justify-center text-red-500">
                -1
              </div>
            </div>
          </div>
          <div className="absolute bottom-4 text-xs font-mono text-blue-400 uppercase tracking-widest">
            Agent → Action → Reward → Policy
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="types" className="py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Core Types of <span className="gradient-text">Machine Learning</span></h2>
          <p className="text-blue-600 dark:text-blue-400 max-w-2xl mx-auto">
            Machine Learning can be broadly categorized into three main paradigms, each suited for different types of problems.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Navigation */}
          <div className="lg:w-1/3 space-y-4">
            {types.map((type, index) => (
              <button
                key={index}
                onClick={() => setActiveType(index)}
                className={`w-full p-6 text-left rounded-2xl border transition-all duration-300 ${
                  activeType === index 
                  ? `bg-gradient-to-r ${type.color} text-white border-transparent shadow-lg scale-105` 
                  : 'bg-white dark:bg-blue-900 border-blue-200 dark:border-blue-800 hover:border-blue-300 dark:hover:border-blue-700'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`${activeType === index ? 'text-white' : ''}`}>
                    {type.icon}
                  </span>
                  <h3 className="font-bold text-lg">{type.title}</h3>
                </div>
                <p className={`text-sm ${activeType === index ? 'text-white/80' : 'text-primary'}`}>
                  {type.example}
                </p>
              </button>
            ))}
          </div>

          {/* Visual Display */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeType}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-8 rounded-3xl h-full flex flex-col"
              >
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-4">{types[activeType].title}</h3>
                  <p className="text-blue-600 dark:text-blue-400 leading-relaxed">
                    {types[activeType].description}
                  </p>
                </div>
                <div className="flex-grow mt-auto">
                  {types[activeType].videoSrc ? (
                    <div className="relative h-64 w-full bg-blue-900 rounded-3xl overflow-hidden border border-blue-200 dark:border-blue-800 shadow-xl">
                      <video 
                        src={types[activeType].videoSrc} 
                        controls 
                        autoPlay 
                        loop 
                        muted 
                        className="w-full h-full object-cover"
                      >
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  ) : (
                    types[activeType].content
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MLTypes;
