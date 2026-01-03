const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Простий REST API на Express.js',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      status: '/api/status'
    }
  });
});


app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});


app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

app.use('*', (req, res) =>
  res.status(404).json({ success: false })
);

app.use((err, req, res, next) =>
  res.status(500).json({ success: false, error: err.message })
);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
