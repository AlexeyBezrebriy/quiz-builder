import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { Question } from './question.model';

@Table({ tableName: 'quizzes', timestamps: true })
export class Quiz extends Model {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare description: string;

  @HasMany(() => Question, { onDelete: 'CASCADE' })
  declare questions: Question[];
}
