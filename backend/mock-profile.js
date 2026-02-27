// Mock profile data endpoint
app.get('/api/profile/:userId', (req, res) => {
    const mockProfile = {
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        phone: "+1234567890",
        department: "Engineering",
        designation: "Software Developer",
        joiningDate: "2025-01-15",
        address: "123 Main Street, City, Country",
        emergencyContact: "Jane Doe - +1987654321 (Spouse)",
        bloodGroup: "O+",
        avatar: "https://via.placeholder.com/150",
    };
    
    res.json(mockProfile);
});

// Handle profile updates
app.put('/api/profile/:userId', (req, res) => {
    // In a real app, you would update the database here
    res.json({ message: 'Profile updated successfully' });
});