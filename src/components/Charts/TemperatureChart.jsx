import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSelector } from 'react-redux';
import { convertTemperature, formatTime } from '../../utils/helpers';

const TemperatureChart = ({ data }) => {
  const { temperatureUnit } = useSelector(state => state.settings);
  const unit = temperatureUnit === 'celsius' ? '°C' : '°F';

  const chartData = data.slice(0, 24).map(item => ({
    time: formatTime(item.date),
    temperature: convertTemperature(item.temperature, temperatureUnit),
    humidity: item.humidity,
  }));

  return (
    <div className="chart-container">
      <h3>24-Hour Temperature Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip 
            formatter={(value, name) => [
              name === 'temperature' ? `${value}${unit}` : `${value}%`,
              name === 'temperature' ? 'Temperature' : 'Humidity'
            ]}
          />
          <Line 
            type="monotone" 
            dataKey="temperature" 
            stroke="#667eea" 
            strokeWidth={2}
            dot={{ fill: '#667eea', strokeWidth: 2, r: 4 }}
          />
          <Line 
            type="monotone" 
            dataKey="humidity" 
            stroke="#764ba2" 
            strokeWidth={2}
            dot={{ fill: '#764ba2', strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TemperatureChart;