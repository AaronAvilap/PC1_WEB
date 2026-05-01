/**
 * @fileoverview Recipe domain entity for the Recipes bounded context.
 * @summary Defines the application representation of a Plan to Eat recipe.
 * @author Aarón Alexander Avila Palacios
 * @module recipes/domain/model/recipe
 */

/**
 * Represents a recipe as a domain entity.
 *
 * @summary Stores recipe data using JavaScript naming conventions independently
 * from the API response shape.
 * @author Aarón Alexander Avila Palacios
 */
export class Recipe {
    /**
     * Creates a Recipe entity.
     *
     * @param {object} params - Recipe attributes.
     */
    constructor({
        id = 0,
        title = '',
        course = '',
        cuisine = '',
        mainIngredient = '',
        description = '',
        sourceUrl = '',
        sourceHost = '',
        publicUrl = '',
        photoUrl = '',
        prepTime = 0,
        cookTime = 0,
        totalTime = 0,
        servings = '',
        yieldText = '',
        tags = [],
        calories = '',
        fat = '',
        cholesterol = '',
        sodium = '',
        sugar = '',
        carbohydrate = '',
        fiber = '',
        protein = ''
    } = {}) {
        this.id = id;
        this.title = title;
        this.course = course;
        this.cuisine = cuisine;
        this.mainIngredient = mainIngredient;
        this.description = description;
        this.sourceUrl = sourceUrl;
        this.sourceHost = sourceHost;
        this.publicUrl = publicUrl;
        this.photoUrl = photoUrl;
        this.prepTime = prepTime;
        this.cookTime = cookTime;
        this.totalTime = totalTime;
        this.servings = servings;
        this.yieldText = yieldText;
        this.tags = tags;
        this.calories = calories;
        this.fat = fat;
        this.cholesterol = cholesterol;
        this.sodium = sodium;
        this.sugar = sugar;
        this.carbohydrate = carbohydrate;
        this.fiber = fiber;
        this.protein = protein;
    }

    /**
     * Indicates whether the recipe contains nutritional information.
     *
     * @returns {boolean} True when at least one nutrition field has a value.
     */
    hasNutrition() {
        return [
            this.calories,
            this.fat,
            this.cholesterol,
            this.sodium,
            this.sugar,
            this.carbohydrate,
            this.fiber,
            this.protein
        ].some(value => value !== '' && value !== null && value !== undefined);
    }
}
