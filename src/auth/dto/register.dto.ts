import { Transform } from "class-transformer"
import { IsEmail, IsString, MinLength } from "class-validator"

export class RegisterDto {
   
    @Transform(({value}) => (typeof value === "string" ? value.trim() : value))
    @IsString()
    name:string
   
    @Transform(({value}) => value.trim())
    @IsString()
    @MinLength(6)
    password:string 

    @Transform(({value}) => (typeof value === "string" ? value.trim().toLowerCase() : value))
    @IsEmail()
    email:string
}
