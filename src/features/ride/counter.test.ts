import { describe, expect, it } from 'vitest';
import { CUSTOMERS, fresh, order, patience, restock, sell } from './counter';

describe('mostrador de la tienda', () => {
  it('los tres primeros piden portátil, para agotarlo', () => {
    expect([0, 1, 2].map(order)).toEqual(['laptop', 'laptop', 'laptop']);
  });
  it('cada vez hay menos paciencia, con un mínimo', () => {
    expect(patience(1)).toBeLessThan(patience(0));
    expect(patience(CUSTOMERS - 1)).toBeGreaterThanOrEqual(5);
  });
  it('una venta baja el stock, suma la caja y deja factura', () => {
    const day = sell(fresh(), 'laptop', 1);
    expect(day.stock.laptop).toBe(1);
    expect(day.served).toBe(1);
    expect(day.total).toBeGreaterThan(0);
    expect(day.invoices[0]).toMatchObject({ product: 'laptop', client: 1 });
  });
  it('surtir repone solo ese producto', () => {
    const day = restock(sell(fresh(), 'laptop', 0), 'laptop');
    expect(day.stock).toEqual(fresh().stock);
    expect(day.total).toBeGreaterThan(0);
  });
});
