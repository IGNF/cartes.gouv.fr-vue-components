import { expect, fn } from 'storybook/test';
import CgfrHeader from '../src/components/CgfrHeader.vue';
import { sampleUser } from './fixtures/navigation.js';

export default {
  title: 'Composants/CgfrHeader',
  component: CgfrHeader,
  parameters: { layout: 'fullscreen' },
  args: { onLogin: fn(), onLogout: fn() },
};

export const Visiteur = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('img', { name: 'Logo de cartes.gouv.fr' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Se connecter' }));
    await expect(args.onLogin).toHaveBeenCalledOnce();
  },
};

export const MenuServices = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Services' }));
    const extraction = await canvas.findByRole('link', { name: /Extraire une donnée/ });
    await expect(extraction).toBeVisible();

    // une classe d'icône inconnue du DSFR n'a pas de mask-image : l'icône est alors un carré plein
    const links = extraction.closest('ul').querySelectorAll('.fr-nav__link');
    for (const link of links) {
      await expect(getComputedStyle(link, '::before').maskImage).toMatch(/^url\(/);
    }
  },
};

export const Compact = { args: { compact: true, badgeText: 'Explorer', iamDisable: true } };

export const Connecte = { args: { authenticated: true, user: sampleUser } };
