import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/components/ui/Button';
import { isValidContact, sendContact } from '../lib/web3forms';
import type { ContactStatus, ContactMessage } from '../types/contact.types';
export function ContactForm({ accessKey }: { accessKey: string }) {
  const { t } = useTranslation('contact');
  const [status, setStatus] = useState<ContactStatus>('idle');
  const request = useRef<AbortController | null>(null);
  const feedback = useRef<HTMLParagraphElement>(null);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (status === 'invalid' || status === 'error') feedback.current?.focus();
  }, [status]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accessKey || request.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return;
    const message: ContactMessage = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      subject: String(data.get('subject') || '').trim(),
      message: String(data.get('message') || '').trim(),
    };
    if (!isValidContact(message)) {
      setStatus('invalid');
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setStatus('sending');
    try {
      await sendContact(
        message,
        accessKey,
        AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
      );
      if (!controller.signal.aborted) {
        setStatus('success');
        form.reset();
      }
    } catch {
      if (!controller.signal.aborted) setStatus('error');
    } finally {
      request.current = null;
    }
  }
  return (
    <form
      onSubmit={(event) => void submit(event)}
      aria-describedby="contact-help"
      className="contact-form"
    >
      <p id="contact-help">{accessKey ? t('required') : t('unconfigured')}</p>
      {(['name', 'email', 'subject', 'message'] as const).map((name) => (
        <label key={name} htmlFor={`contact-${name}`}>
          {t(name)}
          {name === 'message' ? (
            <textarea
              id={`contact-${name}`}
              name={name}
              required
              minLength={10}
              maxLength={5000}
              rows={6}
            />
          ) : (
            <input
              id={`contact-${name}`}
              name={name}
              type={name === 'email' ? 'email' : 'text'}
              required
              minLength={name === 'email' ? undefined : 2}
              maxLength={name === 'subject' ? 200 : 120}
              autoComplete={
                name === 'name' ? 'name' : name === 'email' ? 'email' : 'off'
              }
            />
          )}
        </label>
      ))}
      <div hidden>
        <label htmlFor="website">
          Website
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Button type="submit" disabled={!accessKey || status === 'sending'}>
        {status === 'sending' ? t('sending') : t('send')}
      </Button>
      <p
        ref={feedback}
        tabIndex={-1}
        role={status === 'error' || status === 'invalid' ? 'alert' : 'status'}
      >
        {status !== 'idle' && status !== 'sending' ? t(status) : ''}
      </p>
    </form>
  );
}
