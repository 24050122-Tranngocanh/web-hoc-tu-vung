import { useState, useMemo } from 'react';
import { languagesData, VocabularyWord } from './data/vocabulary';
import { QuizHome } from './components/QuizHome';
import { QuizTest } from './components/QuizTest';
import { QuizResult } from './components/QuizResult';
import { VocabularyList } from './components/VocabularyList';

type AppState = 'home' | 'test' | 'result' | 'vocabulary';

interface Question {
  word: VocabularyWord;
  options: string[];
  correctAnswer: string;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>('home');
  const [selectedLanguage, setSelectedLanguage] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [timeLimit, setTimeLimit] = useState(10);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeSpent, setTimeSpent] = useState(0);

  const generateQuestions = (languageIndex: number, count: number): Question[] => {
    const language = languagesData[languageIndex];
    const allWords = [...language.words];

    // Shuffle and select words
    const shuffled = allWords.sort(() => Math.random() - 0.5);
    const selectedWords = shuffled.slice(0, count);

    return selectedWords.map(word => {
      // Get correct answer
      const correctAnswer = word.translation;

      // Generate wrong options from other words
      const otherWords = allWords.filter(w => w.id !== word.id);
      const shuffledOthers = otherWords.sort(() => Math.random() - 0.5);
      const wrongOptions = shuffledOthers.slice(0, 3).map(w => w.translation);

      // Combine and shuffle options
      const options = [correctAnswer, ...wrongOptions].sort(() => Math.random() - 0.5);

      return {
        word,
        options,
        correctAnswer
      };
    });
  };

  const handleStartQuiz = (languageIndex: number, questionCount: number, timeLimitMinutes: number) => {
    setSelectedLanguage(languageIndex);
    setTimeLimit(timeLimitMinutes);
    setQuestions(generateQuestions(languageIndex, questionCount));
    setAnswers({});
    setAppState('test');
  };

  const handleViewVocabulary = (languageIndex: number) => {
    setSelectedLanguage(languageIndex);
    setAppState('vocabulary');
  };

  const handleCompleteQuiz = (userAnswers: Record<number, string>, timeSpentSeconds: number) => {
    setAnswers(userAnswers);
    setTimeSpent(timeSpentSeconds);
    setAppState('result');
  };

  const handleRetry = () => {
    setAnswers({});
    setQuestions(generateQuestions(selectedLanguage, questions.length));
    setAppState('test');
  };

  const handleHome = () => {
    setAppState('home');
    setAnswers({});
    setQuestions([]);
  };

  const currentLanguage = languagesData[selectedLanguage];

  return (
    <div className="size-full">
      {appState === 'home' && (
        <QuizHome
          onStartQuiz={handleStartQuiz}
          onViewVocabulary={handleViewVocabulary}
        />
      )}

      {appState === 'vocabulary' && (
        <VocabularyList
          language={currentLanguage}
          onHome={handleHome}
        />
      )}

      {appState === 'test' && (
        <QuizTest
          language={currentLanguage}
          questions={questions}
          timeLimit={timeLimit}
          onComplete={handleCompleteQuiz}
        />
      )}

      {appState === 'result' && (
        <QuizResult
          language={currentLanguage}
          questions={questions}
          answers={answers}
          timeSpent={timeSpent}
          onRetry={handleRetry}
          onHome={handleHome}
        />
      )}
    </div>
  );
}