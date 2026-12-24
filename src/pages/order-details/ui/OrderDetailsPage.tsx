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
import { Header } from '@/widgets/header';

import { Badge } from '@/shared/ui/badge';
import { Card } from '@/shared/ui/card';
import { ProgressBar } from '@/shared/ui/progress-bar';
import { formatMoney } from '@/shared/lib/format';

import styles from './OrderDetailsPage.module.scss';

export function OrderDetailsPage() {
  const [scenario, setScenario] = useState<DemoScenarioId>(DEFAULT_SCENARIO);

  const order = createOrderScenario(scenario);

  const progress = getOrderProgress(order.items);
  const total = getOrderTotal(order.items);
  const currentStage = getCurrentStage(order.stage);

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

          {/* Временный блок проверки UI-компонентов */}
          <Card className={styles.debug}>
            <Badge variant="info">{currentStage?.title}</Badge>

            <Badge variant={order.paymentStatus === 'paid' ? 'success' : 'warning'}>
              {PAYMENT_STATUS_LABELS[order.paymentStatus]}
            </Badge>

            <p>
              Подобрано: {progress.processedCount} из {progress.totalCount}
            </p>

            <ProgressBar value={progress.percentage} label="Прогресс подбора товаров" />

            <p>Стоимость: {progress.processedCount > 0 ? formatMoney(total) : 'Уточняется'}</p>

            <p>{order.processingNote}</p>
          </Card>
        </div>
      </main>
    </>
  );
}
