/**
 * @fileoverview Recipes API gateway.
 * @summary Wraps Sample APIs recipe endpoints using Axios.
 * @author Aarón Alexander Avila Palacios
 * @module recipes/infrastructure/recipes-api
 */

import axios from "axios";

const recipesApiUrl = import.meta.env.VITE_RECIPES_API_URL;
const recipesEndpointPath = import.meta.env.VITE_RECIPES_ENDPOINT_PATH;

const http = axios.create({
    baseURL: recipesApiUrl
});

/**
 * Infrastructure gateway for retrieving recipes.
 *
 * @summary Implements the Request/Response pattern at the infrastructure layer.
 * @author Aarón Alexander Avila Palacios
 */
export class RecipesApi {
    /**
     * Retrieves all recipes from Sample APIs.
     *
     * @returns {Promise<import('axios').AxiosResponse>} Raw Axios response.
     */
    getRecipes() {
        return http.get(recipesEndpointPath);
    }
}
