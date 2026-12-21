'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  IoPeople, 
  IoBook, 
  IoTrophy, 
  IoStatsChart,
  IoMegaphone,
  IoLogOut,
  IoAdd
} from 'react-icons/io5';
import Logo from '@/components/Logo';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [announcementText, setAnnouncementText] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const userData = sessionStorage.getItem('user');
    const isAdmin = sessionStorage.getItem('isAdmin');

    if (!userData || isAdmin !== 'true') {
      router.push('/home');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);

    // Fetch admin stats
    fetch('/api/admin/stats', {
      headers: {
        'x-telegram-id': parsedUser.telegramId,
      },
    })
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });

    // Fetch users
    fetch('/api/admin/users?limit=10', {
      headers: {
        'x-telegram-id': parsedUser.telegramId,
      },
    })
      .then(res => res.json())
      .then(data => setUsers(data.users))
      .catch(console.error);

    // Fetch questions
    fetch('/api/admin/questions', {
      headers: {
        'x-telegram-id': parsedUser.telegramId,
      },
    })
      .then(res => res.json())
      .then(data => setQuestions(data.slice(0, 10)))
      .catch(console.error);
  }, [router]);

  const sendAnnouncement = async () => {
    if (!announcementText.trim() || !user) return;

    setIsSending(true);
    try {
      const response = await fetch('/api/admin/announcement', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-id': user.telegramId,
        },
        body: JSON.stringify({ message: announcementText }),
      });

      const data = await response.json();
      
      if (data.success) {
        alert(`E'lon yuborildi! ${data.sent} foydalanuvchiga yetkazildi.`);
        setShowAnnouncementModal(false);
        setAnnouncementText('');
      } else {
        alert('E\'lon yuborishda xatolik yuz berdi');
      }
    } catch (error) {
      console.error(error);
      alert('Xatolik yuz berdi');
    } finally {
      setIsSending(false);
    }
  };

  if (isLoading || !user || !stats) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen p-4 md:p-6 pb-20">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-primary/20 text-primary text-sm font-semibold">
              Administrator
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                sessionStorage.clear();
                router.push('/');
              }}
            >
              <IoLogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-2xl p-6"
        >
          <h1 className="text-3xl font-bold gradient-text">
            Admin Panel
          </h1>
          <p className="text-gray-400 mt-2">
            SESSIYA BOT platformasini boshqarish
          </p>
        </motion.div>

        {/* Stats */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Statistika</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Jami foydalanuvchilar</p>
                  <p className="text-3xl font-bold mt-1">{stats.totalUsers}</p>
                  <p className="text-xs text-green-400 mt-1">
                    +{stats.newUsersToday} bugun
                  </p>
                </div>
                <IoPeople className="w-12 h-12 text-blue-400" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Jami testlar</p>
                  <p className="text-3xl font-bold mt-1">{stats.totalTests}</p>
                  <p className="text-xs text-green-400 mt-1">
                    +{stats.testsToday} bugun
                  </p>
                </div>
                <IoBook className="w-12 h-12 text-green-400" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">O'rtacha ball</p>
                  <p className="text-3xl font-bold mt-1">{stats.averageScore}%</p>
                </div>
                <IoStatsChart className="w-12 h-12 text-purple-400" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-yellow-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Mashhur test</p>
                  <p className="text-lg font-bold mt-1">
                    {stats.mostPopularSlide || 'N/A'}
                  </p>
                </div>
                <IoTrophy className="w-12 h-12 text-yellow-400" />
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Tezkor harakatlar</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card hover onClick={() => setShowAnnouncementModal(true)}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <IoMegaphone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">E'lon yuborish</p>
                  <p className="text-sm text-gray-400">Barcha foydalanuvchilarga</p>
                </div>
              </div>
            </Card>

            <Card hover onClick={() => router.push('/admin/questions')}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <IoAdd className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold">Savol qo'shish</p>
                  <p className="text-sm text-gray-400">Yangi savol yaratish</p>
                </div>
              </div>
            </Card>

            <Card hover onClick={() => router.push('/admin/users')}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <IoPeople className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold">Foydalanuvchilar</p>
                  <p className="text-sm text-gray-400">Ro'yxatni ko'rish</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Recent Users */}
        {users.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">So'nggi foydalanuvchilar</h2>
            <Card>
              <div className="space-y-3">
                {users.slice(0, 5).map((u: any) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {u.photoUrl ? (
                        <img
                          src={u.photoUrl}
                          alt={u.firstName}
                          className="w-10 h-10 rounded-full"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold">
                          {u.firstName[0]}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold">
                          {u.firstName} {u.lastName || ''}
                        </p>
                        {u.username && (
                          <p className="text-sm text-gray-400">@{u.username}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Testlar: {u.testCount}</p>
                      <p className="text-sm text-gray-400">Sertifikatlar: {u.certificateCount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Announcement Modal */}
        <Modal
          isOpen={showAnnouncementModal}
          onClose={() => setShowAnnouncementModal(false)}
          title="E'lon yuborish"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Xabar matni</label>
              <textarea
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                className="w-full h-32 px-4 py-3 rounded-xl glass border border-white/10 focus:border-primary focus:outline-none resize-none"
                placeholder="E'lon matnini kiriting..."
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setShowAnnouncementModal(false)}
              >
                Bekor qilish
              </Button>
              <Button
                className="flex-1"
                onClick={sendAnnouncement}
                isLoading={isSending}
                disabled={!announcementText.trim()}
              >
                Yuborish
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
