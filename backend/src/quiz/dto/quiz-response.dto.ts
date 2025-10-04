export class QuestionResponseDto {
  id: number;
  type: string;
  question: string;
  options: string[];
  correctAnswer: string | number | number[];
}

export class QuizListResponseDto {
  id: number;
  title: string;
  description: string;
  questionsCount: number;
}

export class QuizDetailResponseDto extends QuizListResponseDto {
  questions: QuestionResponseDto[];
}
