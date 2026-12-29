import { Transform } from "class-transformer"
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator"

export class RegisterDto {
   
    @Transform(({value}) => (typeof value === "string" ? value.trim() : value))
    @IsString()
    @IsNotEmpty()
    @MaxLength(64)
    sub:string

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
