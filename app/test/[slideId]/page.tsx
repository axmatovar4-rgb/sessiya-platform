'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { IoClose, IoCheckmark, IoTime } from 'react-icons/io5';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface Question {
  id: string;
  questionText: string;
  options: Array<{
    id: string;
    optionLetter: string;
    optionText: string;
  }>;
}

export default function TestPage() {
  const router = useRouter();
  const params = useParams();
  const slideId = params.slideId as string;

  const [user, setUser] = useState<any>(null);
  const [slide, setSlide] = useState<any>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [attemptId, setAttemptId] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [answerResult, setAnswerResult] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isLoading, setIsLoading] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);

  // Cancel test on visibility change
  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (document.hidden && attemptId) {
        // User left the test
        await fetch('/api/test/cancel', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ attemptId }),
        });

        alert("Siz test oynasini tark etganingiz sabab test oynasidan chiqarildingiz");
        router.push('/home');
      }
    };

    // Telegram Mini App visibility
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.onEvent('viewportChanged', (data: any) => {
        if (!data.isExpanded) {
          handleVisibilityChange();
        }
      });
    }

    // Browser visibility API
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [attemptId, router]);

  useEffect(() => {
    const userData = sessionStorage.getItem('user');
    if (!userData) {
      router.push('/');
      return;
    }

    setUser(JSON.parse(userData));

    // Fetch slide info
    fetch('/api/slides')
      .then(res => res.json())
      .then(data => {
        const foundSlide = data.find((s: any) => s.id === slideId);
        setSlide(foundSlide);
        setIsLoading(false);
      })
      .catch(console.error);
  }, [router, slideId]);

  const startTest = async () => {
    setShowInstructions(false);
    setIsLoading(true);

    try {
      const response = await fetch('/api/test/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, slideId }),
      });

      const data = await response.json();
      setAttemptId(data.attemptId);
      setQuestions(data.questions);
      setIsLoading(false);
    } catch (error) {
      console.error('Error starting test:', error);
      alert('Test boshlashda xatolik yuz berdi');
      router.push('/home');
    }
  };

  // Timer
  useEffect(() => {
    if (!attemptId || isAnswered || showInstructions) return;

    if (timeLeft === 0) {
      handleTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, attemptId, isAnswered, showInstructions]);

  const handleTimeout = async () => {
    if (!selectedAnswer) {
      await submitAnswer(null, 30);
    }
    moveToNext();
  };

  const submitAnswer = async (answer: string | null, time: number) => {
    try {
      const response = await fetch('/api/test/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attemptId,
          questionId: questions[currentIndex].id,
          selectedAnswer: answer,
          timeSpent: time,
        }),
      });

      const result = await response.json();
      setAnswerResult(result);
      setIsAnswered(true);
    } catch (error) {
      console.error('Error submitting answer:', error);
    }
  };

  const handleAnswerSelect = async (optionLetter: string) => {
    if (isAnswered) return;

    setSelectedAnswer(optionLetter);
    const timeSpent = 30 - timeLeft;
    await submitAnswer(optionLetter, timeSpent);
  };

  const moveToNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setAnswerResult(null);
      setTimeLeft(30);
    } else {
      completeTest();
    }
  };

  const completeTest = async () => {
    try {
      await fetch('/api/test/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attemptId }),
      });

      router.push(`/results/${attemptId}`);
    } catch (error) {
      console.error('Error completing test:', error);
      alert('Test tugatishda xatolik yuz berdi');
    }
  };

  if (isLoading || !slide) {
    return <LoadingSpinner />;
  }

  if (showInstructions) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-strong rounded-2xl p-8 max-w-2xl w-full space-y-6"
        >
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold gradient-text">{slide.displayName}</h1>
            <p className="text-gray-400">{slide.description}</p>
          </div>

          <div className="glass rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-semibold">Test qoidalari:</h2>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span>Jami <strong>{slide.questionCount} ta savol</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span>Har bir savol uchun <strong>30 soniya</strong> beriladi</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span>Har bir savolda <strong>4 ta javob varianti</strong> mavjud</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span>Javob tanlanganidan keyin <strong>darhol natija</strong> ko'rsatiladi</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 text-xl">⚠️</span>
                <span className="text-red-400">Test oynasidan chiqsangiz, test <strong>bekor qilinadi</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span>Test yakunida <strong>batafsil natija va sertifikat</strong> beriladi</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Button
              variant="secondary"
              size="lg"
              className="flex-1"
              onClick={() => router.push('/home')}
            >
              Bekor qilish
            </Button>
            <Button
              size="lg"
              className="flex-1"
              onClick={startTest}
            >
              Testni boshlash
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (questions.length === 0) {
    return <LoadingSpinner />;
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Progress Bar */}
        <div className="glass-strong rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">
              Savol {currentIndex + 1} / {questions.length}
            </span>
            <span className="text-sm font-semibold text-primary">
              {progress.toFixed(0)}%
            </span>
          </div>
          <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-primary to-primary-dark"
            />
          </div>
        </div>

        {/* Timer */}
        <motion.div
          key={`timer-${currentIndex}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="flex justify-center"
        >
          <div className="relative w-32 h-32">
            <svg className="transform -rotate-90 w-32 h-32">
              <circle
                cx="64"
                cy="64"
                r="45"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
                fill="none"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="45"
                stroke={timeLeft <= 10 ? '#ef4444' : '#8B5CF6'}
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={283}
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: 283 * (1 - timeLeft / 30) }}
                transition={{ duration: 1, ease: 'linear' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <IoTime className={`w-6 h-6 mx-auto mb-1 ${timeLeft <= 10 ? 'text-red-500' : 'text-primary'}`} />
                <span className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-white'}`}>
                  {timeLeft}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`question-${currentIndex}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="glass-strong rounded-2xl p-6 md:p-8"
          >
            <h2 className="text-xl md:text-2xl font-semibold mb-6">
              {currentQuestion.questionText}
            </h2>

            <div className="space-y-4">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedAnswer === option.optionLetter;
                const isCorrect = answerResult?.correctAnswer === option.optionLetter;
                
                let className = 'glass rounded-xl p-4 transition-all cursor-pointer hover:border-primary/50';
                
                if (isAnswered) {
                  if (isCorrect) {
                    className += ' border-green-500 bg-green-500/20';
                  } else if (isSelected && !isCorrect) {
                    className += ' border-red-500 bg-red-500/20';
                  }
                } else if (isSelected) {
                  className += ' border-primary bg-primary/20';
                }

                return (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: isAnswered ? 1 : 1.02 }}
                    whileTap={{ scale: isAnswered ? 1 : 0.98 }}
                    onClick={() => handleAnswerSelect(option.optionLetter)}
                    disabled={isAnswered}
                    className={className}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold
                        ${isAnswered && isCorrect ? 'bg-green-500' :
                          isAnswered && isSelected && !isCorrect ? 'bg-red-500' :
                          'bg-primary/20 text-primary'}`}
                      >
                        {isAnswered && isCorrect ? (
                          <IoCheckmark className="w-6 h-6" />
                        ) : isAnswered && isSelected && !isCorrect ? (
                          <IoClose className="w-6 h-6" />
                        ) : (
                          option.optionLetter
                        )}
                      </div>
                      <span className="text-left flex-1">{option.optionText}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex justify-end"
              >
                <Button onClick={moveToNext}>
                  {currentIndex < questions.length - 1 ? 'Keyingi savol' : 'Testni tugatish'}
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
