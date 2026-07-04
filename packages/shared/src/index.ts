// Shared types for BriefMate

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface Meeting {
  id: string;
  userId: string;
  title: string;
  recordingUrl?: string;
  transcript?: string;
  summary?: string;
  status: 'processing' | 'ready' | 'error';
  duration?: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiError {
  message: string;
  status: number;
}