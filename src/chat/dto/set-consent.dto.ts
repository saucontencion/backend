import { IsBoolean, IsInt, Min } from 'class-validator';

export class SetConsentDto {
  @IsInt()
  @Min(1)
  peerId: number;

  @IsBoolean()
  granted: boolean;
}
