import type { ContactMessage } from '../types/contact.types';
export function isValidContact(message: ContactMessage): boolean {
  return (
    message.name.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email.trim()) &&
    message.subject.trim().length >= 2 &&
    message.message.trim().length >= 10
  );
}
export async function sendContact(
  message: ContactMessage,
  accessKey: string,
  signal: AbortSignal,
) {
  if (!accessKey || !isValidContact(message))
    throw new Error('Invalid contact configuration or fields');
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...message, access_key: accessKey }),
    signal,
  });
  const payload: unknown = await response.json();
  if (
    !response.ok ||
    typeof payload !== 'object' ||
    payload === null ||
    !('success' in payload) ||
    payload.success !== true
  )
    throw new Error('Contact delivery failed');
}
