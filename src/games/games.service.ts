import { BadRequestException, Injectable, NotFoundException, OnModuleInit, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Game } from './entities/game.entity';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { Op , CreationAttributes } from 'sequelize';
import * as fs from 'fs';
import * as path from 'path';
import csv from 'csv-parser';
import { Readable } from 'stream';

@Injectable()
export class GamesService implements OnModuleInit {
  private readonly logger = new Logger(GamesService.name);

  constructor(
    @InjectModel(Game)
    private gameModel: typeof Game,
  ) {}

  //This runs automatically when the app starts
  async onModuleInit() {
    await this.autoSeed();
  }

  private async autoSeed() {
    try {
      const count = await this.gameModel.count();
      if (count === 0) {
        this.logger.log('Database is empty. seeding from generic file...');
        await this.seedGamesByGenericFilePath();
        this.logger.log('Auto-seeding completed successfully.');
      } else {
        this.logger.log(`Skipping auto-seeding. Database already has ${count} games.`);
      }
    } catch (error) {
      this.logger.error('Auto-seeding failed:', error);
    }
  }

  async create(createGameDto: CreateGameDto) {
    return this.gameModel.create({ ...createGameDto });
  }

  async findAll(query: any) {
    const where: any = {};
    const order: any[] = [];

    if (query.title) {
      where.title = { [Op.like]: `%${query.title}%` };
    }

    if (query.platform) where.platform = query.platform;
    if (query.genre) where.genre = query.genre;
    if (query.editors_choice) where.editors_choice = query.editors_choice;

    if (query.sort) {
      const [column, direction] = query.sort.split(':');
      if (column && direction) {
        order.push([column, direction.toUpperCase()]);
      }
    }

    return this.gameModel.findAll({ where, order });
  }

  async findOne(id: number) {
    const game = await this.gameModel.findByPk(id);
    if (!game) {
      throw new NotFoundException('Game not found');
    }
    return game;
  }

  async update(id: number, updateGameDto: UpdateGameDto) {
    const [affectedCount] = await this.gameModel.update(updateGameDto, {
      where: { id },
    });

    if (affectedCount === 0) {
      throw new NotFoundException('Game not found');
    }

    return this.findOne(id);
  }

  async remove(id: number) {
    const game = await this.findOne(id);
    if (!game) return { deleted: false };

    await game.destroy();
    return { deleted: true };
  }

  // Your existing logic, reused by autoSeed()
  async seedGamesByGenericFilePath() {
    const filePath = path.join(process.cwd(), 'data', 'games.csv');
    // Ensure the data folder exists or handle the error gracefully
    if (!fs.existsSync(filePath)) {
         this.logger.warn(`Seeding file not found at ${filePath}. Skipping.`);
         return { message: 'File not found', count: 0 };
    }

    const gamesToInsert: CreationAttributes<Game>[] = [];

    return new Promise<{ message: string; count: number }>((resolve, reject) => {
      fs.createReadStream(filePath)
      .on('error', (error) => {
            // If called via API, we want to throw. If via auto-seed, logging is handled by caller.
            reject(new NotFoundException(`File not found at: ${filePath}`));
        })
        .pipe(csv())
        .on('data', (row: any) => {
          // Add basic validation to ensure row isn't empty
          if(row.title) {
            gamesToInsert.push({
                title: row.title,
                platform: row.platform,
                score: Number(row.score),
                genre: row.genre,
                editors_choice: row.editors_choice,
            });
          }
        })
        .on('end', async () => {
          try {
            if (gamesToInsert.length > 0) {
                await this.gameModel.bulkCreate(gamesToInsert);
            }
            resolve({
              message: 'Database seeded successfully',
              count: gamesToInsert.length,
            });
          } catch (error) {
            reject(error);
          }
        })
        .on('error', reject);
    });
  }

  async seedGames(file: Express.Multer.File) {
    const gamesToInsert: CreationAttributes<Game>[] = [];

    if (!file.buffer) {
      throw new BadRequestException('File is empty or missing');
    }

    // console.log('Received File MimeType:', file.mimetype); 
    // Commented out logging to keep console clean, usually use Logger

    const allowedMimeTypes = ['text/csv', 'application/vnd.ms-excel', 'application/csv'];
    
    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        `Invalid file type. Got: ${file.mimetype}. Expected: CSV`
      );
    }

    const stream = Readable.from(file.buffer);

    return new Promise((resolve, reject) => {
      stream
        .pipe(csv())
        .on('data', (row: any) => {
           if(row.title) {
             gamesToInsert.push({
               title: row.title,
               platform: row.platform,
               score: Number(row.score),
               genre: row.genre,
               editors_choice: row.editors_choice,
             });
           }
        })
        .on('end', async () => {
          try {
            await this.gameModel.bulkCreate(gamesToInsert);
            resolve({ message: 'Database seeded successfully', count: gamesToInsert.length });
          } catch (error) {
            reject(error);
          }
        })
        .on('error', (error) => {
          reject(error);
        });
    });
  }
}