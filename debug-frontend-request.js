// Simple test to capture what the frontend is sending
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Intercept the PUT request to see what data is being sent
app.put('/api/employee/profile/:userId', (req, res) => {
  console.log('=== INTERCEPTED REQUEST ===');
  console.log('URL:', req.url);
  console.log('Params:', req.params);
  console.log('Headers:', req.headers);
  console.log('Body keys:', Object.keys(req.body));
  console.log('Body (without photo):', {
    ...req.body,
    photo: req.body.photo ? `[PHOTO_DATA_${req.body.photo.length}_CHARS]` : undefined
  });
  
  // Send success response
  res.json({ success: true, message: 'Debug intercepted' });
});

app.listen(3002, () => {
  console.log('Debug server running on http://localhost:3002');
  console.log('Change frontend API URL to http://localhost:3002 to debug');
});