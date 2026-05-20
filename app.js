const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const morgan = require('morgan');

dotenv.config();
const connectMongodb = require('./init/mongodb');
const {authRoutes, categoryRoute, fileRoute, postRoute} = require('./routes');
const {errorHandler} = require('./middlewares');
const notfound = require('./controllers/notfound');

// INIT APP
const app = express();

// CONNECT MONGODB
connectMongodb();

// Third party middleware
app.use(express.json({ limit: "500mb" }));
app.use(bodyParser.urlencoded({ limit: "500mb", extended: true }));
app.use(morgan('dev'));

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/category', categoryRoute);
app.use('/api/v1/categories', categoryRoute);
app.use('/api/v1/file', fileRoute);
app.use('/api/v1/posts', postRoute);
app.use('/api/v1/post', postRoute);

// not found route
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error Handler Middleware
app.use(errorHandler);

module.exports = app;
