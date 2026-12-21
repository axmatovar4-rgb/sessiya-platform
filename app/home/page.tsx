'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { IoTrophy, IoBook, IoPerson, IoLogOut } from 'react-icons/io5';
import Logo from '@/components/Logo';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface User {
  id: string;
  telegramId: string;
  firstName: string;
  lastName?: string;
  username?: string;
  photoUrl?: string;
}

interface Slide {
  id: string;
  name: string;
  displayName: string;
  description: string;
  questionCount: number;
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  photoUrl?: string;
  percentage: number;
  correctAnswers: number;
  totalQuestions: number;
}

export default function HomeView() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [recentTest, setRecentTest] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userData = sessionStorage.getItem('user');
    if (!userData) {
      router.push('/');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);

    // Fetch slides
    fetch('/api/slides')
      .then(res => res.json())
      .then(data => setSlides(data))
      .catch(console.error);

    // Fetch leaderboard
    fetch('/api/leaderboard')
      .then(res => res.json())
      .then(data => setLeaderboard(data))
      .catch(console.error);

    // Fetch user profile for recent test
    fetch(`/api/user/profile?userId=${parsedUser.id}`)
      .then(res => res.json())
      .then(data => {
        if (data.recentTests && data.recentTests.length > 0) {
          setRecentTest(data.recentTests[0]);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, [router]);

  if (isLoading || !user) {
    return <LoadingSpinner />;
  }

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-500 to-yellow-600';
      case 2:
        return 'from-gray-300 to-gray-400';
      case 3:
        return 'from-orange-600 to-orange-700';
      default:
        return 'from-primary to-primary-dark';
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return '🥇';
      case 2:
        return '🥈';
      case 3:
        return '🥉';
      default:
        return rank;
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 pb-20">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/profile')}
            >
              <IoPerson className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-2xl p-6"
        >
          <div className="flex items-center gap-4">
            {user.photoUrl ? (
              <img
                src={user.photoUrl}
                alt={user.firstName}
                className="w-16 h-16 rounded-full border-2 border-primary"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-2xl font-bold">
                {user.firstName[0]}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold">
                Assalomu aleykum, {user.firstName}!
              </h1>
              <p className="text-gray-400">Bugun nimani o'rganamiz?</p>
            </div>
          </div>
        </motion.div>

        {/* Recent Test Result */}
        {recentTest && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gradient-to-br from-primary/20 to-primary-dark/20 border-primary/30">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <IoBook className="w-5 h-5" />
                So'nggi test natijasi
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-400">Test</p>
                  <p className="text-lg font-semibold">{recentTest.slideName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Natija</p>
                  <p className="text-lg font-semibold text-primary">
                    {recentTest.percentage.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">To'g'ri javoblar</p>
                  <p className="text-lg font-semibold">
                    {recentTest.correctAnswers}/{recentTest.totalQuestions}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Sertifikat</p>
                  <p className="text-lg font-semibold">
                    {recentTest.certificateType === 'GOLD' ? '🏆' : 
                     recentTest.certificateType === 'BLUE' ? '💙' : '❤️'}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Slides */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Testlar</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {slides.map((slide, index) => (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card hover neonBorder>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold gradient-text">
                          {slide.displayName}
                        </h3>
                        <p className="text-sm text-gray-400 mt-1">
                          {slide.description}
                        </p>
                      </div>
                      <div className="text-3xl">
                        {index === 0 ? '📚' : index === 1 ? '📖' : '📝'}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-sm text-gray-400">
                        {slide.questionCount} ta savol
                      </span>
                      <Button
                        size="sm"
                        onClick={() => router.push(`/test/${slide.id}`)}
                      >
                        Boshlash
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* TOP-3 Leaderboard */}
        {leaderboard.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <IoTrophy className="w-7 h-7 text-yellow-500" />
              TOP-3 Yetakchilar
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {leaderboard.map((entry) => (
                <Card
                  key={entry.rank}
                  className={`bg-gradient-to-br ${getRankStyle(entry.rank)}/20 border-current/30`}
                >
                  <div className="text-center space-y-3">
                    <div className="text-5xl">{getRankIcon(entry.rank)}</div>
                    <div className="flex flex-col items-center">
                      {entry.photoUrl ? (
                        <img
                          src={entry.photoUrl}
                          alt={entry.name}
                          className="w-16 h-16 rounded-full border-2 border-current"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-current/50 to-current/30 flex items-center justify-center text-2xl font-bold">
                          {entry.name[0]}
                        </div>
                      )}
                      <h3 className="text-lg font-bold mt-2">{entry.name}</h3>
                    </div>
                    <div className="space-y-1">
                      <p className="text-3xl font-bold">{entry.percentage.toFixed(1)}%</p>
                      <p className="text-sm text-gray-400">
                        {entry.correctAnswers}/{entry.totalQuestions} to'g'ri
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
