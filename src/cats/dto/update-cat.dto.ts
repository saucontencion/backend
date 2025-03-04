import { PartialType } from '@nestjs/mapped-types';
import { CreateCatDto } from './create-cat.dto';
import { IsInt } from 'class-validator';

export class UpdateCatDto extends PartialType(CreateCatDto) {


    @IsInt()
    zookeeper: number;
}
