'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { IoTrophy, IoBook, IoCertificate, IoHome, IoCalendar, IoTime } from 'react-icons/io5';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { formatDate } from '@/lib/utils';

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userData = sessionStorage.getItem('user');
    if (!userData) {
      router.push('/');
      return;
    }

    const user = JSON.parse(userData);

    fetch(`/api/user/profile?userId=${user.id}`)
      .then(res => res.json())
      .then(data => {
        setProfile(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, [router]);

  if (isLoading || !profile) {
    return <LoadingSpinner />;
  }

  const { user, statistics, recentTests, certificates } = profile;

  return (
    <div className="min-h-screen p-4 md:p-6 pb-20">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold gradient-text">Profil</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/home')}
          >
            <IoHome className="w-5 h-5" />
          </Button>
        </div>

        {/* User Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <div className="flex items-center gap-4">
              {user.photoUrl ? (
                <img
                  src={user.photoUrl}
                  alt={user.firstName}
                  className="w-20 h-20 rounded-full border-2 border-primary"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-3xl font-bold">
                  {user.firstName[0]}
                </div>
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-bold">
                  {user.firstName} {user.lastName || ''}
                </h2>
                {user.username && (
                  <p className="text-gray-400">@{user.username}</p>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  Ro'yxatdan o'tgan: {formatDate(new Date(user.createdAt))}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xl font-semibold mb-4">Statistika</h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30">
              <div className="text-center">
                <IoBook className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <p className="text-3xl font-bold">{statistics.totalTests}</p>
                <p className="text-sm text-gray-400 mt-1">Testlar</p>
              </div>
            </Card>
            <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30">
              <div className="text-center">
                <IoTrophy className="w-8 h-8 mx-auto mb-2 text-green-400" />
                <p className="text-3xl font-bold">{statistics.bestResult.toFixed(1)}%</p>
                <p className="text-sm text-gray-400 mt-1">Eng yaxshi</p>
              </div>
            </Card>
            <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/30">
              <div className="text-center">
                <span className="text-3xl mx-auto mb-2 block">📊</span>
                <p className="text-3xl font-bold">{statistics.averagePercentage.toFixed(1)}%</p>
                <p className="text-sm text-gray-400 mt-1">O'rtacha</p>
              </div>
            </Card>
            <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-yellow-500/30">
              <div className="text-center">
                <IoCertificate className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
                <p className="text-3xl font-bold">{statistics.totalCertificates}</p>
                <p className="text-sm text-gray-400 mt-1">Sertifikatlar</p>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Recent Tests */}
        {recentTests && recentTests.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-4">So'nggi testlar</h3>
            <div className="space-y-3">
              {recentTests.map((test: any, index: number) => (
                <Card key={test.id} hover>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold">{test.slideName}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                        <span className="flex items-center gap-1">
                          <IoCalendar className="w-4 h-4" />
                          {formatDate(new Date(test.completedAt))}
                        </span>
                        <span className="flex items-center gap-1">
                          <IoTime className="w-4 h-4" />
                          {test.timeSpent}s
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">
                        {test.percentage.toFixed(1)}%
                      </p>
                      <p className="text-sm text-gray-400">
                        {test.correctAnswers}/{test.totalQuestions}
                      </p>
                    </div>
                    <div className="text-3xl ml-4">
                      {test.certificateType === 'GOLD' ? '🏆' :
                       test.certificateType === 'BLUE' ? '💙' : '❤️'}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Certificates */}
        {certificates && certificates.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold mb-4">Sertifikatlar</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {certificates.slice(0, 6).map((cert: any) => (
                <Card
                  key={cert.id}
                  hover
                  onClick={() => window.open(`/api/certificate/${cert.certificateId}`, '_blank')}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">
                      {cert.type === 'GOLD' ? '🏆' :
                       cert.type === 'BLUE' ? '💙' : '❤️'}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{cert.slideName}</p>
                      <p className="text-sm text-gray-400">
                        {formatDate(new Date(cert.createdAt))}
                      </p>
                    </div>
                    <p className="text-xl font-bold text-primary">
                      {cert.percentage.toFixed(1)}%
                    </p>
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
