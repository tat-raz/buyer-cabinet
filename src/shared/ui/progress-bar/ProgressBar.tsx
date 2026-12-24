import styles from './ProgressBar.module.scss';

interface ProgressBarProps {
  value: number;
  label: string;
  max?: number;
  className?: string;
}

export function ProgressBar({ value, label, max = 100, className }: ProgressBarProps) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;

  const safeValue = Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0;

  const percentage = (safeValue / safeMax) * 100;

  const classNames = [styles.track, className].filter(Boolean).join(' ');

  return (
    <div
      className={classNames}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={safeValue}
    >
      <div className={styles.fill} style={{ width: `${percentage}%` }} />
    </div>
  );
}
