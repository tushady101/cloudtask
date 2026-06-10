const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('CloudTask API is running!');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.get('/api/tasks', (req, res) => {
  res.json([
    { id: 1, title: 'Test Task', assignee: 'Harry', priority: 'High', status: 'pending' },
    { id: 2, title: 'Setup Azure', assignee: 'Harry', priority: 'Medium', status: 'completed' }
  ]);
});

app.post('/api/tasks', (req, res) => {
  const task = { id: 3, ...req.body, status: 'pending' };
  res.status(201).json(task);
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});