import { ChevronDown, FlaskConical } from 'lucide-react';

import { DEMO_SCENARIOS, type DemoScenarioId } from '@/entities/order';

import styles from './DemoScenario.module.scss';

interface DemoScenarioProps {
  value: DemoScenarioId;
  onChange: (scenario: DemoScenarioId) => void;
}

export function DemoScenario({ value, onChange }: DemoScenarioProps) {
  return (
    <section className={styles.panel} aria-label="Демонстрационные сценарии">
      <div className={styles.info}>
        <FlaskConical size={20} aria-hidden="true" />

        <div>
          <p className={styles.title}>Демонстрационный режим</p>

          <p className={styles.description}>Переключайте состояния для проверки работы кабинета.</p>
        </div>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>Сценарий</span>

        <div className={styles.selectWrapper}>
          <select
            className={styles.select}
            value={value}
            onChange={(event) => {
              const scenario = DEMO_SCENARIOS.find((item) => item.id === event.target.value);

              if (scenario) {
                onChange(scenario.id);
              }
            }}
          >
            {DEMO_SCENARIOS.map((scenario) => (
              <option key={scenario.id} value={scenario.id}>
                {scenario.label}
              </option>
            ))}
          </select>

          <ChevronDown className={styles.selectIcon} size={16} aria-hidden="true" />
        </div>
      </label>
    </section>
  );
}
