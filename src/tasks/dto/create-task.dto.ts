import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({
    description: 'The name/description of the task',
    example: 'Buy groceries',
    maxLength: 255
  })
  @IsNotEmpty({ message: 'Tên nhiệm vụ không được để trống.' })
  @IsString({ message: 'Tên nhiệm vụ phải là chuỗi.' })
  @MaxLength(255, { message: 'Tên nhiệm vụ không được vượt quá 255 ký tự.' })
  name: string;
}