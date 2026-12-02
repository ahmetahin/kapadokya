import { Calendar } from '@gosite/kapadokya';
import { parseDate } from '@gosite/kapadokya/date';

/**
 * A single-date calendar.
 * @order 1
 */
export function DefaultExample() {
  return <Calendar aria-label="Event date" defaultFocusedValue={parseDate('2024-03-01')} />;
}
