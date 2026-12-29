import { IsInt, Min } from 'class-validator';

export class AddContactDto {
  @IsInt()
  @Min(1)
  contactId: number;
}
