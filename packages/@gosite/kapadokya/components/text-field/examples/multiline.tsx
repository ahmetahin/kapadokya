import { Label, TextArea, TextField, type TextFieldProps } from '@gosite/kapadokya';

/**
 * Compose a `TextArea` instead of an `Input` for multiline entry.
 * @order 6
 */
export function MultilineExample({ value }: Pick<TextFieldProps, 'value'> = {}) {
  return (
    <TextField value={value}>
      <Label>Comment</Label>
      <TextArea placeholder="Enter your comment" />
    </TextField>
  );
}
