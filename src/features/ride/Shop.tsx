import { useEffect, useState } from 'react';
import { win } from '@/shared/lib/wins';
import { useTranslation } from 'react-i18next';
import source from '../../../dotnet/StockQuantity.cs?raw';
import {
  CUSTOMERS,
  PRICE,
  PRODUCTS,
  SHELF,
  fresh,
  order,
  patience,
  restock,
  sell,
  type Product,
} from './counter';
import body from './mascot/body.webp';
import { rules } from './rules';

const lines = source.replace(/\r/g, '').split('\n');
const from = lines.findIndex((line) => line.includes('StockQuantity Decrease'));
const CODE = lines.slice(from, from + 8).map((line) => line.slice(8));

const ICONS: Record<Product, string> = {
  laptop: 'M8 10h32v22H8zM3 36h42v4H3z',
  mouse:
    'M24 6c-8 0-12 6-12 14v8c0 8 4 14 12 14s12-6 12-14v-8c0-8-4-14-12-14zm-2 4h4v10h-4z',
  monitor: 'M5 8h38v26H5zM20 34h8v6h6v3H14v-3h6z',
};
const Icon = ({ of }: { of: Product }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d={ICONS[of]} fill="currentColor" fillRule="evenodd" />
  </svg>
);
const money = (n: number) => `$${n.toLocaleString('es-CO')}`;

type Said =
  | { key: 'intro' | 'loading' | 'error' | 'gone' | 'restocked' | 'none' }
  | { key: 'sold'; left: number }
  | { key: 'wrong'; product: Product };

