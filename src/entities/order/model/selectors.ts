import { ORDER_STAGES } from './constants';

import type {
  Order,
  OrderItem,
  OrderStage,
  MatchedOrderItem,
  PendingOrderItem,
  StageStatus,
} from './types';

export function getMatchedItems(items: readonly OrderItem[]): MatchedOrderItem[] {
  return items.filter((item): item is MatchedOrderItem => item.status === 'matched');
}

export function getPendingItems(items: readonly OrderItem[]): PendingOrderItem[] {
  return items.filter((item): item is PendingOrderItem => item.status === 'pending');
}

export function getOrderTotal(items: readonly OrderItem[]): number {
  return getMatchedItems(items).reduce((total, item) => total + item.lineTotalKopecks, 0);
}

export function getOrderProgress(items: readonly OrderItem[]) {
  const totalCount = items.length;
  const processedCount = getMatchedItems(items).length;
  const pendingCount = totalCount - processedCount;

  const percentage = totalCount > 0 ? Math.round((processedCount / totalCount) * 100) : 0;

  return {
    totalCount,
    processedCount,
    pendingCount,
    percentage,
  };
}

export function getCurrentStageIndex(stage: OrderStage): number {
  return ORDER_STAGES.findIndex((item) => item.id === stage);
}

export function getCurrentStage(stage: OrderStage) {
  return ORDER_STAGES.find((item) => item.id === stage);
}

export function getNextAction(order: Order): string {
  if (order.stage === 'invoice_issued' && order.paymentStatus === 'paid') {
    return 'Оплата получена. Ожидайте информации об отгрузке.';
  }

  return getCurrentStage(order.stage)?.nextAction ?? '';
}

export function isOrderTotalFinal(order: Order): boolean {
  return order.items.length > 0 && order.items.every((item) => item.status === 'matched');
}

export function getStageStatus(stage: OrderStage, currentStage: OrderStage): StageStatus {
  const stageIndex = getCurrentStageIndex(stage);
  const currentIndex = getCurrentStageIndex(currentStage);

  if (stageIndex < currentIndex) {
    return 'completed';
  }

  if (stageIndex === currentIndex) {
    return 'current';
  }

  return 'upcoming';
}

export function isBuyerActionRequired(order: Order): boolean {
  return order.stage === 'invoice_issued' && order.paymentStatus === 'unpaid';
}
