import { ITEM_STATUS_LABELS, type OrderItem } from '@/entities/order';

import { formatMoney } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';

import styles from './OrderItems.module.scss';

interface OrderItemCardProps {
  item: OrderItem;
  position: number;
}

export function OrderItemCard({ item, position }: OrderItemCardProps) {
  const isMatched = item.status === 'matched';

  const classNames = [styles.itemCard, !isMatched && styles.pendingCard].filter(Boolean).join(' ');

  return (
    <article className={classNames} aria-label={`Позиция ${position}: ${item.clientName}`}>
      <div className={styles.itemCardHeader}>
        <span className={styles.positionLabel}>Позиция {position}</span>

        <Badge variant={isMatched ? 'success' : 'warning'}>{ITEM_STATUS_LABELS[item.status]}</Badge>
      </div>

      <div className={styles.itemField}>
        <p className={styles.fieldLabel}>Запрос покупателя</p>

        <h3 className={styles.mobileClientName}>{item.clientName}</h3>
      </div>

      <div className={styles.supplierBox}>
        <p className={styles.fieldLabel}>Предложение поставщика</p>

        {isMatched ? (
          <>
            <p className={styles.supplierName}>{item.supplierName}</p>

            <p className={styles.sku}>Арт. {item.supplierSku}</p>
          </>
        ) : (
          <p className={styles.muted}>Предложение уточняется</p>
        )}
      </div>

      <dl className={styles.itemDetails}>
        <div className={styles.itemField}>
          <dt className={styles.fieldLabel}>Количество</dt>

          <dd>
            {item.quantity} {item.unit}
          </dd>
        </div>

        <div className={styles.itemField}>
          <dt className={styles.fieldLabel}>Цена за ед.</dt>

          <dd className={!isMatched ? styles.muted : undefined}>
            {isMatched ? formatMoney(item.unitPriceKopecks) : 'Уточняется'}
          </dd>
        </div>

        <div className={styles.shippingField}>
          <dt className={styles.fieldLabel}>Срок отгрузки</dt>

          <dd className={!isMatched ? styles.muted : undefined}>
            {isMatched ? item.shippingEta : 'Уточняется'}
          </dd>
        </div>
      </dl>

      <div className={styles.itemCardFooter}>
        <span className={styles.fieldLabel}>Сумма позиции</span>

        <span className={isMatched ? styles.mobileTotal : styles.muted}>
          {isMatched ? formatMoney(item.lineTotalKopecks) : 'Уточняется'}
        </span>
      </div>
    </article>
  );
}
