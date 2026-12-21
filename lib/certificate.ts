import { createCanvas, loadImage, registerFont } from 'canvas';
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

export async function generateCertificate(data: CertificateData): Promise<Buffer> {
  const width = 1200;
  const height = 850;
  
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background gradient based on certificate type
  let gradient;
  switch (data.type) {
    case 'RED':
      gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#1a0a0a');
      gradient.addColorStop(1, '#4a0e0e');
      break;
    case 'BLUE':
      gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#0a0a1a');
      gradient.addColorStop(1, '#0e1a4a');
      break;
    case 'GOLD':
      gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#1a1a0a');
      gradient.addColorStop(1, '#4a3a0e');
      break;
  }
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Border glow effect
  ctx.strokeStyle = data.type === 'RED' ? '#ff4444' : 
                     data.type === 'BLUE' ? '#4466ff' : '#ffd700';
  ctx.lineWidth = 8;
  ctx.shadowBlur = 20;
  ctx.shadowColor = ctx.strokeStyle;
  ctx.strokeRect(30, 30, width - 60, height - 60);

  // Reset shadow
  ctx.shadowBlur = 0;

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('SESSIYA BOT', width / 2, 120);

  // Certificate type
  ctx.font = 'bold 36px Arial';
  ctx.fillStyle = data.type === 'RED' ? '#ff6666' : 
                   data.type === 'BLUE' ? '#6688ff' : '#ffd700';
  const typeText = data.type === 'RED' ? 'QIZIL SERTIFIKAT' :
                   data.type === 'BLUE' ? 'KÖK SERTIFIKAT' : 'OLTIN SERTIFIKAT';
  ctx.fillText(typeText, width / 2, 180);

  // Divider line
  ctx.beginPath();
  ctx.moveTo(300, 220);
  ctx.lineTo(900, 220);
  ctx.strokeStyle = ctx.fillStyle;
  ctx.lineWidth = 2;
  ctx.stroke();

  // User name
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px Arial';
  ctx.fillText(data.userName, width / 2, 300);

  // Slide name
  ctx.font = '32px Arial';
  ctx.fillStyle = '#cccccc';
  ctx.fillText(data.slideName, width / 2, 360);

  // Results box
  const boxY = 420;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.fillRect(250, boxY, 700, 180);
  
  ctx.strokeStyle = data.type === 'RED' ? '#ff4444' : 
                     data.type === 'BLUE' ? '#4466ff' : '#ffd700';
  ctx.lineWidth = 2;
  ctx.strokeRect(250, boxY, 700, 180);

  // Results text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px Arial';
  ctx.fillText(`${data.correctAnswers} / ${data.totalQuestions}`, width / 2, boxY + 60);
  
  ctx.font = '24px Arial';
  ctx.fillStyle = '#cccccc';
  ctx.fillText('To\'g\'ri javoblar', width / 2, boxY + 100);

  ctx.font = 'bold 42px Arial';
  ctx.fillStyle = data.type === 'RED' ? '#ff6666' : 
                   data.type === 'BLUE' ? '#6688ff' : '#ffd700';
  ctx.fillText(`${data.percentage.toFixed(1)}%`, width / 2, boxY + 150);

  // Date and Certificate ID
  ctx.font = '20px Arial';
  ctx.fillStyle = '#999999';
  ctx.textAlign = 'left';
  ctx.fillText(`Sana: ${formatDate(data.date)}`, 250, 680);
  
  ctx.textAlign = 'right';
  ctx.fillText(`Sertifikat ID: ${data.certificateId}`, 950, 680);

  // Message
  ctx.textAlign = 'center';
  ctx.font = 'italic 22px Arial';
  ctx.fillStyle = '#aaaaaa';
  const message = data.type === 'RED' 
    ? "Hali oldinda imkoniyatlar ko'p! O'z ustingda yana ishlagin!"
    : data.type === 'BLUE'
    ? "Ajoyib natija! Bilimlaringiz yaxshi darajada!"
    : "Mukammal natija! Siz a'lo darajada tayyorsiz!";
  
  // Wrap text
  const words = message.split(' ');
  let line = '';
  let y = 740;
  
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > 700 && i > 0) {
      ctx.fillText(line, width / 2, y);
      line = words[i] + ' ';
      y += 30;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, width / 2, y);

  return canvas.toBuffer('image/png');
}
