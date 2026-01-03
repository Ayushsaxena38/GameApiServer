import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User)
        private userModel: typeof User,
    ){}

    async findOne(email:string) : Promise<User | null>{
        return this.userModel.findOne({where:{email}});
    }

    async create(createUserDto : any ): Promise<User>{
        return this.userModel.create(createUserDto);
    }
}
