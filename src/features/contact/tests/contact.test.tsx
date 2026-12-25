import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from '../components/ContactForm';
import { ContactSection } from '../components/ContactSection';
import { contact } from '../contact.data';
import { isValidContact, sendContact } from '../lib/web3forms';
import i18n from '@/i18n';
const message = {
  name: 'Visitor',
  email: 'visitor@example.com',
  subject: 'Portfolio',
  message: 'A sufficiently long message.',
};
beforeEach(async () => {
  await i18n.changeLanguage('es');
});
async function fillForm() {
  for (const [label, value] of [
    ['Nombre', message.name],
    ['Correo electrónico', message.email],
    ['Asunto', message.subject],
    ['Mensaje', message.message],
  ]) {
    if (label && value)
      await userEvent.type(
        screen.getByLabelText(label, { exact: true }),
        value,
      );
  }
}
describe('Contact integration', () => {
  it('validates actual fields', () => {
    expect(isValidContact(message)).toBe(true);
    expect(isValidContact({ ...message, email: 'invalid' })).toBe(false);
    expect(isValidContact({ ...message, message: 'short' })).toBe(false);
  });
  it('does not submit without configuration', () => {
    render(<ContactForm accessKey="" />);
    expect(
      screen.getByRole('button', { name: 'Enviar mensaje' }),
    ).toBeDisabled();
    expect(screen.getByText(/aún no está configurado/)).toBeVisible();
  });
  it('rejects provider failure even for HTTP 200', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: false }), { status: 200 }),
    );
    await expect(
      sendContact(message, 'public-test-key', new AbortController().signal),
    ).rejects.toThrow('Contact delivery failed');
  });
  it('rejects HTTP errors and malformed responses', async () => {
    const fetch = vi.spyOn(globalThis, 'fetch');
    for (const response of [
      new Response('{}', { status: 500 }),
      new Response('null'),
      new Response('invalid-json'),
    ]) {
      fetch.mockResolvedValueOnce(response);
      await expect(
        sendContact(message, 'public-test-key', new AbortController().signal),
      ).rejects.toThrow();
    }
  });
  it('sends the entered values and confirms only provider success', async () => {
    const fetch = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify({ success: true })));
    render(<ContactForm accessKey="public-test-key" />);
    await fillForm();
    await userEvent.click(
      screen.getByRole('button', { name: 'Enviar mensaje' }),
    );
    expect(
      await screen.findByText('Mensaje enviado. Gracias por escribir.'),
    ).toBeVisible();
    expect(fetch).toHaveBeenCalledWith(
      'https://api.web3forms.com/submit',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ ...message, access_key: 'public-test-key' }),
      }),
    );
    expect(screen.getByLabelText('Nombre')).toHaveValue('');
  });
  it('shows retry feedback and preserves data after network failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('offline'));
    render(<ContactForm accessKey="public-test-key" />);
    await fillForm();
    await userEvent.click(
      screen.getByRole('button', { name: 'Enviar mensaje' }),
    );
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo enviar',
    );
    expect(screen.getByRole('alert')).toHaveFocus();
    expect(screen.getByLabelText('Nombre')).toHaveValue('Visitor');
    expect(screen.getByRole('button')).toBeEnabled();
  });
  it('fills the pipe as each field becomes valid', async () => {
    const { container } = render(<ContactForm accessKey="public-test-key" />);
    const pipe = container.querySelector<HTMLElement>('.fill-pipe')!;
    expect(pipe.style.getPropertyValue('--filled')).toBe('0');
    await userEvent.type(screen.getByLabelText('Nombre'), message.name);
    expect(pipe.style.getPropertyValue('--filled')).toBe('1');
    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'no');
    expect(pipe.style.getPropertyValue('--filled')).toBe('1');
    await userEvent.clear(screen.getByLabelText('Correo electrónico'));
    await fillForm();
    expect(pipe.style.getPropertyValue('--filled')).toBe('4');
  });
  it('copies the address and says so', async () => {
    const user = userEvent.setup();
    render(<ContactSection heading="h2" accessKey="" />);
    await user.click(screen.getByRole('button', { name: 'Copiar correo' }));
    expect(await navigator.clipboard.readText()).toBe(contact.email);
    expect(screen.getByText('Correo copiado')).toBeVisible();
  });
});

describe('the hedgehog at the end of the pipe', () => {
  it('waits in its pipe and climbs back once the portrait is in view', () => {
    let seen: (entries: { isIntersecting: boolean }[]) => void = () => {};
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: typeof seen) {
          seen = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    const { container } = render(
      <ContactSection heading="h2" accessKey="key" />,
    );
    const portrait = container.querySelector('.contact-portrait')!;
    expect(portrait.querySelector('.hog')).not.toBeNull();
    expect(portrait).toHaveAttribute('data-back', 'false');
    act(() => seen([{ isIntersecting: true }]));
    expect(portrait).toHaveAttribute('data-back', 'true');
    vi.unstubAllGlobals();
  });
});
