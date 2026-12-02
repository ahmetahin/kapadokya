import { Input, Label, TextField } from '@gosite/kapadokya';

export function PlaygroundExample() {
  return (
    <TextField>
      <Label>Name</Label>
      <Input placeholder="Enter text" />
    </TextField>
  );
}
