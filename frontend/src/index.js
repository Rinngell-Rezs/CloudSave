import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './hooks';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <meta name="viewport" content="width=device-width, user-scalable=no" />
    <AuthProvider url={process.env.API || "http://192.168.1.250:7000"}>
      <App />
    </AuthProvider>
  </React.StrictMode>
);

reportWebVitals();
