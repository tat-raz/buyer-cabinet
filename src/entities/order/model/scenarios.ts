import { sourceOrder } from '../data/order';
import { getOrderProgress, getOrderTotal } from './selectors';

import type {
  DemoScenarioId,
  DemoScenarioOption,
  Order,
  OrderItem,
  PendingOrderItem,
  MatchedOrderItem,
  OrderStage,
  PaymentStatus,
  InvoiceAvailability,
} from './types';

export const DEFAULT_SCENARIO: DemoScenarioId = 'matching';

export const DEMO_SCENARIOS: readonly DemoScenarioOption[] = [
  {
    id: 'received',
    label: 'Заявка принята',
  },
  {
    id: 'matching',
    label: 'Подбор товаров',
  },
  {
    id: 'offer_ready',
    label: 'Предложение готово',
  },
  {
    id: 'invoice_issued',
    label: 'Счёт выставлен',
  },
  {
    id: 'paid',
    label: 'Заявка оплачена',
  },
];

function toPendingItem(item: OrderItem): PendingOrderItem {
  return {
    ...item,
    status: 'pending',
    supplierName: null,
    supplierSku: null,
    unitPriceKopecks: null,
    lineTotalKopecks: null,
    shippingEta: null,
  };
}

function toMatchedItem(item: OrderItem): MatchedOrderItem {
  if (item.status === 'matched') {
    return { ...item };
  }

  // Условные данные для десятой позиции.
  // Используются только в демонстрационных сценариях.
  const unitPriceKopecks = 150_000;

  return {
    ...item,
    status: 'matched',
    supplierName: 'Тройник ПВХ переходной DN160/110, 45°',
    supplierSku: 'DEMO-010',
    unitPriceKopecks,
    lineTotalKopecks: unitPriceKopecks * item.quantity,
    shippingEta: '5-7 рабочих дней после оплаты',
  };
}

interface ScenarioConfig {
  stage: OrderStage;
  paymentStatus: PaymentStatus;
  invoiceAvailability: InvoiceAvailability;
  items: OrderItem[];
  processingNote: string;
}

function buildOrder(config: ScenarioConfig): Order {
  const progress = getOrderProgress(config.items);

  return {
    ...sourceOrder,
    ...config,
    payer: { ...sourceOrder.payer },
    invoice: { ...sourceOrder.invoice },
    processedCount: progress.processedCount,
    totalCount: progress.totalCount,
    totalKopecks: getOrderTotal(config.items),
  };
}

export function createOrderScenario(scenario: DemoScenarioId): Order {
  switch (scenario) {
    case 'received':
      return buildOrder({
        stage: 'received',
        paymentStatus: 'unpaid',
        invoiceAvailability: 'not_issued',
        items: sourceOrder.items.map(toPendingItem),
        processingNote: 'Заявка получена и ожидает начала обработки.',
      });

    case 'matching':
      return buildOrder({
        stage: 'matching',
        paymentStatus: sourceOrder.paymentStatus,
        invoiceAvailability: 'available',
        items: sourceOrder.items.map((item) => ({ ...item })),
        processingNote: sourceOrder.processingNote,
      });

    case 'offer_ready':
      return buildOrder({
        stage: 'offer_ready',
        paymentStatus: 'unpaid',
        invoiceAvailability: 'not_issued',
        items: sourceOrder.items.map(toMatchedItem),
        processingNote: 'Все товарные позиции подобраны.',
      });

    case 'invoice_issued':
      return buildOrder({
        stage: 'invoice_issued',
        paymentStatus: 'unpaid',
        invoiceAvailability: 'demo_unavailable',
        items: sourceOrder.items.map(toMatchedItem),
        processingNote: 'Счёт сформирован. Ожидается оплата.',
      });

    case 'paid':
      return buildOrder({
        stage: 'invoice_issued',
        paymentStatus: 'paid',
        invoiceAvailability: 'demo_unavailable',
        items: sourceOrder.items.map(toMatchedItem),
        processingNote: 'Оплата получена. Ожидается отгрузка.',
      });
  }
}
