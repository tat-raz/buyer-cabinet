import type { ComponentPropsWithoutRef } from 'react';

import styles from './Card.module.scss';

type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps extends ComponentPropsWithoutRef<'div'> {
  padding?: CardPadding;
}

export function Card({ children, padding = 'lg', className, ...props }: CardProps) {
  const classNames = [styles.card, styles[padding], className].filter(Boolean).join(' ');

  return (
    <div {...props} className={classNames}>
      {children}
    </div>
  );
}
