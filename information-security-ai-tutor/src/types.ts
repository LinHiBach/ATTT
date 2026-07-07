export interface Slide {
  page: number;
  content: string;
  keyTakeaways?: string[];
}

export interface Document {
  id: string;
  title: string;
  category: 'Cryptography' | 'Network Security' | 'OS Security' | 'Database Security' | 'Malware' | 'Access Control';
  description: string;
  summary: string;
  keyTopics: string[];
  type: 'chapter' | 'lab';
  pagesCount: number;
  slides?: Slide[];
  labs?: {
    title: string;
    description: string;
    steps: string[];
    commands: string[];
  }[];
}

export interface QuizQuestion {
  id: string;
  type?: 'multiple_choice' | 'true_false' | 'fill_in_the_blank' | 'essay';
  question: string;
  options: string[];
  correctAnswer: number | string;
  explanation: string;
  topic: string;
  chapter?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  sources?: { docId: string; page?: number; title: string }[];
}

export interface StudyNote {
  id: string;
  title: string;
  content: string;
  docId?: string;
  createdAt: string;
}
