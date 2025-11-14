// Simple test to check if admin routes work
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Test admin route
app.get('/api/admin/employees', (req, res) => {
  res.json({
    success: true,
    data: [{ id: 'ES001', name: 'Test Employee' }],
    message: 'Test route working'
  });
});

app.listen(3002, () => {
  console.log('Test server running on http://localhost:3002');
  console.log('Test route: http://localhost:3002/api/admin/employees');
});