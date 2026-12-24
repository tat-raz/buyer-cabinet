import type { ReactNode } from 'react';

import styles from './Badge.module.scss';

type BadgeVariant = 'success' | 'warning' | 'info' | 'neutral' | 'error';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

export function Badge({ children, variant = 'neutral', dot = true, className }: BadgeProps) {
  const classNames = [styles.badge, styles[variant], className].filter(Boolean).join(' ');

  return (
    <span className={classNames}>
      {dot && <span className={styles.dot} aria-hidden="true" />}

      {children}
    </span>
  );
}
