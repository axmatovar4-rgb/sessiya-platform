import { formatDate } from './utils';

export interface CertificateData {
  userName: string;
  slideName: string;
  correctAnswers: number;
  totalQuestions: number;
  percentage: number;
  certificateId: string;
  date: Date;
  type: 'RED' | 'BLUE' | 'GOLD';
}

export async function generateCertificate(data: CertificateData): Promise<string> {
  // Generate HTML certificate instead of canvas-based
  const typeText = data.type === 'RED' ? 'QIZIL SERTIFIKAT' :
                   data.type === 'BLUE' ? 'KÖK SERTIFIKAT' : 'OLTIN SERTIFIKAT';
  
  const message = data.type === 'RED' 
    ? "Hali oldinda imkoniyatlar ko'p! O'z ustingda yana ishlagin!"
    : data.type === 'BLUE'
    ? "Ajoyib natija! Bilimlaringiz yaxshi darajada!"
    : "Mukammal natija! Siz a'lo darajada tayyorsiz!";

  const gradientColors = {
    RED: 'from-red-900 via-red-800 to-red-900',
    BLUE: 'from-blue-900 via-blue-800 to-blue-900',
    GOLD: 'from-yellow-900 via-yellow-800 to-yellow-900'
  };

  const accentColors = {
    RED: 'text-red-400',
    BLUE: 'text-blue-400',
    GOLD: 'text-yellow-400'
  };

  const borderColors = {
    RED: 'border-red-500',
    BLUE: 'border-blue-500',
    GOLD: 'border-yellow-500'
  };

  return `
    <div class="w-full h-full bg-gradient-to-br ${gradientColors[data.type]} p-8 flex flex-col items-center justify-center">
      <div class="border-4 ${borderColors[data.type]} rounded-2xl p-12 max-w-4xl w-full shadow-2xl">
        <h1 class="text-5xl font-bold text-white text-center mb-4">SESSIYA BOT</h1>
        <h2 class="text-3xl font-bold ${accentColors[data.type]} text-center mb-8">${typeText}</h2>
        <div class="h-1 w-32 mx-auto ${accentColors[data.type].replace('text-', 'bg-')} mb-12"></div>
        
        <p class="text-4xl font-bold text-white text-center mb-6">${data.userName}</p>
        <p class="text-2xl text-gray-300 text-center mb-12">${data.slideName}</p>
        
        <div class="bg-white bg-opacity-10 border-2 ${borderColors[data.type]} rounded-xl p-8 mb-8">
          <p class="text-4xl font-bold text-white text-center mb-2">${data.correctAnswers} / ${data.totalQuestions}</p>
          <p class="text-xl text-gray-300 text-center mb-4">To'g'ri javoblar</p>
          <p class="text-5xl font-bold ${accentColors[data.type]} text-center">${data.percentage.toFixed(1)}%</p>
        </div>
        
        <div class="flex justify-between text-gray-400 text-sm mb-6">
          <span>Sana: ${formatDate(data.date)}</span>
          <span>Sertifikat ID: ${data.certificateId}</span>
        </div>
        
        <p class="text-xl text-gray-300 text-center italic">${message}</p>
      </div>
    </div>
  `;
}
