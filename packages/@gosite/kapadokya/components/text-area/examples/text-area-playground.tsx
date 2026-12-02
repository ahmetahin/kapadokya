import { Label, TextArea, TextField } from '@gosite/kapadokya';

export function PlaygroundExample() {
  return (
    <TextField>
      <Label>Notes</Label>
      <TextArea placeholder="Type here" />
    </TextField>
  );
}
