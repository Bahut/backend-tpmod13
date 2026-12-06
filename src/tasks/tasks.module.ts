import { Body, Controller, Get, Module, Post, UseGuards } from '@nestjs/common';
import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { AuthModule } from '../auth/auth.module';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

class CreateTaskDto {
  @IsString() @MinLength(3) @MaxLength(200) title: string;
  @IsOptional() @IsString() @MaxLength(500) description?: string;
  @IsIn(['low', 'medium', 'high']) priority: 'low' | 'medium' | 'high';
}

@UseGuards(JwtAuthGuard)
@Controller('tasks')
class TasksController {
  private tasks: (CreateTaskDto & { id: number })[] = [];
  @Get() list() { return this.tasks; }
  @Post() create(@Body() dto: CreateTaskDto) {
    const task = { id: this.tasks.length + 1, ...dto };
    this.tasks.push(task);
    return task;
  }
}

@Module({ imports: [AuthModule], controllers: [TasksController] })
export class TasksModule {}
