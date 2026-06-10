import { Note } from '../entities/note.entity';
import { IsNotEmpty } from 'class-validator';

export class CreateNoteDto implements Omit<Note, 'id'> {
  @IsNotEmpty()
  content: string;

  @IsNotEmpty()
  timestamp: number;
}
