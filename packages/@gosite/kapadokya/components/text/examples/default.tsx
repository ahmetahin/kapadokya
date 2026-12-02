import { Text, type TextProps } from '@gosite/kapadokya';

/**
 * Basic text content.
 * @order 1
 */
export function DefaultExample(args: TextProps) {
  return <Text {...args}>Hello, world!</Text>;
}
