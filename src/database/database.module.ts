import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
    imports:[
        ConfigModule.forRoot({
         isGlobal: true,
        }),
        SequelizeModule.forRoot({
            dialect:'mysql',
            host:process.env.DB_HOST,
            port:process.env.DB_PORT as unknown as number,
            username:process.env.DB_USER,
            password:process.env.DB_PASS,
            database:process.env.DB_NAME,
            // uri:process.env.MYSQLURI,
            autoLoadModels:true,
            synchronize:true,
            logging:false,
            pool:{
                max:5,
                min:0,
                idle:1000
            }
        })
    ]
})
export class DatabaseModule {}