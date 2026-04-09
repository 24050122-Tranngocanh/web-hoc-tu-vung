import { motion } from 'motion/react';
import { Trophy, Clock, CheckCircle, XCircle, Home, RotateCcw, Volume2 } from 'lucide-react';
import { LanguageData, VocabularyWord } from '../data/vocabulary';

interface Question {
  word: VocabularyWord;
  options: string[];
  correctAnswer: string;
}

interface QuizResultProps {
  language: LanguageData;
  questions: Question[];
  answers: Record<number, string>;
  timeSpent: number;
  onRetry: () => void;
  onHome: () => void;
}

export function QuizResult({ language, questions, answers, timeSpent, onRetry, onHome }: QuizResultProps) {
  const correctCount = questions.filter((q, i) => answers[i] === q.correctAnswer).length;
  const score = Math.round((correctCount / questions.length) * 100);
  const unansweredCount = questions.length - Object.keys(answers).length;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} phút ${secs} giây`;
  };

  const getGrade = () => {
    if (score >= 90) return { text: 'Xuất sắc!', color: 'text-green-600', emoji: '🎉' };
    if (score >= 80) return { text: 'Giỏi!', color: 'text-blue-600', emoji: '🌟' };
    if (score >= 70) return { text: 'Khá!', color: 'text-purple-600', emoji: '👏' };
    if (score >= 60) return { text: 'Trung bình!', color: 'text-yellow-600', emoji: '💪' };
    return { text: 'Cần cố gắng!', color: 'text-red-600', emoji: '📚' };
  };

  const grade = getGrade();

  const speakWord = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language.speechLang;
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-8 mb-6"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="text-8xl mb-4"
            >
              {grade.emoji}
            </motion.div>
            <h1 className={`text-5xl font-bold mb-2 ${grade.color}`}>
              {grade.text}
            </h1>
            <p className="text-gray-600 text-xl">Bạn đã hoàn thành bài thi!</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 text-center">
              <Trophy className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-4xl font-bold text-purple-600 mb-1">{score}</div>
              <div className="text-sm text-gray-600">Điểm số</div>
            </div>

            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6 text-center">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-4xl font-bold text-green-600 mb-1">{correctCount}</div>
              <div className="text-sm text-gray-600">Đúng</div>
            </div>

            <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-2xl p-6 text-center">
              <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="text-4xl font-bold text-red-600 mb-1">
                {questions.length - correctCount - unansweredCount}
              </div>
              <div className="text-sm text-gray-600">Sai</div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 text-center">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600 mb-1">{formatTime(timeSpent)}</div>
              <div className="text-sm text-gray-600">Thời gian</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onRetry}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg"
            >
              <RotateCcw className="w-5 h-5" />
              Làm lại
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onHome}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg"
            >
              <Home className="w-5 h-5" />
              Trang chủ
            </motion.button>
          </div>
        </motion.div>

        {/* Detailed Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-2xl p-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Chi tiết đáp án</h2>

          <div className="space-y-4">
            {questions.map((question, index) => {
              const userAnswer = answers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              const wasAnswered = userAnswer !== undefined;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className={`border-2 rounded-xl p-6 ${
                    !wasAnswered
                      ? 'border-gray-300 bg-gray-50'
                      : isCorrect
                      ? 'border-green-300 bg-green-50'
                      : 'border-red-300 bg-red-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-lg font-bold text-gray-600">Câu {index + 1}</span>
                        {!wasAnswered ? (
                          <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded-full text-sm font-semibold">
                            Chưa trả lời
                          </span>
                        ) : isCorrect ? (
                          <span className="px-3 py-1 bg-green-200 text-green-700 rounded-full text-sm font-semibold flex items-center gap-1">
                            <CheckCircle className="w-4 h-4" />
                            Đúng
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-red-200 text-red-700 rounded-full text-sm font-semibold flex items-center gap-1">
                            <XCircle className="w-4 h-4" />
                            Sai
                          </span>
                        )}
                      </div>

                      <div className="bg-white rounded-lg p-4 mb-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-2xl font-bold text-gray-800 mb-1">
                              {question.word.word}
                            </div>
                            {question.word.romanization && (
                              <div className="text-gray-600 italic text-sm">
                                {question.word.romanization}
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => speakWord(question.word.word)}
                            className="p-2 bg-purple-100 hover:bg-purple-200 rounded-full transition-colors"
                          >
                            <Volume2 className="w-5 h-5 text-purple-600" />
                          </button>
                        </div>
                      </div>

                      {wasAnswered && !isCorrect && (
                        <div className="mb-2">
                          <div className="text-sm text-red-600 font-semibold mb-1">
                            Câu trả lời của bạn:
                          </div>
                          <div className="bg-red-100 border-2 border-red-300 rounded-lg p-3 text-red-800">
                            {userAnswer}
                          </div>
                        </div>
                      )}

                      <div>
                        <div className="text-sm text-green-700 font-semibold mb-1">
                          Đáp án đúng:
                        </div>
                        <div className="bg-green-100 border-2 border-green-300 rounded-lg p-3 text-green-800 font-medium">
                          {question.correctAnswer}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {question.word.category}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                      {question.word.level}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
