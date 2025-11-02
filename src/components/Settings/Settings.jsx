import { useSelector, useDispatch } from 'react-redux';
import { toggleTemperatureUnit } from '../../store/settingsSlice';

const Settings = () => {
  const dispatch = useDispatch();
  const { temperatureUnit } = useSelector(state => state.settings);

  const handleToggleUnit = () => {
    dispatch(toggleTemperatureUnit());
  };

  return (
    <div className="settings-panel">
      <button className="settings-toggle" onClick={handleToggleUnit}>
        {temperatureUnit === 'celsius' ? '°C' : '°F'}
      </button>
    </div>
  );
};

export default Settings;