import { Pokemon } from '../components/PokemonCard';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const pokemonApi = {
  // Fetch a list of Pokemon with basic info
  async getPokemonList(limit: number = 151, offset: number = 0) {
    try {
      const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
      if (!response.ok) {
        throw new Error('Failed to fetch Pokemon list');
      }
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Error fetching Pokemon list:', error);
      throw error;
    }
  },

  // Fetch detailed Pokemon data
  async getPokemonDetails(nameOrId: string | number): Promise<Pokemon> {
    try {
      const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon: ${nameOrId}`);
      }
      const pokemon = await response.json();
      return {
        id: pokemon.id,
        name: pokemon.name,
        sprites: {
          front_default: pokemon.sprites.front_default
        },
        types: pokemon.types,
        height: pokemon.height,
        weight: pokemon.weight
      };
    } catch (error) {
      console.error(`Error fetching Pokemon ${nameOrId}:`, error);
      throw error;
    }
  },

  // Fetch multiple Pokemon details
  async getMultiplePokemonDetails(pokemonList: Array<{ name: string; url: string }>): Promise<Pokemon[]> {
    try {
      const promises = pokemonList.map(pokemon => this.getPokemonDetails(pokemon.name));
      const results = await Promise.all(promises);
      return results;
    } catch (error) {
      console.error('Error fetching multiple Pokemon:', error);
      throw error;
    }
  },

  // Search Pokemon by name
  async searchPokemon(searchTerm: string): Promise<Pokemon | null> {
    try {
      const pokemon = await this.getPokemonDetails(searchTerm.toLowerCase());
      return pokemon;
    } catch (error) {
      // Pokemon not found
      return null;
    }
  }
};