import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ClaimBonusDto {
  @ApiProperty({ example: 'WELCOME100' })
  @IsString()
  code: string;
}
