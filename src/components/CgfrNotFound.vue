<script setup lang="ts">
import { computed } from 'vue';
import { DsfrErrorPage } from '@gouvminint/vue-dsfr';
import { useBaseUrl } from '../composables/useBaseUrl.js';

const props = withDefaults(
  defineProps<{
    baseUrl?: string;
    homeUrl?: string;
    contactUrl?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    help?: string;
  }>(),
  {
    baseUrl: undefined,
    homeUrl: undefined,
    contactUrl: undefined,
    title: 'Page non trouvée',
    subtitle: 'Erreur 404',
    description:
      'La page que vous cherchez est introuvable. Excusez-nous pour la gêne occasionnée.',
    help: 'Si vous avez tapé l’adresse web dans le navigateur, vérifiez qu’elle est correcte. La page n’est peut-être plus disponible. Dans ce cas, pour continuer votre visite vous pouvez consulter notre page d’accueil, ou effectuer une recherche avec notre moteur de recherche en haut de page. Sinon contactez-nous pour que l’on puisse vous rediriger vers la bonne information.',
  }
);

const baseUrl = computed(() => useBaseUrl(props.baseUrl));
const homeHref = computed(() => props.homeUrl ?? baseUrl.value);
const contactHref = computed(
  () => props.contactUrl ?? `${baseUrl.value.replace(/\/$/, '')}/nous-ecrire`
);
</script>

<template>
  <main class="cgfr-not-found fr-my-7w fr-mt-md-12w fr-mb-md-10w">
    <DsfrErrorPage :title="title" :subtitle="subtitle" :description="description" :help="help">
      <slot name="actions">
        <ul class="fr-btns-group fr-btns-group--inline-md">
          <li><a class="fr-btn" :href="homeHref">Page d’accueil</a></li>
          <li><a class="fr-btn fr-btn--secondary" :href="contactHref">Contactez-nous</a></li>
        </ul>
      </slot>
    </DsfrErrorPage>
  </main>
</template>

<style scoped lang="scss">
@use '../assets/mq' as *;

// VueDSFR dispose ses deux colonnes côte à côte même sur les petits écrans.
@include max(md) {
  .cgfr-not-found :deep(.fr-container.flex) {
    flex-direction: column;
  }

  .cgfr-not-found :deep(.half) {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  .cgfr-not-found :deep(.error-img) {
    max-width: 100%;
    height: auto;
  }
}
</style>
