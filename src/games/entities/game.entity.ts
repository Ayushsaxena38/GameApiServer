import { Column, Model, Table, DataType } from 'sequelize-typescript';

@Table({ tableName: 'games' })
export class Game extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare title: string;

  @Column(DataType.STRING)
  declare platform: string;

  @Column(DataType.FLOAT)
  declare score: number;

  @Column(DataType.STRING)
  declare genre: string;

  @Column(DataType.STRING)
  declare editors_choice: string; // 'Y' or 'N'
}