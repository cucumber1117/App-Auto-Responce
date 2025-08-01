import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Create_p from './pages/Create_p/Create_p';
import Result from './pages/Result/Result';


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Create_p" element={<Create_p />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
};

export default App;
