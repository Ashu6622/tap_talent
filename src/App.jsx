import { Provider } from 'react-redux';
import { store } from './store';
import Dashboard from './components/Dashboard/Dashboard';
import './styles/App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="header">
          <h1>Weather Analytics Dashboard</h1>
          <p>Real-time weather data and forecasts for your favorite cities</p>
        </header>
        <Dashboard />
      </div>
    </Provider>
  );
}

export default App;