import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, RefreshCcw, Trophy } from 'lucide-react';

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const questions = [
    {
      question: "What is the 'target' in Supervised Learning?",
      options: ["Input data", "The correct answer (label)", "The computer hardware", "A type of algorithm"],
      answer: 1
    },
    {
      question: "Which algorithm is commonly used for Clustering?",
      options: ["Linear Regression", "Decision Trees", "K-Means", "Neural Networks"],
      answer: 2
    },
    {
      question: "In Machine Learning, what is the 'Model'?",
      options: ["The computer case", "A high-end sports car", "The mathematical representation of data patterns", "A celebrity"],
      answer: 2
    },
    {
      question: "Reinforcement Learning works based on:",
      options: ["Labels", "Clusters", "Rewards and Punishments", "Manual entry"],
      answer: 2
    }
  ];

  const handleAnswerClick = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    const correct = index === questions[currentQuestion].answer;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  return (
    <section id="quiz" className="py-24 bg-blue-950 text-white overflow-hidden relative">
      {/* Background circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Test Your <span className="gradient-text">Knowledge</span></h2>
          <p className="text-blue-400">Challenge yourself with these Machine Learning basics.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!showScore ? (
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="glass p-10 rounded-3xl border border-white/10"
              >
                <div className="flex justify-between items-center mb-8">
                  <span className="text-sm text-primary tracking-widest uppercase font-bold">Question {currentQuestion + 1} of {questions.length}</span>
                  <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-8">
                  {questions[currentQuestion].question}
                </h3>

                <div className="grid grid-cols-1 gap-4">
                  {questions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswerClick(index)}
                      className={`p-5 rounded-2xl text-left font-medium transition-all flex justify-between items-center ${
                        selectedAnswer === index
                          ? isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                          : 'bg-white/5 hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      {option}
                      {selectedAnswer === index && (
                        isCorrect ? <CheckCircle size={20} /> : <XCircle size={20} />
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-12 rounded-3xl border border-white/10 text-center"
              >
                <div className="w-24 h-24 bg-primary/20 flex items-center justify-center rounded-full mx-auto mb-8 shadow-2xl shadow-primary/20">
                  <Trophy size={48} className="text-primary" />
                </div>
                <h3 className="text-4xl font-bold mb-4">Quiz Completed!</h3>
                <p className="text-2xl mb-8">
                  Your Score: <span className="text-primary font-bold">{score}</span> / {questions.length}
                </p>
                <button
                  onClick={resetQuiz}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <RefreshCcw size={20} /> Restart Quiz
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Quiz;
