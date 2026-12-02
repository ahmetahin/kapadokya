import { Calendar } from '@gosite/kapadokya';
import { parseDate } from '@gosite/kapadokya/date';

/**
 * A calendar with a pre-selected date.
 * @title With value
 * @order 2
 */
export function CalendarWithValueExample() {
  return <Calendar aria-label="Event date" defaultValue={parseDate('2024-03-15')} />;
}
