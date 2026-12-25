import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PRESETS, SOURCE, read, respond, type Answer } from './lab';
import { rules } from './rules';

const START = 5;
type Lang = 'es' | 'en';
const COPY = {
  title: { es: 'Rompe mi API', en: 'Break my API' },
  lead: {
    es: 'Envía pedidos de venta, también los absurdos. Responde la regla real de SmartInventory, en C#, dentro de tu navegador.',
    en: 'Send sale requests, absurd ones included. The real SmartInventory rule answers, in C#, inside your browser.',
  },
  route: {
    es: 'simulado: no hay servidor',
    en: 'simulated: there is no server',
  },
  body: { es: 'Cuerpo del pedido', en: 'Request body' },
  send: { es: 'Enviar', en: 'Send' },
  wait: { es: 'Cargando .NET…', en: 'Loading .NET…' },
  stock: { es: 'Stock', en: 'Stock' },
  restock: { es: 'Reponer', en: 'Restock' },
  empty: {
    es: 'Aún no hay respuesta. Envía un pedido.',
    en: 'No response yet. Send a request.',
  },
  by: { es: 'Respondió esta línea de', en: 'Answered by this line of' },
  early: {
    es: 'Este pedido no llegó al C#: la página lo detuvo antes, como haría la API al leer el JSON.',
    en: 'This request never reached the C#: the page stopped it first, as the API would when reading the JSON.',
  },
  down: {
    es: 'No se pudo cargar .NET. Inténtalo otra vez.',
    en: 'Could not load .NET. Try again.',
  },
  score: {
    es: (n: number) => `Pedidos enviados: ${n} · Veces que se rompió: 0`,
    en: (n: number) => `Requests sent: ${n} · Times it broke: 0`,
  },
  presets: {
    ok: { es: 'Venta normal', en: 'Normal sale' },
    many: { es: 'Pedir de más', en: 'Ask for too many' },
    zero: { es: 'Cantidad cero', en: 'Zero quantity' },
    negative: { es: 'Cantidad negativa', en: 'Negative quantity' },
    text: { es: 'Texto por número', en: 'Text as a number' },
  },
  errors: {
    json: {
      es: 'El cuerpo no es JSON válido.',
      en: 'The body is not valid JSON.',
    },
    type: {
      es: '"quantity" debe ser un número entero.',
      en: '"quantity" must be a whole number.',
    },
  },
} as const;

interface Shown {
  status: number;
  body: Record<string, string | number>;
  rule?: Answer['rule'];
}

/** Un cliente HTTP de juguete contra la regla de stock de verdad. */
export function ApiLab() {
  const { i18n } = useTranslation();
  const lang: Lang = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  const [text, setText] = useState<string>(PRESETS[0].body);
  const [stock, setStock] = useState(START);
  const [shown, setShown] = useState<Shown | null>(null);
  const [sent, setSent] = useState(0);
  const [state, setState] = useState<'idle' | 'wait' | 'down'>('idle');

  const send = async () => {
    if (state === 'wait') return;
    const request = read(text);
    setSent((n) => n + 1);
    if ('error' in request) {
      setShown({
        status: 400,
        body: {
          error: 'BadRequest',
          message: COPY.errors[request.error][lang],
        },
      });
      return;
    }
    setState('wait');
    try {
      const answer = respond((await rules()).Vender(stock, request.quantity));
      if (answer.status === 201) setStock(Number(answer.body.remaining));
      setShown(answer);
      setState('idle');
    } catch {
      setState('down');
    }
  };

  return (
    <section className="api-lab" aria-labelledby="lab-title">
      <header>
        <h3 id="lab-title">{COPY.title[lang]}</h3>
        <p>{COPY.lead[lang]}</p>
      </header>
      <div className="lab-panes">
        <form
          className="lab-ask"
          onSubmit={(event) => {
            event.preventDefault();
            void send();
          }}
        >
          <p className="lab-route">
            <b>POST</b> /sales <small>{COPY.route[lang]}</small>
          </p>
          <div className="lab-presets">
            {PRESETS.map((preset) => (
              <button
                type="button"
                key={preset.id}
                aria-pressed={text === preset.body}
                onClick={() => setText(preset.body)}
              >
                {COPY.presets[preset.id][lang]}
              </button>
            ))}
          </div>
          <textarea
            aria-label={COPY.body[lang]}
            spellCheck={false}
            rows={3}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="lab-actions">
            <button type="submit" className="lab-send">
              {COPY.send[lang]}
            </button>
            <span>
              {COPY.stock[lang]}: {stock}
            </span>
            <button type="button" onClick={() => setStock(START)}>
              {COPY.restock[lang]}
            </button>
          </div>
          <p className="lab-score">{COPY.score[lang](sent)}</p>
        </form>
        <div className="lab-answer" aria-live="polite">
          {state === 'wait' ? (
            <p className="lab-note">{COPY.wait[lang]}</p>
          ) : state === 'down' ? (
            <p className="lab-note">{COPY.down[lang]}</p>
          ) : shown ? (
            <>
              <p className="lab-status" data-kind={String(shown.status)[0]}>
                <b>{shown.status}</b>
                {shown.status === 201
                  ? 'Created'
                  : shown.status === 409
                    ? 'Conflict'
                    : 'Bad Request'}
              </p>
              <pre>{JSON.stringify(shown.body, null, 2)}</pre>
              {shown.rule ? (
                <>
                  <p className="lab-note">
                    {COPY.by[lang]} <code>StockQuantity.cs</code>
                  </p>
                  <pre className="lab-code">
                    {SOURCE.map((line) => (
                      <span key={line.text} data-hit={line.rule === shown.rule}>
                        {line.text}
                        {'\n'}
                      </span>
                    ))}
                  </pre>
                </>
              ) : (
                <p className="lab-note">{COPY.early[lang]}</p>
              )}
            </>
          ) : (
            <p className="lab-note">{COPY.empty[lang]}</p>
          )}
        </div>
      </div>
    </section>
  );
}
