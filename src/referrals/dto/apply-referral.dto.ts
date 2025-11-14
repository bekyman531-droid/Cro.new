import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ApplyReferralDto {
  @ApiProperty({ example: 'ABC12345' })
  @IsString()
  @Length(4, 20)
  referralCode: string;
}
