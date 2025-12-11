import React from 'react';

const AppointmentSidebar = () => {
    // This is a simplified representation of the calendar and time slots
    const dates = [
        [28, 29, 30, 1, 2, 3, 4],
        [5, 6, 7, 8, 9, 10, 11],
        // ... more weeks
    ];
    const timeSlots = [
        ['08:00 AM', '09:00 AM'],
        ['10:00 AM', '11:00 AM'],
        // ... more slots
    ];

    return (
        <div className="p-3 bg-white rounded shadow-sm mb-4">
            <h5 className="mb-3">Booking Appointment</h5>
            
            {/* Calendar Widget */}
            <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-bold">June 2025</span>
                    <div>
                        <button className="btn btn-sm btn-light border me-1"><i className="bi bi-chevron-left"></i></button>
                        <button className="btn btn-sm btn-light border"><i className="bi bi-chevron-right"></i></button>
                    </div>
                </div>

                <div className="row text-center small">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="col p-1 fw-bold">{day}</div>
                    ))}
                </div>
                {dates.slice(0, 3).map((week, weekIndex) => (
                    <div key={weekIndex} className="row text-center small">
                        {week.map((date, dateIndex) => (
                            <div key={date} className="col p-1">
                                <span className={`d-block p-2 rounded-circle ${date === 3 ? 'bg-primary text-white' : (date < 5 ? 'text-muted' : '')}`}
                                    style={{ width: '35px', height: '35px', margin: 'auto' }}>
                                    {date}
                                </span>
                            </div>
                        ))}
                    </div>
                ))}
                {/* Simplified Calendar End */}
            </div>

            {/* Time Slots */}
            <h5 className="mb-3">Wed, 4 June 2025</h5>
            <div className="row g-2 mb-4">
                {timeSlots.map((slotPair, index) => (
                    <React.Fragment key={index}>
                        {slotPair.map(slot => (
                            <div key={slot} className="col-6">
                                <button className={`btn btn-outline-primary w-100 ${slot === '10:00 AM' ? 'active' : ''}`}>{slot}</button>
                            </div>
                        ))}
                    </React.Fragment>
                ))}
            </div>

            {/* Patient Concerns */}
            <h5 className="mt-4 mb-2">Patient Concerns</h5>
            <div className="p-3 border rounded small bg-light">
                <p className="fw-bold mb-1">Red, itchy skin for a week. Worse after sun.</p>
                <p className="text-muted mb-0">Symptoms: <br />* Flaky patches<br />* Mild burning<br />* Skin sensitivity</p>
            </div>
        </div>
    );
};

export default AppointmentSidebar;