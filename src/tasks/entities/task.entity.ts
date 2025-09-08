import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('tasks')
export class Task {
  @ApiProperty({ description: 'The unique identifier of the task' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'The name/description of the task', maxLength: 255 })
  @Column({ length: 255 })
  name: string;

  @ApiProperty({ description: 'Whether the task is completed or not', default: false })
  @Column({ default: false, name: 'is_completed' })
  isCompleted: boolean;

  @ApiProperty({ description: 'When the task was created' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'When the task was last updated' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}