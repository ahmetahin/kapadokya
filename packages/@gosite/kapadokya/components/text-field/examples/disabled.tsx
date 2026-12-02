import { Input, Label, TextField } from '@gosite/kapadokya';

/**
 * Use `isDisabled` to prevent input.
 * @order 4
 */
export function DisabledExample() {
  return (
    <TextField defaultValue="Disabled value" isDisabled>
      <Label>Name</Label>
      <Input placeholder="Enter your name" />
    </TextField>
  );
}
