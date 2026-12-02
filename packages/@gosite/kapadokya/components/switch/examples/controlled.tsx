import { Switch } from '@gosite/kapadokya';
import { useState } from 'react';

/**
 * Manage switch state programmatically with `isSelected` and `onChange`.
 * @order 7
 */
export function SwitchControlledExample() {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <Switch isSelected={isSelected} onChange={setIsSelected}>
      Wi-Fi
    </Switch>
  );
}
