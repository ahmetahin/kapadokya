import { InlineDrawer, InlineDrawerPanel, Button, Text } from '@gosite/kapadokya';

/**
 * Test-only disabled drawer example.
 * @ignore
 */
export function DisabledExample() {
  return (
    <InlineDrawer isDisabled>
      <Button slot="trigger">Trigger</Button>
      <InlineDrawerPanel>
        <Text>Content</Text>
      </InlineDrawerPanel>
    </InlineDrawer>
  );
}
