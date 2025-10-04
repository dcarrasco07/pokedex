import React, { useState, useEffect } from 'react';
import { Pokemon } from './PokemonCard';
import './PokedexDevice.css';

interface PokedexDeviceProps {
  pokemon: Pokemon[];
  loading: boolean;
}

const PokedexDevice: React.FC<PokedexDeviceProps> = ({ pokemon, loading }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPokemon, setFilteredPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    setFilteredPokemon(pokemon);
  }, [pokemon]);

  useEffect(() => {
    if (searchTerm) {
      const filtered = pokemon.filter(poke => 
        poke.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        poke.id.toString().includes(searchTerm) ||
        poke.types.some(type => type.type.name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredPokemon(filtered);
      setCurrentIndex(0);
    } else {
      setFilteredPokemon(pokemon);
    }
  }, [searchTerm, pokemon]);

  const currentPokemon = filteredPokemon[currentIndex];

  const handleNext = () => {
    if (currentIndex < filteredPokemon.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is handled by useEffect
  };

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

  return (
    <div className="pokedex-device">
      <div className="pokedex-top">
        <div className="pokedex-hinge"></div>
        <div className="pokedex-lights">
          <div className="light big-light"></div>
          <div className="light small-light red"></div>
          <div className="light small-light yellow"></div>
          <div className="light small-light green"></div>
        </div>
      </div>
      
      <div className="pokedex-main">
        <div className="pokedex-screen-container">
          <div className="pokedex-screen">
            {loading ? (
              <div className="loading-display">
                <div className="loading-text">Loading...</div>
                <div className="loading-dots">...</div>
              </div>
            ) : currentPokemon ? (
              <div className="pokemon-display">
                <div className="pokemon-header">
                  <span className="pokemon-id">#{currentPokemon.id.toString().padStart(3, '0')}</span>
                  <span className="pokemon-name">{currentPokemon.name}</span>
                </div>
                
                <div className="pokemon-image-container">
                  <img 
                    src={currentPokemon.sprites.front_default} 
                    alt={currentPokemon.name}
                    className="pokemon-image"
                  />
                </div>
                
                <div className="pokemon-info">
                  <div className="pokemon-types">
                    {currentPokemon.types.map((type, index) => (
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
                    <div className="stat">
                      <span className="stat-label">Height:</span>
                      <span className="stat-value">{currentPokemon.height / 10}m</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Weight:</span>
                      <span className="stat-value">{currentPokemon.weight / 10}kg</span>
                    </div>
                  </div>
                </div>
                
                <div className="pokemon-counter">
                  {currentIndex + 1} / {filteredPokemon.length}
                </div>
              </div>
            ) : (
              <div className="no-pokemon-display">
                <div>No Pokémon found</div>
                <div>Try a different search</div>
              </div>
            )}
          </div>
        </div>
        
        <div className="pokedex-controls">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search Pokémon..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </form>
          
          <div className="navigation-buttons">
            <button 
              onClick={handlePrevious} 
              disabled={currentIndex === 0}
              className="nav-button prev-button"
            >
              ◀ PREV
            </button>
            <button 
              onClick={handleNext} 
              disabled={currentIndex >= filteredPokemon.length - 1}
              className="nav-button next-button"
            >
              NEXT ▶
            </button>
          </div>
          

        </div>
      </div>
    </div>
  );
};

export default PokedexDevice;