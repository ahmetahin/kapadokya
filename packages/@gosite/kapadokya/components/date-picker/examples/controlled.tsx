import { useState } from 'react';
import { Button, DatePicker, DatePickerCalendar, Label } from '@gosite/kapadokya';
import { type CalendarDate, parseDate } from '@gosite/kapadokya/date';

/**
 * Driving the value with `useState`.
 * @title Controlled
 * @order 3
 */
export function ControlledExample() {
  const [value, setValue] = useState<CalendarDate | null>(parseDate('2024-03-15'));

  return (
    <DatePicker value={value} onChange={setValue}>
      <Label>Event date</Label>
      <Button slot="trigger" />
      <DatePickerCalendar />
    </DatePicker>
  );
}
