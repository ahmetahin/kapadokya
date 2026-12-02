import { RangeCalendar } from '@gosite/kapadokya';
import { parseDate } from '@gosite/kapadokya/date';

/**
 * Selecting a start and end date.
 * @title Range
 * @order 3
 */
export function RangeCalendarExample() {
  return (
    <RangeCalendar
      aria-label="Trip dates"
      defaultValue={{ start: parseDate('2024-03-10'), end: parseDate('2024-03-15') }}
    />
  );
}
