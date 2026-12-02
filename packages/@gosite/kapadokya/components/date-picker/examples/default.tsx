import { Button, DatePicker, DatePickerCalendar, Label } from '@gosite/kapadokya';

/**
 * A single date picker with a `Label`.
 * @order 1
 */
export function DefaultExample() {
  return (
    <DatePicker>
      <Label>Event date</Label>
      <Button slot="trigger" />
      <DatePickerCalendar />
    </DatePicker>
  );
}
