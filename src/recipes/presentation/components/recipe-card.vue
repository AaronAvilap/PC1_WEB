<script setup>
/**
 * @fileoverview Recipe card presentation component.
 * @summary Renders one Recipe entity with PrimeVue Card and Tag components.
 * @author Aarón Alexander Avila Palacios
 */
import {computed, toRefs} from "vue";
import {useI18n} from "vue-i18n";
import {Recipe} from "../../domain/model/recipe.entity.js";

const {t} = useI18n();
const props = defineProps({recipe: {type: Recipe, required: true}});
const {recipe} = toRefs(props);

/**
 * Filters and formats visible recipe facts.
 *
 * @returns {{label: string, value: string|number}[]} Facts ready for rendering.
 */
const recipeFacts = computed(() => [
  {label: t('recipeBook.labels.course'), value: recipe.value.course},
  {label: t('recipeBook.labels.mainIngredient'), value: recipe.value.mainIngredient},
  {label: t('recipeBook.labels.prepTime'), value: recipe.value.prepTime ? t('recipeBook.minutes', {count: recipe.value.prepTime}) : ''},
  {label: t('recipeBook.labels.cookTime'), value: recipe.value.cookTime ? t('recipeBook.minutes', {count: recipe.value.cookTime}) : ''},
  {label: t('recipeBook.labels.totalTime'), value: recipe.value.totalTime ? t('recipeBook.minutes', {count: recipe.value.totalTime}) : ''},
  {label: t('recipeBook.labels.servings'), value: recipe.value.servings},
  {label: t('recipeBook.labels.yield'), value: recipe.value.yieldText}
].filter(fact => fact.value !== '' && fact.value !== null && fact.value !== undefined));

/**
 * Filters nutritional recipe facts.
 *
 * @returns {{label: string, value: string|number}[]} Nutrition facts ready for rendering.
 */
const nutritionFacts = computed(() => [
  {label: t('recipeBook.labels.calories'), value: recipe.value.calories},
  {label: t('recipeBook.labels.fat'), value: recipe.value.fat},
  {label: t('recipeBook.labels.cholesterol'), value: recipe.value.cholesterol},
  {label: t('recipeBook.labels.sodium'), value: recipe.value.sodium},
  {label: t('recipeBook.labels.sugar'), value: recipe.value.sugar},
  {label: t('recipeBook.labels.carbohydrate'), value: recipe.value.carbohydrate},
  {label: t('recipeBook.labels.fiber'), value: recipe.value.fiber},
  {label: t('recipeBook.labels.protein'), value: recipe.value.protein}
].filter(fact => fact.value !== '' && fact.value !== null && fact.value !== undefined));

</script>

<template>
  <pv-card class="recipe-card h-full" role="article" :aria-label="recipe.title">
    <template #header>
      <img
          class="recipe-card__image"
          :src="recipe.photoUrl"
          :alt="t('recipeBook.imageAlt', {title: recipe.title})"
          loading="lazy">
    </template>
    <template #title>
      <h2 class="recipe-card__title">{{ recipe.title }}</h2>
    </template>
    <template #subtitle>
      <p class="recipe-card__subtitle">{{ recipe.cuisine || t('recipeBook.labels.cuisine') }}</p>
    </template>
    <template #content>
      <p v-if="recipe.description" class="recipe-card__description">{{ recipe.description }}</p>
      <dl class="recipe-card__facts" aria-label="Recipe details">
        <div v-for="fact in recipeFacts" :key="fact.label" class="recipe-card__fact">
          <dt>{{ fact.label }}</dt>
          <dd>
            {{ fact.value }}
          </dd>
        </div>
      </dl>
      <section v-if="nutritionFacts.length" class="recipe-card__nutrition" aria-label="Nutrition facts">
        <h3>{{ t('recipeBook.labels.nutrition') }}</h3>
        <dl class="recipe-card__facts">
          <div v-for="fact in nutritionFacts" :key="fact.label" class="recipe-card__fact">
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>
      </section>
      <p v-if="recipe.sourceUrl" class="recipe-card__source">
        <span>{{ t('recipeBook.labels.source') }}: </span>
        <a :href="recipe.sourceUrl" target="_blank" rel="noopener">{{ recipe.sourceHost || recipe.sourceUrl }}</a>
      </p>
    </template>
    <template #footer>
      <div class="recipe-card__footer">
        <a class="recipe-card__link" :href="recipe.publicUrl" target="_blank" rel="noopener">
          {{ t('recipeBook.goToRecipe') }}
        </a>
        <div class="recipe-card__tags" :aria-label="`${recipe.title} tags`">
          <pv-tag v-for="tag in recipe.tags" :key="tag" :value="tag" severity="secondary"/>
        </div>
      </div>
    </template>
  </pv-card>
</template>

<style scoped>
.recipe-card {
  overflow: hidden;
}

.recipe-card__image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.recipe-card__title {
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.25;
}

.recipe-card__subtitle {
  margin: 0;
  color: var(--p-text-muted-color);
}

.recipe-card__description {
  margin: 0 0 1rem;
  text-align: left;
}

.recipe-card__facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin: 0;
}

.recipe-card__nutrition {
  margin-top: 1rem;
}

.recipe-card__nutrition h3 {
  margin: 0 0 0.65rem;
  font-size: 1rem;
}

.recipe-card__source {
  margin: 1rem 0 0;
  text-align: left;
}

.recipe-card__fact {
  text-align: left;
}

.recipe-card__fact dt {
  color: var(--p-text-muted-color);
  font-size: 0.82rem;
  margin-bottom: 0.15rem;
}

.recipe-card__fact dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.recipe-card__footer {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.recipe-card__link {
  flex: 0 0 auto;
  font-weight: 700;
}

.recipe-card__tags {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 0.35rem;
}

@media (max-width: 640px) {
  .recipe-card__facts {
    grid-template-columns: 1fr;
  }

  .recipe-card__footer {
    flex-direction: column;
  }

  .recipe-card__tags {
    justify-content: flex-start;
  }
}
</style>
