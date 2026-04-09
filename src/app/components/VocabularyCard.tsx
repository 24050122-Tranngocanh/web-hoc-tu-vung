import { Volume2 } from 'lucide-react';
import { VocabularyWord } from '../data/vocabulary';
import { motion } from 'motion/react';

interface VocabularyCardProps {
  word: VocabularyWord;
  languageCode: string;
  speechLang: string;
  onSpeak: (text: string, lang: string) => void;
  isSpeaking: boolean;
}

export function VocabularyCard({ word, languageCode, speechLang, onSpeak, isSpeaking }: VocabularyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-between py-4 px-6 border-b border-border hover:bg-muted/50 transition-colors"
    >
      <div className="flex-1 grid grid-cols-[auto_1fr_1fr_auto_auto] gap-6 items-center">
        <div className="text-muted-foreground w-16">
          #{word.id}
        </div>

        <div>
          <div className="font-medium text-foreground mb-1">
            {word.word}
          </div>
          {word.romanization && (
            <div className="text-sm text-muted-foreground">
              {word.romanization}
            </div>
          )}
        </div>

        <div className="text-foreground">
          {word.translation}
        </div>

        <div className="flex gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-secondary text-secondary-foreground">
            {word.category}
          </span>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${
            word.level === 'Basic' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
            word.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
            'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
          }`}>
            {word.level}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSpeak(word.word, speechLang)}
          disabled={isSpeaking}
          className="p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
          aria-label="Play pronunciation"
        >
          <Volume2 className={`w-5 h-5 ${isSpeaking ? 'animate-pulse' : ''}`} />
        </motion.button>
      </div>
    </motion.div>
  );
}
