import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { askedForTerminal } from '@/shared/hooks/useEngaged';
import { run, type Lang } from './commands';
import './extras.css';

const COPY = {
  open: { es: 'Abrir la terminal (Ctrl+K)', en: 'Open the terminal (Ctrl+K)' },
  close: { es: 'Cerrar la terminal', en: 'Close the terminal' },
  input: { es: 'Comando', en: 'Command' },
  hello: {
    es: 'Terminal del portafolio. Escribe ayuda y pulsa Enter.',
    en: 'Portfolio terminal. Type help and press Enter.',
  },
} as const;
const PROMPT = 'pipe@portafolio:~$';

/** Una terminal para recorrer el portafolio escribiendo. */
export function Terminal() {
  const { i18n } = useTranslation();
  const lang: Lang = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  const navigate = useNavigate();
  // Si Ctrl+K se pulsó mientras llegaba, se abre al llegar.
  const [open, setOpen] = useState(askedForTerminal);
  const [log, setLog] = useState<string[]>([]);
  const [text, setText] = useState('');
  const past = useRef<string[]>([]);
  const at = useRef(0);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((is) => !is);
      } else if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView?.({ block: 'nearest' });
  }, [log, open]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const result = run(text, lang);
    if (text.trim()) past.current.push(text);
    at.current = past.current.length;
    setLog((old) =>
      result.clear ? [] : [...old, `${PROMPT} ${text}`, ...result.lines],
    );
    setText('');
    if (result.download) {
      const link = document.createElement('a');
      link.href = result.download;
      link.download = '';
      link.click();
    }
    if (result.go) void navigate(result.go);
    if (result.close) setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="term-open"
        aria-label={COPY.open[lang]}
        title={COPY.open[lang]}
        onClick={() => setOpen(true)}
      >
        &gt;_
      </button>
      {open && (
        <div className="term" role="dialog" aria-label="Terminal">
          <div className="term-bar">
            <span>{PROMPT}</span>
            <button
              type="button"
              aria-label={COPY.close[lang]}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>
          <div className="term-log" role="log">
            <p>{COPY.hello[lang]}</p>
            {log.map((line, i) => (
              <p key={i} data-typed={line.startsWith(PROMPT)}>
                {line}
              </p>
            ))}
            <div ref={end} />
          </div>
          <form onSubmit={submit}>
            <label htmlFor="term-input">{PROMPT}</label>
            <input
              id="term-input"
              aria-label={COPY.input[lang]}
              autoFocus
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                const step =
                  event.key === 'ArrowUp'
                    ? -1
                    : event.key === 'ArrowDown'
                      ? 1
                      : 0;
                if (!step) return;
                event.preventDefault();
                at.current = Math.min(
                  past.current.length,
                  Math.max(0, at.current + step),
                );
                setText(past.current[at.current] ?? '');
              }}
            />
          </form>
        </div>
      )}
    </>
  );
}
