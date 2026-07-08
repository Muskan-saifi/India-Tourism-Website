import { useState } from 'react';
import { Link } from 'react-router-dom';
import destinations from './destinationsData';
import './DestinationList.css';

function DestinationList() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((previousFavorites) => {
      if (previousFavorites.includes(id)) {
        return previousFavorites.filter(
          (favoriteId) => favoriteId !== id
        );
      }

      return [...previousFavorites, id];
    });
  };

  return (
    <section className="destination-section">
      <h2 className="destination-section-title">
        Popular Destinations
      </h2>

      <ul className="destination-list">
        {destinations.map((destination) => {
          const isFavorite = favorites.includes(destination.id);

          return (
            <li className="destination-card" key={destination.id}>
              <Link
                to={`/destination/${destination.id}`}
                className="destination-link"
              >
                <img
                  className="destination-image"
                  src={destination.image}
                  alt={destination.name}
                />

                <div className="destination-content">
                  <h3>{destination.name}</h3>

                  <p className="destination-description">
                    {destination.description}
                  </p>

                  <p>
                    <strong>Best Time:</strong> {destination.bestTime}
                  </p>

                  <p>
                    <strong>Rating:</strong> ⭐ {destination.rating}
                  </p>
                </div>
              </Link>

              <button
                className={`favorite-button ${
                  isFavorite ? 'is-favorite' : ''
                }`}
                type="button"
                onClick={() => toggleFavorite(destination.id)}
              >
                {isFavorite
                  ? 'Remove from Favorites'
                  : 'Add to Favorites'}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default DestinationList;