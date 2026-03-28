import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, GitBranch, Binary } from 'lucide-react';

const Algorithms: React.FC = () => {
  const algorithms = [
    {
      title: "Linear Regression",
      icon: <TrendingUp className="text-primary" />,
      description: "Predicting a continuous value (e.g., house prices) by finding the line of best fit through data points.",
      demo: (
        <svg viewBox="0 0 200 150" className="w-full h-40">
          {[...Array(10)].map((_, i) => (
            <circle
              key={i}
              cx={20 + i * 18 + Math.random() * 10}
              cy={130 - i * 10 - Math.random() * 20}
              r="3"
              className="fill-blue-500/50"
            />
          ))}
          <motion.line
            initial={{ x1: 10, y1: 140, x2: 10, y2: 140 }}
            whileInView={{ x1: 10, y1: 140, x2: 190, y2: 30 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            stroke="currentColor"
            strokeWidth="3"
            className="text-primary"
          />
        </svg>
      )
    },
    {
      title: "Decision Trees",
      icon: <GitBranch className="text-accent" />,
      description: "Making decisions by splitting data based on certain features, like a flowchart.",
      demo: (
        <div className="flex flex-col items-center justify-center h-40 gap-2">
          <motion.div 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center text-white"
          >
            Q
          </motion.div>
          <div className="flex gap-12 relative">
            <div className="w-px h-8 bg-green-500/30 absolute left-1/2 -top-2 -translate-x-1/2 rotate-45" />
            <div className="w-px h-8 bg-green-500/30 absolute left-1/2 -top-2 -translate-x-1/2 -rotate-45" />
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ delay: 0.5 }}
               className="w-6 h-6 rounded-full bg-green-400" 
            />
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ delay: 0.8 }}
               className="w-6 h-6 rounded-full bg-green-600" 
            />
          </div>
        </div>
      )
    },
    {
      title: "K-Means Clustering",
      icon: <Binary className="text-secondary" />,
      description: "Grouping data into K number of clusters based on similarities (distance from centroid).",
      demo: (
        <div className="relative h-40 w-full overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: Math.random() * 100 + 40, y: Math.random() * 80 + 30 }}
              animate={{ 
                x: i < 7 ? 60 + Math.random() * 20 : 140 + Math.random() * 20, 
                y: i < 7 ? 60 + Math.random() * 20 : 100 + Math.random() * 20 
              }}
              transition={{ repeat: Infinity, duration: 3, repeatType: "reverse" }}
              className={`absolute w-3 h-3 rounded-full ${i < 7 ? 'bg-pink-400' : 'bg-pink-400'}`}
            />
          ))}
          <div className="absolute top-1/2 left-1/4 w-4 h-4 border-2 border-pink-500 rotate-45" />
          <div className="absolute bottom-1/4 right-1/4 w-4 h-4 border-2 border-pink-500 rotate-45" />
        </div>
      )
    }
  ];

  return (
    <section id="algorithms" className="py-24 bg-blue-100 dark:bg-blue-900/50">
      <div className="section-container">
        <h2 className="text-4xl font-bold mb-12 text-center">Popular <span className="text-secondary">Algorithms</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {algorithms.map((algo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white dark:bg-blue-900 border border-blue-200 dark:border-blue-800 shadow-xl flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-800 flex items-center justify-center mb-6 shadow-inner text-2xl font-bold">
                {algo.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{algo.title}</h3>
              <p className="text-blue-600 dark:text-blue-400 mb-8 flex-grow">
                {algo.description}
              </p>
              <div className="bg-blue-50 dark:bg-blue-800/50 rounded-2xl border border-dashed border-blue-200 dark:border-blue-700">
                {algo.demo}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Algorithms;
