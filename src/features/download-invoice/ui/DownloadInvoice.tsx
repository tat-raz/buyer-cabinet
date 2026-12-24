import { Download, FileText, Info } from 'lucide-react';

import type { Order, InvoiceAvailability } from '@/entities/order';

import styles from './DownloadInvoice.module.scss';

interface DownloadInvoiceProps {
  invoice: Order['invoice'];
  availability: InvoiceAvailability;
}

const UNAVAILABLE_MESSAGES = {
  not_issued: 'Счёт ещё не сформирован.',
  demo_unavailable: 'PDF для выбранного демонстрационного сценария не предоставлен.',
} satisfies Record<Exclude<InvoiceAvailability, 'available'>, string>;

export function DownloadInvoice({ invoice, availability }: DownloadInvoiceProps) {
  const isAvailable = availability === 'available';

  const downloadUrl = `${import.meta.env.BASE_URL}${invoice.url.replace(/^\/+/, '')}`;

  return (
    <div className={styles.container}>
      {isAvailable ? (
        <>
          <div className={styles.document}>
            <div className={styles.documentIcon}>
              <FileText size={24} aria-hidden="true" />
            </div>

            <div className={styles.documentInfo}>
              <p className={styles.documentTitle}>Счёт {invoice.number}</p>

              <p className={styles.documentMeta}>PDF · Учебный документ</p>
            </div>
          </div>

          <a className={styles.download} href={downloadUrl} download={invoice.filename}>
            <Download size={18} aria-hidden="true" />
            Скачать счёт
          </a>

          <p className={styles.note}>{invoice.note}</p>
        </>
      ) : (
        <div className={styles.unavailable}>
          <Info size={18} className={styles.infoIcon} aria-hidden="true" />

          <div>
            <p className={styles.unavailableTitle}>Скачивание недоступно</p>

            <p className={styles.note}>{UNAVAILABLE_MESSAGES[availability]}</p>
          </div>
        </div>
      )}
    </div>
  );
}
