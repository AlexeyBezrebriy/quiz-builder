import { Question } from '../../quiz/models/question.model';
import { Quiz } from '../../quiz/models/quiz.model';

export async function seedQuizzes() {
  const existingQuizzes = await Quiz.count();
  if (existingQuizzes > 0) {
    console.log('Database already seeded, skipping...');
    return;
  }

  const quiz1 = await Quiz.create({
    title: 'General Knowledge Quiz',
    description:
      'Test your general knowledge with these interesting questions!',
  });

  await Question.bulkCreate([
    {
      quizId: quiz1.id,
      type: 'multiple-choice',
      question: 'What is the capital of France?',
      options: ['London', 'Berlin', 'Paris', 'Madrid'],
      correctAnswer: [2],
    },
    {
      quizId: quiz1.id,
      type: 'multiple-choice',
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correctAnswer: [1],
    },
    {
      quizId: quiz1.id,
      type: 'true-false',
      question: 'The Great Wall of China is visible from space.',
      options: ['True', 'False'],
      correctAnswer: 1,
    },
    {
      quizId: quiz1.id,
      type: 'short-answer',
      question: 'What is the largest ocean on Earth?',
      options: [],
      correctAnswer: 'Pacific Ocean',
    },
  ]);

  const quiz2 = await Quiz.create({
    title: 'Science Basics',
    description: 'How well do you know basic science? Find out here!',
  });

  await Question.bulkCreate([
    {
      quizId: quiz2.id,
      type: 'multiple-choice',
      question: 'What is the chemical symbol for water?',
      options: ['H2O', 'CO2', 'O2', 'NaCl'],
      correctAnswer: [0],
    },
    {
      quizId: quiz2.id,
      type: 'multiple-choice',
      question: 'How many bones are in the adult human body?',
      options: ['186', '206', '226', '246'],
      correctAnswer: [1],
    },
    {
      quizId: quiz2.id,
      type: 'true-false',
      question: 'Light travels faster than sound.',
      options: ['True', 'False'],
      correctAnswer: 0,
    },
    {
      quizId: quiz2.id,
      type: 'multiple-choice',
      question:
        'Which of these can conduct electricity? (Select all that apply)',
      options: ['Copper', 'Wood', 'Gold', 'Plastic'],
      correctAnswer: [0, 2],
    },
    {
      quizId: quiz2.id,
      type: 'short-answer',
      question: 'What is the powerhouse of the cell?',
      options: [],
      correctAnswer: 'Mitochondria',
    },
  ]);

  // Quiz 3: Programming Quiz
  const quiz3 = await Quiz.create({
    title: 'Programming Fundamentals',
    description: 'Test your programming knowledge with these questions.',
  });

  await Question.bulkCreate([
    {
      quizId: quiz3.id,
      type: 'multiple-choice',
      question: 'Which of the following is NOT a programming language?',
      options: ['Python', 'Java', 'HTML', 'C++'],
      correctAnswer: [2],
    },
    {
      quizId: quiz3.id,
      type: 'true-false',
      question: 'JavaScript and Java are the same language.',
      options: ['True', 'False'],
      correctAnswer: 1,
    },
    {
      quizId: quiz3.id,
      type: 'multiple-choice',
      question: 'What does SQL stand for?',
      options: [
        'Structured Query Language',
        'Simple Question Language',
        'Standard Queue List',
        'System Quality Level',
      ],
      correctAnswer: [0],
    },
    {
      quizId: quiz3.id,
      type: 'short-answer',
      question: 'What does API stand for?',
      options: [],
      correctAnswer: 'Application Programming Interface',
    },
  ]);

  console.log('Database seeded successfully with 3 quizzes!');
}
