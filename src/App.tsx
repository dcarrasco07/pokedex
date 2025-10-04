import React, { useState, useEffect } from 'react';
import './App.css';
import PokedexDevice from './components/PokedexDevice';
import { Pokemon } from './components/PokemonCard';
import { pokemonApi } from './services/pokemonApi';

function App() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError(null);
        const pokemonList = await pokemonApi.getPokemonList(151); // First 151 Pokemon
        const pokemonDetails = await pokemonApi.getMultiplePokemonDetails(pokemonList);
        setPokemon(pokemonDetails);
      } catch (err) {
        setError('Failed to load Pokemon. Please try again later.');
        console.error('Error loading Pokemon:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🔴 Pokédex</h1>
        <p>Gotta catch 'em all!</p>
      </header>
      
      <main>
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <PokedexDevice pokemon={pokemon} loading={loading} />
      </main>
    </div>
  );
}

export default App;
