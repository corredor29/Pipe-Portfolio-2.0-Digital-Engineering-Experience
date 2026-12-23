export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
export type ContactStatus =
  'idle' | 'sending' | 'success' | 'error' | 'invalid';
