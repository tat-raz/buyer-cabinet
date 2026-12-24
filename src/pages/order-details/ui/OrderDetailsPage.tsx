import { useState } from 'react';

import {
  DEFAULT_SCENARIO,
  createOrderScenario,
  getOrderProgress,
  getOrderTotal,
  getCurrentStage,
  PAYMENT_STATUS_LABELS,
  type DemoScenarioId,
} from '@/entities/order';

import { DemoScenario } from '@/features/demo-scenario';
import { formatMoney } from '@/shared/lib/format';

import styles from './OrderDetailsPage.module.scss';

export function OrderDetailsPage() {
  const [scenario, setScenario] = useState<DemoScenarioId>(DEFAULT_SCENARIO);

  const order = createOrderScenario(scenario);

  const progress = getOrderProgress(order.items);
  const total = getOrderTotal(order.items);
  const currentStage = getCurrentStage(order.stage);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Кабинет покупателя</p>

          <h1 className={styles.title}>Заявка №{order.number}</h1>

          <p className={styles.description}>
            Информация о ходе обработки заявки, подобранных товарах и стоимости.
          </p>
        </header>

        <DemoScenario value={scenario} onChange={setScenario} />

        {/* Временный блок проверки бизнес-логики */}
        <section className={styles.debug}>
          <p>Этап: {currentStage?.title}</p>

          <p>Оплата: {PAYMENT_STATUS_LABELS[order.paymentStatus]}</p>

          <p>
            Подобрано: {progress.processedCount} из {progress.totalCount}
          </p>

          <p>Прогресс: {progress.percentage}%</p>

          <p>Стоимость: {progress.processedCount > 0 ? formatMoney(total) : 'Уточняется'}</p>

          <p>{order.processingNote}</p>
        </section>
      </div>
    </main>
  );
}
