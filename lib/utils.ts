export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function getCertificateType(percentage: number): 'RED' | 'BLUE' | 'GOLD' {
  if (percentage < 60) return 'RED';
  if (percentage < 85) return 'BLUE';
  return 'GOLD';
}

export function getCertificateMessage(type: 'RED' | 'BLUE' | 'GOLD'): string {
  switch (type) {
    case 'RED':
      return "Hali oldinda imkoniyatlar ko'p! O'z ustingda yana ishlagin!";
    case 'BLUE':
      return "Ajoyib natija! Bilimlaringiz yaxshi darajada!";
    case 'GOLD':
      return "Mukammal natija! Siz a'lo darajada tayyorsiz!";
  }
}

export function generateCertificateId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 9);
  return `SESSIYA-${timestamp}-${random}`.toUpperCase();
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
