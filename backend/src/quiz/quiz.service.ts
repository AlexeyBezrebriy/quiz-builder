import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateQuizDto } from './dto/create-quiz.dto';
import {
  QuizDetailResponseDto,
  QuizListResponseDto,
} from './dto/quiz-response.dto';
import { Question } from './models/question.model';
import { Quiz } from './models/quiz.model';

@Injectable()
export class QuizService {
  constructor(
    @InjectModel(Quiz)
    private quizModel: typeof Quiz,
    @InjectModel(Question)
    private questionModel: typeof Question,
  ) {}

  async createQuiz(
    createQuizDto: CreateQuizDto,
  ): Promise<QuizDetailResponseDto> {
    const quiz = await this.quizModel.create({
      title: createQuizDto.title,
      description: createQuizDto.description,
    });

    const questions = await Promise.all(
      createQuizDto.questions.map((q) =>
        this.questionModel.create({
          quizId: quiz.id,
          type: q.type,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
        }),
      ),
    );

    return {
      id: quiz.id,
      title: quiz.title,
      description: quiz.description,
      questionsCount: questions.length,
      questions: questions.map((q) => ({
        id: q.id,
        type: q.type,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
      })),
    };
  }

  async getAllQuizzes(): Promise<QuizListResponseDto[]> {
    const quizzes = await this.quizModel.findAll({
      include: [
        {
          model: Question,
          attributes: ['id'],
        },
      ],
    });

    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      description: quiz.description,
      questionsCount: quiz.questions?.length || 0,
    }));
  }

  async getQuizById(id: number): Promise<QuizDetailResponseDto> {
    const quiz = await this.quizModel.findByPk(id, {
      include: [Question],
    });

    if (!quiz) {
      throw new NotFoundException(`Quiz with ID ${id} not found`);
    }

    return {
      id: quiz.id,
      title: quiz.title,
      description: quiz.description,
      questionsCount: quiz.questions?.length || 0,
      questions: (quiz.questions || []).map((q) => ({
        id: q.id,
        type: q.type,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
      })),
    };
  }

  async deleteQuiz(id: number): Promise<void> {
    const quiz = await this.quizModel.findByPk(id);

    if (!quiz) {
      throw new NotFoundException(`Quiz with ID ${id} not found`);
    }

    await quiz.destroy();
  }
}
