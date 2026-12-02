import { Button, type ButtonProps } from '@gosite/kapadokya';

/** Props for the button playground example. */
export interface PlaygroundExampleProps extends Pick<ButtonProps, 'variant' | 'size' | 'isDisabled'> {
  /** Button label text. */
  children?: string;
}

export function PlaygroundExample({
  variant = 'primary',
  size = 'md',
  isDisabled = false,
  children = 'Button'
}: PlaygroundExampleProps) {
  return (
    <Button variant={variant} size={size} isDisabled={isDisabled}>
      {children}
    </Button>
  );
}
