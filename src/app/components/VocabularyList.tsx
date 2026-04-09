import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Home, Volume2, ChevronLeft, ChevronRight } from 'lucide-react';
import { LanguageData, VocabularyWord } from '../data/vocabulary';

interface VocabularyListProps {
  language: LanguageData;
  onHome: () => void;
}

export function VocabularyList({ language, onHome }: VocabularyListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [speakingWordId, setSpeakingWordId] = useState<number | null>(null);

  const itemsPerPage = 50;

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(language.words.map(w => w.category));
    return ['All', ...Array.from(cats)];
  }, [language]);

  // Filter words
  const filteredWords = useMemo(() => {
    return language.words.filter(word => {
      const matchesSearch =
        word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (word.romanization && word.romanization.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesLevel = selectedLevel === 'All' || word.level === selectedLevel;
      const matchesCategory = selectedCategory === 'All' || word.category === selectedCategory;

      return matchesSearch && matchesLevel && matchesCategory;
    });
  }, [language.words, searchQuery, selectedLevel, selectedCategory]);

  // Pagination
  const totalPages = Math.ceil(filteredWords.length / itemsPerPage);
  const paginatedWords = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredWords.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredWords, currentPage]);

  // Text-to-speech function
  const speakWord = useCallback((text: string, wordId: number) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language.speechLang;
      utterance.rate = 0.8;

      setSpeakingWordId(wordId);

      utterance.onend = () => {
        setSpeakingWordId(null);
      };

      window.speechSynthesis.speak(utterance);
    }
  }, [language.speechLang]);

  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur shadow-lg sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <span className="text-5xl">{language.flag}</span>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">{language.name}</h1>
                <p className="text-gray-600">Danh sách {language.words.length} từ vựng</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onHome}
              className="flex items-center gap-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-semibold transition-colors"
            >
              <Home className="w-5 h-5" />
              Trang chủ
            </motion.button>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo từ vựng, nghĩa, phiên âm..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                handleFilterChange();
              }}
              className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <select
              value={selectedLevel}
              onChange={(e) => {
                setSelectedLevel(e.target.value);
                handleFilterChange();
              }}
              className="px-4 py-3 bg-white rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            >
              <option value="All">Tất cả cấp độ</option>
              <option value="Basic">Cơ bản</option>
              <option value="Intermediate">Trung cấp</option>
              <option value="Advanced">Nâng cao</option>
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                handleFilterChange();
              }}
              className="px-4 py-3 bg-white rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            >
              <option value="All">Tất cả danh mục</option>
              {categories.slice(1).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Results Info */}
          <div className="text-sm text-gray-600">
            Hiển thị {paginatedWords.length} trên {filteredWords.length} từ
          </div>
        </div>
      </div>

      {/* Vocabulary List */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {paginatedWords.map((word) => (
                <motion.div
                  key={word.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-6 p-6 border-b border-gray-100 hover:bg-purple-50 transition-colors"
                >
                  {/* ID */}
                  <div className="w-20 text-gray-500 font-semibold text-sm">
                    #{word.id}
                  </div>

                  {/* Word */}
                  <div className="flex-1 min-w-0">
                    <div className="text-xl font-bold text-gray-800 mb-1">
                      {word.word}
                    </div>
                    {word.romanization && (
                      <div className="text-sm text-gray-500 italic">
                        {word.romanization}
                      </div>
                    )}
                  </div>

                  {/* Translation */}
                  <div className="flex-1 text-lg text-gray-700">
                    {word.translation}
                  </div>

                  {/* Badges */}
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                      {word.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      word.level === 'Basic' ? 'bg-green-100 text-green-700' :
                      word.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {word.level}
                    </span>
                  </div>

                  {/* Speaker Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => speakWord(word.word, word.id)}
                    className={`p-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transition-all ${
                      speakingWordId === word.id ? 'animate-pulse' : ''
                    }`}
                    title="Phát âm"
                  >
                    <Volume2 className="w-6 h-6" />
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredWords.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              Không tìm thấy từ vựng nào phù hợp
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mt-6 flex items-center justify-between">
            <div className="text-gray-600 font-semibold">
              Trang {currentPage} / {totalPages}
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setCurrentPage(p => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Trước
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setCurrentPage(p => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors"
              >
                Tiếp
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
