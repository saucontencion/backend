import { IsBoolean, IsInt, IsOptional, IsString, IsEnum, IsArray, IsObject } from 'class-validator';
import { BreedType } from '../entities/cat.entity'; // Importa el enum BreedType si está en otro archivo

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

    @IsOptional()
    @IsEnum(BreedType)
    breedType?: BreedType;
}
