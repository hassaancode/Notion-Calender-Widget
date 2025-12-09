import React from 'react';
import './CalendarGrid.css';

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CalendarGrid = ({ currentDate }) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Get first day of the month (0-6)
    const firstDay = new Date(year, month, 1).getDay();

    // Get number of days in the current month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Get number of days in previous month
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // Calculate grid cells
    const prevMonthDays = [];
    for (let i = firstDay - 1; i >= 0; i--) {
        prevMonthDays.push({
            day: daysInPrevMonth - i,
            type: 'prev',
            date: new Date(year, month - 1, daysInPrevMonth - i)
        });
    }

    const currentMonthDays = [];
    for (let i = 1; i <= daysInMonth; i++) {
        currentMonthDays.push({
            day: i,
            type: 'current',
            date: new Date(year, month, i)
        });
    }

    // Calculate needed next month days to complete rows (usually 6 rows needed for max coverage or 5)
    // Standard grid is 7 columns.
    const totalCellsSoFar = prevMonthDays.length + currentMonthDays.length;
    // We want to fill mainly to 35 or 42.
    const totalSlots = totalCellsSoFar > 35 ? 42 : 35;
    const nextMonthDaysCount = totalSlots - totalCellsSoFar;

    const nextMonthDays = [];
    for (let i = 1; i <= nextMonthDaysCount; i++) {
        nextMonthDays.push({
            day: i,
            type: 'next',
            date: new Date(year, month + 1, i)
        });
    }

    const allDays = [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];

    // Helper to check if a date is today
    const isToday = (date) => {
        const today = new Date();
        return date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear();
    };

    return (
        <div className="calendar-grid">
            <div className="weekdays-row">
                {daysOfWeek.map(day => (
                    <div key={day} className="weekday-label">{day}</div>
                ))}
            </div>
            <div className="days-grid">
                {allDays.map((dateObj, index) => {
                    const isCurrentDay = isToday(dateObj.date);
                    return (
                        <div
                            key={index}
                            className={`day-cell ${dateObj.type} ${isCurrentDay ? 'is-today' : ''}`}
                        >
                            <span className="day-number">{dateObj.day}</span>
                            {/* Placeholder for potential events dots */}
                            <div className="day-content"></div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CalendarGrid;
