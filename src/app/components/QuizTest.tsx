import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Volume2, CheckCircle } from 'lucide-react';
import { LanguageData, VocabularyWord } from '../data/vocabulary';

interface Question {
  word: VocabularyWord;
  options: string[];
  correctAnswer: string;
}

interface QuizTestProps {
  language: LanguageData;
  questions: Question[];
  timeLimit: number;
  onComplete: (answers: Record<number, string>, timeSpent: number) => void;
}

export function QuizTest({ language, questions, timeLimit, onComplete }: QuizTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(timeLimit * 60);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    onComplete(answers, timeSpent);
  };

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion]: answer });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const speakWord = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language.speechLang;
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;
  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <span className="text-3xl">{language.flag}</span>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{language.name}</h2>
                <p className="text-gray-600">Câu {currentQuestion + 1} / {questions.length}</p>
              </div>
            </div>

            <div className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xl ${
              timeLeft < 60 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-blue-100 text-blue-600'
            }`}>
              <Clock className="w-6 h-6" />
              {formatTime(timeLeft)}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="absolute h-full bg-gradient-to-r from-blue-500 to-purple-500"
            />
          </div>

          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Đã trả lời: {answeredCount}/{questions.length}</span>
            <span>{Math.round(progress)}% hoàn thành</span>
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            {/* Question */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-600">
                  Nghĩa tiếng Việt của từ này là gì?
                </h3>
                <button
                  onClick={() => speakWord(question.word.word)}
                  className="p-3 bg-purple-100 hover:bg-purple-200 rounded-full transition-colors"
                >
                  <Volume2 className="w-5 h-5 text-purple-600" />
                </button>
              </div>

              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 mb-2">
                <div className="text-4xl font-bold text-gray-800 mb-2">
                  {question.word.word}
                </div>
                {question.word.romanization && (
                  <div className="text-lg text-gray-600 italic">
                    {question.word.romanization}
                  </div>
                )}
              </div>

              <div className="text-sm text-gray-500 flex gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                  {question.word.category}
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
                  {question.word.level}
                </span>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-8">
              {question.options.map((option, index) => {
                const isSelected = answers[currentQuestion] === option;
                return (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(option)}
                    className={`w-full p-4 rounded-xl text-left font-medium transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg">{String.fromCharCode(65 + index)}. {option}</span>
                      {isSelected && <CheckCircle className="w-6 h-6" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 rounded-xl font-semibold transition-colors"
              >
                ← Câu trước
              </button>

              {currentQuestion === questions.length - 1 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSubmit}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl font-bold text-lg shadow-lg"
                >
                  Nộp bài
                </motion.button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-colors"
                >
                  Câu tiếp →
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Question Grid */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
          <h3 className="font-bold text-gray-800 mb-4">Danh sách câu hỏi</h3>
          <div className="grid grid-cols-10 gap-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`aspect-square rounded-lg font-semibold transition-all ${
                  index === currentQuestion
                    ? 'bg-purple-600 text-white scale-110'
                    : answers[index]
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
