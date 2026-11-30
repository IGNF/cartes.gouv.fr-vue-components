import { expect, within } from 'storybook/test';
import CgfrHeader from '../src/components/CgfrHeader.vue';
import CgfrFooter from '../src/components/CgfrFooter.vue';
import CgfrNotFound from '../src/components/CgfrNotFound.vue';

export default {
  title: 'Composants/CgfrNotFound',
  component: CgfrNotFound,
  parameters: { layout: 'fullscreen' },
  render: (args) => ({
    components: { CgfrHeader, CgfrFooter, CgfrNotFound },
    setup: () => ({ args }),
    template: '<CgfrHeader /><CgfrNotFound v-bind="args" /><CgfrFooter />',
  }),
};

export const PageComplete = {
  play: async ({ canvas, userEvent }) => {
    const main = canvas.getByRole('main');
    const page = within(main);
    await expect(canvas.getByRole('banner')).toBeVisible();
    await expect(canvas.getByRole('contentinfo')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Page non trouvée' })).toBeVisible();
    await expect(page.getByText('Erreur 404')).toBeVisible();

    const home = page.getByRole('link', { name: 'Page d’accueil' });
    const contact = page.getByRole('link', { name: 'Contactez-nous' });
    await expect(home).toHaveAttribute('href', 'https://cartes.gouv.fr');
    await expect(contact).toHaveAttribute('href', 'https://cartes.gouv.fr/nous-ecrire');
    home.focus();
    await userEvent.tab();
    await expect(contact).toHaveFocus();
  },
};

export const LiensPersonnalises = {
  args: {
    baseUrl: 'https://exemple.fr/',
    homeUrl: '/accueil',
    title: 'Cette page est introuvable',
  },
  play: async ({ canvas }) => {
    const page = within(canvas.getByRole('main'));
    await expect(page.getByRole('heading', { name: 'Cette page est introuvable' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Page d’accueil' })).toHaveAttribute(
      'href',
      '/accueil'
    );
    await expect(page.getByRole('link', { name: 'Contactez-nous' })).toHaveAttribute(
      'href',
      'https://exemple.fr/nous-ecrire'
    );
  },
};

export const ActionsPersonnalisees = {
  render: (args) => ({
    components: { CgfrHeader, CgfrFooter, CgfrNotFound },
    setup: () => ({ args }),
    template: `
      <CgfrHeader />
      <CgfrNotFound v-bind="args">
        <template #actions><a href="/aide" class="fr-btn">Consulter l’aide</a></template>
      </CgfrNotFound>
      <CgfrFooter />
    `,
  }),
  play: async ({ canvas }) => {
    const page = within(canvas.getByRole('main'));
    await expect(page.getByRole('link', { name: 'Consulter l’aide' })).toHaveAttribute(
      'href',
      '/aide'
    );
    await expect(page.queryByRole('link', { name: 'Page d’accueil' })).not.toBeInTheDocument();
  },
};

export const ContactPersonnalise = {
  args: { contactUrl: '/contact' },
  play: async ({ canvas }) => {
    const page = within(canvas.getByRole('main'));
    await expect(page.getByRole('link', { name: 'Contactez-nous' })).toHaveAttribute(
      'href',
      '/contact'
    );
  },
};
