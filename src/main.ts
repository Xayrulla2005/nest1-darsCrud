import { InternalServerErrorException } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function Bootstrap() {
    try{
    const app= await NestFactory.create(AppModule);

    app.setGlobalPrefix("api")

     app.listen(3000, ()=>{
        console.log("Ishladi");
     })
    }catch(error){
        throw new InternalServerErrorException(error.message)
    }
}

void Bootstrap()