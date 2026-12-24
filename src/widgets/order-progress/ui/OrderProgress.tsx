import { Check, Clock3, Info, CircleAlert } from 'lucide-react';

import {
  ORDER_STAGES,
  STAGE_STATUS_LABELS,
  getStageStatus,
  getCurrentStage,
  getOrderProgress,
  getNextAction,
  isBuyerActionRequired,
  type Order,
} from '@/entities/order';

import { Badge } from '@/shared/ui/badge';
import { Card } from '@/shared/ui/card';
import { ProgressBar } from '@/shared/ui/progress-bar';

import styles from './OrderProgress.module.scss';

interface OrderProgressProps {
  order: Order;
}

export function OrderProgress({ order }: OrderProgressProps) {
  const currentStage = getCurrentStage(order.stage);
  const progress = getOrderProgress(order.items);
  const nextAction = getNextAction(order);
  const actionRequired = isBuyerActionRequired(order);

  const ActionIcon = actionRequired ? CircleAlert : Info;

  return (
    <section aria-labelledby="order-progress-title">
      <Card className={styles.card}>
        <div className={styles.header}>
          <div>
            <h2 id="order-progress-title" className={styles.title}>
              Статус обработки заявки
            </h2>

            <p className={styles.description}>
              Отслеживайте этапы работы поставщика с вашей заявкой.
            </p>
          </div>

          <Badge variant="info">{currentStage?.title}</Badge>
        </div>

        <ol className={styles.steps} aria-label="Этапы обработки заявки">
          {ORDER_STAGES.map((stage, index) => {
            const status = getStageStatus(stage.id, order.stage);

            return (
              <li
                key={stage.id}
                className={`${styles.step} ${styles[status]}`}
                aria-current={status === 'current' ? 'step' : undefined}
              >
                <div className={styles.stepIcon} aria-hidden="true">
                  {status === 'completed' ? (
                    <Check size={20} />
                  ) : status === 'current' ? (
                    <Clock3 size={20} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                <div className={styles.stepContent}>
                  <p className={styles.stepTitle}>{stage.title}</p>

                  <p className={styles.stepStatus}>{STAGE_STATUS_LABELS[status]}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <p className={styles.progressTitle}>
              Подобрано {progress.processedCount} из {progress.totalCount} позиций
            </p>

            <span className={styles.percentage}>{progress.percentage}%</span>
          </div>

          <ProgressBar value={progress.percentage} label="Прогресс подбора товаров" />

          <p className={styles.processingNote}>{order.processingNote}</p>
        </div>

        <div
          className={[styles.nextAction, actionRequired && styles.actionRequired]
            .filter(Boolean)
            .join(' ')}
        >
          <ActionIcon size={20} className={styles.actionIcon} aria-hidden="true" />

          <div className={styles.actionContent}>
            <p className={styles.actionTitle}>
              {actionRequired ? 'Требуется ваше действие' : 'Что дальше?'}
            </p>

            <p className={styles.actionDescription}>{nextAction}</p>

            <p className={styles.actionHint}>
              {actionRequired
                ? 'В демонстрационном режиме реальная оплата недоступна.'
                : 'Сейчас от вас не требуется дополнительных действий.'}
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
