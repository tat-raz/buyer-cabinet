import { Info, Package } from 'lucide-react';

import { getOrderProgress, type OrderItem } from '@/entities/order';

import { Badge } from '@/shared/ui/badge';
import { Card } from '@/shared/ui/card';

import { OrderItemsTable } from './OrderItemsTable';
import { OrderItemCard } from './OrderItemCard';

import styles from './OrderItems.module.scss';

interface OrderItemsProps {
  items: readonly OrderItem[];
}

export function OrderItems({ items }: OrderItemsProps) {
  const progress = getOrderProgress(items);

  return (
    <section aria-labelledby="order-items-title">
      <Card padding="none" className={styles.card}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <div className={styles.titleRow}>
              <Package size={20} className={styles.titleIcon} aria-hidden="true" />

              <h2 id="order-items-title" className={styles.title}>
                Товарные позиции
              </h2>
            </div>

            <p className={styles.description}>Состав заявки и предложения поставщика</p>
          </div>

          <span className={styles.totalCount}>Всего: {progress.totalCount}</span>
        </div>

        <div className={styles.statistics}>
          <Badge variant="success">Подобрано: {progress.processedCount}</Badge>

          <Badge variant={progress.pendingCount > 0 ? 'warning' : 'neutral'}>
            Ожидает подбора: {progress.pendingCount}
          </Badge>
        </div>

        <OrderItemsTable items={items} />

        <div className={styles.mobileList}>
          {items.map((item, index) => (
            <OrderItemCard key={item.id} item={item} position={index + 1} />
          ))}
        </div>

        {progress.pendingCount > 0 && (
          <div className={styles.footer}>
            <Info size={17} className={styles.footerIcon} aria-hidden="true" />

            <p>
              Позиции, ожидающие подбора, не включены в текущую стоимость заявки. Итоговая сумма
              может измениться.
            </p>
          </div>
        )}
      </Card>
    </section>
  );
}
