import type { OrderStage, PaymentStatus, ItemStatus, StageStatus } from './types';

interface OrderStageInfo {
  id: OrderStage;
  title: string;
  description: string;
  nextAction: string;
}

export const ORDER_STAGES: readonly OrderStageInfo[] = [
  {
    id: 'received',
    title: 'Заявка принята',
    description: 'Мы получили вашу заявку.',
    nextAction: 'Ожидайте начала подбора товаров.',
  },
  {
    id: 'matching',
    title: 'Подбор товаров',
    description: 'Поставщик подбирает товары по вашей заявке.',
    nextAction: 'Ожидайте завершения подбора оставшихся позиций.',
  },
  {
    id: 'offer_ready',
    title: 'Предложение готово',
    description: 'Все товарные позиции подобраны.',
    nextAction: 'Ознакомьтесь с предложением и ожидайте выставления счёта.',
  },
  {
    id: 'invoice_issued',
    title: 'Счёт выставлен',
    description: 'Счёт по заявке сформирован.',
    nextAction: 'Ознакомьтесь с условиями оплаты.',
  },
];

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: 'Не оплачена',
  paid: 'Оплачена',
};

export const ITEM_STATUS_LABELS: Record<ItemStatus, string> = {
  matched: 'Подобрано',
  pending: 'Ожидает подбора',
};

export const STAGE_STATUS_LABELS: Record<StageStatus, string> = {
  completed: 'Завершено',
  current: 'Текущий этап',
  upcoming: 'Предстоит',
};
