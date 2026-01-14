export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  query: string;
}
