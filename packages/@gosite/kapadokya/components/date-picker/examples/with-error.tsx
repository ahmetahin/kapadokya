import { Button, DatePicker, DatePickerCalendar, FieldError, Label } from '@gosite/kapadokya';

/**
 * An invalid picker showing a validation message via `isInvalid` and a `FieldError`.
 * @title With error
 * @order 6
 */
export function WithErrorExample() {
  return (
    <DatePicker isInvalid>
      <Label>Event date</Label>
      <Button slot="trigger" />
      <FieldError>Please choose a date</FieldError>
      <DatePickerCalendar />
    </DatePicker>
  );
}
