import { IsBoolean, IsInt, IsOptional, IsString, IsEnum, IsArray, IsObject } from 'class-validator';

export class CreateCatDto {
    @IsInt()
    id?: number;

    @IsString()
    name?: string;

    @IsInt()
    age?: number;

    @IsString()
    breed?: string;

    @IsString()
    code?: string;

    @IsBoolean()
    isadopted?: boolean;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    favoriteToys?: string[];

    @IsOptional()
    @IsObject()
    nicknameForEnv?: any;


}
