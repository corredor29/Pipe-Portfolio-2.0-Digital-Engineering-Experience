import { describe, expect, it } from 'vitest';
import { PRESETS, read, respond } from './lab';

describe('reading the request body', () => {
  it('takes a whole number as the quantity', () => {
    expect(read('{ "quantity": 2 }')).toEqual({ quantity: 2 });
  });

  it('stops text that is not JSON before it reaches the C#', () => {
    expect(read('{ quantity: ')).toEqual({ error: 'json' });
  });

  it('stops a quantity that is not a whole number', () => {
    expect(read('{ "quantity": "dos" }')).toEqual({ error: 'type' });
    expect(read('{ "quantity": 1.5 }')).toEqual({ error: 'type' });
    expect(read('{}')).toEqual({ error: 'type' });
  });

  it('offers presets that all parse or fail on purpose', () => {
    expect(PRESETS.map((p) => p.id)).toEqual([
      'ok',
      'many',
      'zero',
      'negative',
      'text',
    ]);
    expect(read(PRESETS[0].body)).toEqual({ quantity: 1 });
    expect(read(PRESETS[4].body)).toEqual({ error: 'type' });
  });
});

describe('turning the C# answer into an HTTP response', () => {
  it('answers 201 with the stock that is left', () => {
    expect(respond('ok|4')).toEqual({
      status: 201,
      rule: 'sold',
      body: { remaining: 4 },
    });
  });

  it('answers 409 when the C# refuses for lack of stock', () => {
    const answer = respond(
      'InvalidOperationException|Insufficient stock to decrease the requested amount.',
    );
    expect(answer.status).toBe(409);
    expect(answer.rule).toBe('short');
    expect(answer.body).toEqual({
      error: 'InvalidOperationException',
      message: 'Insufficient stock to decrease the requested amount.',
    });
  });

  it('answers 400 when the C# rejects the amount', () => {
    const answer = respond(
      'ArgumentException|Amount to decrease must be greater than 0.',
    );
    expect(answer.status).toBe(400);
    expect(answer.rule).toBe('amount');
  });
});
