import { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, BookOpen, Trophy, ArrowRight, Library } from 'lucide-react';
import { languagesData } from '../data/vocabulary';

interface QuizHomeProps {
  onStartQuiz: (language: number, questionCount: number, timeLimit: number) => void;
  onViewVocabulary: (language: number) => void;
}

export function QuizHome({ onStartQuiz, onViewVocabulary }: QuizHomeProps) {
  const questionOptions = [10, 20, 30, 50];
  const timeOptions = [5, 10, 15, 20, 30];

  const [selectedLanguage, setSelectedLanguage] = useState(0);
  const [questionCount, setQuestionCount] = useState(20);
  const [timeLimit, setTimeLimit] = useState(10);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <Trophy className="w-12 h-12" />
            <h1 className="text-4xl font-bold">Web Học Từ Vựng</h1>
          </motion.div>
          <p className="text-center text-lg opacity-90">
            Cho nhóm học tập - 3000 từ vựng English, 한국어, 中文
          </p>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Language Selection */}
          <div>
            <label className="block text-lg font-semibold mb-3 text-gray-800">
              <BookOpen className="inline w-5 h-5 mr-2" />
              Chọn ngôn ngữ để học
            </label>
            <div className="grid grid-cols-3 gap-3">
              {languagesData.map((lang, index) => (
                <div key={lang.code} className="space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedLanguage(index)}
                    className={`w-full p-4 rounded-xl border-2 transition-all ${
                      selectedLanguage === index
                        ? 'border-purple-600 bg-purple-50 shadow-lg'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">{lang.flag}</div>
                    <div className="font-semibold text-gray-800">{lang.name}</div>
                    <div className="text-xs text-gray-500">{lang.words.length} từ</div>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onViewVocabulary(index)}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-lg text-sm font-semibold transition-all shadow-md"
                  >
                    <Library className="w-4 h-4" />
                    Xem từ vựng
                  </motion.button>
                </div>
              ))}
            </div>
          </div>

          {/* Question Count */}
          <div>
            <label className="block text-lg font-semibold mb-3 text-gray-800">
              Số câu hỏi
            </label>
            <div className="grid grid-cols-4 gap-3">
              {questionOptions.map((count) => (
                <motion.button
                  key={count}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuestionCount(count)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    questionCount === count
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {count}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Time Limit */}
          <div>
            <label className="block text-lg font-semibold mb-3 text-gray-800">
              <Clock className="inline w-5 h-5 mr-2" />
              Thời gian (phút)
            </label>
            <div className="grid grid-cols-5 gap-3">
              {timeOptions.map((time) => (
                <motion.button
                  key={time}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setTimeLimit(time)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    timeLimit === time
                      ? 'bg-pink-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {time}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onStartQuiz(selectedLanguage, questionCount, timeLimit)}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
          >
            Bắt đầu làm bài
            <ArrowRight className="w-6 h-6" />
          </motion.button>

          {/* Info Cards */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{questionCount}</div>
              <div className="text-sm text-gray-600">Câu hỏi</div>
            </div>
            <div className="text-center p-4 bg-pink-50 rounded-lg">
              <div className="text-2xl font-bold text-pink-600">{timeLimit}</div>
              <div className="text-sm text-gray-600">Phút</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">100</div>
              <div className="text-sm text-gray-600">Điểm tối đa</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
