import { IsBoolean, IsInt, IsOptional, IsString, IsEnum, IsArray, IsObject } from 'class-validator';
import { BreedType } from '../entities/cat.entity'; // Importa el enum BreedType si está en otro archivo

// no estan funcionando, in opcional el ?, debe ser algo de la whithe list
export class CreateCatDto {
    @IsOptional()
    @IsInt()
    id?: number;

    @IsString()
    name?: string;

    @IsInt()
    age?: number;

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
