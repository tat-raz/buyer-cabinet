import { ITEM_STATUS_LABELS, type OrderItem } from '@/entities/order';

import { formatMoney } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';

import styles from './OrderItems.module.scss';

interface OrderItemsTableProps {
  items: readonly OrderItem[];
}

export function OrderItemsTable({ items }: OrderItemsTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table} aria-label="Товарные позиции заявки">
        <thead>
          <tr>
            <th scope="col">№</th>
            <th scope="col">Запрос покупателя</th>
            <th scope="col">Предложение поставщика</th>
            <th scope="col">Кол-во</th>
            <th scope="col" className={styles.numeric}>
              Цена за ед.
            </th>
            <th scope="col" className={styles.numeric}>
              Сумма
            </th>
            <th scope="col">Срок отгрузки</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => {
            const isMatched = item.status === 'matched';

            return (
              <tr key={item.id} className={isMatched ? undefined : styles.pendingRow}>
                <td className={styles.rowNumber}>{index + 1}</td>

                <th scope="row" className={styles.clientName}>
                  {item.clientName}
                </th>

                <td>
                  <div className={styles.supplier}>
                    {isMatched ? (
                      <>
                        <p className={styles.supplierName}>{item.supplierName}</p>

                        <p className={styles.sku}>Арт. {item.supplierSku}</p>
                      </>
                    ) : (
                      <p className={styles.muted}>Предложение уточняется</p>
                    )}

                    <Badge variant={isMatched ? 'success' : 'warning'}>
                      {ITEM_STATUS_LABELS[item.status]}
                    </Badge>
                  </div>
                </td>

                <td className={styles.quantity}>
                  {item.quantity} {item.unit}
                </td>

                <td className={styles.numeric}>
                  {isMatched ? (
                    formatMoney(item.unitPriceKopecks)
                  ) : (
                    <span className={styles.muted}>Уточняется</span>
                  )}
                </td>

                <td className={styles.numeric}>
                  {isMatched ? (
                    <span className={styles.lineTotal}>{formatMoney(item.lineTotalKopecks)}</span>
                  ) : (
                    <span className={styles.muted}>Уточняется</span>
                  )}
                </td>

                <td className={styles.shippingEta}>
                  {isMatched ? item.shippingEta : <span className={styles.muted}>Уточняется</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
