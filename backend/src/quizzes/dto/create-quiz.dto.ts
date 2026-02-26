import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsEnum,
  IsBoolean,
  IsArray,
  ValidateNested,
  ArrayMinSize,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';

export enum QuestionTypeEnum {
  BOOLEAN = 'BOOLEAN',
  INPUT = 'INPUT',
  CHECKBOX = 'CHECKBOX',
}

export class CreateOptionDto {
  @ApiProperty({ example: 'Paris' })
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @MinLength(1, { message: 'Option text must not be empty' })
  text: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  isCorrect: boolean;
}

export class CreateQuestionDto {
  @ApiProperty({ enum: QuestionTypeEnum, example: 'BOOLEAN' })
  @IsEnum(QuestionTypeEnum)
  type: QuestionTypeEnum;

  @ApiProperty({ example: 'Is the sky blue?' })
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @MinLength(1, { message: 'Prompt must not be empty' })
  prompt: string;

  @ApiPropertyOptional({ example: true })
  @ValidateIf((o) => o.type === QuestionTypeEnum.BOOLEAN)
  @IsBoolean()
  correctAnswer?: boolean;

  @ApiPropertyOptional({ example: 'Blue' })
  @ValidateIf((o) => o.type === QuestionTypeEnum.INPUT)
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @MinLength(1, { message: 'Correct answer text must not be empty' })
  correctAnswerText?: string;

  @ApiPropertyOptional({ type: [CreateOptionDto] })
  @ValidateIf((o) => o.type === QuestionTypeEnum.CHECKBOX)
  @IsArray()
  @ArrayMinSize(2)
  @ValidateNested({ each: true })
  @Type(() => CreateOptionDto)
  options?: CreateOptionDto[];
}

export class CreateQuizDto {
  @ApiProperty({ example: 'Geography Quiz' })
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @MinLength(1)
  title: string;

  @ApiProperty({ type: [CreateQuestionDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateQuestionDto)
  questions: CreateQuestionDto[];
}
