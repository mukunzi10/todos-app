// const express = require('express');
// const { pool, initDatabase } = require('./src/db/config');
// const todoRoutes = require('./src/routes/todoRoutes');

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Routes
// app.use('/todos', todoRoutes);

// // Health check endpoint
// app.get('/health', (req, res) => {
//   res.json({ status: 'ok', message: 'Server is running' });
// });

// // Root endpoint
// app.get('/', (req, res) => {
//   res.json({ 
//     message: 'Todo API', 
//     endpoints: {
//       health: 'GET /health',
//       getAllTodos: 'GET /todos',
//       addTodo: 'POST /todos/add',
//       updateTodo: 'PUT /todos/:id',
//       deleteTodo: 'DELETE /todos/:id'
//     }
//   });
// });

// // Initialize database and start server
// async function startServer() {
//   try {
//     await initDatabase();
    
//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on http://localhost:${PORT}`);
//     });
//   } catch (error) {
//     console.error('Failed to start server:', error);
//     process.exit(1);
//   }
// }

// startServer();

// // Graceful shutdown
// process.on('SIGINT', async () => {
//   console.log('\n Shutting down gracefully...');
//   await pool.end();
//   process.exit(0);
// });

const express = require('express');
const cors = require('cors');
const { pool, initDatabase } = require('./src/db/config');
const todoRoutes = require('./src/routes/todoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.use('/todos', todoRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Initialize database and start server
async function startServer() {
  try {
    await initDatabase();
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n Shutting down gracefully...');
  await pool.end();
  process.exit(0);
});