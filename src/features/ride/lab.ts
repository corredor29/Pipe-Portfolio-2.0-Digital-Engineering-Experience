export type Read = { quantity: number } | { error: 'json' | 'type' };

/** Lee el cuerpo del pedido. Lo que no es un entero no llega al C#. */
export function read(text: string): Read {
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return { error: 'json' };
  }
  const quantity = (body as { quantity?: unknown } | null)?.quantity;
  return Number.isInteger(quantity)
    ? { quantity: quantity as number }
    : { error: 'type' };
}

/** Qué línea de StockQuantity.cs respondió. */
export type Rule = 'sold' | 'short' | 'amount';
export interface Answer {
  status: 201 | 400 | 409;
  rule: Rule;
  body: Record<string, string | number>;
}

/** La respuesta HTTP que corresponde a lo que devolvió el C#. */
export function respond(raw: string): Answer {
  const [kind = '', rest = ''] = raw.split('|');
  if (kind === 'ok')
    return { status: 201, rule: 'sold', body: { remaining: Number(rest) } };
  const body = { error: kind, message: rest };
  return kind === 'InvalidOperationException'
    ? { status: 409, rule: 'short', body }
    : { status: 400, rule: 'amount', body };
}

export const PRESETS = [
  { id: 'ok', body: '{ "product": "laptop", "quantity": 1 }' },
  { id: 'many', body: '{ "product": "laptop", "quantity": 99 }' },
  { id: 'zero', body: '{ "product": "laptop", "quantity": 0 }' },
  { id: 'negative', body: '{ "product": "laptop", "quantity": -3 }' },
  { id: 'text', body: '{ "product": "laptop", "quantity": "dos" }' },
] as const;

/** El método real de SmartInventory, tal como está en el repositorio. */
export const SOURCE: readonly { text: string; rule?: Rule }[] = [
  { text: 'public StockQuantity Decrease(int amount)' },
  { text: '{' },
  { text: '    if (amount <= 0)' },
  {
    text: '        throw new ArgumentException("Amount to decrease must be greater than 0.");',
    rule: 'amount',
  },
  { text: '    if (amount > Value)' },
  {
    text: '        throw new InvalidOperationException("Insufficient stock to decrease the requested amount.");',
    rule: 'short',
  },
  { text: '    return new StockQuantity(Value - amount);', rule: 'sold' },
  { text: '}' },
];
