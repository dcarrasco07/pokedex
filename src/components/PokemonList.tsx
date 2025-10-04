import React from 'react';
import PokemonCard, { Pokemon } from './PokemonCard';
import './PokemonList.css';

interface PokemonListProps {
  pokemon: Pokemon[];
  loading?: boolean;
}

const PokemonList: React.FC<PokemonListProps> = ({ pokemon, loading = false }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading Pokemon...</p>
      </div>
    );
  }

  if (pokemon.length === 0) {
    return (
      <div className="no-pokemon">
        <p>No Pokemon found. Try a different search!</p>
      </div>
    );
  }

  return (
    <div className="pokemon-list">
      {pokemon.map((poke) => (
        <PokemonCard key={poke.id} pokemon={poke} />
      ))}
    </div>
  );
};

export default PokemonList;