/** Un turno en la tienda: a un lado se atiende y al otro SmartInventory lo anota. */
export function Shop({ still }: { still: boolean }) {
  const { t } = useTranslation('worlds');
  const [day, setDay] = useState(fresh);
  const [lost, setLost] = useState(0);
  const [said, setSaid] = useState<Said>({ key: 'intro' });
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [tests, setTests] = useState<string[][]>();

  const turn = day.served + lost;
  const done = turn >= CUSTOMERS;
  useEffect(() => {
    if (done) win('smart');
  }, [done]);
  const wants = order(turn);
  // La paciencia empieza a correr con la primera atención, no al llegar.
  const started = said.key !== 'intro';

  const serveOne = async (product: Product) => {
    if (busy || done) return;
    if (product !== wants) return setSaid({ key: 'wrong', product: wants });
    setBusy(true);
    setSaid({ key: 'loading' });
    try {
      const [kind, value] = (await rules())
        .Vender(day.stock[product], 1)
        .split('|');
      if (kind === 'ok') {
        setDay((now) => sell(now, product, Number(value)));
        setSaid({ key: 'sold', left: Number(value) });
      } else setSaid({ key: 'none' });
    } catch {
      setSaid({ key: 'error' });
    }
    setBusy(false);
  };
  const check = async () => {
    try {
      const report = (await rules()).Probar();
      setTests(report.split('\n').map((line) => line.split('|')));
    } catch {
      setSaid({ key: 'error' });
    }
  };
  const again = () => {
    setDay(fresh());
    setLost(0);
    setSaid({ key: 'intro' });
  };

  const message =
    said.key === 'sold'
      ? t(said.left ? 'ride.shop.sold' : 'ride.shop.last', {
          count: said.left,
        })
      : said.key === 'wrong'
        ? t('ride.shop.wrong', {
            product: t(`ride.shop.products.${said.product}`),
          })
        : t(`ride.shop.${said.key}`);
  const low = PRODUCTS.filter((p) => day.stock[p] < 2).length;

  return (
    <section className="shop" aria-labelledby="shop-title">
      <header className="game-head">
        <h2 id="shop-title">{t('ride.shop.title')}</h2>
        <p>{t('ride.shop.how')}</p>
      </header>
      <div className="shop-play">
        <div className="shop-counter">
          <img src={body} alt="" key={`hog-${day.served}`} />
          {done ? (
            <p className="bubble">
              {t('ride.shop.closed', { served: day.served, total: CUSTOMERS })}
            </p>
          ) : (
            <p className="bubble" key={`turn-${turn}`}>
              <span>{t('ride.shop.customer', { n: turn + 1 })}</span>
              <b>
                {t('ride.shop.wants', {
                  product: t(`ride.shop.products.${wants}`),
                })}
              </b>
              {!still && (
                <i
                  className="patience"
                  style={{
                    animationDuration: `${patience(turn)}s`,
                    animationPlayState: started && !busy ? 'running' : 'paused',
                  }}
                  onAnimationEnd={() => {
                    setLost((n) => n + 1);
                    setSaid({ key: 'gone' });
                  }}
                />
              )}
            </p>
          )}
          <span
            className="queue"
            aria-label={t('ride.shop.queue', {
              count: Math.max(0, CUSTOMERS - turn - 1),
            })}
            role="img"
          >
            {Array.from(
              { length: Math.max(0, CUSTOMERS - turn - 1) },
              (_, i) => (
                <i key={i} />
              ),
            )}
          </span>
        </div>
        <ul className="shelf">
          {PRODUCTS.map((product) => (
            <li key={product}>
              <button
                type="button"
                className="shop-item"
                data-empty={!day.stock[product]}
                aria-disabled={busy || done}
                onClick={() => void serveOne(product)}
              >
                <Icon of={product} />
                <strong>{t(`ride.shop.products.${product}`)}</strong>
                <span>{money(PRICE[product])}</span>
                <em>{t('ride.shop.units', { count: day.stock[product] })}</em>
              </button>
              {day.stock[product] < SHELF[product] && (
                <button
                  type="button"
                  className="shop-plain"
                  onClick={() => {
                    setDay((now) => restock(now, product));
                    setSaid({ key: 'restocked' });
                  }}
                >
                  {t('ride.restock')}
                  <span className="sr-only">
                    {' '}
                    {t(`ride.shop.products.${product}`)}
                  </span>
                </button>
              )}
            </li>
          ))}
        </ul>
        <p className="shop-result" role="status" data-said={said.key}>
          {message}
        </p>
        <div className="shop-row">
          {done && (
            <button type="button" className="shop-buy" onClick={again}>
              {t('ride.shop.again')}
            </button>
          )}
          <button
            type="button"
            className="shop-plain"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? t('ride.closeCode') : t('ride.openCode')}
          </button>
        </div>
        {open && (
          <div className="shop-code">
            <pre>
              {CODE.map((line, i) => {
                const hit =
                  (said.key === 'sold' && line.includes('return new')) ||
                  (said.key === 'none' && line.includes('Insufficient'));
                return (
                  <span
                    key={i}
                    data-hit={
                      hit ? (said.key === 'sold' ? 'ok' : 'no') : undefined
                    }
                  >
                    {line || ' '}
                  </span>
                );
              })}
            </pre>
            <button
              type="button"
              className="shop-plain"
              onClick={() => void check()}
            >
              {t('ride.runTests')}
            </button>
            {tests && (
              <ul>
                {tests.map(([verdict, name]) => (
                  <li key={name} data-ok={verdict === 'ok'}>
                    {t(verdict === 'ok' ? 'ride.pass' : 'ride.fail')}: {name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      <div className="shop-app">
        <p className="shop-brand">
          SMART<i>{'//'}</i>INV <small>{t('ride.shop.live')}</small>
        </p>
        <dl className="shop-stats">
          {(
            [
              ['today', money(day.total)],
              ['served', day.served],
              ['low', low],
              ['lost', lost],
            ] as const
          ).map(([name, value]) => (
            <div key={name} data-stat={name}>
              <dt>{t(`ride.shop.stats.${name}`)}</dt>
              <dd key={value}>{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="shop-bars">
          {PRODUCTS.map((product) => (
            <li key={product}>
              {t(`ride.shop.products.${product}`)}
              <i>
                <b
                  style={{
                    width: `${(day.stock[product] / SHELF[product]) * 100}%`,
                  }}
                />
              </i>
              {day.stock[product]}
            </li>
          ))}
        </ul>
        <table className="shop-invoices">
          <caption>{t('ride.shop.invoices')}</caption>
          <tbody>
            {day.invoices.slice(0, 4).map((inv) => (
              <tr key={inv.number}>
                <th scope="row">{`FAC-2026-0${inv.number}`}</th>
                <td>{t('ride.shop.customer', { n: inv.client })}</td>
                <td>{money(PRICE[inv.product])}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!day.invoices.length && (
          <p className="shop-empty">{t('ride.shop.noInvoices')}</p>
        )}
      </div>
    </section>
  );
}
