import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create slides
  const slides = await Promise.all([
    prisma.slide.upsert({
      where: { name: '1-SLAYD' },
      update: {},
      create: {
        name: '1-SLAYD',
        displayName: '1-SLAYD',
        description: 'Lotin tili fanidan yakuniy savollar',
        order: 1,
      },
    }),
    prisma.slide.upsert({
      where: { name: '2-SLAYD' },
      update: {},
      create: {
        name: '2-SLAYD',
        displayName: '2-SLAYD',
        description: 'Variant-31',
        order: 2,
      },
    }),
    prisma.slide.upsert({
      where: { name: '3-SLAYD' },
      update: {},
      create: {
        name: '3-SLAYD',
        displayName: '3-SLAYD',
        description: 'Lotin tili va tibbiyot terminologiyasi',
        order: 3,
      },
    }),
  ]);

  console.log('Slides created:', slides.length);

  // Sample questions for Slide 1
  const sampleQuestions1 = [
    {
      questionText: 'Lotin tilida "Salom" so\'zi qanday yoziladi?',
      correctAnswer: 'A',
      options: [
        { optionLetter: 'A', optionText: 'Salve' },
        { optionLetter: 'B', optionText: 'Vale' },
        { optionLetter: 'C', optionText: 'Ave' },
        { optionLetter: 'D', optionText: 'Pax' },
      ],
    },
    {
      questionText: '"Tabib" so\'zining lotin tilidagi ekvivalenti qaysi?',
      correctAnswer: 'B',
      options: [
        { optionLetter: 'A', optionText: 'Medicina' },
        { optionLetter: 'B', optionText: 'Medicus' },
        { optionLetter: 'C', optionText: 'Medico' },
        { optionLetter: 'D', optionText: 'Medicamentum' },
      ],
    },
  ];

  for (const q of sampleQuestions1) {
    await prisma.question.create({
      data: {
        slideId: slides[0].id,
        questionText: q.questionText,
        correctAnswer: q.correctAnswer,
        options: {
          create: q.options,
        },
      },
    });
  }

  console.log('Sample questions created');
  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
