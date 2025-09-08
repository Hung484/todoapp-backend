import { IsOptional, IsString, IsBoolean, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTaskDto {
  @ApiProperty({
    description: 'The name/description of the task',
    example: 'Buy groceries and milk',
    required: false,
    maxLength: 255
  })
  @IsOptional()
  @IsString({ message: 'Tên nhiệm vụ phải là chuỗi.' })
  @MaxLength(255, { message: 'Tên nhiệm vụ không được vượt quá 255 ký tự.' })
  name?: string;

  @ApiProperty({
    description: 'Whether the task is completed or not',
    example: true,
    required: false
  })
  @IsOptional()
  @IsBoolean({ message: 'Trạng thái hoàn thành phải là boolean.' })
  isCompleted?: boolean;
}