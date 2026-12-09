// src/App.jsx
import React from 'react';
import './App.css';
import Header from './components/Header';
// import Home from './pages/Home';
// import ServicesPage from './pages/ServicesPage';
// import AboutPage from './pages/AboutPage';
// import ContactPage from './pages/ContactPage';
// import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
function App() {
  return (
    <div className="App">
      <Header />
      <h1 className="text-3xl font-bold underline text-blue-600">Barber Shop Test</h1>
      {/* Other components go here */}
    </div>
  );
}

export default App;