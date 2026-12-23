import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/components/ui/Button';
import { isValidContact, sendContact } from '../lib/web3forms';
import type { ContactStatus, ContactMessage } from '../types/contact.types';
const FIELDS = ['name', 'subject', 'message', 'email'] as const;
/** Campos listos, contados con la validación del propio navegador. */
const countReady = (form: HTMLFormElement) =>
  FIELDS.filter((name) => {
    const field = form.elements.namedItem(name);
    return (
      (field instanceof HTMLInputElement ||
        field instanceof HTMLTextAreaElement) &&
      field.value.trim() !== '' &&
      field.validity.valid
    );
  }).length;
export function ContactForm({ accessKey }: { accessKey: string }) {
  const { t } = useTranslation('contact');
  const [status, setStatus] = useState<ContactStatus>('idle');
  const [filled, setFilled] = useState(0);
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
        setFilled(0);
      }
    } catch {
      if (!controller.signal.aborted) setStatus('error');
    } finally {
      request.current = null;
    }
  }
  const field = (name: 'name' | 'subject' | 'email') => (
    <input
      id={`contact-${name}`}
      name={name}
      type={name === 'email' ? 'email' : 'text'}
      aria-label={t(name)}
      placeholder={t(name)}
      required
      minLength={name === 'email' ? undefined : 2}
      maxLength={name === 'subject' ? 200 : 120}
      autoComplete={name === 'subject' ? 'off' : name}
    />
  );
  return (
    <form
      onSubmit={(event) => void submit(event)}
      onInput={(event) => setFilled(countReady(event.currentTarget))}
      aria-describedby="contact-help"
      className="contact-form letter-form"
    >
      <div className="letter-line">
        <span>{t('hello')}</span> {field('name')}
      </div>
      <div className="letter-line">
        <span>{t('about')}</span> {field('subject')}
      </div>
      <textarea
        id="contact-message"
        name="message"
        aria-label={t('message')}
        placeholder={t('message')}
        required
        minLength={10}
        maxLength={5000}
        rows={3}
      />
      <div className="letter-line">
        <span>{t('reply')}</span> {field('email')}
      </div>
      <div hidden>
        <label htmlFor="website">
          Website
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="letter-send">
        <i
          className="fill-pipe"
          aria-hidden="true"
          data-full={filled === FIELDS.length}
          style={{ '--filled': String(filled) } as CSSProperties}
        />
        <Button type="submit" disabled={!accessKey || status === 'sending'}>
          {status === 'sending' ? t('sending') : t('send')}
        </Button>
      </div>
      <p id="contact-help">{accessKey ? t('required') : t('unconfigured')}</p>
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
