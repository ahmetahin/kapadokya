import { Label, TextArea, TextField } from '@gosite/kapadokya';

/**
 * TextArea inside TextField.
 * @order 1
 */
export function DefaultExample() {
  return (
    <TextField>
      <Label>Comment</Label>
      <TextArea placeholder="Enter your comment" />
    </TextField>
  );
}
