/** El mostrador: quién pide qué y cómo va la caja. Vender lo decide el C#. */
export const PRODUCTS = ['laptop', 'mouse', 'monitor'] as const;
export type Product = (typeof PRODUCTS)[number];

export const PRICE: Record<Product, number> = {
  laptop: 2_800_000,
  mouse: 90_000,
  monitor: 950_000,
};
export const SHELF: Record<Product, number> = {
  laptop: 2,
  mouse: 3,
  monitor: 2,
};
export const CUSTOMERS = 10;

const ORDERS: readonly Product[] = [
  'laptop',
  'laptop',
  'laptop',
  'mouse',
  'monitor',
  'mouse',
  'monitor',
  'monitor',
  'laptop',
  'mouse',
];
export const order = (n: number): Product => ORDERS[n % ORDERS.length]!;
/** Segundos que espera el cliente n. */
export const patience = (n: number) => Math.max(5, 12 - n * 0.7);

export interface Invoice {
  number: number;
  client: number;
  product: Product;
}
export interface Day {
  stock: Record<Product, number>;
  served: number;
  total: number;
  invoices: Invoice[];
}
export const fresh = (): Day => ({
  stock: { ...SHELF },
  served: 0,
  total: 0,
  invoices: [],
});

/** Anota una venta que el C# ya aceptó; `left` es el stock que devolvió. */
export function sell(day: Day, product: Product, left: number): Day {
  const served = day.served + 1;
  // Los clientes se numeran por orden de llegada.
  const client = day.invoices.length + 1;
  return {
    stock: { ...day.stock, [product]: left },
    served,
    total: day.total + PRICE[product],
    invoices: [{ number: 318 + served, client, product }, ...day.invoices],
  };
}
export const restock = (day: Day, product: Product): Day => ({
  ...day,
  stock: { ...day.stock, [product]: SHELF[product] },
});
