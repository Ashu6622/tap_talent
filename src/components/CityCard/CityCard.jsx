import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite, setSelectedCity } from '../../store/weatherSlice';
import { convertTemperature, getWeatherIcon } from '../../utils/helpers';

const CityCard = ({ city }) => {
  const dispatch = useDispatch();
  const { favorites } = useSelector(state => state.weather);
  const { temperatureUnit } = useSelector(state => state.settings);
  
  const isFavorite = favorites.some(fav => fav.id === city.id);
  const temperature = convertTemperature(city.temperature, temperatureUnit);
  const feelsLike = convertTemperature(city.feelsLike, temperatureUnit);
  const unit = temperatureUnit === 'celsius' ? '°C' : '°F';

  const handleFavoriteToggle = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFavorite(city.id));
    } else {
      dispatch(addFavorite(city));
    }
  };

  const handleCardClick = () => {
    dispatch(setSelectedCity(city));
  };

  return (
    <div className="city-card" onClick={handleCardClick}>
      <div className="city-header">
        <div className="city-name">{city.name}, {city.country}</div>
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteToggle}
        >
          ♥
        </button>
      </div>
      
      <div className="weather-main">
        <img 
          src={getWeatherIcon(city.icon)} 
          alt={city.description}
          className="weather-icon"
        />
        <div>
          <div className="temperature">{temperature}{unit}</div>
          <div className="condition">{city.description}</div>
        </div>
      </div>
      
      <div className="weather-details">
        <div>Feels like: {feelsLike}{unit}</div>
        <div>Humidity: {city.humidity}%</div>
        <div>Wind: {city.windSpeed} m/s</div>
        <div>Pressure: {city.pressure} hPa</div>
      </div>
    </div>
  );
};

export default CityCard;