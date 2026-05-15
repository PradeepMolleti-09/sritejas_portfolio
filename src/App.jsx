import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AchievementCategory from './pages/AchievementCategory';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/achievements/:category" element={<AchievementCategory />} />
    </Routes>
  );
}

export default App;
