import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGameDto {
  @ApiProperty({ example: 'The Witcher 3: Wild Hunt', description: 'The title of the game' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'PC', description: 'Platform (PC, Xbox, PlayStation, etc.)' })
  @IsString()
  @IsNotEmpty()
  platform: string;

  @ApiProperty({ example: 9.5, description: 'Review score of the game' })
  @IsNumber()
  score: number;

  @ApiProperty({ example: 'RPG', description: 'Genre of the game' })
  @IsString()
  @IsNotEmpty()
  genre: string;

  @ApiProperty({ example: 'Y', description: 'Editors choice (Y/N)' })
  @IsString()
  @IsNotEmpty()
  editors_choice: string;
}