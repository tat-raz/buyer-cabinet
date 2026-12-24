import { Building2, ShieldCheck } from 'lucide-react';

import type { Order } from '@/entities/order';

import { Card } from '@/shared/ui/card';

import styles from './PayerDetails.module.scss';

interface PayerDetailsProps {
  payer: Order['payer'];
}

export function PayerDetails({ payer }: PayerDetailsProps) {
  return (
    <section aria-labelledby="payer-details-title">
      <Card className={styles.card}>
        <div className={styles.heading}>
          <div className={styles.titleRow}>
            <Building2 size={20} className={styles.titleIcon} aria-hidden="true" />

            <h2 id="payer-details-title" className={styles.title}>
              Реквизиты плательщика
            </h2>
          </div>

          <p className={styles.description}>Организация, на которую оформлена заявка</p>
        </div>

        <dl className={styles.details}>
          <div className={styles.organization}>
            <dt className={styles.label}>Наименование организации</dt>

            <dd className={styles.organizationName}>{payer.name}</dd>
          </div>

          <div className={styles.field}>
            <dt className={styles.label}>ИНН</dt>
            <dd className={styles.numeric}>{payer.inn}</dd>
          </div>

          <div className={styles.field}>
            <dt className={styles.label}>КПП</dt>
            <dd className={styles.numeric}>{payer.kpp}</dd>
          </div>

          <div className={styles.fullWidth}>
            <dt className={styles.label}>Юридический адрес</dt>

            <dd>{payer.address}</dd>
          </div>

          <div className={styles.fullWidth}>
            <dt className={styles.label}>Электронная почта</dt>

            <dd>{payer.email}</dd>
          </div>
        </dl>

        {payer.isFictional && (
          <div className={styles.notice}>
            <ShieldCheck size={18} className={styles.noticeIcon} aria-hidden="true" />

            <p>{payer.note}</p>
          </div>
        )}
      </Card>
    </section>
  );
}
