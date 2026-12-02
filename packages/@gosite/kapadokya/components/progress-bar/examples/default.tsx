import { Box, Label, ProgressBar, Text, type ProgressBarProps } from '@gosite/kapadokya';

/**
 * Compose a label, formatted value, track, and description.
 * @order 1
 */
export function DefaultExample(props: ProgressBarProps) {
  return (
    <ProgressBar value={60} {...props}>
      <Label>Loading…</Label>
      <Box slot="value" />
      <Box slot="track" />
      <Text slot="description">Please wait while we process your request</Text>
    </ProgressBar>
  );
}
