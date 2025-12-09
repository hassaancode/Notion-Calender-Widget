import React from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import './Header.css';

const Header = ({ currentDate, onPrev, onNext, onToday }) => {
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const month = monthNames[currentDate.getMonth()];
    const year = currentDate.getFullYear();

    return (
        <header className="calendar-header">
            <div className="calendar-title">
                <span className="month-name">{month}</span>
                <span className="year-number">{year}</span>
            </div>

            <div className="calendar-controls">
                <button className="icon-btn today-btn" onClick={onToday} title="Go to Today">
                    <CalendarIcon size={18} />
                    <span className="sr-only">Today</span>
                </button>
                <div className="nav-group">
                    <button className="icon-btn" onClick={onPrev} title="Previous Month">
                        <ChevronLeft size={20} />
                    </button>
                    <button className="icon-btn" onClick={onNext} title="Next Month">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
