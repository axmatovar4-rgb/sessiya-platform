'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { IoTrophy, IoCheckmark, IoClose, IoTime, IoHome, IoDownload, IoShare } from 'react-icons/io5';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function ResultsPage() {
  const router = useRouter();
  const params = useParams();
  const attemptId = params.attemptId as string;

  const [results, setResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/test/results/${attemptId}`)
      .then(res => res.json())
      .then(data => {
        setResults(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
        alert('Natijalarni yuklashda xatolik');
        router.push('/home');
      });
  }, [attemptId, router]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const getCertificateColor = (type: string) => {
    switch (type) {
      case 'GOLD':
        return 'from-yellow-500 to-yellow-600';
      case 'BLUE':
        return 'from-blue-500 to-blue-600';
      case 'RED':
        return 'from-red-500 to-red-600';
      default:
        return 'from-primary to-primary-dark';
    }
  };

  const getCertificateIcon = (type: string) => {
    switch (type) {
      case 'GOLD':
        return '🏆';
      case 'BLUE':
        return '💙';
      case 'RED':
        return '❤️';
      default:
        return '📜';
    }
  };

  const downloadCertificate = () => {
    window.open(`/api/certificate/${results?.certificateId}`, '_blank');
  };

  const shareToTelegram = () => {
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      const message = `Men SESSIYA BOT da ${results?.percentage}% natija qoldirdim! 🎉`;
      tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(message)}`);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 pb-20">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4"
        >
          <div className="text-8xl">
            {getCertificateIcon(results?.certificateType)}
          </div>
          <h1 className="text-4xl font-bold gradient-text">
            Tabriklaymiz!
          </h1>
          <p className="text-xl text-gray-300">
            Test muvaffaqiyatli yakunlandi
          </p>
        </motion.div>

        {/* Main Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className={`bg-gradient-to-br ${getCertificateColor(results?.certificateType)}/20 border-current/30`}>
            <div className="text-center space-y-6">
              <div>
                <p className="text-sm text-gray-400 mb-2">Umumiy natija</p>
                <p className="text-6xl font-bold">{results?.percentage || 0}%</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 py-6 border-y border-white/10">
                <div>
                  <div className="flex items-center justify-center gap-2 text-green-400 mb-1">
                    <IoCheckmark className="w-5 h-5" />
                    <span className="text-2xl font-bold">{results?.correctAnswers || 0}</span>
                  </div>
                  <p className="text-sm text-gray-400">To'g'ri</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-2 text-red-400 mb-1">
                    <IoClose className="w-5 h-5" />
                    <span className="text-2xl font-bold">{results?.incorrectAnswers || 0}</span>
                  </div>
                  <p className="text-sm text-gray-400">Noto'g'ri</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-2 text-gray-400 mb-1">
                    <IoTime className="w-5 h-5" />
                    <span className="text-2xl font-bold">{results?.timeSpent || 0}s</span>
                  </div>
                  <p className="text-sm text-gray-400">Vaqt</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-400 mb-2">Jami savollar</p>
                <p className="text-3xl font-bold">{results?.totalQuestions || 0}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Certificate Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <IoTrophy className="w-6 h-6 text-yellow-500" />
              Sertifikat
            </h3>
            <p className="text-gray-400 mb-4">
              Sertifikatingiz tayyor! Uni yuklab oling yoki Telegram orqali ulashing.
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={downloadCertificate}
              >
                <IoDownload className="w-5 h-5 mr-2" />
                Yuklab olish
              </Button>
              <Button
                className="flex-1"
                onClick={shareToTelegram}
              >
                <IoShare className="w-5 h-5 mr-2" />
                Ulashish
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4"
        >
          <Button
            variant="secondary"
            size="lg"
            className="flex-1"
            onClick={() => router.push('/home')}
          >
            <IoHome className="w-5 h-5 mr-2" />
            Bosh sahifa
          </Button>
          <Button
            size="lg"
            className="flex-1"
            onClick={() => router.push('/profile')}
          >
            Profilga o'tish
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
