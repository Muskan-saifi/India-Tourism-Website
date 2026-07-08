import { Link, useParams } from 'react-router-dom';
import destinations from './destinationsData';
import './DestinationDetail.css';

function DestinationDetail() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return (
      <section className="destination-detail-error">
        <h2>Destination not found</h2>

        <Link to="/destinations" className="back-button">
          Back to Destinations
        </Link>
      </section>
    );
  }

  return (
    <section className="destination-detail-section">
      <div className="destination-detail-card">
        <img
          className="destination-detail-image"
          src={destination.image}
          alt={destination.name}
        />

        <div className="destination-detail-content">
          <h2>{destination.name}</h2>

          <p>{destination.description}</p>

          <p>
            <strong>Best Time to Visit:</strong>{' '}
            {destination.bestTime}
          </p>

          <p>
            <strong>Rating:</strong> ⭐ {destination.rating}
          </p>

          <Link to="/destinations" className="back-button">
            Back to Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}

export default DestinationDetail;