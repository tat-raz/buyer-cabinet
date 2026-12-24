import { describe, expect, it } from 'vitest';

import {
  getOrderProgress,
  getOrderTotal,
  getCurrentStage,
  getStageStatus,
  isBuyerActionRequired,
} from './selectors';

import { createOrderScenario } from './scenarios';

describe('getOrderProgress', () => {
  it('returns correct progress for the initial order', () => {
    const order = createOrderScenario('matching');

    expect(getOrderProgress(order.items)).toMatchObject({
      totalCount: 10,
      processedCount: 9,
      pendingCount: 1,
      percentage: 90,
    });
  });

  it('returns zero progress before matching starts', () => {
    const order = createOrderScenario('received');

    expect(getOrderProgress(order.items)).toMatchObject({
      totalCount: 10,
      processedCount: 0,
      pendingCount: 10,
      percentage: 0,
    });
  });

  it('returns 100% when all items are matched', () => {
    const order = createOrderScenario('offer_ready');

    expect(getOrderProgress(order.items)).toMatchObject({
      totalCount: 10,
      processedCount: 10,
      pendingCount: 0,
      percentage: 100,
    });
  });

  it('handles an empty item list', () => {
    expect(getOrderProgress([])).toMatchObject({
      totalCount: 0,
      processedCount: 0,
      pendingCount: 0,
      percentage: 0,
    });
  });
});

describe('getOrderTotal', () => {
  it('calculates the original total in kopecks', () => {
    const order = createOrderScenario('matching');

    expect(getOrderTotal(order.items)).toBe(13_178_600);
  });

  it('excludes pending items from the total', () => {
    const order = createOrderScenario('matching');

    const matchedItems = order.items.filter((item) => item.status === 'matched');

    expect(getOrderTotal(order.items)).toBe(getOrderTotal(matchedItems));
  });

  it('includes the tenth item after matching', () => {
    const order = createOrderScenario('offer_ready');

    expect(getOrderTotal(order.items)).toBe(13_778_600);
  });

  it('returns zero when no items are matched', () => {
    const order = createOrderScenario('received');

    expect(getOrderTotal(order.items)).toBe(0);
  });

  it('handles an empty item list', () => {
    expect(getOrderTotal([])).toBe(0);
  });
});

describe('Order stages', () => {
  it('returns the current stage', () => {
    expect(getCurrentStage('matching')?.id).toBe('matching');
  });

  it('identifies completed stages', () => {
    expect(getStageStatus('received', 'matching')).toBe('completed');
  });

  it('identifies the current stage', () => {
    expect(getStageStatus('matching', 'matching')).toBe('current');
  });

  it('identifies upcoming stages', () => {
    expect(getStageStatus('offer_ready', 'matching')).toBe('upcoming');
  });
});

describe('isBuyerActionRequired', () => {
  it('requires no action during matching', () => {
    const order = createOrderScenario('matching');

    expect(isBuyerActionRequired(order)).toBe(false);
  });

  it('requires action when an invoice is issued but unpaid', () => {
    const order = createOrderScenario('invoice_issued');

    expect(isBuyerActionRequired(order)).toBe(true);
  });

  it('requires no payment action after payment', () => {
    const order = createOrderScenario('paid');

    expect(isBuyerActionRequired(order)).toBe(false);
  });
});
