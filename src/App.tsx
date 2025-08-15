import { useEffect } from 'react';
import { Provider } from 'react-redux';
import './App.css';
import Layout from './components/Layout';
import { store } from './store';
import { requestNotificationPermission } from './utils/helpers';

function App() {
  useEffect(() => {
    // Request notification permission on app start
    requestNotificationPermission();
  }, []);

  return (
    <Provider store={store}>
      <div className="App">
        <Layout />
      </div>
    </Provider>
  );
}

export default App;
