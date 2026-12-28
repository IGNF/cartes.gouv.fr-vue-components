import { expect } from 'storybook/test';
import CgfrFooter from '../src/components/CgfrFooter.vue';

export default {
  title: 'Composants/CgfrFooter',
  component: CgfrFooter,
  parameters: { layout: 'fullscreen' },
};

export const Standard = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('contentinfo')).toBeVisible();
    await expect(canvas.getByRole('link', { name: /République/ })).toBeVisible();
    await expect(await canvas.findByRole('link', { name: 'numerique.gouv.fr' })).toHaveAttribute(
      'href',
      'https://www.numerique.gouv.fr/'
    );
  },
};

export const Compact = {
  args: { compact: true },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Plus d’informations' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    const close = canvas.getByRole('button', { name: 'Fermer' });
    await expect(close).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(close);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  },
};
