import assume from 'assume';
import { describe, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { DefaultExample } from '../examples/default.tsx';

describe('@gosite/kapadokya', function kapadokya() {
  describe('#Label', function labelTests() {
    it('names the textbox', async function namesTextbox() {
      const { locator } = await render(<DefaultExample />);
      const textbox = locator.getByRole('textbox', { name: /email/i });

      assume(textbox.element()).exists();
    });
  });
});
