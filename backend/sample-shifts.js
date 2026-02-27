// Sample shift data endpoint
app.get('/api/employee/shifts/:empId', (req, res) => {
    const sampleShifts = [
        {
            date: '2025-09-30',
            startTime: '09:00',
            endTime: '17:00',
            shiftType: 'Morning',
            status: 'Scheduled',
            breakTime: '1 hour',
            notes: 'Regular shift'
        },
        {
            date: '2025-10-01',
            startTime: '14:00',
            endTime: '22:00',
            shiftType: 'Afternoon',
            status: 'Scheduled',
            breakTime: '1 hour',
            notes: 'Coverage for Team B'
        },
        {
            date: '2025-10-02',
            startTime: '22:00',
            endTime: '06:00',
            shiftType: 'Night',
            status: 'Pending',
            breakTime: '45 mins',
            notes: 'System maintenance window'
        }
    ];
    
    res.json(sampleShifts);
});