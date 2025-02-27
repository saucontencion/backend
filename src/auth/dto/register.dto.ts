import { IsEmail, IsString, MinLength } from "class-validator"

export class registerDto {
   
    @IsString()
    name:string
   
    @IsString()
    @MinLength(6)
    password:string 

    @IsEmail()
    email:string
}
