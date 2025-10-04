import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';

class CreateQuestionDto {
  @IsEnum(['multiple-choice', 'true-false', 'short-answer'])
  type: string;

  @IsString()
  @IsNotEmpty()
  question: string;

  @IsArray()
  options: string[];

  @IsNotEmpty()
  correctAnswer: string | number | number[];
}

export class CreateQuizDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateQuestionDto)
  questions: CreateQuestionDto[];
}
