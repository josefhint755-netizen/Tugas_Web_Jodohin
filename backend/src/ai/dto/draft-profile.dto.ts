import { IsString, MaxLength, MinLength } from 'class-validator';

export class DraftProfileDto {
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  deskripsi: string;
}
