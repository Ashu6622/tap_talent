import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedCity, fetchForecastData } from '../../store/weatherSlice';
import { convertTemperature, getWeatherIcon, formatDate } from '../../utils/helpers';
import TemperatureChart from '../Charts/TemperatureChart';

const DetailedView = () => {
  const dispatch = useDispatch();
  const { selectedCity, forecast } = useSelector(state => state.weather);
  const { temperatureUnit } = useSelector(state => state.settings);
  const unit = temperatureUnit === 'celsius' ? '°C' : '°F';

  useEffect(() => {
    if (selectedCity) {
      dispatch(fetchForecastData(selectedCity.name));
    }
  }, [selectedCity, dispatch]);

  const handleClose = () => {
    dispatch(setSelectedCity(null));
  };

  if (!selectedCity) return null;

  const dailyForecast = forecast?.list?.filter((item, index) => index % 8 === 0).slice(0, 5) || [];

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={handleClose}>×</button>
        
        <h2>{selectedCity.name}, {selectedCity.country}</h2>
        
        <div className="weather-main">
          <img 
            src={getWeatherIcon(selectedCity.icon)} 
            alt={selectedCity.description}
            className="weather-icon"
          />
          <div>
            <div className="temperature">
              {convertTemperature(selectedCity.temperature, temperatureUnit)}{unit}
            </div>
            <div className="condition">{selectedCity.description}</div>
          </div>
        </div>

        <div className="weather-details">
          <div>Feels like: {convertTemperature(selectedCity.feelsLike, temperatureUnit)}{unit}</div>
          <div>Humidity: {selectedCity.humidity}%</div>
          <div>Wind Speed: {selectedCity.windSpeed} m/s</div>
          <div>Pressure: {selectedCity.pressure} hPa</div>
          <div>Visibility: {selectedCity.visibility} km</div>
        </div>

        {forecast && <TemperatureChart data={forecast.list} />}

        <div className="forecast-section">
          <h3>5-Day Forecast</h3>
          <div className="forecast-grid">
            {dailyForecast.map((item, index) => (
              <div key={index} className="forecast-item">
                <div className="forecast-date">{formatDate(item.date)}</div>
                <img 
                  src={getWeatherIcon(item.icon)} 
                  alt={item.description}
                  style={{ width: '40px', height: '40px' }}
                />
                <div className="forecast-temp">
                  {convertTemperature(item.temperature, temperatureUnit)}{unit}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#666' }}>
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedView;