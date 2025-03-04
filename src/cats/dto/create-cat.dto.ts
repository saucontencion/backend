import { IsBoolean, IsInt, IsOptional, IsString, IsEnum, IsArray, IsObject, isString, IsIn } from 'class-validator';
import { BreedType } from 'src/common/enum/breedType.enum';

// no estan funcionando, in opcional el ?, debe ser algo de la whithe list
// res: el ? es para typescript mientras validator es para los quien lo llame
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

    @IsInt()
    zookeeper: number;

}
