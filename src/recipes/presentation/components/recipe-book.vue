<script setup>
/**
 * @fileoverview Recipe book presentation component.
 * @summary Displays recipes as a responsive two-column PrimeVue card grid.
 * @author Aarón Alexander Avila Palacios
 */
import {toRefs} from "vue";
import {useI18n} from "vue-i18n";
import RecipeCard from "./recipe-card.vue";

const {t} = useI18n();
const props = defineProps({
  recipes: {type: Array, required: true},
  isLoading: {type: Boolean, default: false},
  errors: {type: Array, default: () => []}
});
const {recipes, isLoading, errors} = toRefs(props);
</script>

<template>
  <main class="recipe-book" aria-labelledby="recipe-book-title">
    <h1 id="recipe-book-title">{{ t('recipeBook.title') }}</h1>

    <section v-if="isLoading" class="recipe-book__state" aria-live="polite">
      <pv-progress-spinner aria-label="Loading recipes"/>
      <p>{{ t('recipeBook.loading') }}</p>
    </section>

    <pv-message v-else-if="errors.length" severity="error" role="alert">
      {{ t('recipeBook.unavailable') }}
    </pv-message>

    <pv-message v-else-if="recipes.length === 0" severity="info" role="status">
      {{ t('recipeBook.empty') }}
    </pv-message>

    <section v-else class="grid recipe-book__grid" aria-label="Recipe cards">
      <div v-for="recipe in recipes" :key="recipe.id" class="col-12 md:col-6">
        <recipe-card :recipe="recipe"/>
      </div>
    </section>
  </main>
</template>

<style scoped>
.recipe-book {
  width: min(1180px, 100%);
  margin: 0 auto;
  padding: 2rem 1.25rem;
}

.recipe-book h1 {
  margin: 0 0 1.5rem;
}

.recipe-book__grid {
  align-items: stretch;
}

.recipe-book__state {
  min-height: 18rem;
  display: grid;
  place-items: center;
  gap: 1rem;
}
</style>
