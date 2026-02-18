
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  groundingUrls?: Array<{ title: string; uri: string }>;
}

export interface ImageEditState {
  original: string | null;
  edited: string | null;
  loading: boolean;
  error: string | null;
}

export enum AppTab {
  IMAGE_EDITOR = 'image_editor',
  GENERAL_CHAT = 'general_chat',
  LIGA_MX = 'liga_mx'
}
