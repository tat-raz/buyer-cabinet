import { Package, Building2 } from 'lucide-react';

import styles from './Header.module.scss';

interface HeaderProps {
  payerName: string;
}

export function Header({ payerName }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Package size={23} aria-hidden="true" />
          </div>

          <div className={styles.brandText}>
            <p className={styles.title}>Кабинет покупателя</p>

            <p className={styles.subtitle}>Управление заявками</p>
          </div>
        </div>

        <div className={styles.account}>
          <div className={styles.avatar}>
            <Building2 size={19} aria-hidden="true" />
          </div>

          <div className={styles.accountText}>
            <p className={styles.accountName}>{payerName}</p>

            <p className={styles.subtitle}>Учебный аккаунт</p>
          </div>
        </div>
      </div>
    </header>
  );
}
