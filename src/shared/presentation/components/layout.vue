<script setup>
/**
 * @fileoverview Shared application layout.
 * @summary Composes the toolbar, recipe book content, and footer.
 * @author Aarón Alexander Avila Palacios
 */
import {computed, onMounted} from "vue";
import {useI18n} from "vue-i18n";
import FooterContent from "./footer-content.vue";
import LanguageSwitcher from "./language-switcher.vue";
import {LogoDevApi} from "../../infrastructure/logo-dev-api.js";
import {recipesStore} from "../../../recipes/application/recipes.store.js";
import RecipeBook from "../../../recipes/presentation/components/recipe-book.vue";

const {t} = useI18n();
const logoDevApi = new LogoDevApi();
const logoUrl = logoDevApi.getUrlToLogo('https://www.plantoeat.com/');
const recipes = computed(() => recipesStore.recipes);
const errors = computed(() => recipesStore.errors);
const isLoading = computed(() => recipesStore.isLoading);

onMounted(() => {
  recipesStore.loadRecipes();
});
</script>

<template>
  <div class="app-shell">
    <pv-toolbar class="app-toolbar" role="banner" aria-label="Main toolbar">
      <template #start>
        <div class="app-toolbar__brand">
          <img class="app-toolbar__logo" :src="logoUrl" alt="Plan to Eat logo">
          <span class="app-toolbar__title">{{ t('app.name') }}</span>
        </div>
      </template>
      <template #end>
        <language-switcher/>
      </template>
    </pv-toolbar>

    <recipe-book :recipes="recipes" :errors="errors" :is-loading="isLoading"/>
    <footer-content/>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-toolbar {
  position: sticky;
  top: 0;
  z-index: 10;
  border-radius: 0;
  border-inline: 0;
}

.app-toolbar__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.app-toolbar__logo {
  width: 2.5rem;
  height: 2.5rem;
  object-fit: contain;
}

.app-toolbar__title {
  color: var(--p-primary-color);
  font-size: 1.25rem;
  font-weight: 800;
}
</style>
