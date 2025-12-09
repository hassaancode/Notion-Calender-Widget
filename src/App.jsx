import React, { useState } from 'react';
import Header from './components/Calendar/Header';
import CalendarGrid from './components/Calendar/CalendarGrid';
import './App.css';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="app-container">
      <Header
        currentDate={currentDate}
        onPrev={prevMonth}
        onNext={nextMonth}
        onToday={goToToday}
      />
      <CalendarGrid currentDate={currentDate} />
    </div>
  );
}

export default App;
