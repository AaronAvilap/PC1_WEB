/**
 * @fileoverview Recipes application store.
 * @summary Coordinates recipe loading use cases for the presentation layer.
 * @author Aarón Alexander Avila Palacios
 * @module recipes/application/recipes-store
 */

import {reactive} from "vue";
import {RecipesApi} from "../infrastructure/recipes-api.js";
import {RecipeAssembler} from "../infrastructure/recipe.assembler.js";

const recipesApi = new RecipesApi();

/**
 * Reactive application store for the Recipes bounded context.
 *
 * @summary Keeps recipe state and delegates HTTP and mapping work to
 * infrastructure services.
 * @author Aarón Alexander Avila Palacios
 */
export const recipesStore = reactive({
    recipes: [],
    errors: [],
    isLoading: false,

    /**
     * Loads recipes from the API and stores them as domain entities.
     *
     * @returns {Promise<void>} Promise resolved after state is updated.
     */
    async loadRecipes() {
        this.isLoading = true;
        this.errors = [];
        try {
            const response = await recipesApi.getRecipes();
            this.recipes = RecipeAssembler.toEntitiesFromResponse(response);
        } catch (error) {
            this.errors.push(error);
            this.recipes = [];
        } finally {
            this.isLoading = false;
        }
    }
});
