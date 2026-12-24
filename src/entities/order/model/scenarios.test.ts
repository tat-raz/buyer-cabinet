import { describe, expect, it } from 'vitest';

import { DEFAULT_SCENARIO, createOrderScenario } from './scenarios';

import { getOrderTotal } from './selectors';

describe('createOrderScenario', () => {
  it('uses matching as the default scenario', () => {
    expect(DEFAULT_SCENARIO).toBe('matching');
  });

  it('preserves the original order data', () => {
    const order = createOrderScenario('matching');

    expect(order.number).toBe('853933');
    expect(order.items).toHaveLength(10);
    expect(order.stage).toBe('matching');
    expect(order.paymentStatus).toBe('unpaid');
    expect(order.invoiceAvailability).toBe('available');
    expect(getOrderTotal(order.items)).toBe(13_178_600);
  });

  it('preserves fictional payer details', () => {
    const order = createOrderScenario('matching');

    expect(order.payer.name).toBe('ООО Учебный покупатель');
    expect(order.payer.inn).toBe('0000000000');
    expect(order.payer.kpp).toBe('000000000');
    expect(order.payer.isFictional).toBe(true);
  });

  it('preserves the original invoice metadata', () => {
    const order = createOrderScenario('matching');

    expect(order.invoice.filename).toBe('invoice-demo.pdf');
    expect(order.invoice.number).toBe('DEMO-853933');
    expect(order.invoice.isTraining).toBe(true);
  });

  it('keeps unknown supplier data as null', () => {
    const order = createOrderScenario('matching');

    const pendingItems = order.items.filter((item) => item.status === 'pending');

    expect(pendingItems).toHaveLength(1);

    expect(pendingItems[0]).toMatchObject({
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
    });
  });

  it('calculates correct line totals for matched items', () => {
    const order = createOrderScenario('matching');

    for (const item of order.items) {
      if (item.status === 'matched') {
        expect(item.lineTotalKopecks).toBe(item.quantity * item.unitPriceKopecks);
      }
    }
  });

  it('creates a received order without matched items', () => {
    const order = createOrderScenario('received');

    expect(order.stage).toBe('received');
    expect(order.paymentStatus).toBe('unpaid');
    expect(order.invoiceAvailability).toBe('not_issued');

    expect(order.items.every((item) => item.status === 'pending')).toBe(true);
  });

  it('matches all items in the completed offer', () => {
    const order = createOrderScenario('offer_ready');

    expect(order.stage).toBe('offer_ready');

    expect(order.items.every((item) => item.status === 'matched')).toBe(true);

    expect(getOrderTotal(order.items)).toBe(13_778_600);
  });

  it('keeps payment status separate from processing stage', () => {
    const unpaidOrder = createOrderScenario('invoice_issued');
    const paidOrder = createOrderScenario('paid');

    expect(unpaidOrder.stage).toBe('invoice_issued');
    expect(paidOrder.stage).toBe('invoice_issued');

    expect(unpaidOrder.paymentStatus).toBe('unpaid');
    expect(paidOrder.paymentStatus).toBe('paid');
  });

  it.each(['offer_ready', 'invoice_issued', 'paid'] as const)(
    'does not provide an outdated invoice in %s',
    (scenario) => {
      const order = createOrderScenario(scenario);

      expect(order.invoiceAvailability).not.toBe('available');
    },
  );

  it('does not mutate the original scenario', () => {
    const originalOrder = createOrderScenario('matching');
    const snapshot = structuredClone(originalOrder);

    createOrderScenario('received');
    createOrderScenario('offer_ready');
    createOrderScenario('invoice_issued');
    createOrderScenario('paid');

    expect(originalOrder).toEqual(snapshot);

    expect(createOrderScenario('matching')).toEqual(snapshot);
  });
});
