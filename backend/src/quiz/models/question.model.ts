import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Quiz } from './quiz.model';

@Table({ tableName: 'questions', timestamps: true })
export class Question extends Model {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @ForeignKey(() => Quiz)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quizId: number;

  @Column({
    type: DataType.ENUM('multiple-choice', 'true-false', 'short-answer'),
    allowNull: false,
  })
  declare type: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare question: string;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    defaultValue: [],
  })
  declare options: string[];

  @Column({
    type: DataType.JSONB,
    allowNull: false,
  })
  declare correctAnswer: string | number | number[];

  @BelongsTo(() => Quiz)
  declare quiz: Quiz;
}
