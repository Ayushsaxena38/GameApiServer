import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, UseInterceptors, UploadedFile, ParseFilePipe } from '@nestjs/common';
import { GamesService } from './games.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { JwtAuthGuard } from 'src/auth/jwt/guards/jwt-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { 
  ApiTags, 
  ApiBearerAuth, 
  ApiOperation, 
  ApiResponse, 
  ApiQuery, 
  ApiConsumes, 
  ApiBody 
} from '@nestjs/swagger';

@ApiTags('games') // Groups these endpoints in Swagger
@ApiBearerAuth()  // Indicates these endpoints require a Bearer Token
@UseGuards(JwtAuthGuard) 
@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new game' })
  @ApiResponse({ status: 201, description: 'The game has been successfully created.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  create(@Body() createGameDto: CreateGameDto) {
    return this.gamesService.create(createGameDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all games with optional filtering and sorting' })
  @ApiResponse({ status: 200, description: 'List of games retrieved successfully.' })
  @ApiQuery({ name: 'title', required: false, description: 'Search by title (partial match)' })
  @ApiQuery({ name: 'platform', required: false, description: 'Filter by platform' })
  @ApiQuery({ name: 'genre', required: false, description: 'Filter by genre' })
  @ApiQuery({ name: 'sort', required: false, description: 'Sort format: "score:desc" or "title:asc"' })
  findAll(@Query() query: any) {
    return this.gamesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single game by ID' })
  @ApiResponse({ status: 200, description: 'Game found.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 404, description: 'Game not found.' })
  findOne(@Param('id') id: string) {
    return this.gamesService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a game' })
  @ApiResponse({ status: 200, description: 'Game updated successfully.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 404, description: 'Game not found.' })
  update(@Param('id') id: string, @Body() updateGameDto: UpdateGameDto) {
    return this.gamesService.update(+id, updateGameDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a game' })
  @ApiResponse({ status: 200, description: 'Game deleted successfully.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  remove(@Param('id') id: string) {
    return this.gamesService.remove(+id);
  }

  @Post('seed')
  @ApiOperation({ summary: 'Upload a CSV file to bulk seed games' })
  @ApiConsumes('multipart/form-data') // Tells Swagger this is a file upload
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { // Matches the parameter in FileInterceptor('file')
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Database seeded successfully.' })
  @ApiResponse({ status: 400, description: 'Invalid file type.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @UseInterceptors(FileInterceptor('file'))
  async seed(@UploadedFile() file: Express.Multer.File) {
    return this.gamesService.seedGames(file);
  }

  @Post('seedByGenericFilePath')
  @ApiOperation({ summary: 'Seed games from the default server-side CSV file' })
  seedGamesByGenericFilePath() {
    return this.gamesService.seedGamesByGenericFilePath();
  }
}