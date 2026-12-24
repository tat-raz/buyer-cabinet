import { Info, Wallet } from 'lucide-react';

import {
  getOrderProgress,
  getOrderTotal,
  PAYMENT_STATUS_LABELS,
  type Order,
} from '@/entities/order';

import { DownloadInvoice } from '@/features/download-invoice';

import { formatMoney } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';
import { Card } from '@/shared/ui/card';

import styles from './OrderSummary.module.scss';

interface OrderSummaryProps {
  order: Order;
}

export function OrderSummary({ order }: OrderSummaryProps) {
  const progress = getOrderProgress(order.items);
  const total = getOrderTotal(order.items);

  const hasMatchedItems = progress.processedCount > 0;
  const hasPendingItems = progress.pendingCount > 0;
  const isPaid = order.paymentStatus === 'paid';

  return (
    <section aria-labelledby="order-summary-title">
      <Card className={styles.card}>
        <div className={styles.header}>
          <Wallet size={20} className={styles.titleIcon} aria-hidden="true" />

          <h2 id="order-summary-title" className={styles.title}>
            Стоимость заявки
          </h2>
        </div>

        <div className={styles.totalSection}>
          <p className={styles.label}>
            {hasPendingItems ? 'Текущая стоимость' : 'Итоговая стоимость'}
          </p>

          <p className={styles.total}>{hasMatchedItems ? formatMoney(total) : 'Уточняется'}</p>

          <p className={styles.description}>
            По {progress.processedCount} из {progress.totalCount} товарных позиций
          </p>
        </div>

        {hasPendingItems && (
          <div className={styles.notice}>
            <Info size={18} className={styles.noticeIcon} aria-hidden="true" />

            <p>
              {hasMatchedItems
                ? 'Итоговая стоимость может измениться после завершения подбора.'
                : 'Стоимость будет рассчитана после подбора товаров поставщиком.'}
            </p>
          </div>
        )}

        <div className={styles.paymentSection}>
          <div className={styles.paymentRow}>
            <h3 className={styles.paymentTitle}>Статус оплаты</h3>

            <Badge variant={isPaid ? 'success' : 'warning'}>
              {PAYMENT_STATUS_LABELS[order.paymentStatus]}
            </Badge>
          </div>

          <p className={styles.description}>
            {isPaid ? 'Оплата получена.' : 'Оплата по заявке ещё не поступила.'}
          </p>
        </div>

        <div className={styles.invoiceSection}>
          <h3 className={styles.paymentTitle}>Документы</h3>

          <DownloadInvoice invoice={order.invoice} availability={order.invoiceAvailability} />
        </div>
      </Card>
    </section>
  );
}
