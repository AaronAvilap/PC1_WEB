/**
 * @fileoverview Recipe assembler for the Recipes bounded context.
 * @summary Converts API recipe resources into Recipe domain entities.
 * @author Aarón Alexander Avila Palacios
 * @module recipes/infrastructure/recipe-assembler
 */

import {Recipe} from "../domain/model/recipe.entity.js";

/**
 * Converts raw recipe resources into domain entities.
 *
 * @summary Applies the Resource and Assembler patterns to protect domain
 * naming from external JSON naming details.
 * @author Aarón Alexander Avila Palacios
 */
export class RecipeAssembler {
    /**
     * Converts a comma-separated tag string into an array of tag names.
     *
     * @param {string|string[]} tags - Raw tag resource value.
     * @returns {string[]} Clean tag names.
     */
    static toTags(tags) {
        if (Array.isArray(tags)) return tags.filter(Boolean);
        if (typeof tags !== 'string') return [];
        return tags.split(',').map(tag => tag.trim()).filter(Boolean);
    }

    /**
     * Converts a raw API resource into a Recipe entity.
     *
     * @param {object} resource - Raw recipe resource from Sample APIs.
     * @returns {Recipe} Hydrated Recipe entity.
     */
    static toEntityFromResource(resource) {
        return new Recipe({
            id: resource.id,
            title: resource.title,
            course: resource.course,
            cuisine: resource.cuisine,
            mainIngredient: resource.mainIngredient,
            description: resource.description,
            sourceUrl: resource.source || resource.url,
            sourceHost: resource.urlHost,
            publicUrl: resource.publicUrl,
            photoUrl: resource.photoUrl,
            prepTime: Number(resource.prepTime) || 0,
            cookTime: Number(resource.cookTime) || 0,
            totalTime: Number(resource.totalTime) || 0,
            servings: resource.servings,
            yieldText: resource.yield,
            tags: this.toTags(resource.tags),
            calories: resource.calories,
            fat: resource.fat,
            cholesterol: resource.cholesterol,
            sodium: resource.sodium,
            sugar: resource.sugar,
            carbohydrate: resource.carbohydrate,
            fiber: resource.fiber,
            protein: resource.protein
        });
    }

    /**
     * Converts an Axios response into an array of Recipe entities.
     *
     * @param {import('axios').AxiosResponse} response - Recipes API response.
     * @returns {Recipe[]} Recipe entity collection.
     */
    static toEntitiesFromResponse(response) {
        const recipesResponse = Array.isArray(response.data) ? response.data : [];
        return recipesResponse.map(recipe => this.toEntityFromResource(recipe));
    }
}
