import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { CreateQuizDto } from './dto/create-quiz.dto';
import {
  QuizDetailResponseDto,
  QuizListResponseDto,
} from './dto/quiz-response.dto';
import { QuizService } from './quiz.service';

@Controller('quizzes')
export class QuizController {
  constructor(private readonly quizService: QuizService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createQuiz(
    @Body() createQuizDto: CreateQuizDto,
  ): Promise<QuizDetailResponseDto> {
    return this.quizService.createQuiz(createQuizDto);
  }

  @Get()
  async getAllQuizzes(): Promise<QuizListResponseDto[]> {
    return this.quizService.getAllQuizzes();
  }

  @Get(':id')
  async getQuizById(@Param('id') id: string): Promise<QuizDetailResponseDto> {
    return this.quizService.getQuizById(+id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteQuiz(@Param('id') id: string): Promise<void> {
    return this.quizService.deleteQuiz(+id);
  }
}
