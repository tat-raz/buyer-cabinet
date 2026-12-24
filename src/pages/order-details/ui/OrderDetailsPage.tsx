import { useState } from 'react';

import { DEFAULT_SCENARIO, createOrderScenario, type DemoScenarioId } from '@/entities/order';

import { DemoScenario } from '@/features/demo-scenario';

import { Header } from '@/widgets/header';
import { OrderProgress } from '@/widgets/order-progress';
import { OrderItems } from '@/widgets/order-items';
import { OrderSummary } from '@/widgets/order-summary';
import { PayerDetails } from '@/widgets/payer-details';

import styles from './OrderDetailsPage.module.scss';

export function OrderDetailsPage() {
  const [scenario, setScenario] = useState<DemoScenarioId>(DEFAULT_SCENARIO);

  const order = createOrderScenario(scenario);

  return (
    <>
      <Header payerName={order.payer.name} />

      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Информация о заявке</p>

            <h1 className={styles.title}>Заявка №{order.number}</h1>

            <p className={styles.description}>
              Отслеживайте ход обработки, стоимость и сроки отгрузки товаров.
            </p>
          </div>

          <DemoScenario value={scenario} onChange={setScenario} />

          <OrderProgress order={order} />

          <div className={styles.detailsGrid}>
            <OrderSummary order={order} />

            <PayerDetails payer={order.payer} />
          </div>

          <OrderItems items={order.items} />

          <footer className={styles.footer}>
            Демонстрационный кабинет покупателя. Все данные являются учебными.
          </footer>
        </div>
      </main>
    </>
  );
}
