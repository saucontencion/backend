import { IsString } from 'class-validator';

export class CreateZookeeperDto {
  @IsString()
  name: string;
}