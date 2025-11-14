import express from 'express';
import superAdminConnector from './super-admin-db-connector.js';

const app = express();

app.get('/test-clockinout', async (req, res) => {
  try {
    const data = await superAdminConnector.getClockInOut();
    res.json({ success: true, count: data.length, data: data.slice(0, 3) });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(3002, () => {
  console.log('Test server running on port 3002');
  console.log('Visit: http://localhost:3002/test-clockinout');
});