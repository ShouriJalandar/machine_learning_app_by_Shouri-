import React from 'react';
import { motion } from 'framer-motion';
import { Database, Laptop, Lightbulb, Zap, BrainCircuit } from 'lucide-react';

const Intro: React.FC = () => {
  const cards = [
    {
      icon: <Database className="text-primary" size={32} />,
      title: "Data Driven",
      description: "ML uses vast amounts of data to find patterns and make decisions without explicit programming."
    },
    {
      icon: <Zap className="text-secondary" size={32} />,
      title: "Pattern Recognition",
      description: "Models learn to recognize complex patterns in images, text, and sequences."
    },
    {
      icon: <Lightbulb className="text-yellow-500" size={32} />,
      title: "Predictive Power",
      description: "After training, models can predict outcomes for new, unseen data with high accuracy."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="intro" className="py-24 bg-blue-50 dark:bg-blue-950/50">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">What is <span className="text-primary">Machine Learning?</span></h2>
            <p className="text-lg text-blue-600 dark:text-blue-400 mb-8 leading-relaxed">
              At its core, Machine Learning is a branch of Artificial Intelligence (AI) that focuses on 
              building systems that learn from data. Instead of being explicitly programmed to do a 
              specific task, the computer uses algorithms to find patterns and make its own decisions.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4 p-4 rounded-2xl glass border border-primary/10">
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Laptop size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Traditional Programming</h4>
                  <p className="text-primary dark:text-blue-400">Data + Rules = Output</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-2xl bg-primary/10 border border-primary/20">
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                  <BrainCircuit size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Machine Learning</h4>
                  <p className="text-blue-600 dark:text-blue-400">Data + Output = Rules (The Model)</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6"
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl glass hover:border-primary/30 transition-all cursor-default"
              >
                <div className="mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-blue-600 dark:text-blue-400">{card.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Real life examples */}
        <div className="mt-24 text-center">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-12"
          >
            Real-Life Examples of ML
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Netflix Recommendations', 'Email Spam Filters', 'Voice Assistants', 'Self-Driving Cars'].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-xl border border-blue-200 dark:border-blue-800 font-medium"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
