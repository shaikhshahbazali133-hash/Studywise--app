export type StudyMode = 'explain' | 'deep-dive' | 'quiz' | 'flashcards' | 'summarize';

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  date: Date;
}

export interface StudySession {
  subject: string;
  mode: StudyMode;
  messages: Message[];
}
