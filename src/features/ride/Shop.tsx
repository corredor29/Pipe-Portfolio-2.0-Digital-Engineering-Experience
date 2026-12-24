import { useEffect, useRef, useState, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import source from '../../../dotnet/StockQuantity.cs?raw';
import type { Sale } from './RideCanvas';
import { rules } from './rules';
import { STOCK } from './stock';

const lines = source.replace(/\r/g, '').split('\n');
const from = lines.findIndex((line) => line.includes('StockQuantity Decrease'));
const CODE = lines.slice(from, from + 8).map((line) => line.slice(8));

interface Props {
  on: boolean;
  /** Sin 3D no hay animación que esperar. */
  still: boolean;
  stock: number;
  setStock(stock: number): void;
  sale: RefObject<Sale | null>;
}
type State = 'idle' | 'loading' | 'running' | 'error';

/** La tienda de SmartInventory: cada compra la decide su propio C#. */
export function Shop({ on, still, stock, setStock, sale }: Props) {
  const { t } = useTranslation('worlds');
  const [state, setState] = useState<State>('idle');
  const [result, setResult] = useState<{ ok: boolean; left: number }>();
  const [tests, setTests] = useState<string[][]>();
  const [open, setOpen] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const busy = state === 'loading' || state === 'running';

  const buy = async () => {
    if (busy) return;
    setState('loading');
    try {
      const [kind, value] = (await rules()).Vender(stock, 1).split('|');
      const ok = kind === 'ok';
      const left = ok ? Number(value) : stock;
      setState('running');
      setResult(undefined);
      sale.current = { start: performance.now(), ok };
      timers.current = [
        setTimeout(
          () => {
            setResult({ ok, left });
            setStock(left);
          },
          still ? 0 : 600,
        ),
        setTimeout(() => setState('idle'), still ? 0 : 2100),
      ];
    } catch {
      setState('error');
    }
  };
  const check = async () => {
    try {
      const report = (await rules()).Probar();
      setTests(report.split('\n').map((line) => line.split('|')));
    } catch {
      setState('error');
    }
  };
  const message = !result
    ? ''
    : !result.ok
      ? t('ride.none')
      : t('ride.sold', { count: result.left });
  return (
    <div className="shop" data-on={on} inert={!on}>
      <p className="shop-name" aria-hidden="true">
        Smart<i>{'//'}</i>Inventory
      </p>
      <p>{stock ? t('ride.stock', { count: stock }) : t('ride.empty')}</p>
      <div className="shop-row">
        <button
          type="button"
          className="shop-buy"
          aria-disabled={busy}
          onClick={() => void buy()}
        >
          {state === 'loading' ? t('ride.starting') : t('ride.buy')}
        </button>
        <button
          type="button"
          className="shop-plain"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? t('ride.closeCode') : t('ride.openCode')}
        </button>
        {stock < STOCK && !busy && (
          <button
            type="button"
            className="shop-plain"
            onClick={() => {
              setStock(STOCK);
              setResult(undefined);
            }}
          >
            {t('ride.restock')}
          </button>
        )}
      </div>
      <p className="shop-result" role="status" data-ok={result?.ok}>
        {state === 'error' ? t('ride.error') : message}
      </p>
      {open && (
        <div className="shop-code">
          <pre>
            {CODE.map((line, i) => {
              const hit =
                result &&
                line.includes(result.ok ? 'return new' : 'Insufficient');
              return (
                <span
                  key={i}
                  data-hit={hit ? (result.ok ? 'ok' : 'no') : undefined}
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
  );
}
