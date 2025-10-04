import React from 'react';
import './PokemonCard.css';

export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  height: number;
  weight: number;
}

interface PokemonCardProps {
  pokemon: Pokemon;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon }) => {
  const typeColors: { [key: string]: string } = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  };

  const primaryType = pokemon.types[0]?.type.name || 'normal';
  const cardColor = typeColors[primaryType] || '#68A090';

  return (
    <div className="pokemon-card" style={{ borderColor: cardColor }}>
      <div className="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</div>
      <img 
        src={pokemon.sprites.front_default} 
        alt={pokemon.name}
        className="pokemon-image"
      />
      <h3 className="pokemon-name">{pokemon.name}</h3>
      <div className="pokemon-types">
        {pokemon.types.map((type, index) => (
          <span 
            key={index} 
            className="pokemon-type"
            style={{ backgroundColor: typeColors[type.type.name] || '#68A090' }}
          >
            {type.type.name}
          </span>
        ))}
      </div>
      <div className="pokemon-stats">
        <div>Height: {pokemon.height / 10}m</div>
        <div>Weight: {pokemon.weight / 10}kg</div>
      </div>
    </div>
  );
};

export default PokemonCard;