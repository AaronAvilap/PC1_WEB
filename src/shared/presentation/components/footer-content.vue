<script setup>
/**
 * @fileoverview Shared footer component.
 * @summary Renders copyright and developer information.
 * @author Aarón Alexander Avila Palacios
 */
import {useI18n} from "vue-i18n";

const {t} = useI18n();
const developer = 'U201823654 - Aarón Alexander Avila Palacios';
</script>

<template>
  <footer class="app-footer" role="contentinfo">
    <p>{{ t('footer.copyright') }}</p>
    <p>{{ t('footer.developedBy', {developer}) }}</p>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: auto;
  padding: 1.25rem;
  text-align: center;
  color: var(--p-primary-contrast-color);
  background: var(--p-primary-color);
}

.app-footer p {
  margin: 0.2rem 0;
}
</style>
