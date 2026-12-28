<script setup>
import { computed, ref, useAttrs, useId } from 'vue';
import { DsfrButton, DsfrFooter } from '@gouvminint/vue-dsfr';
import { getFooterDefaults } from './CgfrFooter.defaults.js';
import CgfrFollow from './CgfrFollow.vue';

const props = defineProps({
  compact: {
    type: Boolean,
    default: false,
  },
  baseUrl: {
    type: String,
    default: undefined,
  },
});

let open = ref(false);

let openAttrs = {
  label: 'Plus d’informations',
  icon: 'fr-icon-arrow-up-s-line',
};

let closeAttrs = {
  label: 'Fermer',
  icon: 'fr-icon-close-line',
};

let openCloseAttrs = computed(() => {
  return open.value ? closeAttrs : openAttrs;
});

const toggleFooter = () => {
  open.value = !open.value;

  let top = open.value ? document.body.scrollHeight : 0;
  setTimeout(() => {
    window.scrollTo({
      left: 0,
      top,
      behavior: top !== 0 ? 'smooth' : 'auto',
    });
  }, 0);
};

const attrs = useAttrs();
const footerId = useId();

const footerProps = computed(() => {
  const defaults = getFooterDefaults({
    baseUrl: props.baseUrl,
  });

  return {
    ...defaults,
    ...attrs,
  };
});
</script>

<template>
  <CgfrFollow :open="open" :newsletter-url="footerProps.newsletterUrl" />
  <div :id="footerId" class="cgfr-footer">
    <DsfrButton
      v-if="compact"
      class="btn-toggle"
      :icon-only="!open"
      :label="openCloseAttrs.label"
      :aria-label="!open ? openCloseAttrs.label : null"
      :icon="openCloseAttrs.icon"
      icon-right
      tertiary
      no-outline
      :aria-expanded="open"
      aria-controls="footer"
      @click="toggleFooter"
    />
    <DsfrFooter
      v-bind="footerProps"
      :class="{
        'fr-footer--compact': compact,
        'fr-footer--compacted': compact && !open,
      }"
    />
    <!--
      DsfrFooter n’a pas de slot à cet endroit : Teleport ajoute le logo à la fin de son .fr-footer__body.
      - to : sélecteur CSS de la cible, limité à ce footer par son id (ex. « #v-0 .fr-footer__body »)
      - defer : cherche la cible une fois le footer inséré dans la page, sinon elle est introuvable (Vue 3.5+)
    -->
    <Teleport defer :to="`#${footerId} .fr-footer__body`">
      <div class="fr-footer__brand fr-enlarge-link fr-raw-link">
        <a
          href="https://www.numerique.gouv.fr/"
          target="_blank"
          rel="noopener external"
          title="numerique.gouv.fr - ouvre une nouvelle fenêtre"
        >
          <img
            class="fr-footer__logo"
            src="https://cartes.gouv.fr/img/footer/numerique-gouv-logo.png"
            alt="numerique.gouv.fr"
            style="height: 5.625rem"
          />
        </a>
      </div>
    </Teleport>
  </div>
</template>

<style lang="scss">
@use '../assets/mq' as *;

.cgfr-footer {
  position: relative;

  .fr-footer__body {
    column-gap: 1rem;
  }
  .fr-footer__brand {
    align-self: center;
  }
  // le logo numerique.gouv, inséré en dernier, s’affiche avant le contenu
  .fr-footer__content {
    order: 1;
  }
}
.fr-footer__logo {
  max-height: 5.625rem;
}
.btn-toggle {
  position: absolute;
  right: 1rem;
  top: 0.5rem;
}

// le footer dans le header (mode mobile)
.fr-header .cgfr-footer .fr-modal {
  background: transparent;
}
@include max(lg) {
  .fr-header {
    .fr-footer {
      margin-top: 2rem;
      padding-top: 3rem;
      box-shadow: inset 0 1px 0 0 var(--border-default-grey);
    }
    .fr-footer .fr-container {
      padding: 0;
    }
    .fr-footer__partners-logos {
      flex-wrap: wrap;
      margin-right: 0;
    }
    .fr-footer__partners-main + .fr-footer__partners-sub {
      padding-left: 0;
    }
    .fr-footer__partners-sub > ul {
      flex: 1;
      width: 100%;
      flex-direction: row;
      justify-content: space-between;
    }
    .fr-footer__partners-sub > ul > li {
      margin: 0;
    }
  }
}

// footer compact
.fr-footer--compact {
  padding-top: 4rem;
}
.fr-footer--compacted {
  padding-top: 0;
  padding-right: 4rem;
  height: 3.5rem;
  box-shadow: inset 0 2px 0 0 var(--border-plain-blue-france);

  .fr-footer__body,
  .fr-footer__partners,
  .fr-footer__bottom-copy {
    display: none;
  }
  .fr-footer__bottom {
    margin-top: 0;
    box-shadow: none;
  }
}
</style>
