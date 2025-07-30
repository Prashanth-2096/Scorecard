const express = require('express');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');
const internsRoutes = require('./routes/externshipRoutes');

const cors = require('cors');

// Load env variables
dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const app = express();
app.use(express.json());

// Swagger setup
const swaggerSpec = swaggerJsDoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Trainee scorecard API',
      version: '1.0.0',
      description: 'API to Trainee scorecard '
    }
  },
  apis: ['./routes/*.js'],
});


app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:3000']

}));

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ✅ API Routes
app.use('/externship', internsRoutes);

const buildPath = path.resolve(__dirname, '../frontend/build');

app.use(express.static(buildPath));

app.get('/', (req, res) => {
  res.sendFile('index.html', { root: buildPath });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/docs`);
});
