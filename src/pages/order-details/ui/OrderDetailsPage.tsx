import styles from './OrderDetailsPage.module.scss';

export function OrderDetailsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Кабинет покупателя</p>

          <h1 className={styles.title}>Заявка №853933</h1>

          <p className={styles.description}>
            Информация о ходе обработки заявки, подобранных товарах и стоимости.
          </p>
        </header>
      </div>
    </main>
  );
}
