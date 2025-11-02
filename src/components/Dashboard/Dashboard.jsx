import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWeatherData } from '../../store/weatherSlice';
import CityCard from '../CityCard/CityCard';
import Search from '../Search/Search';
import DetailedView from '../DetailedView/DetailedView';
import Settings from '../Settings/Settings';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { cities, favorites, selectedCity, loading, error } = useSelector(state => state.weather);

  useEffect(() => {
    // Load favorite cities on app start
    favorites.forEach(city => {
      dispatch(fetchWeatherData(city.name));
    });
  }, []);

  const allCities = [...cities];

  return (
    <div className="dashboard">
      <Search />
      
      {loading && <div className="loading">Loading weather data...</div>}
      {error && <div className="error">{error}</div>}
      
      <div className="cities-grid">
        {allCities.map(city => (
          <CityCard key={city.id} city={city} />
        ))}
      </div>
      
      {selectedCity && <DetailedView />}
      <Settings />
    </div>
  );
};

export default Dashboard;