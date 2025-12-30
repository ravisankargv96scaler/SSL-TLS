export enum TabId {
  BASICS = 'basics',
  ENCRYPTION = 'encryption',
  HANDSHAKE = 'handshake',
  CERTIFICATES = 'certificates',
  MITM = 'mitm',
  QUIZ = 'quiz',
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface HandshakeStep {
  id: number;
  title: string;
  description: string;
  sender: 'client' | 'server' | 'both';
}